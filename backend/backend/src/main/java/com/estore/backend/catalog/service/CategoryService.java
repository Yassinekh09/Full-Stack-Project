package com.estore.backend.catalog.service;

import com.estore.backend.catalog.entity.Category;
import com.estore.backend.catalog.repository.CategoryRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class CategoryService {

    private final CategoryRepository categoryRepository;

    // L'injection de dépendance : Spring Boot va lier le Repository automatiquement
    public CategoryService(CategoryRepository categoryRepository) {
        this.categoryRepository = categoryRepository;
    }

    // Méthode pour récupérer toutes les catégories
    public List<Category> getAllCategories() {
        return categoryRepository.findAll();
    }

    // Méthode pour ajouter une nouvelle catégorie
    public Category addCategory(Category category) {
        return categoryRepository.save(category);
    }
}
