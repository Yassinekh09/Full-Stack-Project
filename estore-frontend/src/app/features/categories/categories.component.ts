import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
// 🔴 ON IMPORTE LE SERVICE POUR PARLER AU BACKEND
import { ProductService } from '../../core/services/product.service';
import { Product } from '../../models/product.model';

@Component({
  selector: 'app-categories',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section class="page-section">
      <h1>{{ categoryTitle }}</h1>

      <div class="grid">
        <div class="card" *ngFor="let product of products">
          <img [src]="product.imageUrl" [alt]="product.name">
          <h3>{{ product.name }}</h3>
          <p>{{ product.price }} DH</p>
          
          <button class="cart-btn" (click)="addToCart(product)">Ajouter au panier</button>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .page-section { min-height: 100vh; padding: 90px 8%; text-align: center; background: radial-gradient(circle at 10% 20%, rgba(255,255,255,0.8), transparent 22%), radial-gradient(circle at 80% 25%, rgba(222,184,135,0.35), transparent 28%), radial-gradient(circle at 90% 90%, rgba(222,184,135,0.45), transparent 26%), linear-gradient(135deg, #fffaf3, #efd7b3); }
    h1 { font-size: 70px; margin-bottom: 45px; font-family: 'Cataline Script', cursive; color: #111; font-weight: 400; }
    .grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(230px, 1fr)); gap: 28px; max-width: 1250px; margin: auto; }
    .card { min-height: 360px; background: rgba(255,255,255,0.88); padding: 20px; border-radius: 18px; box-shadow: 0 18px 45px rgba(0,0,0,0.08); cursor: pointer; transition: 0.3s ease; display: flex; flex-direction: column; justify-content: space-between; align-items: center; }
    .card:hover { transform: translateY(-8px); box-shadow: 0 25px 55px rgba(0,0,0,0.13); }
    .card img { width: 100%; height: 220px; object-fit: contain; }
    .card h3 { font-size: 18px; color: #171717; margin: 12px 0 6px; font-weight: 800; text-align: center; }
    .card p { font-size: 18px; font-weight: 700; color: #9c6f35; margin: 0 0 15px 0; }
    
    /* 🔴 DESIGN DU BOUTON NOIR */
    .cart-btn { padding: 10px 20px; border-radius: 999px; border: none; background: #111; color: white; font-weight: 700; cursor: pointer; transition: 0.3s ease; width: 100%; }
    .cart-btn:hover { background: #8b5a2b; transform: translateY(-3px); }

    @media (max-width: 576px) { h1 { font-size: 55px; } .page-section { padding: 70px 6%; } }
  `]
})
export class CategoriesComponent implements OnInit {
  categoryTitle = '';
  products: Product[] = []; // On utilise le modèle Product

  constructor(
    private route: ActivatedRoute,
    private productService: ProductService // Injection du service
  ) {}

  ngOnInit() {
    // On écoute l'URL pour savoir sur quelle catégorie on a cliqué
    this.route.url.subscribe(url => {
      const categoryStr = url[1]?.path; // ex: 'sacs', 'montres'
      this.loadCategoryData(categoryStr);
    });
  }

  loadCategoryData(categoryStr: string) {
    let categoryId = '';

    // On traduit le mot de l'URL en ID de ta base de données
    if (categoryStr === 'sacs') {
      this.categoryTitle = 'Sacs';
      categoryId = '3';
    } else if (categoryStr === 'ceintures') {
      this.categoryTitle = 'Ceintures';
      categoryId = '4';
    } else if (categoryStr === 'lunettes') {
      this.categoryTitle = 'Lunettes';
      categoryId = '2';
    } else if (categoryStr === 'montres') {
      this.categoryTitle = 'Montres';
      categoryId = '1';
    }

    // On appelle le backend
    if (categoryId) {
      this.productService.getProducts('', categoryId).subscribe({
        next: (data) => {
          // 🔴 LE FILTRE MAGIQUE EST LÀ : On trie à la main !
          this.products = data.filter(product => {
            const prodCatId = product.category?.id || (product as any).categoryId;
            return prodCatId && prodCatId.toString() === categoryId.toString();
          });
        },
        error: (err) => console.error('Erreur backend:', err)
      });
    }
  }

  // 🔴 LA FONCTION MAGIQUE DU PANIER
  addToCart(product: any) {
    // 1. Sauvegarde dans le panier
    let cart = JSON.parse(localStorage.getItem('cart') || '[]');
    cart.push(product); 
    localStorage.setItem('cart', JSON.stringify(cart)); 
    window.dispatchEvent(new Event('cartUpdated')); 

    // 2. Création du Toast élégant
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