package com.kasifresh.controller;

import com.kasifresh.model.Address;
import com.kasifresh.repository.AddressRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/addresses")
public class AddressController {

    private final AddressRepository addressRepo;

    public AddressController(AddressRepository addressRepo) {
        this.addressRepo = addressRepo;
    }

    @GetMapping
    public List<Address> getAddresses(@RequestParam String phone) {
        return addressRepo.findByUserPhone(phone);
    }

    @PostMapping
    public Address addAddress(@RequestBody Address address) {
        return addressRepo.save(address);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteAddress(@PathVariable Long id) {
        if (!addressRepo.existsById(id)) {
            return ResponseEntity.notFound().build();
        }
        addressRepo.deleteById(id);
        return ResponseEntity.noContent().build();
    }
}
