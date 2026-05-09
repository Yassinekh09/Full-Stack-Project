package com.estore.backend.catalog.repository;

import com.estore.backend.catalog.entity.Product;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ProductRepository extends JpaRepository<Product, Long> {

    List<Product> findByCategoryId(Long categoryId);

    // NOUVEAU : Chercher par mot-clé pour la barre de recherche
    List<Product> findByNameContainingIgnoreCase(String keyword);
}
