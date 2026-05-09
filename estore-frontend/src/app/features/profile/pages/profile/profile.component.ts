import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../../../../core/services/auth.service';
import { ProfileService } from '../../../../core/services/profile.service';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <div class="profile-page">
      <div class="profile-container">
        
        <div class="info-card">
          <div class="avatar">{{ userInitials }}</div>
          <h2>{{ userName }}</h2>
          <p class="email">{{ userEmail }}</p>
        </div>

        <div class="form-card">
          <h3 class="section-title">Coordonnées de Livraison</h3>
          
          <form [formGroup]="form" (ngSubmit)="submit()">
            <div class="form-row">
              <div class="input-group">
                <label>Téléphone</label>
                <input type="text" formControlName="phone" placeholder="+212...">
              </div>
              <div class="input-group">
                <label>Ville</label>
                <input type="text" formControlName="city" placeholder="Ex: Casablanca">
              </div>
            </div>

            <div class="input-group mt">
              <label>Adresse complète</label>
              <input type="text" formControlName="address" placeholder="N° rue, quartier, appartement...">
            </div>

            <div class="input-group mt">
              <label>Pays</label>
              <input type="text" formControlName="country" placeholder="Ex: Maroc">
            </div>

            <div *ngIf="message" class="alert success">{{ message }}</div>
            <div *ngIf="errorMessage" class="alert error">{{ errorMessage }}</div>

            <div class="action-buttons">
              <button type="button" class="edit-btn" *ngIf="!isEditing" (click)="enableEdit()">
                <i class="fas fa-edit"></i> Modifier mes coordonnées
              </button>

              <button type="submit" class="save-btn" *ngIf="isEditing" [disabled]="form.invalid">
                Sauvegarder le profil
              </button>
            </div>
          </form>
        </div>

      </div>
    </div>
  `,
  styles: [`
    .profile-page { min-height: 100vh; padding: 120px 8% 50px; background: #fffaf3; display: flex; justify-content: center; align-items: flex-start; }
    .profile-container { display: flex; gap: 30px; width: 100%; max-width: 1000px; flex-wrap: wrap; }
    
    .info-card { flex: 1; min-width: 280px; background: white; border-radius: 20px; padding: 40px 20px; text-align: center; box-shadow: 0 10px 30px rgba(0,0,0,0.04); display: flex; flex-direction: column; align-items: center; justify-content: center; height: fit-content; }
    .avatar { width: 90px; height: 90px; background: #111; color: #d4a95f; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 32px; font-weight: bold; font-family: 'Georgia', serif; margin-bottom: 20px; }
    .info-card h2 { margin: 0 0 5px 0; color: #111; font-family: 'Georgia', serif; font-size: 24px; }
    .email { color: #888; margin: 0; font-size: 15px; }

    .form-card { flex: 2; min-width: 300px; background: white; border-radius: 20px; padding: 40px; box-shadow: 0 10px 30px rgba(0,0,0,0.04); }
    .section-title { margin: 0 0 30px 0; color: #111; font-family: 'Georgia', serif; font-size: 22px; border-bottom: 2px solid #f5f5f5; padding-bottom: 15px; }
    
    .form-row { display: flex; gap: 20px; }
    .input-group { flex: 1; display: flex; flex-direction: column; }
    .mt { margin-top: 20px; }
    label { font-size: 13px; font-weight: bold; color: #8b5a2b; text-transform: uppercase; margin-bottom: 8px; letter-spacing: 0.5px; }
    input { width: 100%; padding: 14px; border: 1px solid #e0e0e0; border-radius: 12px; font-size: 15px; outline: none; transition: 0.3s; box-sizing: border-box; background: #fafafa; }
    input:focus { border-color: #d4a95f; background: white; box-shadow: 0 0 0 4px rgba(212, 169, 95, 0.1); }
    
    /* 🔴 LE DESIGN GRISÉ POUR LES CHAMPS BLOQUÉS */
    input:disabled { background: #f0f0f0; color: #888; cursor: not-allowed; border-color: #e8e8e8; }

    .alert { padding: 15px; border-radius: 12px; margin-top: 25px; text-align: center; font-weight: bold; font-size: 14px; }
    .success { background: #e6f4ea; color: #1e8e3e; border: 1px solid #cce8d6; }
    .error { background: #fce8e6; color: #d93025; border: 1px solid #fad2cf; }

    .action-buttons { margin-top: 30px; }
    
    .save-btn { width: 100%; padding: 16px; background: #111; color: white; border: none; border-radius: 12px; font-weight: bold; font-size: 16px; cursor: pointer; transition: 0.3s; }
    .save-btn:hover { background: #8b5a2b; transform: translateY(-2px); }
    .save-btn:disabled { background: #ccc; cursor: not-allowed; transform: none; }

    /* 🔴 LE DESIGN DU BOUTON MODIFIER */
    .edit-btn { width: 100%; padding: 16px; background: transparent; color: #111; border: 2px solid #111; border-radius: 12px; font-weight: bold; font-size: 16px; cursor: pointer; transition: 0.3s; }
    .edit-btn:hover { background: #f5f5f5; color: #8b5a2b; border-color: #8b5a2b; }

    @media (max-width: 768px) { .profile-container { flex-direction: column; } .form-row { flex-direction: column; gap: 0; } }
  `]
})
export class ProfileComponent implements OnInit {
  message = '';
  errorMessage = '';
  userName = '';
  userEmail = '';
  userInitials = 'U';

  // 🔴 Variable pour savoir si on est en train de modifier ou si c'est bloqué
  isEditing = true; 

  form = this.fb.group({
    phone: ['', Validators.required],
    address: ['', Validators.required],
    city: ['', Validators.required],
    country: ['', Validators.required]
  });

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private profileService: ProfileService
  ) {}

  ngOnInit(): void {
    const user = this.authService.currentUser();
    if (user) {
      this.userName = `${user.firstName} ${user.lastName}`;
      this.userEmail = user.email;
      this.userInitials = `${user.firstName[0]}${user.lastName[0]}`.toUpperCase();
      this.loadProfile(user.id);
    }
  }

  loadProfile(userId: number): void {
    this.profileService.getProfile(userId).subscribe({
      next: (data: any) => {
        if (data && data.phone) {
          // Si on trouve déjà des infos sauvegardées, on bloque directement les champs
          this.form.patchValue(data);
          this.form.disable();
          this.isEditing = false;
        }
      },
      error: () => this.errorMessage = 'Veuillez remplir vos coordonnées de livraison.'
    });
  }

  // 🔴 La fonction pour débloquer les champs quand on clique sur "Modifier"
  enableEdit(): void {
    this.isEditing = true;
    this.form.enable();
  }

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const userId = this.authService.getUserId();
    
    // 🔴 On utilise getRawValue() car this.form.value ignore les champs bloqués
    this.profileService.updateProfile(userId, this.form.getRawValue() as any).subscribe({
      next: () => {
        this.message = 'Profil mis à jour avec succès.';
        this.errorMessage = '';
        
        // 🔴 On bloque les champs et on change de bouton dès que c'est réussi
        this.form.disable();
        this.isEditing = false;
        
        setTimeout(() => this.message = '', 3000); // Fait disparaître le message vert après 3s
      },
      error: () => {
        this.errorMessage = 'Erreur lors de la mise à jour du profil.';
        this.message = '';
      }
    });
  }
}
