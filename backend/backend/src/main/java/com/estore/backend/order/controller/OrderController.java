package com.estore.backend.order.controller;

import com.estore.backend.order.entity.Order;
import com.estore.backend.order.service.OrderService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/orders")

public class OrderController {

    private final OrderService orderService;

    public OrderController(OrderService orderService) {
        this.orderService = orderService;
    }

    // L'URL pour VALIDER le panier et créer la commande
    // Exemple : POST http://localhost:8080/api/orders/place?userId=1&cartId=1
    @PostMapping("/place")
    public Order placeOrder(@RequestParam Long userId, @RequestParam Long cartId) {
        return orderService.placeOrder(userId, cartId);
    }

    // L'URL pour voir l'historique des achats d'un client
    // Exemple : GET http://localhost:8080/api/orders/user/1
    @GetMapping("/user/{userId}")
    public List<Order> getUserOrders(@PathVariable Long userId) {
        return orderService.getUserOrders(userId);
    }
}
