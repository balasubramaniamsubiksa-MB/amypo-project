package com.example.demo.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Table(name = "warehouses")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Warehouse {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String name;

    @Column(nullable = false)
    private String location;

    @Column(name = "max_weight_capacity", nullable = false)
    private Double maxWeightCapacity;

    @Column(name = "current_weight_occupancy")
    @Builder.Default
    private Double currentWeightOccupancy = 0.0;

    @Column(name = "warehouse_type", nullable = false)
    private String warehouseType;
}