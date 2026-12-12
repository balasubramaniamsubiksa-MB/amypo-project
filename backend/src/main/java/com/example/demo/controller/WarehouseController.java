package com.example.demo.controller;

import com.example.demo.entity.Warehouse;
import com.example.demo.service.WarehouseService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.NoSuchElementException;

@RestController
@RequestMapping("/api/warehouses")
@CrossOrigin(origins = "http://localhost:3000")
@RequiredArgsConstructor
public class WarehouseController {

    private final WarehouseService warehouseService;

    @GetMapping
    public ResponseEntity<List<Warehouse>> getAll() {
        return ResponseEntity.ok(
                warehouseService.getAll()
        );
    }

    @GetMapping("/{id}")
    public ResponseEntity<Warehouse> getById(
            @PathVariable Long id) {

        Warehouse warehouse =
                warehouseService.getAll()
                        .stream()
                        .filter(
                                w -> w.getId().equals(id)
                        )
                        .findFirst()
                        .orElseThrow(
                                () -> new NoSuchElementException(
                                        "Warehouse not found"
                                )
                        );

        return ResponseEntity.ok(
                warehouse
        );
    }

    @PreAuthorize(
            "hasRole('LOGISTICS_MANAGER')"
    )
    @PostMapping
    public ResponseEntity<Map<String, Object>> create(
            @RequestBody Warehouse warehouse) {

        Warehouse createdWarehouse =
                warehouseService.createWarehouse(
                        warehouse
                );

        Map<String, Object> response =
                new HashMap<>();

        response.put(
                "message",
                "Warehouse created successfully."
        );

        response.put(
                "data",
                createdWarehouse
        );

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(response);
    }

    @PreAuthorize(
            "hasRole('LOGISTICS_MANAGER')"
    )
    @DeleteMapping("/{id}")
    public ResponseEntity<Map<String, String>> delete(
            @PathVariable Long id) {

        warehouseService.deleteWarehouse(id);

        Map<String, String> response =
                new HashMap<>();

        response.put(
                "message",
                "Warehouse deleted successfully."
        );

        return ResponseEntity.ok(
                response
        );
    }

    @PreAuthorize(
            "hasAnyRole(" +
            "'LOGISTICS_MANAGER', " +
            "'WAREHOUSE_SUPERVISOR'" +
            ")"
    )
    @PatchMapping("/{id}/capacity")
    public ResponseEntity<Map<String, Object>> updateCapacity(
            @PathVariable Long id,
            @RequestBody Map<String, Double> requestBody) {

        Double maxCapacity =
                requestBody.get("maxCapacity");

        Warehouse updatedWarehouse =
                warehouseService.updateCapacity(
                        id,
                        maxCapacity
                );

        Map<String, Object> response =
                new HashMap<>();

        response.put(
                "message",
                "Warehouse updated successfully."
        );

        response.put(
                "data",
                updatedWarehouse
        );

        return ResponseEntity.ok(
                response
        );
    }
}