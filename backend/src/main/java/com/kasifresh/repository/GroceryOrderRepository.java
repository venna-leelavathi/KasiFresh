package com.kasifresh.repository;

import com.kasifresh.model.GroceryOrder;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface GroceryOrderRepository extends JpaRepository<GroceryOrder, Long> {
    List<GroceryOrder> findByUserPhoneOrderByCreatedAtDesc(String userPhone);
}
