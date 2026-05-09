package com.estore.backend.order.repository;

import com.estore.backend.order.entity.Order;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface OrderRepository extends JpaRepository<Order, Long> {

    // Pour récupérer tout l'historique d'achat d'un client précis !
    List<Order> findByUserId(Long userId);
}
