package com.example.demo.service;

import com.example.demo.entity.Warehouse;
import com.example.demo.repository.WarehouseRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
public class WarehouseService {

    private final WarehouseRepository warehouseRepository;

    public List<Warehouse> getAll() {
        return warehouseRepository.findAll();
    }

    @Transactional
    public Warehouse createWarehouse(Warehouse warehouse) {
        if (warehouse.getCurrentWeightOccupancy() == null) {
            warehouse.setCurrentWeightOccupancy(0.0);
        }
        return warehouseRepository.save(warehouse);
    }

    @Transactional
    public void deleteWarehouse(Long id) {
        Warehouse warehouse = warehouseRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Warehouse not found"));
        warehouseRepository.delete(warehouse);
    }

    @Transactional
    public Warehouse updateCapacity(Long id, Double maxCapacity) {
        Warehouse warehouse = warehouseRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Warehouse not found"));
        warehouse.setMaxWeightCapacity(maxCapacity);
        return warehouseRepository.save(warehouse);
    }

    @Transactional
    public void incrementOccupancy(Long warehouseId, Double weight) {
        Warehouse warehouse = warehouseRepository.findById(warehouseId)
                .orElseThrow(() -> new RuntimeException("Warehouse not found"));

        double newOccupancy = warehouse.getCurrentWeightOccupancy() + weight;
        if (newOccupancy > warehouse.getMaxWeightCapacity()) {
            throw new RuntimeException("Insufficient capacity in warehouse: " + warehouse.getName());
        }
        warehouse.setCurrentWeightOccupancy(newOccupancy);
        warehouseRepository.save(warehouse);
    }

    @Transactional
    public void decrementOccupancy(Long warehouseId, Double weight) {
        Warehouse warehouse = warehouseRepository.findById(warehouseId)
                .orElseThrow(() -> new RuntimeException("Warehouse not found"));

        double newOccupancy = Math.max(0.0, warehouse.getCurrentWeightOccupancy() - weight);
        warehouse.setCurrentWeightOccupancy(newOccupancy);
        warehouseRepository.save(warehouse);
    }
}