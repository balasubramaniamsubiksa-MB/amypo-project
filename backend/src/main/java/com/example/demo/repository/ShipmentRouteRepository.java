package com.example.demo.repository;

import com.example.demo.entity.ShipmentRoute;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ShipmentRouteRepository extends JpaRepository<ShipmentRoute, Long> {

    List<ShipmentRoute> findByShipmentIdOrderBySequenceOrderAsc(Long shipmentId);
}