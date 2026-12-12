package com.example.demo.controller;

import com.example.demo.dto.ShipmentRequestDto;
import com.example.demo.dto.ShipmentResponseDto;
import com.example.demo.service.ShipmentManagementService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.security.Principal;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/shipments")
@RequiredArgsConstructor
public class ShipmentController {

    private final ShipmentManagementService shipmentManagementService;

    /*
     * Only SHIPPER_CLIENT can create/book shipments.
     */
    @PreAuthorize("hasAuthority('ROLE_SHIPPER_CLIENT')")
    @PostMapping
    public ResponseEntity<ShipmentResponseDto> bookShipment(
            @RequestBody ShipmentRequestDto request,
            Principal principal
    ) {

        return ResponseEntity.ok(
                shipmentManagementService.bookShipment(
                        request,
                        principal.getName()
                )
        );
    }

    /*
     * Operational shipment view.
     */
    @PreAuthorize(
            "hasAnyAuthority(" +
                    "'ROLE_LOGISTICS_MANAGER'," +
                    "'ROLE_DISPATCHER'," +
                    "'ROLE_WAREHOUSE_SUPERVISOR'," +
                    "'ROLE_CARRIER_OPERATOR'" +
                    ")"
    )
    @GetMapping
    public ResponseEntity<List<ShipmentResponseDto>> getShipments(
            Principal principal
    ) {

        return ResponseEntity.ok(
                shipmentManagementService.getShipmentsForUser(
                        principal.getName()
                )
        );
    }

    /*
     * Shipper sees only their own shipments.
     */
    @PreAuthorize("hasAuthority('ROLE_SHIPPER_CLIENT')")
    @GetMapping("/my")
    public ResponseEntity<List<ShipmentResponseDto>> getMyShipments(
            Principal principal
    ) {

        return ResponseEntity.ok(
                shipmentManagementService.getMyShipments(
                        principal.getName()
                )
        );
    }

    /*
     * Logistics Manager and Dispatcher can assign
     * a created carrier to a shipment.
     */
    @PreAuthorize(
            "hasAnyAuthority(" +
                    "'ROLE_LOGISTICS_MANAGER'," +
                    "'ROLE_DISPATCHER'" +
                    ")"
    )
    @PatchMapping("/{id}/assign")
    public ResponseEntity<ShipmentResponseDto> assignCarrier(
            @PathVariable Long id,
            @RequestBody Map<String, Long> body
    ) {

        Long carrierId = body.get("carrierId");

        return ResponseEntity.ok(
                shipmentManagementService.assignCarrier(
                        id,
                        carrierId
                )
        );
    }

    /*
     * Logistics Manager, Dispatcher and Carrier Operator
     * can update shipment status.
     */
    @PreAuthorize(
            "hasAnyAuthority(" +
                    "'ROLE_LOGISTICS_MANAGER'," +
                    "'ROLE_DISPATCHER'," +
                    "'ROLE_CARRIER_OPERATOR'" +
                    ")"
    )
    @PatchMapping("/{id}/status")
    public ResponseEntity<ShipmentResponseDto> updateStatus(
            @PathVariable Long id,
            @RequestBody Map<String, String> body,
            Principal principal
    ) {

        String status = body.get("status");

        return ResponseEntity.ok(
                shipmentManagementService.updateStatus(
                        id,
                        status,
                        principal.getName()
                )
        );
    }
}