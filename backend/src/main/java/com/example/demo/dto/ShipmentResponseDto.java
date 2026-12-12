package com.example.demo.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ShipmentResponseDto {
    private Long id;
    private String trackingNumber;
    private String description;
    private Double weightKg;
    private String status;
    private String originName;
    private String destinationName;
    private String shipperName;
}