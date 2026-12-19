package com.kasifresh.repository;

import com.kasifresh.model.Product;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface ProductRepository extends JpaRepository<Product, Long> {
    List<Product> findByCategoryId(Long categoryId);
    List<Product> findByOrganicTrue();
    List<Product> findBySeasonalTrue();
    List<Product> findByNameContainingIgnoreCase(String query);
}
