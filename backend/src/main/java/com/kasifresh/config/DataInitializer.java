package com.kasifresh.config;

import com.kasifresh.model.Category;
import com.kasifresh.model.FaqItem;
import com.kasifresh.model.Product;
import com.kasifresh.repository.CategoryRepository;
import com.kasifresh.repository.FaqItemRepository;
import com.kasifresh.repository.ProductRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import java.util.List;

@Configuration
public class DataInitializer {

    @Bean
    CommandLineRunner seedDatabase(CategoryRepository categoryRepo,
                                   ProductRepository productRepo,
                                   FaqItemRepository faqRepo) {
        return args -> {
            if (categoryRepo.count() == 0) {
                Category veg = categoryRepo.save(new Category("Fresh Vegetables",
                        "https://images.unsplash.com/photo-1590779033100-9f60a05a013d?w=400&q=80",
                        "Farm-fresh daily vegetables"));
                Category leafy = categoryRepo.save(new Category("Leafy Vegetables",
                        "https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=400&q=80",
                        "Crisp green leafy veggies"));
                Category fruits = categoryRepo.save(new Category("Fresh Fruits",
                        "https://images.unsplash.com/photo-1619566636858-adf3ef46400b?w=400&q=80",
                        "Juicy seasonal and everyday fruits"));
                Category flowers = categoryRepo.save(new Category("Pooja Flowers",
                        "https://images.unsplash.com/photo-1490750967868-88df5691cc40?w=400&q=80",
                        "Fresh flowers for daily pooja"));
                Category herbs = categoryRepo.save(new Category("Fresh Herbs",
                        "https://images.unsplash.com/photo-1503764654157-72d979d9af2f?w=400&q=80",
                        "Aromatic kitchen herbs"));
                Category organic = categoryRepo.save(new Category("Organic Products",
                        "https://images.unsplash.com/photo-1472796890597-75d0b8d77d42?w=400&q=80",
                        "Certified organic groceries"));
                Category seasonal = categoryRepo.save(new Category("Seasonal Specials",
                        "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=400&q=80",
                        "Limited-time seasonal picks"));

                productRepo.saveAll(List.of(
                        new Product("Potatoes", "1 kg", 45, 55,
                                "https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=400&q=80",
                                veg.getId(), "Potato & Onion", "Fresh farm potatoes ideal for everyday cooking.", false, false),
                        new Product("Tomatoes", "500g", 24, 30,
                                "https://images.unsplash.com/photo-1592924357228-91a4daadcfea?w=400&q=80",
                                veg.getId(), "Tomato & Chilli", "Ripe red tomatoes harvested daily.", false, false),
                        new Product("Onions", "1 kg", 48, 56,
                                "https://images.unsplash.com/photo-1618512496248-a07fe83aa8cb?w=400&q=80",
                                veg.getId(), "Potato & Onion", "Quality red onions with long shelf life.", false, false),
                        new Product("Baby Spinach", "250g", 20, 28,
                                "https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=400&q=80",
                                leafy.getId(), "Spinach & Amaranthus", "Tender, washed baby spinach leaves.", true, false),
                        new Product("Fresh Coriander", "100g", 10, 15,
                                "https://images.unsplash.com/photo-1622206151226-18ca2c9d680f?w=400&q=80",
                                leafy.getId(), "Coriander & Mint", "Aromatic green coriander bunch.", false, false),
                        new Product("Alphonso Mangoes", "1 kg", 250, 300,
                                "https://images.unsplash.com/photo-1553279768-865429fa0078?w=400&q=80",
                                fruits.getId(), "Seasonal Fruits", "Naturally ripened sweet Alphonso mangoes.", false, true),
                        new Product("Red Apples", "1 kg", 160, 190,
                                "https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=400&q=80",
                                fruits.getId(), "Apples & Pears", "Crisp and juicy red apples.", false, false),
                        new Product("Jasmine Flowers", "100g", 40, 50,
                                "https://images.unsplash.com/photo-1490750967868-88df5691cc40?w=400&q=80",
                                flowers.getId(), "Jasmine & Rose", "Fragrant fresh jasmine buds for pooja.", false, false),
                        new Product("Fresh Curry Leaves", "100g", 15, 20,
                                "https://images.unsplash.com/photo-1503764654157-72d979d9af2f?w=400&q=80",
                                herbs.getId(), "Curry Leaves", "Picked fresh every morning.", true, false),
                        new Product("Organic Honey", "500g", 320, 380,
                                "https://images.unsplash.com/photo-1587049352846-4a222e784d38?w=400&q=80",
                                organic.getId(), "Organic Veggies", "Pure raw forest honey.", true, false),
                        new Product("Seasonal Veg Combo", "2 kg", 149, 199,
                                "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=400&q=80",
                                seasonal.getId(), "Combos", "Handpicked seasonal vegetable basket.", false, true)
                ));
            }

            if (faqRepo.count() == 0) {
                faqRepo.saveAll(List.of(
                        new FaqItem("How fast is KasiFresh delivery?",
                                "We deliver farm-fresh groceries within 30–60 minutes in supported areas.", "Delivery"),
                        new FaqItem("Are the products really fresh?",
                                "Yes, produce is sourced directly from local farms every morning.", "Quality"),
                        new FaqItem("What payment methods are accepted?",
                                "You can pay via UPI, Credit/Debit cards, Wallets, or Cash on Delivery.", "Payment"),
                        new FaqItem("Can I cancel or modify my order?",
                                "Orders can be cancelled before they are packed from the My Orders screen.", "Orders")
                ));
            }
        };
    }
}
