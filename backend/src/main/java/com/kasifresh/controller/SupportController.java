package com.kasifresh.controller;

import com.kasifresh.model.FaqItem;
import com.kasifresh.model.SupportTicket;
import com.kasifresh.repository.FaqItemRepository;
import com.kasifresh.repository.SupportTicketRepository;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api")
public class SupportController {

    private final FaqItemRepository faqRepo;
    private final SupportTicketRepository ticketRepo;

    public SupportController(FaqItemRepository faqRepo, SupportTicketRepository ticketRepo) {
        this.faqRepo = faqRepo;
        this.ticketRepo = ticketRepo;
    }

    @GetMapping("/faqs")
    public List<FaqItem> getFaqs() {
        return faqRepo.findAll();
    }

    @GetMapping("/support/tickets")
    public List<SupportTicket> getTickets(@RequestParam String phone) {
        return ticketRepo.findByUserPhoneOrderByCreatedAtDesc(phone);
    }

    @PostMapping("/support/tickets")
    public SupportTicket createTicket(@RequestBody SupportTicket ticket) {
        return ticketRepo.save(ticket);
    }
}
