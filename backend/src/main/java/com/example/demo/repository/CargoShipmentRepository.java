package com.example.demo.repository;

import com.example.demo.entity.CargoShipment;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;

public interface CargoShipmentRepository extends JpaRepository<CargoShipment, Long> {

    List<CargoShipment> findByShipperId(Long shipperId);

    @Query("SELECT sp FROM CargoShipment sp WHERE sp.status = :status")
    List<CargoShipment> findByStatus(@Param("status") String status);

    List<CargoShipment> findByOriginWarehouseIdOrDestinationWarehouseId(Long originWarehouseId, Long destinationWarehouseId);
}