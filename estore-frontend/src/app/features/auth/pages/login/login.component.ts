import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../../core/services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],

  template: `
    <div class="login-page">

      <video autoplay muted [muted]="true" loop playsinline class="bg-video">
        <source src="assets/videos/login-video.mp4" type="video/mp4">
      </video>

      <div class="overlay"></div>

      <div class="login-box">

        <h1>SYlux</h1>
        <p class="subtitle">Connexion à votre compte</p>

        <div *ngIf="errorMessage" class="alert-custom alert-error">
          {{ errorMessage }}
        </div>

        <div *ngIf="showForgotMessage" class="alert-custom alert-success">
          <i class="fas fa-check-circle"></i> Un lien de réinitialisation a été envoyé à votre adresse email.
        </div>

        <input type="email" placeholder="Email" [(ngModel)]="email" (keyup.enter)="login()">

        <div class="password-container">
          <input
            [type]="showPassword ? 'text' : 'password'"
            placeholder="Mot de passe"
            [(ngModel)]="password"
            (keyup.enter)="login()"
          >

          <button type="button" (click)="togglePassword()">
            <i [class]="showPassword ? 'fas fa-eye-slash' : 'fas fa-eye'"></i>
          </button>
        </div>

        <div class="options">
          <label><input type="checkbox"> Se souvenir de moi</label>
          <a (click)="forgotPassword($event)" style="cursor: pointer;">Mot de passe oublié ?</a>
        </div>

        <button class="login-btn" (click)="login()" [disabled]="loading">
          {{ loading ? 'Connexion en cours...' : 'Se Connecter' }}
        </button>

        <p class="signup">
          Nouveau sur SYlux ?
          <a routerLink="/register">Créez un compte</a>
        </p>

      </div>
    </div>
  `,

  styles: [`
    .login-page{ min-height:100vh; display:flex; justify-content:center; align-items:center; position:relative; overflow:hidden; padding:20px; }
    .bg-video{ position:absolute; top:0; left:0; width:100%; height:100%; object-fit:cover; z-index:0; }
    .overlay{ position:absolute; inset:0; background:rgba(0,0,0,0.45); backdrop-filter:blur(2px); z-index:1; }
    .login-box{ position:relative; z-index:2; width:400px; background:rgba(255,255,255,0.13); border:1px solid rgba(255,255,255,0.25); backdrop-filter:blur(18px); padding:40px; border-radius:24px; box-shadow:0 15px 45px rgba(0,0,0,0.35); }
    h1{ text-align:center; font-size:52px; margin-bottom:10px; color:white; letter-spacing:2px; font-family: 'Cataline Script', cursive;}
    .subtitle{ text-align:center; color:#f1f1f1; margin-bottom:30px; }
    
    .alert-custom { padding: 12px; border-radius: 12px; margin-bottom: 20px; text-align: center; font-size: 14px; font-weight: 500; display: flex; align-items: center; justify-content: center; gap: 8px;}
    .alert-error { background: rgba(255, 77, 77, 0.2); border: 1px solid #ff4d4d; color: #ffebcc; }
    
    /* 🔴 LE NOUVEAU STYLE VERT POUR LE MESSAGE */
    .alert-success { background: rgba(74, 222, 128, 0.15); border: 1px solid #4ade80; color: #4ade80; }

    input{ width:100%; padding:14px; margin-bottom:20px; border:1px solid rgba(255,255,255,0.3); border-radius:14px; font-size:15px; box-sizing:border-box; background:rgba(255,255,255,0.15); color:white; outline:none; }
    input::placeholder{ color:#e5e5e5; }
    input:focus{ border-color:#d4a95f; }
    .password-container{ position:relative; }
    .password-container button{ position:absolute; right:10px; top:10px; border:none; background:none; cursor:pointer; font-size:18px; color:white; }
    .options{ display:flex; justify-content:space-between; align-items:center; margin-bottom:20px; font-size:14px; color:white; gap:10px; }
    .options label{ display:flex; align-items:center; gap:6px; }
    .options label input{ width:auto; margin:0; }
    .options a{ text-decoration:none; color:#d4a95f; font-weight:600; }
    .login-btn{ width:100%; padding:14px; border:none; border-radius:14px; background:#d4a95f; color:black; font-size:16px; font-weight:bold; cursor:pointer; margin-bottom:20px; transition:0.3s; }
    .login-btn:hover{ background:white; }
    .login-btn:disabled{ background: gray; cursor: not-allowed;}
    
    .signup{ text-align:center; margin-top:20px; color:white; }
    .signup a{ color:#d4a95f; text-decoration:none; font-weight:600; cursor: pointer;}
  `]
})
export class LoginComponent {
  showPassword = false;
  email = '';
  password = '';
  loading = false;
  errorMessage = '';
  showForgotMessage = false;

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  togglePassword(){
    this.showPassword = !this.showPassword;
  }

  forgotPassword(event: Event) {
    event.preventDefault(); 
    this.showForgotMessage = true; 
    setTimeout(() => this.showForgotMessage = false, 4000);
  }

  login() {
    if (!this.email || !this.password) {
      this.errorMessage = "Veuillez remplir tous les champs.";
      setTimeout(() => this.errorMessage = '', 4000); 
      return;
    }

    this.loading = true;
    this.errorMessage = '';

    this.authService.login({ email: this.email, password: this.password }).subscribe({
      next: (data) => {
        this.loading = false;
        this.router.navigate(['/']); 
      },
      error: (err) => {
        this.loading = false;
        this.errorMessage = 'Email ou mot de passe incorrect.';
        setTimeout(() => this.errorMessage = '', 4000);
      }
    });
  }
}