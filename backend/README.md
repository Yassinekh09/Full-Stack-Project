# E-Store Backend - Projet Module Full Stack

Ce projet constitue la partie Backend d'une application e-commerce de luxe (montres, sacs, lunettes) développée avec **Spring Boot 3**.

## 🚀 Technologies utilisées
- **Java 21**
- **Spring Boot 3.2+**
- **Spring Data JPA** (Hibernate)
- **MySQL**
- **Maven**
- **Swagger UI** (Documentation API)

## 📂 Architecture du Projet
Le code est organisé par modules fonctionnels :
- `catalog` : Gestion des produits (CRUD + Recherche).
- `cart` : Gestion du panier dynamique.
- `user` : Gestion des comptes clients (Inscription/Connexion).
- `order` : Gestion des commandes et facturation.

## 🛠️ Installation et Configuration

### 1. Base de données
1. Créer une base de données MySQL nommée `estore_db` dans phpMyAdmin.
2. Importer le fichier `.sql` fourni dans ce dossier.

### 2. Configuration Backend
Ouvrir `src/main/resources/application.properties` et vérifier tes accès MySQL :
spring.datasource.url=jdbc:mysql://localhost:3306/estore_db
spring.datasource.username=root
spring.datasource.password=

### 3. Lancer l'application
- Recharger les dépendances Maven (Bouton Refresh).
- Lancer la classe `BackendApplication.java`.

## 📖 Documentation de l'API (Swagger)
Une fois lancé, tout est testable ici :
👉 [http://localhost:8080/swagger-ui/index.html](http://localhost:8080/swagger-ui/index.html)

## 🔗 Intégration Angular
Tous les contrôleurs sont configurés avec `@CrossOrigin(origins = "*")` pour communiquer avec Angular (port 4200).