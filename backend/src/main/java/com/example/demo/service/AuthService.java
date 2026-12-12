package com.example.demo.service;

import com.example.demo.dto.AuthRequestDto;
import com.example.demo.dto.AuthResponseDto;
import com.example.demo.dto.RegisterDto;
import com.example.demo.entity.SystemUser;
import com.example.demo.entity.Warehouse;
import com.example.demo.repository.SystemUserRepository;
import com.example.demo.repository.WarehouseRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class AuthService {

    private final AuthenticationManager authenticationManager;
    private final SystemUserRepository systemUserRepository;
    private final WarehouseRepository warehouseRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;

    // LOGIN
    public AuthResponseDto login(AuthRequestDto request) {

        authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(
                        request.getUsername(),
                        request.getPassword()
                )
        );

        SystemUser user =
                systemUserRepository
                        .findByUsername(request.getUsername())
                        .orElseThrow(() ->
                                new RuntimeException(
                                        "User not found"
                                )
                        );

        String token =
                jwtService.generateToken(
                        user.getUsername()
                );

        return AuthResponseDto.builder()
                .token(token)
                .username(user.getUsername())
                .role(user.getRole())
                .build();
    }

    // REGISTER
    public SystemUser register(RegisterDto request) {

        // Validate username
        if (request.getUsername() == null ||
                request.getUsername().isBlank()) {

            throw new RuntimeException(
                    "Username is required"
            );
        }

        // Validate password
        if (request.getPassword() == null ||
                request.getPassword().isBlank()) {

            throw new RuntimeException(
                    "Password is required"
            );
        }

        // Validate email
        if (request.getEmail() == null ||
                request.getEmail().isBlank()) {

            throw new RuntimeException(
                    "Email is required"
            );
        }

        // Validate full name
        if (request.getFullName() == null ||
                request.getFullName().isBlank()) {

            throw new RuntimeException(
                    "Full name is required"
            );
        }

        // Validate role
        if (request.getRole() == null ||
                request.getRole().isBlank()) {

            throw new RuntimeException(
                    "Role is required"
            );
        }

        // Check duplicate username
        if (systemUserRepository
                .findByUsername(request.getUsername())
                .isPresent()) {

            throw new RuntimeException(
                    "Username already exists"
            );
        }

        // Warehouse assignment
        Warehouse assignedWarehouse = null;

        if ("WAREHOUSE_SUPERVISOR"
                .equals(request.getRole())) {

            if (request.getWarehouseId() != null) {

                assignedWarehouse =
                        warehouseRepository
                                .findById(
                                        request.getWarehouseId()
                                )
                                .orElseThrow(() ->
                                        new RuntimeException(
                                                "Warehouse not found"
                                        )
                                );
            }
        }

        // Create user
        SystemUser user =
                SystemUser.builder()
                        .username(
                                request.getUsername()
                        )
                        .password(
                                passwordEncoder.encode(
                                        request.getPassword()
                                )
                        )
                        .email(
                                request.getEmail()
                        )
                        .fullName(
                                request.getFullName()
                        )
                        .role(
                                request.getRole()
                        )
                        .assignedWarehouse(
                                assignedWarehouse
                        )
                        .build();

        // Save
        return systemUserRepository.save(user);
    }
}