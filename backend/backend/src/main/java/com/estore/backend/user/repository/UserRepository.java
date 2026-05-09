package com.estore.backend.user.repository;

import com.estore.backend.user.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface UserRepository extends JpaRepository<User, Long> {

    // Cette ligne magique va nous permettre de vérifier si un compte existe déjà
    // avec cet email, et de vérifier le mot de passe lors du login !
    Optional<User> findByEmail(String email);
}
