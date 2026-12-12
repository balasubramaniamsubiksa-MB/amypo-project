package com.example.demo.config;

import com.example.demo.entity.SystemUser;
import com.example.demo.repository.SystemUserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
public class DataSeeder implements CommandLineRunner {

    private final SystemUserRepository systemUserRepository;
    private final PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) {
        if (systemUserRepository.findByUsername("admin").isEmpty()) {
            systemUserRepository.save(SystemUser.builder()
                    .username("admin")
                    .password(passwordEncoder.encode("admin123"))
                    .email("admin@cargocloud.com")
                    .fullName("System Administrator")
                    .role("LOGISTICS_MANAGER")
                    .build());
        }

        if (systemUserRepository.findByUsername("shipper1").isEmpty()) {
            systemUserRepository.save(SystemUser.builder()
                    .username("shipper1")
                    .password(passwordEncoder.encode("shipper123"))
                    .email("shipper1@cargocloud.com")
                    .fullName("Default Shipper")
                    .role("SHIPPER_CLIENT")
                    .build());
        }
    }
}