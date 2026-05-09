package com.estore.backend.order.service;

import com.estore.backend.cart.entity.Cart;
import com.estore.backend.cart.entity.CartItem;
import com.estore.backend.cart.service.CartService;
import com.estore.backend.order.entity.Order;
import com.estore.backend.order.entity.OrderItem;
import com.estore.backend.order.repository.OrderRepository;
import com.estore.backend.user.entity.User;
import com.estore.backend.user.repository.UserRepository;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class OrderService {

    private final OrderRepository orderRepository;
    private final CartService cartService; // On importe le service du panier
    private final UserRepository userRepository; // On importe le service utilisateur

    public OrderService(OrderRepository orderRepository, CartService cartService, UserRepository userRepository) {
        this.orderRepository = orderRepository;
        this.cartService = cartService;
        this.userRepository = userRepository;
    }

    // LA MÉTHODE DE VALIDATION DE COMMANDE
    public Order placeOrder(Long userId, Long cartId) {
        // 1. On vérifie que le client existe
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("Client introuvable !"));

        // 2. On récupère son panier
        Cart cart = cartService.getCart(cartId);

        if (cart.getItems().isEmpty()) {
            throw new RuntimeException("Le panier est vide, impossible de valider la commande !");
        }

        // 3. On initialise la facture (Order)
        Order order = new Order();
        order.setOrderDate(LocalDateTime.now()); // Date et heure exactes
        order.setStatus("EN_ATTENTE_DE_LIVRAISON");
        order.setUser(user);

        double total = 0;

        // 4. On transfère les articles du panier vers la commande
        for (CartItem cartItem : cart.getItems()) {
            OrderItem orderItem = new OrderItem();
            orderItem.setProduct(cartItem.getProduct());
            orderItem.setQuantity(cartItem.getQuantity());
            orderItem.setPrice(cartItem.getProduct().getPrice()); // On fige le prix au cas où il augmente demain !

            order.getItems().add(orderItem);

            // On calcule le prix total au fur et à mesure
            total += cartItem.getQuantity() * cartItem.getProduct().getPrice();
        }

        order.setTotalAmount(total);

        // 5. On sauvegarde la commande définitive dans la base de données
        Order savedOrder = orderRepository.save(order);

        // 6. On vide le panier du client pour ses prochains achats
        cartService.clearCart(cartId);

        return savedOrder;
    }

    // Méthode pour voir l'historique d'un client
    public List<Order> getUserOrders(Long userId) {
        return orderRepository.findByUserId(userId);
    }
}
