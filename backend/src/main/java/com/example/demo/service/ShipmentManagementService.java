package com.example.demo.service;

import com.example.demo.dto.ShipmentRequestDto;
import com.example.demo.dto.ShipmentResponseDto;
import com.example.demo.entity.CargoShipment;
import com.example.demo.entity.Carrier;
import com.example.demo.entity.SystemUser;
import com.example.demo.entity.Warehouse;
import com.example.demo.repository.CargoShipmentRepository;
import com.example.demo.repository.CarrierRepository;
import com.example.demo.repository.SystemUserRepository;
import com.example.demo.repository.WarehouseRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class ShipmentManagementService {

    private final CargoShipmentRepository cargoShipmentRepository;
    private final WarehouseRepository warehouseRepository;
    private final CarrierRepository carrierRepository;
    private final SystemUserRepository systemUserRepository;
    private final WarehouseService warehouseService;

    @Transactional
    public ShipmentResponseDto bookShipment(
            ShipmentRequestDto request,
            String username) {

        Warehouse origin =
                warehouseRepository.findById(
                        request.getOriginWarehouseId()
                ).orElseThrow(
                        () -> new RuntimeException(
                                "Warehouse not found"
                        )
                );

        Warehouse destination =
                warehouseRepository.findById(
                        request.getDestinationWarehouseId()
                ).orElseThrow(
                        () -> new RuntimeException(
                                "Warehouse not found"
                        )
                );

        SystemUser shipper =
                systemUserRepository.findByUsername(username)
                        .orElseThrow(
                                () -> new RuntimeException(
                                        "User not found"
                                )
                        );

        warehouseService.incrementOccupancy(
                origin.getId(),
                request.getWeightKg()
        );

        String trackingNumber =
                "TRK-" +
                UUID.randomUUID()
                        .toString()
                        .substring(0, 8)
                        .toUpperCase();

        CargoShipment shipment =
                CargoShipment.builder()
                        .trackingNumber(trackingNumber)
                        .description(request.getDescription())
                        .weightKg(request.getWeightKg())
                        .status("PENDING")
                        .originWarehouse(origin)
                        .destinationWarehouse(destination)
                        .shipper(shipper)
                        .build();

        CargoShipment saved =
                cargoShipmentRepository.save(shipment);

        return toDto(saved);
    }

    public List<ShipmentResponseDto> getAll() {

        return cargoShipmentRepository.findAll()
                .stream()
                .map(this::toDto)
                .collect(Collectors.toList());
    }

    public List<ShipmentResponseDto> getMyShipments(
            String username) {

        SystemUser shipper =
                systemUserRepository.findByUsername(username)
                        .orElseThrow(
                                () -> new RuntimeException(
                                        "User not found"
                                )
                        );

        return cargoShipmentRepository
                .findByShipperId(shipper.getId())
                .stream()
                .map(this::toDto)
                .collect(Collectors.toList());
    }

    public List<ShipmentResponseDto> getByWarehouse(
            Long warehouseId) {

        return cargoShipmentRepository
                .findByOriginWarehouseIdOrDestinationWarehouseId(
                        warehouseId,
                        warehouseId
                )
                .stream()
                .map(this::toDto)
                .collect(Collectors.toList());
    }

    public List<ShipmentResponseDto> getShipmentsForUser(
            String username) {

        SystemUser user =
                systemUserRepository.findByUsername(username)
                        .orElseThrow(
                                () -> new RuntimeException(
                                        "User not found"
                                )
                        );

        /*
         * Warehouse Supervisor can only see
         * shipments related to their warehouse.
         */
        if ("WAREHOUSE_SUPERVISOR".equals(user.getRole())) {

            if (user.getAssignedWarehouse() == null) {
                return List.of();
            }

            return getByWarehouse(
                    user.getAssignedWarehouse().getId()
            );
        }

        /*
         * Carrier Operator currently sees shipments
         * from the shipment list.
         *
         * Carrier assignment is handled by the
         * Logistics Manager / Dispatcher.
         */
        if ("CARRIER_OPERATOR".equals(user.getRole())) {
            return getAll();
        }

        return getAll();
    }

    @Transactional
    public ShipmentResponseDto assignCarrier(
            Long shipmentId,
            Long carrierId) {

        CargoShipment shipment =
                cargoShipmentRepository.findById(shipmentId)
                        .orElseThrow(
                                () -> new RuntimeException(
                                        "Shipment not found"
                                )
                        );

        Carrier carrier =
                carrierRepository.findById(carrierId)
                        .orElseThrow(
                                () -> new RuntimeException(
                                        "Carrier not found"
                                )
                        );

        shipment.setCarrier(carrier);
        shipment.setStatus("ASSIGNED");

        CargoShipment saved =
                cargoShipmentRepository.save(shipment);

        return toDto(saved);
    }

    /*
     * Update shipment status.
     *
     * Logistics Manager and Dispatcher can update
     * any shipment status.
     *
     * Carrier Operator can update delivery status.
     */
    @Transactional
    public ShipmentResponseDto updateStatus(
            Long shipmentId,
            String status,
            String username) {

        CargoShipment shipment =
                cargoShipmentRepository.findById(shipmentId)
                        .orElseThrow(
                                () -> new RuntimeException(
                                        "Shipment not found"
                                )
                        );

        SystemUser user =
                systemUserRepository.findByUsername(username)
                        .orElseThrow(
                                () -> new RuntimeException(
                                        "User not found"
                                )
                        );

        if (status == null || status.isBlank()) {
            throw new RuntimeException(
                    "Shipment status is required"
            );
        }

        /*
         * Carrier Operator is allowed to update
         * only delivery-related statuses.
         */
        if ("CARRIER_OPERATOR".equals(user.getRole())) {

            if (shipment.getCarrier() == null) {
                throw new RuntimeException(
                        "No carrier has been assigned to this shipment"
                );
            }

            if (!status.equals("ASSIGNED")
                    && !status.equals("PICKED_UP")
                    && !status.equals("IN_TRANSIT")
                    && !status.equals("DELIVERED")) {

                throw new RuntimeException(
                        "Carrier Operator can only update delivery status"
                );
            }
        }

        shipment.setStatus(status);

        CargoShipment saved =
                cargoShipmentRepository.save(shipment);

        return toDto(saved);
    }

    private ShipmentResponseDto toDto(
            CargoShipment shipment) {

        return ShipmentResponseDto.builder()
                .id(shipment.getId())
                .trackingNumber(
                        shipment.getTrackingNumber()
                )
                .description(
                        shipment.getDescription()
                )
                .weightKg(
                        shipment.getWeightKg()
                )
                .status(
                        shipment.getStatus()
                )
                .originName(
                        shipment.getOriginWarehouse() != null
                                ? shipment
                                    .getOriginWarehouse()
                                    .getName()
                                : null
                )
                .destinationName(
                        shipment.getDestinationWarehouse() != null
                                ? shipment
                                    .getDestinationWarehouse()
                                    .getName()
                                : null
                )
                .shipperName(
                        shipment.getShipper() != null
                                ? shipment
                                    .getShipper()
                                    .getFullName()
                                : null
                )
                .build();
    }
}