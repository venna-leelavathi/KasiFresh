package com.kasifresh.repository;

import com.kasifresh.model.FaqItem;
import org.springframework.data.jpa.repository.JpaRepository;

public interface FaqItemRepository extends JpaRepository<FaqItem, Long> {
}
