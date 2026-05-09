import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <footer class="footer-soft">
      <div class="container">
        <div class="footer-grid">

          <div>
            <h3>SYlux</h3>
            <p>
              Boutique d’accessoires élégants pour femme et homme.
              Découvrez nos sacs, montres, ceintures et lunettes
              avec un style moderne, chic et raffiné.
            </p>
          </div>

          <div>
            <h4>Navigation</h4>
            <p><a routerLink="/">Accueil</a></p>
            <p><a routerLink="/femme">Femme</a></p>
            <p><a routerLink="/homme">Homme</a></p>
            <p><a routerLink="/cart">Panier</a></p>
          </div>

          <div>
            <h4>Compte</h4>
            <p><a routerLink="/login">Connexion</a></p>
            <p><a routerLink="/profile">Profil</a></p>
          </div>

          <div>
            <h4>Contact</h4>
            <p><a href="#">Instagram</a></p>
            <p><a href="#">Facebook</a></p>
            <p><a href="#">TikTok</a></p>
          </div>

        </div>

        <div class="footer-bottom">
          © 2026 SYlux. Tous droits réservés.
        </div>
      </div>
    </footer>
  `,
  styles: [`
    .footer-soft {
      background:
        linear-gradient(135deg, #111111 0%, #2a2119 60%, #7b5a35 100%);
      color: white;
      padding: 4rem 0 2rem;
      position: relative;
      overflow: hidden;
      margin-top: 3rem;
    }

    .footer-soft::before {
      content: "";
      position: absolute;
      width: 320px;
      height: 320px;
      background: rgba(222,184,135,.18);
      filter: blur(50px);
      border-radius: 50%;
      top: -100px;
      right: -80px;
    }

    .footer-grid {
      position: relative;
      z-index: 1;
      display: grid;
      grid-template-columns: 1.4fr 1fr 1fr 1fr;
      gap: 2rem;
    }

    .footer-soft h3,
    .footer-soft h4 {
      margin-top: 0;
      margin-bottom: 1rem;
    }

    .footer-soft h3 {
      font-size: 1.6rem;
    }

    .footer-soft p,
    .footer-soft a {
      color: rgba(255,255,255,.82);
      line-height: 1.8;
      text-decoration: none;
      transition: color .3s ease;
    }

    .footer-soft a:hover {
      color: #DEB887;
    }

    .footer-bottom {
      position: relative;
      z-index: 1;
      margin-top: 2rem;
      border-top: 1px solid rgba(255,255,255,.12);
      padding-top: 1.2rem;
      text-align: center;
      color: rgba(255,255,255,.75);
      font-size: .95rem;
    }

    @media (max-width: 992px) {
      .footer-grid {
        grid-template-columns: 1fr 1fr;
      }
    }

    @media (max-width: 768px) {
      .footer-grid {
        grid-template-columns: 1fr;
      }

      .footer-soft {
        padding: 3rem 0 1.5rem;
      }
    }
  `]
})
export class FooterComponent {}