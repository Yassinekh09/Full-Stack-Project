package com.estore.backend;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;
import org.springframework.web.servlet.config.annotation.CorsRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

@SpringBootApplication
public class BackendApplication {

	public static void main(String[] args) {
		SpringApplication.run(BackendApplication.class, args);
	}

	// 🔴 LE LAISSEZ-PASSER GLOBAL : On dit à Spring Boot d'accepter Angular
	@Bean
	public WebMvcConfigurer corsConfigurer() {
		return new WebMvcConfigurer() {
			@Override
			public void addCorsMappings(CorsRegistry registry) {
				registry.addMapping("/**") // Valable pour toutes les URL du site
						.allowedOrigins("http://localhost:4200") // Le port d'Angular
						.allowedMethods("GET", "POST", "PUT", "DELETE", "OPTIONS") // OPTIONS est crucial ici !
						.allowedHeaders("*")
						.allowCredentials(true);
			}
		};
	}
}
