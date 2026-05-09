import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink, ActivatedRoute } from '@angular/router';
import { ProductService } from '../../../../core/services/product.service';
import { Product } from '../../../../models/product.model';
import { Category } from '../../../../models/category.model';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  template: `
    <div class="container py-5">
      <div class="d-flex flex-column flex-lg-row justify-content-between align-items-lg-center mb-5 gap-3">
        <div>
          <h2 class="section-title mb-1" style="font-family: 'Georgia', serif; font-weight: bold;">Notre Catalogue</h2>
          <p class="text-muted mb-0">Découvrez tous nos produits et filtrez selon vos envies.</p>
        </div>
        
        <div class="row g-2 w-100 w-lg-auto" style="max-width: 680px;">
          <div class="col-md-6">
            <input [(ngModel)]="keyword" type="text" class="form-control" placeholder="Mot clé (ex: Cuir, Noir...)">
          </div>
          <div class="col-md-4">
            <select [(ngModel)]="categoryId" class="form-select">
              <option value="">Toutes les catégories</option>
              <option *ngFor="let category of categories" [value]="category.id">{{ category.name }}</option>
            </select>
          </div>
          <div class="col-md-2">
            <button class="btn btn-dark w-100" (click)="loadProducts()">Filtrer</button>
          </div>
        </div>
      </div>

      <div *ngIf="loading" class="alert alert-info text-center shadow-sm">Chargement de nos collections...</div>
      <div *ngIf="errorMessage" class="alert alert-danger shadow-sm">{{ errorMessage }}</div>

      <div *ngIf="!loading && products.length === 0" class="text-center py-5">
        <h3 class="h5 text-muted">Aucun produit ne correspond à votre recherche.</h3>
      </div>

      <div class="row g-4" *ngIf="products.length > 0">
        <div class="col-md-6 col-lg-3" *ngFor="let product of products">
          <div class="card h-100 border-0 shadow-sm" style="transition: transform 0.3s;" onmouseover="this.style.transform='translateY(-5px)'" onmouseout="this.style.transform='translateY(0)'">
            
            <img [src]="product.imageUrl || fallbackImage" 
                 [routerLink]="['/product', product.id]" 
                 class="card-img-top" 
                 [alt]="product.name" 
                 style="height: 250px; object-fit: cover; padding: 10px; cursor: pointer;">
            
            <div class="card-body d-flex flex-column text-center">
              <span class="badge bg-secondary mb-2 mx-auto">{{ product.category.name || 'SYlux' }}</span>
              
              <h3 class="h6 font-weight-bold" 
                  [routerLink]="['/product', product.id]" 
                  style="color: #111; cursor: pointer; text-decoration: none;">
                {{ product.name }}
              </h3>
              
              <div class="mt-2 mb-3">
                <strong style="color: #8b5a2b; font-size: 1.2rem;">{{ product.price }} DH</strong>
              </div>
              
              <div class="mt-auto">
                <button class="btn btn-dark w-100" (click)="addToCart(product)" style="border-radius: 20px;">
                  <i class="fas fa-shopping-bag me-2"></i> Ajouter au panier
                </button>
              </div>
            </div>
            
          </div>
        </div>
      </div>
    </div>
  `
})
export class ProductListComponent implements OnInit {
  products: Product[] = [];
  categories: Category[] = [];
  keyword = '';
  categoryId = '';
  loading = false;
  errorMessage = '';
  fallbackImage = 'assets/Homme/sachomme1.jpeg';

  constructor(
    private productService: ProductService,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.loadCategories();
    this.route.queryParams.subscribe(params => {
      if (params['q']) {
        this.keyword = params['q'];
      }
      this.loadProducts();
    });
  }

  loadCategories(): void {
    this.productService.getCategories().subscribe({
      next: (data) => {
        this.categories = data.map(cat => {
          cat.name = cat.name.split(' pour ')[0]; 
          return cat;
        });
      },
      error: () => this.categories = []
    });
  }

  loadProducts(): void {
    this.loading = true;
    this.errorMessage = '';

    this.productService.getProducts('', '').subscribe({
      next: (data) => {
        let resultatsFiltres = data.map(p => {
          if (p.category && p.category.name) {
            p.category.name = p.category.name.split(' pour ')[0];
          }
          return p;
        });

        if (this.categoryId && this.categoryId !== '') {
          resultatsFiltres = resultatsFiltres.filter(p => {
            const catId = p.category?.id || (p as any).categoryId;
            return catId && catId.toString() === this.categoryId.toString();
          });
        }

        if (this.keyword && this.keyword.trim() !== '') {
          const lowerKeyword = this.keyword.toLowerCase().trim();
          resultatsFiltres = resultatsFiltres.filter(p => {
            const matchName = p.name && p.name.toLowerCase().includes(lowerKeyword);
            const matchDesc = p.description && p.description.toLowerCase().includes(lowerKeyword);
            return matchName || matchDesc;
          });
        }

        this.products = resultatsFiltres;
        this.loading = false;
      },
      error: () => {
        this.loading = false;
        this.errorMessage = 'Erreur de connexion au serveur.';
      }
    });
  }

  // 🔴 L'AJOUT AU PANIER AVEC LE MESSAGE INFAILLIBLE
  addToCart(product: any) {
    let cart = JSON.parse(localStorage.getItem('cart') || '[]');
    cart.push(product); 
    localStorage.setItem('cart', JSON.stringify(cart)); 
    window.dispatchEvent(new Event('cartUpdated')); 

    // LE MESSAGE TOAST ELEGANT
    const toast = document.createElement('div');
    toast.innerHTML = '<i class="fas fa-check-circle" style="color: #4ade80; margin-right: 10px; font-size: 18px;"></i> Produit ajouté avec succès';
    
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
}
