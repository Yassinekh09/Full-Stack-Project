package com.estore.backend.user.service;

import com.estore.backend.user.entity.User;
import com.estore.backend.user.repository.UserRepository;
import org.springframework.stereotype.Service;

import java.util.Optional;

@Service
public class UserService {

    private final UserRepository userRepository;

    public UserService(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    // 1. L'inscription (Register)
    public User registerUser(User user) {
        // On vérifie d'abord si l'email n'est pas déjà pris
        Optional<User> existingUser = userRepository.findByEmail(user.getEmail());
        if (existingUser.isPresent()) {
            throw new RuntimeException("Cet email est déjà utilisé !");
        }

        // Si tout est bon, on sauvegarde le client dans la base de données
        return userRepository.save(user);
    }

    // 2. La connexion (Login)
    public User loginUser(String email, String password) {
        // On cherche le client par son email
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("Utilisateur non trouvé !"));

        // On vérifie que le mot de passe correspond
        if (!user.getPassword().equals(password)) {
            throw new RuntimeException("Mot de passe incorrect !");
        }

        // Si c'est bon, on renvoie les infos de l'utilisateur (Salma pourra s'en servir sur Angular)
        return user;
    }
}
