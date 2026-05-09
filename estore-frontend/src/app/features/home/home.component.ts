import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
// CORRECTION 1 : Le bon chemin (deux points au lieu de trois)
import { ProductService } from '../../core/services/product.service';
import { Product } from '../../models/product.model';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section class="home-hero">
      <video autoplay muted [muted]="true" loop playsinline class="hero-video">
        <source src="assets/videos/home-video.mp4?v=2" type="video/mp4">
      </video>
      <div class="hero-overlay"></div>
      <div class="hero-content">
        <button (click)="scrollToCategories()">Shop Now</button>
      </div>
    </section>

    <section class="products" id="categories">
      <h2 *ngIf="!selectedCategory">Explorez nos collections</h2>

      <div class="grid" *ngIf="!selectedCategory">
        <div class="card" *ngFor="let category of categories" (click)="showProducts(category.id, category.name)">
          <img [src]="category.image" [alt]="category.name">
          <h3>{{ category.name }}</h3>
        </div>
      </div>

      <div *ngIf="selectedCategory">
        <button class="back-btn" (click)="goBack()">← Retour aux catégories</button>
        <h2>{{ selectedCategory }}</h2>

        <div class="grid">
          <div class="card" *ngFor="let product of products">
            <img [src]="product.imageUrl" [alt]="product.name">
            <h3>{{ product.name }}</h3>
            <p>{{ product.price }} DH</p>
            
            <button class="cart-btn" (click)="addToCart(product)">Ajouter au panier</button>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: [`
    :host { display: block; }
    .home-hero { position: relative; height: calc(100vh - 92px); min-height: 520px; overflow: hidden; display: flex; align-items: center; justify-content: center; text-align: center; }
    .hero-video { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: center 35%; z-index: 0; opacity: 1; }
    .hero-overlay { position: absolute; inset: 0; background: rgba(0, 0, 0, 0.08); pointer-events: none; z-index: 1; }
    .hero-content { position: relative; z-index: 2; color: white; padding: 25px; }
    .hero-content p { margin: 10px 0 28px; font-size: clamp(1rem, 2vw, 1.4rem); letter-spacing: 2px; color: rgba(255,255,255,0.88); }
    .hero-content button, .cart-btn, .back-btn { padding: 12px 28px; border-radius: 999px; border: none; background: #111; color: white; font-weight: 700; cursor: pointer; transition: 0.3s ease; }
    .hero-content button { background: rgba(222,184,135,0.88); color: #111; border: 1px solid rgba(255,255,255,0.55); }
    .hero-content button:hover, .cart-btn:hover, .back-btn:hover { background: #8b5a2b; color: white; transform: translateY(-3px); }
    .products { min-height: 100vh; padding: 90px 8%; background: radial-gradient(circle at 10% 20%, rgba(255,255,255,0.8), transparent 22%), radial-gradient(circle at 80% 25%, rgba(222,184,135,0.35), transparent 28%), radial-gradient(circle at 90% 90%, rgba(222,184,135,0.45), transparent 26%), linear-gradient(135deg, #fffaf3, #efd7b3); text-align: center; }
    h2 { font-family: 'Georgia', 'Times New Roman', serif; font-size: 56px; margin-bottom: 55px; color: #111; font-weight: 600; letter-spacing: 0; transform: none; font-style: normal; }
    .grid { display: flex; justify-content: center; gap: 50px; flex-wrap: wrap; }
    .card { background: transparent; border: none; box-shadow: none; padding: 0; width: auto; height: auto; display: flex; flex-direction: column; align-items: center; cursor: pointer; transition: 0.3s ease; }
    .card:hover { transform: translateY(-6px); }
    .card img { width: 260px; height: 260px; border-radius: 50%; object-fit: cover; background: white; padding: 12px; box-shadow: 0 15px 35px rgba(0,0,0,0.12); }
    .card span { display: none; }
    .card h3 { margin-top: 18px; font-size: 22px; font-weight: 700; color: #111; }
    .card p { font-size: 18px; font-weight: 700; color: #8b5a2b; margin: 5px 0 10px; display: block; }
    .back-btn { margin-bottom: 25px; }
    @media (max-width: 992px) { .card img { width: 220px; height: 220px; } }
    @media (max-width: 576px) { h2 { font-size: 42px; } .card img { width: 190px; height: 190px; } }
  `]
})
export class HomeComponent implements OnInit {
  selectedCategory: string | null = null;
  products: Product[] = []; 

  constructor(private productService: ProductService) {}

  // CORRECTION 3 : Les vrais IDs de ton phpMyAdmin !
  categories = [
    { id: '3', name: 'Sacs', image: 'assets/images/sachome.jpeg' },
    { id: '4', name: 'Ceintures', image: 'assets/images/ceinthome.jpeg' },
    { id: '2', name: 'Lunettes', image: 'assets/images/lunhome.jpeg' },
    { id: '1', name: 'Montres', image: 'assets/images/monthome.jpeg' }
  ];

  ngOnInit(): void {}

  scrollToCategories() {
    document.getElementById('categories')?.scrollIntoView({ behavior: 'smooth' });
  }

  showProducts(categoryId: string, categoryName: string) {
    this.selectedCategory = categoryName;
    this.products = [];

    this.productService.getProducts('', categoryId).subscribe({
      next: (data: Product[]) => {
        // LE FILTRE MAGIQUE : On trie les données reçues côté Frontend
        this.products = data.filter(product => {
          // On vérifie si l'ID de la catégorie du produit correspond au bouton cliqué
          const prodCatId = product.category?.id || (product as any).categoryId;
          return prodCatId && prodCatId.toString() === categoryId.toString();
        });
      },
      error: (err: any) => {
        console.error('Erreur de connexion avec le backend:', err);
      }
    });
  }

  goBack() {
    this.selectedCategory = null;
    this.products = [];
  }

  // 🔴 LA FONCTION MAGIQUE DU PANIER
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