package com.kasifresh.controller;

import com.kasifresh.model.Category;
import com.kasifresh.model.Product;
import com.kasifresh.repository.CategoryRepository;
import com.kasifresh.repository.ProductRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api")
public class CatalogController {

    private final CategoryRepository categoryRepo;
    private final ProductRepository productRepo;

    public CatalogController(CategoryRepository categoryRepo, ProductRepository productRepo) {
        this.categoryRepo = categoryRepo;
        this.productRepo = productRepo;
    }

    @GetMapping("/categories")
    public List<Category> getCategories() {
        return categoryRepo.findAll();
    }

    @GetMapping("/products")
    public List<Product> getProducts(
            @RequestParam(required = false) Long categoryId,
            @RequestParam(required = false) Boolean organic,
            @RequestParam(required = false) Boolean seasonal,
            @RequestParam(required = false) String q) {
        if (categoryId != null) {
            return productRepo.findByCategoryId(categoryId);
        }
        if (Boolean.TRUE.equals(organic)) {
            return productRepo.findByOrganicTrue();
        }
        if (Boolean.TRUE.equals(seasonal)) {
            return productRepo.findBySeasonalTrue();
        }
        if (q != null && !q.isBlank()) {
            return productRepo.findByNameContainingIgnoreCase(q.trim());
        }
        return productRepo.findAll();
    }

    @GetMapping("/products/{id}")
    public ResponseEntity<Product> getProduct(@PathVariable Long id) {
        return productRepo.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }
}
