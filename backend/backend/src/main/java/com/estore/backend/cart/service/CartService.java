package com.estore.backend.cart.service;

import com.estore.backend.cart.entity.Cart;
import com.estore.backend.cart.entity.CartItem;
import com.estore.backend.cart.repository.CartRepository;
import com.estore.backend.catalog.entity.Product;
import com.estore.backend.catalog.repository.ProductRepository;
import org.springframework.stereotype.Service;

import java.util.Optional;

@Service
public class CartService {

    private final CartRepository cartRepository;
    private final ProductRepository productRepository; // On importe le catalogue pour lier les produits !

    public CartService(CartRepository cartRepository, ProductRepository productRepository) {
        this.cartRepository = cartRepository;
        this.productRepository = productRepository;
    }

    // 1. Récupérer un panier (ou en créer un nouveau s'il n'existe pas encore)
    public Cart getCart(Long cartId) {
        return cartRepository.findById(cartId).orElseGet(() -> {
            Cart newCart = new Cart();
            return cartRepository.save(newCart);
        });
    }

    // 2. La méthode magique : Ajouter un produit au panier
    public Cart addItemToCart(Long cartId, Long productId, int quantity) {
        Cart cart = getCart(cartId);

        // On cherche le produit dans la base de données du catalogue
        Product product = productRepository.findById(productId)
                .orElseThrow(() -> new RuntimeException("Produit introuvable"));

        // On vérifie si ce produit est déjà dans le panier
        Optional<CartItem> existingItem = cart.getItems().stream()
                .filter(item -> item.getProduct().getId().equals(productId))
                .findFirst();

        if (existingItem.isPresent()) {
            // S'il y est déjà, on additionne juste la quantité (ex: 1 montre + 1 montre = 2 montres)
            CartItem item = existingItem.get();
            item.setQuantity(item.getQuantity() + quantity);
        } else {
            // S'il n'y est pas, on crée une nouvelle ligne dans le panier
            CartItem newItem = new CartItem();
            newItem.setProduct(product);
            newItem.setQuantity(quantity);
            cart.getItems().add(newItem);
        }

        // On sauvegarde le panier mis à jour
        return cartRepository.save(cart);
    }

    // 3. Vider le panier après une commande
    public Cart clearCart(Long cartId) {
        Cart cart = getCart(cartId);
        cart.getItems().clear();
        return cartRepository.save(cart);
    }
}
