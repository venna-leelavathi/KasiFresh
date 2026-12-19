package com.kasifresh.controller;

import com.kasifresh.model.GroceryOrder;
import com.kasifresh.model.UserAccount;
import com.kasifresh.repository.CartItemRepository;
import com.kasifresh.repository.GroceryOrderRepository;
import com.kasifresh.repository.UserAccountRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/profile")
public class UserController {

    private final UserAccountRepository userRepo;
    private final GroceryOrderRepository orderRepo;
    private final CartItemRepository cartRepo;

    public UserController(UserAccountRepository userRepo,
                          GroceryOrderRepository orderRepo,
                          CartItemRepository cartRepo) {
        this.userRepo = userRepo;
        this.orderRepo = orderRepo;
        this.cartRepo = cartRepo;
    }

    @GetMapping("/stats")
    public Map<String, Object> getStats(@RequestParam String phone) {
        List<GroceryOrder> orders = orderRepo.findByUserPhoneOrderByCreatedAtDesc(phone);
        int totalOrders = orders.size();
        double totalSavings = orders.stream().mapToDouble(o -> Math.round(o.getSubtotal() * 0.15)).sum();
        int savedItems = cartRepo.findByUserPhone(phone).size();
        return Map.of(
                "totalOrders", totalOrders,
                "totalSavings", totalSavings,
                "totalReviews", 0,
                "savedItems", savedItems
        );
    }

    @GetMapping
    public ResponseEntity<UserAccount> getProfile(@RequestParam String phone) {
        return userRepo.findByPhone(phone)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PutMapping
    public UserAccount updateProfile(@RequestBody UserAccount request) {
        UserAccount user = userRepo.findByPhone(request.getPhone()).orElseGet(() -> {
            UserAccount u = new UserAccount();
            u.setPhone(request.getPhone());
            return u;
        });
        if (request.getName() != null) user.setName(request.getName());
        if (request.getEmail() != null) user.setEmail(request.getEmail());
        if (request.getLanguage() != null) user.setLanguage(request.getLanguage());
        if (request.getAvatarUrl() != null) user.setAvatarUrl(request.getAvatarUrl());
        return userRepo.save(user);
    }

    @PutMapping("/language")
    public UserAccount updateLanguage(@RequestParam String phone, @RequestParam String language) {
        UserAccount user = userRepo.findByPhone(phone).orElseGet(() -> {
            UserAccount u = new UserAccount();
            u.setPhone(phone);
            return u;
        });
        user.setLanguage(language);
        return userRepo.save(user);
    }
}
