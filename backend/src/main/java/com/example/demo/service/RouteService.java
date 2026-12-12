package com.example.demo.service;

import com.example.demo.entity.CargoShipment;
import com.example.demo.entity.ShipmentRoute;
import com.example.demo.repository.ShipmentRouteRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;

@Service
@RequiredArgsConstructor
public class RouteService {

    private final ShipmentRouteRepository shipmentRouteRepository;
    private final WarehouseService warehouseService;

    @Transactional
    public void recordArrival(Long routeId) {
        ShipmentRoute route = shipmentRouteRepository.findById(routeId)
                .orElseThrow(() -> new RuntimeException("Route checkpoint not found"));

        route.setArrivalTime(LocalDateTime.now());
        shipmentRouteRepository.save(route);

        CargoShipment shipment = route.getShipment();
        List<ShipmentRoute> orderedRoutes =
                shipmentRouteRepository.findByShipmentIdOrderBySequenceOrderAsc(shipment.getId());

        ShipmentRoute lastRoute = orderedRoutes.get(orderedRoutes.size() - 1);

        if (lastRoute.getId().equals(route.getId())) {
            shipment.setStatus("DELIVERED");
            if (shipment.getOriginWarehouse() != null) {
                warehouseService.decrementOccupancy(shipment.getOriginWarehouse().getId(), shipment.getWeightKg());
            }
        } else if (route.getSequenceOrder() != null && route.getSequenceOrder() == 1) {
            shipment.setStatus("IN_TRANSIT");
        }
    }
}