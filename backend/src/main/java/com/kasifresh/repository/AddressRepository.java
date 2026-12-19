package com.kasifresh.repository;

import com.kasifresh.model.Address;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface AddressRepository extends JpaRepository<Address, Long> {
    List<Address> findByUserPhone(String userPhone);
}
