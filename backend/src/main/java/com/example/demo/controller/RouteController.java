package com.example.demo.controller;

import com.example.demo.service.RouteService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/routes")
@RequiredArgsConstructor
public class RouteController {

    private final RouteService routeService;

    @PreAuthorize("hasRole('CARRIER_OPERATOR')")
    @PatchMapping("/checkpoint/{id}/arrive")
    public ResponseEntity<Void> recordArrival(@PathVariable Long id) {
        routeService.recordArrival(id);
        return ResponseEntity.ok().build();
    }
}