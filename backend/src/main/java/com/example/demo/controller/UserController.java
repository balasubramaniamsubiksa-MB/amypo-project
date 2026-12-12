package com.example.demo.controller;

import com.example.demo.dto.UserResponseDto;
import com.example.demo.entity.SystemUser;
import com.example.demo.entity.Warehouse;
import com.example.demo.repository.SystemUserRepository;
import com.example.demo.repository.WarehouseRepository;
import java.util.NoSuchElementException;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/users")
@RequiredArgsConstructor
public class UserController {

    private final SystemUserRepository systemUserRepository;
    private final WarehouseRepository warehouseRepository;

    @PreAuthorize("hasRole('LOGISTICS_MANAGER')")
    @GetMapping
    public ResponseEntity<List<UserResponseDto>> getUsers(@RequestParam(required = false) String role) {
        List<SystemUser> users = (role == null || role.isBlank())
                ? systemUserRepository.findAll()
                : systemUserRepository.findByRole(role);

        List<UserResponseDto> result = users.stream()
                .map(this::toDto)
                .collect(Collectors.toList());

        return ResponseEntity.ok(result);
    }

    @PreAuthorize("hasRole('LOGISTICS_MANAGER')")
    @PatchMapping("/{id}/warehouse")
    public ResponseEntity<UserResponseDto> assignWarehouse(@PathVariable Long id,
                                                              @RequestBody Map<String, Long> body) {
        SystemUser user = systemUserRepository.findById(id)
                .orElseThrow(() -> new NoSuchElementException("User not found"));

        Long warehouseId = body.get("warehouseId");
        if (warehouseId == null) {
            user.setAssignedWarehouse(null);
        } else {
            Warehouse warehouse = warehouseRepository.findById(warehouseId)
                    .orElseThrow(() -> new NoSuchElementException("Warehouse not found"));
            user.setAssignedWarehouse(warehouse);
        }

        SystemUser saved = systemUserRepository.save(user);
        return ResponseEntity.ok(toDto(saved));
    }

    private UserResponseDto toDto(SystemUser user) {
        return UserResponseDto.builder()
                .id(user.getId())
                .username(user.getUsername())
                .email(user.getEmail())
                .role(user.getRole())
                .fullName(user.getFullName())
                .assignedWarehouseId(user.getAssignedWarehouse() != null ? user.getAssignedWarehouse().getId() : null)
                .assignedWarehouseName(user.getAssignedWarehouse() != null ? user.getAssignedWarehouse().getName() : null)
                .build();
    }
}