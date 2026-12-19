package com.kasifresh.controller;

import com.kasifresh.model.GroceryOrder;
import com.kasifresh.model.OrderItem;
import com.kasifresh.repository.CartItemRepository;
import com.kasifresh.repository.GroceryOrderRepository;
import com.kasifresh.repository.UserAccountRepository;
import com.kasifresh.service.NotificationService;
import jakarta.transaction.Transactional;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/orders")
public class OrderController {

    private final GroceryOrderRepository orderRepo;
    private final CartItemRepository cartRepo;
    private final UserAccountRepository userRepo;
    private final NotificationService notificationService;

    public OrderController(GroceryOrderRepository orderRepo,
                           CartItemRepository cartRepo,
                           UserAccountRepository userRepo,
                           NotificationService notificationService) {
        this.orderRepo = orderRepo;
        this.cartRepo = cartRepo;
        this.userRepo = userRepo;
        this.notificationService = notificationService;
    }

    @GetMapping
    public List<GroceryOrder> getOrders(@RequestParam String phone) {
        return orderRepo.findByUserPhoneOrderByCreatedAtDesc(phone);
    }

    @PostMapping
    @Transactional
    public GroceryOrder placeOrder(@RequestBody GroceryOrder order) {
        order.setOrderNumber("KF-" + System.currentTimeMillis());
        double subtotal = 0;
        if (order.getItems() != null) {
            for (OrderItem item : order.getItems()) {
                item.setOrder(order);
                subtotal += item.getPrice() * item.getQuantity();
            }
        }
        order.setSubtotal(subtotal);
        order.setDeliveryFee(subtotal >= 199 ? 0 : 25);
        order.setTotalAmount(subtotal + order.getDeliveryFee());
        GroceryOrder saved = orderRepo.save(order);
        if (order.getUserPhone() != null) {
            cartRepo.deleteByUserPhone(order.getUserPhone());
            String email = userRepo.findByPhone(order.getUserPhone())
                    .map(u -> u.getEmail())
                    .orElse(null);
            notificationService.sendOrderConfirmation(saved, email);
        }
        return saved;
    }

    @PostMapping("/{id}/send-availability-check")
    public ResponseEntity<Map<String, Object>> sendAvailabilityCheck(@PathVariable Long id) {
        return orderRepo.findById(id)
                .map(order -> ResponseEntity.ok(notificationService.sendDeliveryAvailabilityCheck(order)))
                .orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/{id}")
    public ResponseEntity<GroceryOrder> getOrder(@PathVariable Long id) {
        return orderRepo.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }
}
