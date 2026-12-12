package com.example.demo.repository;

import com.example.demo.entity.Warehouse;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;

public interface WarehouseRepository extends JpaRepository<Warehouse, Long> {

    @Query("SELECT w FROM Warehouse w WHERE (w.maxWeightCapacity - w.currentWeightOccupancy) >= :requiredSpace")
    List<Warehouse> findAvailableWarehouses(@Param("requiredSpace") Double requiredSpace);
}