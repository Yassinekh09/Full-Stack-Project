import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { OrderService } from '../../../../core/services/order.service';
import { AuthService } from '../../../../core/services/auth.service';
import { Order } from '../../../../models/order.model';

@Component({
  selector: 'app-orders',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="orders-page">
      <div class="orders-container">
        <h1 class="page-title">Mes Commandes</h1>
        
        <div *ngIf="loading" class="loading-state">
          <div class="spinner"></div>
          <p>Chargement de votre historique...</p>
        </div>

        <div *ngIf="errorMessage" class="alert error">{{ errorMessage }}</div>

        <div *ngIf="orders.length === 0 && !loading && !errorMessage" class="empty-state">
          <i class="fas fa-box-open"></i>
          <p>Vous n'avez pas encore passé de commande.</p>
          <button class="shop-now" routerLink="/catalog">Découvrir nos produits</button>
        </div>

        <div class="orders-list" *ngIf="!loading && orders.length > 0">
          <div class="order-card" *ngFor="let order of orders">
            
            <div class="order-header">
              <div class="order-info">
                <span class="order-id">Commande #{{ order.id }}</span>
                <span class="order-date">Date : {{ order.orderDate | date:'dd/MM/yyyy' }}</span>
              </div>
              <div class="order-status" [ngClass]="getStatusClass(order.status)">
                {{ order.status }}
              </div>
            </div>

            <div class="order-items">
              <div class="item-row header-row">
                <span class="col-name">Produit</span>
                <span class="col-qty">Qté</span>
                <span class="col-price">Prix U.</span>
              </div>
              
              <div class="item-row" *ngFor="let item of order.items">
                <span class="col-name item-name">{{ item.productName }}</span>
                <span class="col-qty">x{{ item.quantity }}</span>
                <span class="col-price">{{ item.unitPrice }} DH</span>
              </div>

              <div class="item-row shipping-row" *ngIf="getShippingFee(order) > 0">
                <span class="col-name item-name shipping-text">
                  <i class="fas fa-truck"></i> Frais de livraison
                </span>
                <span class="col-qty"></span>
                <span class="col-price shipping-price">{{ getShippingFee(order) }} DH</span>
              </div>
            </div>

            <div class="order-footer">
              <span class="total-label">Total :</span>
              <span class="order-total">{{ order.totalAmount }} DH</span>
            </div>
            
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .orders-page { min-height: 100vh; padding: 120px 8% 50px; background: #fffaf3; display: flex; justify-content: center; }
    .orders-container { width: 100%; max-width: 900px; }
    .page-title { font-family: 'Georgia', serif; font-size: 36px; margin-bottom: 40px; color: #111; text-align: center; }
    
    .loading-state { text-align: center; padding: 50px; color: #8b5a2b; font-weight: bold; }
    .spinner { border: 4px solid rgba(212, 169, 95, 0.3); border-top: 4px solid #d4a95f; border-radius: 50%; width: 40px; height: 40px; animation: spin 1s linear infinite; margin: 0 auto 15px; }
    @keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }
    
    .alert { padding: 15px; border-radius: 12px; margin-bottom: 25px; text-align: center; font-weight: bold; font-size: 14px; }
    .error { background: #fce8e6; color: #d93025; border: 1px solid #fad2cf; }

    .empty-state { text-align: center; padding: 60px; color: #888; background: white; border-radius: 20px; box-shadow: 0 10px 30px rgba(0,0,0,0.03); }
    .empty-state i { font-size: 50px; margin-bottom: 20px; color: #d4a95f; }
    .shop-now { padding: 14px 28px; background: #111; color: white; border: none; border-radius: 10px; margin-top: 20px; cursor: pointer; font-weight: bold; transition: 0.3s; }
    .shop-now:hover { background: #8b5a2b; transform: translateY(-2px); }

    .order-card { background: white; border-radius: 20px; padding: 30px; margin-bottom: 25px; box-shadow: 0 10px 30px rgba(0,0,0,0.04); transition: transform 0.3s; }
    .order-card:hover { transform: translateY(-5px); }
    
    .order-header { display: flex; justify-content: space-between; align-items: flex-start; border-bottom: 1px solid #f0f0f0; padding-bottom: 20px; margin-bottom: 20px; }
    .order-info { display: flex; flex-direction: column; gap: 5px; }
    .order-id { font-weight: 800; color: #111; font-size: 18px; }
    .order-date { font-size: 13px; color: #888; font-weight: 500; }
    
    .order-status { padding: 6px 14px; border-radius: 20px; font-size: 12px; font-weight: bold; text-transform: uppercase; letter-spacing: 0.5px; }
    .status-default { background: #f5f5f5; color: #555; }
    .status-success { background: #e6f4ea; color: #1e8e3e; }
    .status-warning { background: #fff4e5; color: #ff9800; }
    .status-info { background: #e8f0fe; color: #1a73e8; }

    .order-items { margin-bottom: 20px; }
    .item-row { display: flex; padding: 10px 0; border-bottom: 1px solid #fafafa; font-size: 14px; color: #555; }
    .header-row { font-weight: bold; color: #8b5a2b; text-transform: uppercase; font-size: 12px; border-bottom: 2px solid #f0f0f0; padding-bottom: 15px; margin-bottom: 5px; }
    
    /* 🔴 NOUVEAU DESIGN POUR LA LIGNE LIVRAISON */
    .shipping-row { border-top: 1px dashed #e0e0e0 !important; border-bottom: none !important; margin-top: 5px; padding-top: 15px !important; }
    .shipping-text { color: #8b5a2b !important; font-weight: 600; display: flex; align-items: center; gap: 8px; }
    .shipping-price { font-weight: 600; color: #333; }

    .col-name { flex: 3; }
    .col-qty { flex: 1; text-align: center; font-weight: 600; }
    .col-price { flex: 1; text-align: right; }
    .item-name { font-weight: 600; color: #333; }

    .order-footer { display: flex; justify-content: flex-end; align-items: center; gap: 15px; padding-top: 15px; border-top: 2px solid #f5f5f5; }
    .total-label { font-size: 14px; color: #888; font-weight: bold; text-transform: uppercase; }
    .order-total { font-weight: 800; color: #d4a95f; font-size: 22px; }

    @media (max-width: 600px) {
      .order-header { flex-direction: column; gap: 15px; }
      .col-qty { text-align: left; }
    }
  `]
})
export class OrdersComponent implements OnInit {
  orders: Order[] = [];
  loading = false;
  errorMessage = '';

  constructor(private orderService: OrderService, private authService: AuthService) {}

  ngOnInit(): void {
    this.loading = true;
    const userId = this.authService.getUserId();
    
    // 1. Récupérer les commandes locales (faites via le Checkout)
    const localOrders = JSON.parse(localStorage.getItem(`sylux_orders_${userId}`) || '[]');

    // 2. Récupérer les commandes du Backend
    this.orderService.getUserOrders(userId).subscribe({
      next: (data) => {
        this.orders = [...localOrders, ...data];
        this.loading = false;
      },
      error: () => {
        this.orders = localOrders;
        this.loading = false;
        if (this.orders.length === 0) {
          this.errorMessage = 'Impossible de charger l\'historique des commandes.';
        }
      }
    });
  }

  // 🔴 FONCTION INTELLIGENTE : Calcule les frais de livraison (Total - Prix des articles)
  getShippingFee(order: any): number {
    if (!order.items) return 0;
    
    // Additionne le prix de tous les articles de la commande
    const itemsSubtotal = order.items.reduce((acc: number, item: any) => acc + (item.unitPrice * item.quantity), 0);
    
    // Déduit la différence
    const diff = order.totalAmount - itemsSubtotal;
    
    // Si la différence est positive, c'est la livraison, sinon c'est 0.
    return diff > 0 ? diff : 0;
  }

  getStatusClass(status: string): string {
    if (!status) return 'status-default';
    const s = status.toLowerCase();
    if (s.includes('livré') || s.includes('delivered') || s.includes('completed')) return 'status-success';
    if (s.includes('attente') || s.includes('pending') || s.includes('processing')) return 'status-warning';
    if (s.includes('expédié') || s.includes('shipped')) return 'status-info';
    return 'status-default';
  }
}
