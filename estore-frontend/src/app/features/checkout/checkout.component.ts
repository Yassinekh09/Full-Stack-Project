import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../../core/services/auth.service';
import { ProfileService } from '../../core/services/profile.service';

@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  template: `
    <div class="checkout-page">
      <div class="checkout-container" *ngIf="cartItems.length > 0; else emptyCart">
        
        <div class="checkout-form-section">
          <h2 class="section-title">Validation de la commande</h2>
          
          <div class="payment-method-card">
            <h3><i class="fas fa-truck"></i> Mode de paiement</h3>
            <div class="cod-box">
              <input type="radio" checked disabled>
              <span>Paiement à la livraison (Cash on Delivery)</span>
            </div>
          </div>

          <form [formGroup]="form">
            <div class="shipping-card">
              <h3><i class="fas fa-map-marker-alt"></i> Adresse de livraison</h3>
              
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
                <input type="text" formControlName="address" placeholder="N° rue, quartier...">
              </div>

              <div class="input-group mt">
                <label>Pays</label>
                <input type="text" formControlName="country" placeholder="Ex: Maroc">
              </div>
            </div>
          </form>
        </div>

        <div class="checkout-summary-section">
          <div class="summary-card">
            <h3>Récapitulatif de la commande</h3>
            
            <div class="summary-items">
              <div class="item-row" *ngFor="let item of cartItems">
                <img [src]="item.imageUrl" [alt]="item.name" class="item-img">
                <div class="item-info">
                  <h4>{{ item.name }}</h4>
                  <p class="item-price">{{ item.price }} DH</p>
                </div>
              </div>
            </div>

            <div class="promo-code-section">
              <div class="promo-input-group">
                <input type="text" #promoInput 
                       placeholder="Code promo" 
                       [value]="appliedCode"
                       [disabled]="isPromoApplied"
                       (keyup.enter)="!isPromoApplied ? applyPromo(promoInput.value, promoInput) : null">
                
                <button type="button" class="apply-btn" *ngIf="!isPromoApplied" (click)="applyPromo(promoInput.value, promoInput)">
                  Appliquer
                </button>

                <button type="button" class="remove-promo-btn" *ngIf="isPromoApplied" (click)="removePromo(promoInput)">
                  Retirer
                </button>
              </div>
              <p class="promo-msg" [class.error]="promoError" *ngIf="promoMessage">{{ promoMessage }}</p>
            </div>

            <div class="summary-totals">
              <div class="total-row">
                <span>Sous-total</span>
                <span>{{ subTotal }} DH</span>
              </div>
              
              <div class="total-row discount" *ngIf="discountAmount > 0">
                <span>Remise (Code Promo)</span>
                <span>-{{ discountAmount }} DH</span>
              </div>

              <div class="total-row shipping">
                <span>Frais de livraison</span>
                <span>{{ shippingFee }} DH</span>
              </div>
              
              <div class="total-row grand-total">
                <span>Total à payer</span>
                <span>{{ grandTotal }} DH</span>
              </div>
            </div>

            <button class="confirm-btn" [disabled]="form.invalid || isProcessing" (click)="placeOrder()">
              {{ isProcessing ? 'Traitement en cours...' : 'Confirmer la commande' }}
            </button>
            <p class="secure-text"><i class="fas fa-lock"></i> Paiement 100% sécurisé à la réception</p>
          </div>
        </div>

      </div>

      <ng-template #emptyCart>
        <div class="empty-state">
          <i class="fas fa-shopping-bag"></i>
          <h2>Votre panier est vide</h2>
          <p>Vous n'avez pas encore d'articles dans votre panier pour passer à la caisse.</p>
          <button class="back-btn" routerLink="/catalog">Continuer mes achats</button>
        </div>
      </ng-template>

      <div class="success-overlay" *ngIf="showSuccess">
        <div class="success-modal">
          <div class="check-circle"><i class="fas fa-check"></i></div>
          <h2>Commande réussie !</h2>
          <p>Merci pour votre achat. Vous allez être redirigé vers l'historique de vos commandes.</p>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .checkout-page { min-height: 100vh; padding: 120px 5% 50px; background: #fffaf3; display: flex; justify-content: center; }
    .checkout-container { display: flex; gap: 40px; width: 100%; max-width: 1200px; flex-wrap: wrap; align-items: flex-start; }
    
    .section-title { font-family: 'Georgia', serif; font-size: 28px; color: #111; margin-bottom: 30px; }
    .checkout-form-section { flex: 1.5; min-width: 320px; }
    .checkout-summary-section { flex: 1; min-width: 320px; position: sticky; top: 100px; }

    .payment-method-card, .shipping-card { background: white; border-radius: 16px; padding: 30px; box-shadow: 0 8px 25px rgba(0,0,0,0.03); margin-bottom: 25px; }
    h3 { font-family: 'Georgia', serif; font-size: 18px; color: #111; margin-top: 0; margin-bottom: 20px; display: flex; align-items: center; gap: 10px; border-bottom: 1px solid #f0f0f0; padding-bottom: 15px; }
    h3 i { color: #d4a95f; }
    
    .cod-box { display: flex; align-items: center; gap: 12px; padding: 15px; border: 2px solid #d4a95f; border-radius: 12px; background: rgba(212, 169, 95, 0.05); font-weight: bold; color: #8b5a2b; }
    
    .form-row { display: flex; gap: 20px; }
    .input-group { flex: 1; display: flex; flex-direction: column; }
    .mt { margin-top: 20px; }
    label { font-size: 12px; font-weight: bold; color: #888; text-transform: uppercase; margin-bottom: 8px; letter-spacing: 0.5px; }
    input { width: 100%; padding: 14px; border: 1px solid #e0e0e0; border-radius: 10px; font-size: 14px; outline: none; transition: 0.3s; background: #fafafa; }
    input:focus { border-color: #d4a95f; background: white; }

    .summary-card { background: #111; color: white; border-radius: 20px; padding: 35px; box-shadow: 0 15px 40px rgba(0,0,0,0.15); }
    .summary-card h3 { color: white; border-bottom-color: rgba(255,255,255,0.1); margin-bottom: 25px;}
    
    .summary-items { max-height: 300px; overflow-y: auto; margin-bottom: 15px; padding-right: 10px; }
    .summary-items::-webkit-scrollbar { width: 5px; }
    .summary-items::-webkit-scrollbar-thumb { background: #444; border-radius: 5px; }
    
    .item-row { display: flex; align-items: center; gap: 15px; margin-bottom: 15px; }
    .item-img { width: 60px; height: 60px; border-radius: 8px; object-fit: cover; border: 1px solid rgba(255,255,255,0.1); }
    .item-info h4 { margin: 0 0 5px 0; font-size: 14px; font-weight: normal; color: #ccc; }
    .item-price { margin: 0; font-weight: bold; color: #d4a95f; }

    /* 🔴 STYLES POUR LE CODE PROMO DYNAMIQUE */
    .promo-code-section { margin-bottom: 20px; border-top: 1px solid rgba(255,255,255,0.1); padding-top: 20px; }
    .promo-input-group { display: flex; gap: 10px; }
    .promo-input-group input { flex: 1; padding: 12px 15px; border: 1px solid rgba(255,255,255,0.2); border-radius: 8px; background: rgba(0,0,0,0.2); color: white; outline: none; text-transform: uppercase; font-size: 13px; transition: 0.3s;}
    .promo-input-group input:focus { border-color: #d4a95f; }
    .promo-input-group input:disabled { background: rgba(255,255,255,0.05); color: #888; border-color: rgba(255,255,255,0.05); cursor: not-allowed; }
    
    .apply-btn { padding: 0 20px; background: #333; color: white; border: none; border-radius: 8px; cursor: pointer; font-weight: bold; transition: 0.3s; font-size: 13px;}
    .apply-btn:hover { background: #d4a95f; color: #111; }
    
    /* 🔴 BOUTON RETIRER ROUGE */
    .remove-promo-btn { padding: 0 20px; background: rgba(217, 48, 37, 0.1); color: #ff6b6b; border: 1px solid rgba(217, 48, 37, 0.3); border-radius: 8px; cursor: pointer; font-weight: bold; transition: 0.3s; font-size: 13px;}
    .remove-promo-btn:hover { background: #ff6b6b; color: white; }

    .promo-msg { font-size: 12px; margin-top: 10px; margin-bottom: 0; color: #4ade80; font-weight: 500;}
    .promo-msg.error { color: #f87171; }

    .summary-totals { border-top: 1px solid rgba(255,255,255,0.1); padding-top: 20px; margin-bottom: 25px; }
    .total-row { display: flex; justify-content: space-between; margin-bottom: 12px; font-size: 14px; color: #aaa; }
    .shipping { color: #d4a95f; }
    .discount { color: #4ade80; font-weight: bold; }
    .grand-total { font-size: 20px; font-weight: bold; color: white; margin-top: 15px; border-top: 1px solid rgba(255,255,255,0.1); padding-top: 15px; }

    .confirm-btn { width: 100%; padding: 18px; background: #d4a95f; color: #111; border: none; border-radius: 12px; font-weight: bold; font-size: 16px; cursor: pointer; transition: 0.3s; text-transform: uppercase; letter-spacing: 1px; }
    .confirm-btn:hover:not(:disabled) { background: white; transform: translateY(-2px); }
    .confirm-btn:disabled { background: #555; color: #888; cursor: not-allowed; transform: none; }
    .secure-text { text-align: center; color: #666; font-size: 12px; margin-top: 15px; }

    .empty-state { text-align: center; padding: 80px 20px; background: white; border-radius: 20px; width: 100%; max-width: 600px; box-shadow: 0 10px 30px rgba(0,0,0,0.03); margin: 0 auto; }
    .empty-state i { font-size: 60px; color: #d4a95f; margin-bottom: 20px; }
    .back-btn { padding: 15px 30px; background: #111; color: white; border: none; border-radius: 10px; margin-top: 20px; cursor: pointer; font-weight: bold; transition: 0.3s; }
    .back-btn:hover { background: #d4a95f; }

    .success-overlay { position: fixed; inset: 0; background: rgba(0,0,0,0.7); backdrop-filter: blur(5px); display: flex; justify-content: center; align-items: center; z-index: 2000; }
    .success-modal { background: white; padding: 50px; border-radius: 24px; text-align: center; max-width: 450px; animation: popIn 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards; }
    .check-circle { width: 80px; height: 80px; background: #e6f4ea; color: #1e8e3e; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 35px; margin: 0 auto 20px; }
    .success-modal h2 { font-family: 'Georgia', serif; margin-bottom: 10px; color: #111;}
    .success-modal p { color: #666; line-height: 1.5; }
    @keyframes popIn { 0% { transform: scale(0.8); opacity: 0; } 100% { transform: scale(1); opacity: 1; } }

    @media (max-width: 900px) { .checkout-container { flex-direction: column; } .checkout-summary-section { position: static; width: 100%; } }
  `]
})
export class CheckoutComponent implements OnInit {
  cartItems: any[] = [];
  subTotal: number = 0;
  shippingFee: number = 50; 
  grandTotal: number = 0;
  
  // VARIABLES PROMO
  discountAmount: number = 0;
  promoMessage: string = '';
  promoError: boolean = false;
  isPromoApplied: boolean = false;
  appliedCode: string = ''; // 🔴 Mémorise le code tapé
  
  isProcessing = false;
  showSuccess = false;

  form = this.fb.group({
    phone: ['', Validators.required],
    address: ['', Validators.required],
    city: ['', Validators.required],
    country: ['', Validators.required]
  });

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private profileService: ProfileService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadCart();

    const userId = this.authService.getUserId();
    if (userId) {
      this.profileService.getProfile(userId).subscribe({
        next: (data: any) => {
          if (data && data.phone) {
            this.form.patchValue(data);
          }
        }
      });
    }
  }

  loadCart() {
    this.cartItems = JSON.parse(localStorage.getItem('cart') || '[]');
    this.subTotal = this.cartItems.reduce((acc, item) => acc + item.price, 0);
    this.shippingFee = this.subTotal > 0 ? 50 : 0; 
    
    this.calculateTotal();
  }

  // 🔴 APPLIQUER LE CODE
  applyPromo(code: string, inputElement: HTMLInputElement) {
    const validCode = 'SYLUX10'; 
    const cleanCode = code.trim().toUpperCase();

    if (!cleanCode) return;

    if (cleanCode === validCode) {
      this.discountAmount = Math.round(this.subTotal * 0.10); 
      this.isPromoApplied = true;
      this.promoError = false;
      this.appliedCode = validCode;
      this.promoMessage = `Code appliqué ! (-10%)`; // Rendu plus propre
      
      this.calculateTotal();
    } else {
      this.promoError = true;
      this.promoMessage = "Code promo invalide ou expiré.";
      this.appliedCode = '';
    }
  }

  // 🔴 NOUVELLE FONCTION : RETIRER LE CODE
  removePromo(inputElement: HTMLInputElement) {
    this.discountAmount = 0;
    this.isPromoApplied = false;
    this.promoError = false;
    this.promoMessage = '';
    this.appliedCode = '';
    inputElement.value = ''; // Vide visuellement la case
    
    this.calculateTotal(); // Recalcule le prix (le total remonte !)
  }

  calculateTotal() {
    this.grandTotal = this.subTotal + this.shippingFee - this.discountAmount;
  }

  placeOrder() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.isProcessing = true;
    const userId = this.authService.getUserId();

    const newOrder = {
      id: Math.floor(Math.random() * 90000) + 10000, 
      orderDate: new Date().toISOString(),
      status: 'En attente', 
      totalAmount: this.grandTotal, 
      items: this.cartItems.map(item => ({
        productName: item.name,
        quantity: 1, 
        unitPrice: item.price
      }))
    };

    const savedOrders = JSON.parse(localStorage.getItem(`sylux_orders_${userId}`) || '[]');
    savedOrders.unshift(newOrder); 
    localStorage.setItem(`sylux_orders_${userId}`, JSON.stringify(savedOrders));

    setTimeout(() => {
      this.isProcessing = false;
      this.showSuccess = true;

      localStorage.removeItem('cart');
      window.dispatchEvent(new Event('cartUpdated'));

      setTimeout(() => {
        this.router.navigate(['/orders']);
      }, 3000);

    }, 1500); 
  }
}