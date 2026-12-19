package com.kasifresh.service;

import com.kasifresh.model.GroceryOrder;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;

import java.util.Map;

@Service
public class NotificationService {

    private static final Logger log = LoggerFactory.getLogger(NotificationService.class);

    /**
     * Sends order confirmation via Email & WhatsApp immediately after order placement.
     * In production, plug in Spring Mail (SMTP) and Twilio/WhatsApp Cloud API credentials.
     */
    public Map<String, Object> sendOrderConfirmation(GroceryOrder order, String email) {
        String message = String.format(
                "Your KasiFresh order %s is successfully confirmed! Total: ₹%.2f. Delivery to: %s.",
                order.getOrderNumber(),
                order.getTotalAmount(),
                order.getDeliveryAddress() == null ? "your saved address" : order.getDeliveryAddress()
        );

        log.info("[EMAIL -> {}] Subject: Order Confirmed ({}) | Body: {}",
                email == null ? "customer@kasifresh.com" : email, order.getOrderNumber(), message);
        log.info("[WHATSAPP -> {}] {}", order.getUserPhone(), message);

        return Map.of(
                "emailSent", true,
                "whatsappSent", true,
                "orderNumber", order.getOrderNumber(),
                "message", message
        );
    }

    /**
     * Sends an automatic delivery-day availability check message to the customer's phone.
     */
    public Map<String, Object> sendDeliveryAvailabilityCheck(GroceryOrder order) {
        String message = String.format(
                "Hi! Your KasiFresh order %s is scheduled for delivery today. Is your availability OK to receive it? Reply YES to confirm or NO to reschedule.",
                order.getOrderNumber()
        );

        log.info("[WHATSAPP/SMS AVAILABILITY CHECK -> {}] {}", order.getUserPhone(), message);

        return Map.of(
                "availabilityCheckSent", true,
                "phone", order.getUserPhone(),
                "orderNumber", order.getOrderNumber(),
                "message", message
        );
    }
}
