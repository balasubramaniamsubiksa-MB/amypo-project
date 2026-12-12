package com.example.demo.controller;

import com.example.demo.entity.Carrier;
import com.example.demo.service.CarrierService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/carriers")
@RequiredArgsConstructor
public class CarrierController {

    private final CarrierService carrierService;

    @GetMapping
    public ResponseEntity<List<Carrier>> getAll() {
        return ResponseEntity.ok(carrierService.getAll());
    }

    @PreAuthorize("hasRole('LOGISTICS_MANAGER')")
    @PostMapping
    public ResponseEntity<Map<String, Object>> create(@RequestBody Carrier carrier) {
        Carrier created = carrierService.save(carrier);
        Map<String, Object> body = new HashMap<>();
        body.put("message", "Carrier created successfully");
        body.put("data", created);
        return ResponseEntity.status(HttpStatus.CREATED).body(body);
    }

    @PreAuthorize("hasRole('LOGISTICS_MANAGER')")
    @DeleteMapping("/{id}")
    public ResponseEntity<Map<String, String>> delete(@PathVariable Long id) {
        carrierService.deleteCarrier(id);
        Map<String, String> body = new HashMap<>();
        body.put("message", "Carrier deleted successfully");
        return ResponseEntity.ok(body);
    }
}