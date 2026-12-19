package com.kasifresh.controller;

import com.kasifresh.model.CartItem;
import com.kasifresh.repository.CartItemRepository;
import jakarta.transaction.Transactional;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/cart")
public class CartController {

    private final CartItemRepository cartRepo;

    public CartController(CartItemRepository cartRepo) {
        this.cartRepo = cartRepo;
    }

    @GetMapping
    public List<CartItem> getCart(@RequestParam String phone) {
        return cartRepo.findByUserPhone(phone);
    }

    @PostMapping
    public CartItem addToCart(@RequestBody CartItem request) {
        return cartRepo.findByUserPhoneAndProductId(request.getUserPhone(), request.getProductId())
                .map(existing -> {
                    existing.setQuantity(existing.getQuantity() + Math.max(1, request.getQuantity()));
                    return cartRepo.save(existing);
                })
                .orElseGet(() -> {
                    if (request.getQuantity() <= 0) request.setQuantity(1);
                    return cartRepo.save(request);
                });
    }

    @PutMapping("/{id}")
    public ResponseEntity<CartItem> updateQuantity(@PathVariable Long id, @RequestParam int quantity) {
        return cartRepo.findById(id).map(item -> {
            if (quantity <= 0) {
                cartRepo.delete(item);
                return ResponseEntity.noContent().<CartItem>build();
            }
            item.setQuantity(quantity);
            return ResponseEntity.ok(cartRepo.save(item));
        }).orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> removeItem(@PathVariable Long id) {
        if (!cartRepo.existsById(id)) {
            return ResponseEntity.notFound().build();
        }
        cartRepo.deleteById(id);
        return ResponseEntity.noContent().build();
    }

    @DeleteMapping("/clear")
    @Transactional
    public ResponseEntity<Void> clearCart(@RequestParam String phone) {
        cartRepo.deleteByUserPhone(phone);
        return ResponseEntity.noContent().build();
    }
}
