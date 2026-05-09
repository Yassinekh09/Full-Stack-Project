import { Component, computed, OnInit, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
import { Product } from '../../../models/product.model';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <nav class="navbar-soft">
      <div class="nav-content">
        <div class="menu-icon" (click)="toggleMenu()"><i class="fas fa-bars"></i></div>
        <a class="brand" routerLink="/" (click)="goTop()">SYlux</a>

        <div class="nav-actions">
          <div class="search-container">
            <input #searchInput type="text" class="search-input" [class.active]="isSearchOpen" 
                   placeholder="Chercher un produit..." (keyup.enter)="onSearch(searchInput.value)"/>
            <i class="fas fa-search search-icon" (click)="toggleSearch()"></i>
          </div>

          <div class="cart" (click)="toggleCart()">
            <i class="fas fa-shopping-bag"></i>
            <span class="cart-badge" *ngIf="cartItems.length > 0">{{ cartItems.length }}</span>
          </div>

          <a *ngIf="!isLoggedIn()" routerLink="/login" class="cart" style="margin-left: 10px;" (click)="goTop()">
            <i class="far fa-user"></i>
          </a>

          <div class="user-dropdown-container" *ngIf="isLoggedIn()">
            <div class="cart user-icon" (click)="toggleUserMenu($event)">
              <i class="fas fa-user-circle" style="color: #8b5a2b; font-size: 1.2rem;"></i>
            </div>

            <div class="user-dropdown-menu" [class.show]="isUserMenuOpen">
              <div class="dropdown-header">
                <span class="user-name">Mon Compte</span>
              </div>
              <ul class="dropdown-list">
                <li routerLink="/profile" (click)="closeUserMenu()"><i class="fas fa-cog"></i> Paramètres</li>
                <li routerLink="/orders" (click)="closeUserMenu()"><i class="fas fa-box"></i> Mes Commandes</li>
                <div class="dropdown-divider"></div>
                <li class="logout-item" (click)="logout()"><i class="fas fa-sign-out-alt"></i> Déconnexion</li>
              </ul>
            </div>
          </div>

        </div>
      </div>
    </nav>

    <div class="cart-overlay" *ngIf="isCartOpen" (click)="toggleCart()"></div>
    <div class="cart-drawer" [class.open]="isCartOpen">
      <div class="cart-header">
        <h2>Mon Panier</h2>
        <button class="close-cart-btn" (click)="toggleCart()">✕</button>
      </div>

      <div class="cart-content">
        <p *ngIf="cartItems.length === 0" class="empty-cart">Votre panier est vide.</p>
        
        <div class="cart-item" *ngFor="let item of cartItems; let i = index">
          <img [src]="item.imageUrl" [alt]="item.name" class="cart-item-img">
          <div class="cart-item-info">
            <h4>{{ item.name }}</h4>
            <p>{{ item.price }} DH</p>
          </div>
          <button class="remove-btn" (click)="removeFromCart(i)"><i class="fas fa-trash"></i></button>
        </div>
      </div>

      <div class="cart-footer" *ngIf="cartItems.length > 0">
        <div class="cart-total">
          <span>Total:</span>
          <span>{{ cartTotal }} DH</span>
        </div>
        <button class="checkout-btn" routerLink="/checkout" (click)="toggleCart()">Commander</button>
      </div>
    </div>

    <div class="overlay" *ngIf="isMenuOpen" (click)="closeMenu()"></div>
    <div class="side-menu" [class.open]="isMenuOpen">
      <div class="close-btn" (click)="closeMenu()">✕</div>
      <div class="side-logo">SYlux</div>
      <input #sideSearch type="text" placeholder="Rechercher..." class="side-search" (keyup.enter)="onSearch(sideSearch.value)"/>
      <ul class="main-menu">
        <li routerLink="/" (click)="goTopAndClose()">Home</li>
        <li routerLink="/homme" (click)="goTopAndClose()">Homme</li>
        <li routerLink="/femme" (click)="goTopAndClose()">Femme</li>
        <li class="category-item" (click)="toggleCategories($event)">
          <div class="category-header"><span>Categories</span><span class="arrow" [class.rotate]="showCategories">▶</span></div>
          <ul class="submenu" *ngIf="showCategories">
            <li routerLink="/categories/montres" (click)="goTopAndClose()">Montres</li>
            <li routerLink="/categories/sacs" (click)="goTopAndClose()">Sacs</li>
            <li routerLink="/categories/ceintures" (click)="goTopAndClose()">Ceintures</li>
            <li routerLink="/categories/lunettes" (click)="goTopAndClose()">Lunettes</li>
          </ul>
        </li>
        <li routerLink="/catalog" (click)="goTopAndClose()">Shop</li>
      </ul>
    </div>
  `,
  styles: [`
    .main-menu { list-style: none; padding: 0; margin: 0; }
    .category-item { display: block !important; }
    .category-header { display: flex; justify-content: space-between; align-items: center; width: 100%; }
    .arrow { transition: 0.3s ease; } .arrow.rotate { transform: rotate(90deg); }
    .submenu { margin-top: 14px !important; padding-left: 18px !important; background: #fafafa; border-top: 1px solid #eee; }
    .submenu li { font-size: 14px; color: #555; font-weight: 500; padding: 14px 0; }
    .nav-actions { display: flex; align-items: center; gap: 20px; }
    
    .search-container { position: relative; display: flex; align-items: center; }
    .search-icon { cursor: pointer; font-size: 1.2rem; transition: 0.3s; }
    .search-icon:hover { color: #8b5a2b; }
    .search-input { width: 0; opacity: 0; padding: 0; border: none; border-bottom: 2px solid #111; background: transparent; outline: none; transition: all 0.4s ease; font-size: 14px; color: #111; }
    .search-input.active { width: 180px; opacity: 1; padding: 5px 10px; margin-right: 10px; }

    .cart { position: relative; cursor: pointer; }
    .cart-badge { position: absolute; top: -8px; right: -10px; background: #d9534f; color: white; font-size: 11px; font-weight: bold; width: 18px; height: 18px; display: flex; align-items: center; justify-content: center; border-radius: 50%; }

    /* 🔴 NOUVEAU CSS POUR LE MENU DÉROULANT DU PROFIL */
    .user-dropdown-container { position: relative; margin-left: 10px; display: flex; align-items: center; }
    .user-icon { transition: transform 0.3s; }
    .user-icon:hover { transform: scale(1.1); }
    
    .user-dropdown-menu { position: absolute; top: 180%; right: 0; background: #fff; width: 220px; border-radius: 16px; box-shadow: 0 15px 40px rgba(0,0,0,0.12); opacity: 0; visibility: hidden; transform: translateY(15px); transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1); z-index: 1000; border: 1px solid rgba(0,0,0,0.05); }
    .user-dropdown-menu.show { opacity: 1; visibility: visible; transform: translateY(0); }
    
    .dropdown-header { padding: 18px 20px; border-bottom: 1px solid #f0f0f0; background: #fafafa; border-radius: 16px 16px 0 0; }
    .user-name { font-weight: 800; color: #111; font-size: 15px; text-transform: uppercase; letter-spacing: 1px;}
    
    .dropdown-list { list-style: none; padding: 8px 0; margin: 0; }
    .dropdown-list li { padding: 12px 20px; color: #555; font-size: 14px; font-weight: 600; cursor: pointer; display: flex; align-items: center; gap: 14px; transition: 0.2s; }
    .dropdown-list li i { font-size: 16px; width: 20px; text-align: center; color: #a0a0a0; transition: 0.2s;}
    .dropdown-list li:hover { background: #fdfbf7; color: #8b5a2b; }
    .dropdown-list li:hover i { color: #8b5a2b; }
    
    .dropdown-divider { height: 1px; background: #f0f0f0; margin: 6px 0; }
    
    .logout-item { color: #d9534f !important; }
    .logout-item i { color: #d9534f !important; }
    .logout-item:hover { background: #fff5f5 !important; color: #c9302c !important; }

    /* DESIGN DU PANIER LATÉRAL */
    .cart-overlay { position: fixed; top: 0; left: 0; width: 100vw; height: 100vh; background: rgba(0,0,0,0.5); z-index: 1000; }
    .cart-drawer { position: fixed; top: 0; right: -400px; width: 350px; height: 100vh; background: #fff; z-index: 1001; transition: 0.4s ease-in-out; display: flex; flex-direction: column; box-shadow: -5px 0 15px rgba(0,0,0,0.1); }
    .cart-drawer.open { right: 0; }
    .cart-header { display: flex; justify-content: space-between; align-items: center; padding: 20px; border-bottom: 1px solid #eee; }
    .cart-header h2 { font-family: 'Georgia', serif; font-size: 24px; margin: 0; }
    .close-cart-btn { background: none; border: none; font-size: 20px; cursor: pointer; color: #111; }
    
    .cart-content { flex: 1; overflow-y: auto; padding: 20px; }
    .empty-cart { text-align: center; color: #888; margin-top: 50px; }
    .cart-item { display: flex; align-items: center; gap: 15px; margin-bottom: 20px; border-bottom: 1px solid #f5f5f5; padding-bottom: 15px; }
    .cart-item-img { width: 70px; height: 70px; border-radius: 8px; object-fit: cover; }
    .cart-item-info h4 { margin: 0 0 5px 0; font-size: 14px; color: #111; }
    .cart-item-info p { margin: 0; font-weight: bold; color: #8b5a2b; font-size: 14px; }
    .remove-btn { margin-left: auto; background: none; border: none; color: #d9534f; cursor: pointer; font-size: 16px; }

    .cart-footer { padding: 20px; border-top: 1px solid #eee; background: #fafafa; }
    .cart-total { display: flex; justify-content: space-between; font-size: 18px; font-weight: bold; margin-bottom: 15px; color: #111; }
    .checkout-btn { width: 100%; padding: 15px; background: #111; color: #fff; border: none; border-radius: 8px; font-weight: bold; cursor: pointer; transition: 0.3s; }
    .checkout-btn:hover { background: #8b5a2b; }
  `]
})
export class NavbarComponent implements OnInit {
  isMenuOpen = false;
  showCategories = false;
  isSearchOpen = false;
  isCartOpen = false;
  
  // 🔴 VARIABLE POUR LE MENU PROFIL
  isUserMenuOpen = false; 
  
  cartItems: Product[] = []; 
  cartTotal: number = 0; 

  constructor(private authService: AuthService, private router: Router) {}

  ngOnInit() {
    this.loadCart();
    window.addEventListener('storage', () => this.loadCart());
    window.addEventListener('cartUpdated', () => this.loadCart());
  }

  // 🔴 PERMET DE FERMER LE MENU PROFIL SI ON CLIQUE AILLEURS SUR L'ÉCRAN
  @HostListener('document:click', ['$event'])
  onDocumentClick(event: Event) {
    const target = event.target as HTMLElement;
    if (!target.closest('.user-dropdown-container')) {
      this.isUserMenuOpen = false;
    }
  }

  loadCart() {
    this.cartItems = JSON.parse(localStorage.getItem('cart') || '[]');
    this.cartTotal = this.cartItems.reduce((acc, item) => acc + item.price, 0);
  }

  removeFromCart(index: number) {
    this.cartItems.splice(index, 1);
    localStorage.setItem('cart', JSON.stringify(this.cartItems));
    this.loadCart();
  }

  toggleCart() { this.isCartOpen = !this.isCartOpen; }
  toggleSearch() { this.isSearchOpen = !this.isSearchOpen; }
  
  // 🔴 GESTION DU CLIC SUR L'ICÔNE UTILISATEUR
  toggleUserMenu(event: Event) { 
    event.stopPropagation(); // Empêche HostListener de refermer instantanément
    this.isUserMenuOpen = !this.isUserMenuOpen; 
  }
  
  closeUserMenu() { 
    this.isUserMenuOpen = false; 
  }

  onSearch(searchTerm: string) {
    if (searchTerm.trim()) {
      this.router.navigate(['/catalog'], { queryParams: { q: searchTerm } });
      this.isSearchOpen = false;
      this.closeMenu();
    }
  }

  toggleMenu(): void { this.isMenuOpen = !this.isMenuOpen; }
  closeMenu(): void { this.isMenuOpen = false; }
  goTop(): void { window.scrollTo(0, 0); }
  goTopAndClose(): void { this.closeMenu(); this.goTop(); }
  toggleCategories(event: Event): void { event.stopPropagation(); this.showCategories = !this.showCategories; }
  
  isLoggedIn = computed(() => !!this.authService.currentUser());
  
  // 🔴 DÉCONNEXION PARFAITE
  logout(): void { 
    this.closeUserMenu(); // On ferme le menu
    this.authService.logout(); // On nettoie la session
    this.router.navigate(['/']); // On redirige vers l'accueil
  }
}