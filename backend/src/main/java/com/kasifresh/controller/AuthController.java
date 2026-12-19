package com.kasifresh.controller;

import com.kasifresh.model.UserAccount;
import com.kasifresh.repository.UserAccountRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.Map;
import java.util.Random;

@RestController
@RequestMapping("/api/auth/phone")
public class AuthController {

    private final UserAccountRepository userRepo;
    private final Random random = new Random();

    public AuthController(UserAccountRepository userRepo) {
        this.userRepo = userRepo;
    }

    @PostMapping("/send-otp")
    public ResponseEntity<Map<String, Object>> sendOtp(@RequestParam String phone) {
        String cleanPhone = phone.replaceAll("\\D", "");
        if (cleanPhone.length() < 10) {
            return ResponseEntity.badRequest().body(Map.of(
                    "success", false,
                    "message", "Please enter a valid 10-digit phone number"
            ));
        }

        String otp = String.format("%06d", random.nextInt(1000000));
        UserAccount user = userRepo.findByPhone(cleanPhone).orElseGet(() -> {
            UserAccount u = new UserAccount();
            u.setPhone(cleanPhone);
            u.setName("KasiFresh User");
            return u;
        });

        user.setOtpCode(otp);
        user.setOtpExpiresAt(LocalDateTime.now().plusMinutes(5));
        userRepo.save(user);

        return ResponseEntity.ok(Map.of(
                "success", true,
                "message", "OTP sent successfully",
                "phone", cleanPhone,
                "otp", otp
        ));
    }

    @PostMapping("/verify-otp")
    public ResponseEntity<Map<String, Object>> verifyOtp(@RequestParam String phone, @RequestParam String otp) {
        String cleanPhone = phone.replaceAll("\\D", "");
        UserAccount user = userRepo.findByPhone(cleanPhone).orElse(null);

        if (user == null || user.getOtpCode() == null || !user.getOtpCode().equals(otp)) {
            return ResponseEntity.badRequest().body(Map.of(
                    "success", false,
                    "message", "Invalid OTP"
            ));
        }

        if (user.getOtpExpiresAt() != null && user.getOtpExpiresAt().isBefore(LocalDateTime.now())) {
            return ResponseEntity.badRequest().body(Map.of(
                    "success", false,
                    "message", "OTP expired. Please resend OTP."
            ));
        }

        user.setOtpCode(null);
        user.setOtpExpiresAt(null);
        userRepo.save(user);

        return ResponseEntity.ok(Map.of(
                "success", true,
                "message", "OTP verified successfully",
                "user", Map.of(
                        "id", user.getId(),
                        "phone", user.getPhone(),
                        "name", user.getName() == null ? "KasiFresh User" : user.getName(),
                        "language", user.getLanguage() == null ? "English" : user.getLanguage()
                )
        ));
    }
}
