package com.example.demo.entity;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Entity
@Table(name = "shipment_routes")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ShipmentRoute {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "shipment_id")
    @JsonIgnoreProperties("routes")
    private CargoShipment shipment;

    @Column(name = "checkpoint_name", nullable = false)
    private String checkpointName;

    @Column(name = "arrival_time")
    private LocalDateTime arrivalTime;

    @Column(name = "sequence_order", nullable = false)
    private Integer sequenceOrder;
}