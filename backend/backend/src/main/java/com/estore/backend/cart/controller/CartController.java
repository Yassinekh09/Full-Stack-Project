package com.estore.backend.cart.controller;

import com.estore.backend.cart.entity.Cart;
import com.estore.backend.cart.service.CartService;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/cart")

public class CartController {

    private final CartService cartService;

    public CartController(CartService cartService) {
        this.cartService = cartService;
    }

    // 1. L'URL pour voir son panier : GET http://localhost:8080/api/cart/{cartId}
    @GetMapping("/{cartId}")
    public Cart getCart(@PathVariable Long cartId) {
        return cartService.getCart(cartId);
    }

    // 2. L'URL pour ajouter un produit : POST http://localhost:8080/api/cart/{cartId}/add?productId=1&quantity=2
    @PostMapping("/{cartId}/add")
    public Cart addItemToCart(
            @PathVariable Long cartId,
            @RequestParam Long productId,
            @RequestParam int quantity) {
        return cartService.addItemToCart(cartId, productId, quantity);
    }

    // 3. L'URL pour vider le panier : DELETE http://localhost:8080/api/cart/{cartId}/clear
    @DeleteMapping("/{cartId}/clear")
    public Cart clearCart(@PathVariable Long cartId) {
        return cartService.clearCart(cartId);
    }
}
