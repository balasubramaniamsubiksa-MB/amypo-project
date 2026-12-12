package com.example.demo.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ShipmentRequestDto {
    private String description;
    private Double weightKg;
    private Long originWarehouseId;
    private Long destinationWarehouseId;
}