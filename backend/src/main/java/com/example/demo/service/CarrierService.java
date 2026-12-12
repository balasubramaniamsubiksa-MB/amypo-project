package com.example.demo.service;

import com.example.demo.entity.Carrier;
import com.example.demo.repository.CarrierRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.NoSuchElementException;

@Service
@RequiredArgsConstructor
public class CarrierService {

    private final CarrierRepository carrierRepository;

    public List<Carrier> getAll() {
        return carrierRepository.findAll();
    }

    public List<Carrier> getActive() {
        return carrierRepository.findByStatus("ACTIVE");
    }

    public Carrier save(Carrier carrier) {
        if (carrier.getStatus() == null) {
            carrier.setStatus("ACTIVE");
        }
        if (carrier.getRating() == null) {
            carrier.setRating(5.0);
        }
        return carrierRepository.save(carrier);
    }

    @Transactional
    public void deleteCarrier(Long id) {
        Carrier carrier = carrierRepository.findById(id)
                .orElseThrow(() -> new NoSuchElementException("Carrier not found"));
        carrierRepository.delete(carrier);
    }
}