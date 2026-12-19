package com.kasifresh.repository;

import com.kasifresh.model.CartItem;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.Optional;

public interface CartItemRepository extends JpaRepository<CartItem, Long> {
    List<CartItem> findByUserPhone(String userPhone);
    Optional<CartItem> findByUserPhoneAndProductId(String userPhone, Long productId);
    void deleteByUserPhone(String userPhone);
}
