import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ProductService } from '../../../../core/services/product.service';
import { ReviewService } from '../../../../core/services/review.service';
import { AuthService } from '../../../../core/services/auth.service';
import { Product } from '../../../../models/product.model';
import { Review } from '../../../../models/review.model';

@Component({
  selector: 'app-product-detail',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div *ngIf="loading" class="alert alert-info">Chargement des détails...</div>
    <div *ngIf="errorMessage" class="alert alert-danger">{{ errorMessage }}</div>

    <div *ngIf="product" class="row g-4 my-4">
      <div class="col-lg-5">
        <img [src]="product.imageUrl || fallbackImage" [alt]="product.name" class="img-fluid rounded shadow-sm w-100" style="object-fit: cover;">
      </div>
      <div class="col-lg-7">
        <span class="badge text-bg-light mb-2" style="font-size: 14px;">{{ product.category?.name || 'SYlux' }}</span>
        <h2 class="section-title mb-3" style="font-family: 'Georgia', serif; font-weight: bold; color: #111;">{{ product.name }}</h2>
        <p class="text-muted mb-4" style="line-height: 1.8;">{{ product.description }}</p>
        
        <h3 class="mb-4" style="color: #8b5a2b; font-weight: bold;">{{ product.price }} DH</h3>
        
        <p class="mb-3">
          <i class="fas" [ngClass]="product.available !== false ? 'fa-check-circle text-success' : 'fa-times-circle text-danger'"></i> 
          <strong> Disponibilité:</strong> {{ product.available !== false ? 'En stock' : 'Rupture de stock' }}
        </p>

        <div class="d-flex gap-3 align-items-center mb-4 mt-4">
          <input [(ngModel)]="quantity" type="number" min="1" class="form-control text-center" style="max-width: 80px; height: 50px; font-weight: bold;">
          <button class="btn btn-dark" style="height: 50px; padding: 0 40px; border-radius: 8px; font-weight: bold;" (click)="addToCart()">
            <i class="fas fa-shopping-bag me-2"></i> Ajouter au panier
          </button>
        </div>
      </div>
    </div>

    <section class="mt-5" *ngIf="product">
      <div class="d-flex justify-content-between align-items-center mb-3 border-bottom pb-2">
        <h3 class="h4 mb-0" style="font-family: 'Georgia', serif;">Avis clients</h3>
      </div>

      <div class="card border-0 shadow-sm mb-4" *ngIf="isLoggedIn()" style="border-radius: 15px; background: #fafafa;">
        <div class="card-body p-4">
          <h4 class="h6 mb-3 font-weight-bold">Laisser un avis</h4>
          <div class="row g-3">
            <div class="col-md-2">
              <select [(ngModel)]="reviewRating" class="form-select">
                <option value="5">5 Étoiles (Parfait)</option>
                <option value="4">4 Étoiles (Très bien)</option>
                <option value="3">3 Étoiles (Bien)</option>
                <option value="2">2 Étoiles (Moyen)</option>
                <option value="1">1 Étoile (Déçu)</option>
              </select>
            </div>
            <div class="col-md-8">
              <input [(ngModel)]="reviewComment" type="text" class="form-control" placeholder="Écrivez votre commentaire ici...">
            </div>
            <div class="col-md-2">
              <button class="btn btn-dark w-100" (click)="submitReview()">Publier</button>
            </div>
          </div>
        </div>
      </div>

      <div *ngIf="reviews.length === 0" class="text-center py-5 text-muted">
        <i class="far fa-comment-alt fa-3x mb-3" style="color: #ccc;"></i>
        <p class="mb-0">Aucun avis pour le moment. Soyez le premier !</p>
      </div>

      <div class="card border-0 shadow-sm mb-3" *ngFor="let review of reviews" style="border-radius: 12px;">
        <div class="card-body">
          <div class="d-flex justify-content-between align-items-center mb-2">
            <strong style="color: #111;">{{ review.authorName }}</strong>
            <span class="badge" style="background: #d4a95f;"><i class="fas fa-star text-white"></i> {{ review.rating }}/5</span>
          </div>
          <p class="my-2 text-muted">{{ review.comment }}</p>
        </div>
      </div>
    </section>
  `
})
export class ProductDetailComponent implements OnInit {
  product?: Product;
  reviews: Review[] = [];
  quantity = 1;
  reviewRating = 5;
  reviewComment = '';
  loading = false;
  errorMessage = '';
  fallbackImage = 'assets/Homme/sachomme1.jpeg';
  isLoggedIn = this.authService.isLoggedIn;

  constructor(
    private route: ActivatedRoute,
    private productService: ProductService,
    private reviewService: ReviewService,
    private authService: AuthService
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    if (!id) {
      this.errorMessage = 'Identifiant du produit invalide.';
      return;
    }

    this.loadProduct(id);
    this.loadReviews(id);
  }

  loadProduct(id: number): void {
    this.loading = true;
    this.productService.getProductById(id).subscribe({
      next: (data) => {
        if (data.category && data.category.name) {
          data.category.name = data.category.name.split(' pour ')[0];
        }
        this.product = data;
        this.loading = false;
      },
      error: () => {
        this.loading = false;
        this.errorMessage = 'Détails du produit introuvables.';
      }
    });
  }

  loadReviews(productId: number): void {
    this.reviewService.getByProduct(productId).subscribe({
      next: (data) => this.reviews = data,
      error: () => this.reviews = []
    });
  }

  // 🔴 L'AJOUT AU PANIER AVEC LE MESSAGE INFAILLIBLE
 addToCart(): void {
    if (!this.product) return;
    
    let cart = JSON.parse(localStorage.getItem('cart') || '[]');
    
    // On boucle pour ajouter la bonne quantité
    for(let i = 0; i < this.quantity; i++) {
      cart.push(this.product);
    }
    
    localStorage.setItem('cart', JSON.stringify(cart));
    window.dispatchEvent(new Event('cartUpdated'));

    // LE MESSAGE TOAST AVEC LA QUANTITE ECRITE DEDANS
    const toast = document.createElement('div');
    toast.innerHTML = `<i class="fas fa-check-circle" style="color: #4ade80; margin-right: 10px; font-size: 18px;"></i> ${this.quantity} produit(s) ajouté(s) avec succès`;
    
    Object.assign(toast.style, {
      position: 'fixed', bottom: '30px', left: '50%', transform: 'translateX(-50%) translateY(50px)',
      backgroundColor: '#111', color: '#fff', padding: '14px 28px', borderRadius: '50px',
      zIndex: '999999', fontWeight: 'bold', fontSize: '14px', boxShadow: '0 10px 30px rgba(0,0,0,0.3)',
      transition: 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)', opacity: '0', display: 'flex', alignItems: 'center'
    });

    document.body.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = '1';
      toast.style.transform = 'translateX(-50%) translateY(0)';
    }, 10);

    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateX(-50%) translateY(50px)';
      setTimeout(() => document.body.removeChild(toast), 400);
    }, 2500);
  }

  submitReview(): void {
    if (!this.product) return;
    const user = this.authService.currentUser();
    if (!user) {
      alert('Veuillez vous connecter pour laisser un avis.');
      return;
    }

    const payload: Review = {
      productId: this.product.id,
      userId: user.id,
      authorName: `${user.firstName} ${user.lastName}`,
      rating: Number(this.reviewRating),
      comment: this.reviewComment
    };

    this.reviewService.addReview(payload).subscribe({
      next: () => {
        this.reviewComment = '';
        this.reviewRating = 5;
        this.loadReviews(this.product!.id);
      },
      error: () => alert('Erreur lors de la soumission de l\'avis.')
    });
  }
}