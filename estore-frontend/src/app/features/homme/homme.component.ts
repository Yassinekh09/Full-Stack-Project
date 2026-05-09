import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
// IMPORT DU SERVICE ET DU MODÈLE
import { ProductService } from '../../core/services/product.service';
import { Product } from '../../models/product.model';

@Component({
  selector: 'app-homme',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section class="homme-hero">
      <video autoplay muted [muted]="true" loop playsinline class="hero-video">
        <source src="assets/videos/homme-video.mp4" type="video/mp4">
      </video>

      <div class="hero-overlay"></div>

      <div class="hero-content">
        <p>Collection masculine élégante</p>
      </div>
    </section>

    <section class="page-section" id="categories">
      
      <div class="grid" *ngIf="!selectedCategory">
        <div class="card" *ngFor="let item of categories" (click)="showProducts(item.id, item.name)">
          <img [src]="item.image" [alt]="item.name">
          <h3>{{ item.name }}</h3>
        </div>
      </div>

      <div *ngIf="selectedCategory">
        <button class="back-btn" (click)="goBack()">← Retour aux catégories</button>
        <h2 class="category-title">{{ selectedCategory }} Homme</h2>

        <div class="grid-products">
          <div class="product-card" *ngFor="let product of products">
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
    .homme-hero { position: relative; height: 70vh; overflow: hidden; display: flex; align-items: center; justify-content: center; text-align: center; }
    .hero-video { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; z-index: 1; }
    .hero-overlay { position: absolute; inset: 0; background: rgba(0, 0, 0, 0.38); z-index: 2; }
    .hero-content { position: relative; z-index: 3; color: white; }
    .hero-content h1 { font-family: 'Cataline Script', cursive; font-size: 95px; font-weight: 400; margin: 0; text-shadow: 0 8px 25px rgba(0,0,0,0.35); }
    .hero-content p { font-size: 22px; letter-spacing: 3px; margin-top: 12px; text-transform: uppercase; }
    
    .page-section { min-height: 100vh; padding: 90px 8%; background: radial-gradient(circle at 10% 20%, rgba(255,255,255,0.8), transparent 22%), radial-gradient(circle at 80% 25%, rgba(222,184,135,0.35), transparent 28%), radial-gradient(circle at 90% 90%, rgba(222,184,135,0.45), transparent 26%), linear-gradient(135deg, #fffaf3, #efd7b3); text-align: center; }
    
    .grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 28px; max-width: 1250px; margin: auto; }
    .card { height: 345px; background: rgba(255,255,255,0.82); border-radius: 18px; padding: 18px; box-shadow: 0 18px 45px rgba(0,0,0,0.08); display: flex; flex-direction: column; justify-content: space-between; cursor: pointer; transition: 0.3s ease; }
    .card:hover { transform: translateY(-8px); box-shadow: 0 25px 55px rgba(0,0,0,0.13); }
    .card img { width: 100%; height: 245px; object-fit: contain; }
    .card h3 { font-size: 24px; color: #171717; margin: 0; font-weight: 800; }

    /* NOUVEAUX STYLES POUR LES PRODUITS ET BOUTONS */
    .category-title { font-family: 'Georgia', serif; font-size: 48px; margin-bottom: 40px; color: #111; font-weight: bold; }
    .grid-products { display: flex; justify-content: center; gap: 40px; flex-wrap: wrap; max-width: 1300px; margin: auto; }
    .product-card { background: transparent; border: none; width: 280px; display: flex; flex-direction: column; align-items: center; transition: 0.3s ease; }
    .product-card:hover { transform: translateY(-5px); }
    .product-card img { width: 260px; height: 260px; border-radius: 50%; object-fit: cover; background: white; padding: 12px; box-shadow: 0 15px 35px rgba(0,0,0,0.12); }
    .product-card h3 { margin-top: 18px; font-size: 20px; font-weight: 700; color: #111; text-align: center; }
    .product-card p { font-size: 18px; font-weight: 700; color: #8b5a2b; margin: 5px 0 15px; }
    .cart-btn, .back-btn { padding: 12px 28px; border-radius: 999px; border: none; background: #111; color: white; font-weight: 700; cursor: pointer; transition: 0.3s ease; }
    .cart-btn:hover, .back-btn:hover { background: #8b5a2b; transform: translateY(-3px); }
    .back-btn { margin-bottom: 30px; }

    @media (max-width: 992px) { .grid { grid-template-columns: repeat(2, 1fr); } .hero-content h1 { font-size: 75px; } }
    @media (max-width: 576px) { .homme-hero { height: 55vh; } .hero-content h1 { font-size: 55px; } .hero-content p { font-size: 14px; letter-spacing: 2px; } .grid { grid-template-columns: 1fr; } }
  `]
})
export class HommeComponent implements OnInit {
  selectedCategory: string | null = null;
  products: Product[] = [];

  // ON UTILISE TES VRAIS IDs DE BASE DE DONNÉES !
  categories = [
    { id: '3', name: 'Sacs', image: 'assets/Homme/cathommesac.jpeg' },
    { id: '4', name: 'Ceintures', image: 'assets/Homme/cathommecnt.jpeg' },
    { id: '2', name: 'Lunettes', image: 'assets/Homme/cathommelun.jpeg' },
    { id: '1', name: 'Montres', image: 'assets/Homme/cathommemont.jpeg' }
  ];

  constructor(private productService: ProductService) {}

  ngOnInit(): void {}

  // L'APPEL VERS SPRING BOOT AVEC LE FILTRE "HOMME"
  showProducts(categoryId: string, categoryName: string) {
    this.selectedCategory = categoryName;
    this.products = [];

    this.productService.getProducts('', categoryId).subscribe({
      next: (data: Product[]) => {
        // LE FILTRE MAGIQUE : On garde la bonne catégorie ET uniquement le genre 'Homme'
        this.products = data.filter(product => {
          const prodCatId = product.category?.id || (product as any).categoryId;
          const isRightCategory = prodCatId && prodCatId.toString() === categoryId.toString();
          
          // LA CONDITION ABSOLUE POUR CETTE PAGE
          const isRightGender = product.gender === 'Homme';

          return isRightCategory && isRightGender;
        });
      },
      error: (err: any) => {
        console.error('Erreur backend:', err);
      }
    });
  }

  goBack() {
    this.selectedCategory = null;
    this.products = [];
  }
  // 🔴 LA FONCTION MAGIQUE DU PANIER
 addToCart(product: any) {
    // 1. Ajout au panier
    let cart = JSON.parse(localStorage.getItem('cart') || '[]');
    cart.push(product); 
    localStorage.setItem('cart', JSON.stringify(cart)); 
    window.dispatchEvent(new Event('cartUpdated')); 

    // 2. LE BEAU MESSAGE QUI APPARAÎT EN BAS ET DISPARAÎT TOUT SEUL
    const toast = document.createElement('div');
    toast.innerHTML = '<i class="fas fa-check-circle" style="color: #4ade80; margin-right: 10px; font-size: 18px;"></i> Produit ajouté avec succès';
    
    // Le design élégant (tout est géré ici, pas besoin de CSS !)
    Object.assign(toast.style, {
      position: 'fixed',
      bottom: '30px',
      left: '50%',
      transform: 'translateX(-50%) translateY(50px)',
      backgroundColor: '#111',
      color: '#fff',
      padding: '14px 28px',
      borderRadius: '50px',
      zIndex: '999999',
      fontWeight: 'bold',
      fontSize: '14px',
      boxShadow: '0 10px 30px rgba(0,0,0,0.3)',
      transition: 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
      opacity: '0',
      display: 'flex',
      alignItems: 'center'
    });

    // On l'ajoute à la page
    document.body.appendChild(toast);

    // Il monte doucement
    setTimeout(() => {
      toast.style.opacity = '1';
      toast.style.transform = 'translateX(-50%) translateY(0)';
    }, 10);

    // Il redescend et disparaît après 2.5 secondes
    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateX(-50%) translateY(50px)';
      // On nettoie proprement
      setTimeout(() => document.body.removeChild(toast), 400);
    }, 2500);
  }
}