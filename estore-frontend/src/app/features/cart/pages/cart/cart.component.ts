import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CartService } from '../../../../core/services/cart.service';
import { AuthService } from '../../../../core/services/auth.service';
import { OrderService } from '../../../../core/services/order.service';
import { Cart } from '../../../../models/cart.model';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <h2 class="section-title">My cart</h2>
    <div *ngIf="loading" class="alert alert-info">Loading cart...</div>
    <div *ngIf="errorMessage" class="alert alert-danger">{{ errorMessage }}</div>
    <div *ngIf="successMessage" class="alert alert-success">{{ successMessage }}</div>

    <div *ngIf="cart && cart.items.length > 0; else emptyCart">
      <div class="card border-0 shadow-sm">
        <div class="table-responsive">
          <table class="table align-middle mb-0">
            <thead class="table-light">
              <tr>
                <th>Product</th>
                <th>Price</th>
                <th>Quantity</th>
                <th>Subtotal</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              <tr *ngFor="let item of cart.items">
                <td>{{ item.product.name }}</td>
                <td>{{ item.unitPrice | currency:'USD' }}</td>
                <td style="max-width: 120px;">
                  <input type="number" min="1" [(ngModel)]="item.quantity" class="form-control">
                </td>
                <td>{{ item.quantity * item.unitPrice | currency:'USD' }}</td>
                <td class="text-end">
                  <button class="btn btn-outline-primary btn-sm me-2" (click)="updateQuantity(item.id, item.quantity)">Update</button>
                  <button class="btn btn-outline-danger btn-sm" (click)="removeItem(item.id)">Remove</button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <div class="d-flex justify-content-between align-items-center mt-4 p-4 bg-white rounded shadow-sm">
        <div>
          <h3 class="h5 mb-1">Total</h3>
          <p class="small-muted mb-0">Validate your order to transfer cart lines into billing history.</p>
        </div>
        <div class="text-end">
          <p class="h4 mb-3">{{ cart.totalAmount | currency:'USD' }}</p>
          <button class="btn btn-success" (click)="checkout()">Validate order</button>
        </div>
      </div>
    </div>

    <ng-template #emptyCart>
      <div class="empty-state">
        <h3 class="h5">Your cart is empty</h3>
        <p class="mb-0">Add products from the catalog first.</p>
      </div>
    </ng-template>
  `
})
export class CartComponent implements OnInit {
  cart?: Cart;
  loading = false;
  errorMessage = '';
  successMessage = '';

  constructor(
    private cartService: CartService,
    private authService: AuthService,
    private orderService: OrderService
  ) {}

  ngOnInit(): void {
    this.loadCart();
  }

  loadCart(): void {
    const userId = this.authService.getUserId();
    this.loading = true;
    this.cartService.getCart(userId).subscribe({
      next: (data) => {
        this.cart = data;
        this.loading = false;
      },
      error: () => {
        this.loading = false;
        this.errorMessage = 'Could not load cart.';
      }
    });
  }

  updateQuantity(cartItemId: number, quantity: number): void {
    this.cartService.updateQuantity({ cartItemId, quantity }).subscribe({
      next: (data) => {
        this.cart = data;
        this.successMessage = 'Quantity updated successfully.';
      },
      error: () => this.errorMessage = 'Failed to update quantity.'
    });
  }

  removeItem(cartItemId: number): void {
    this.cartService.removeItem(cartItemId).subscribe({
      next: () => {
        this.successMessage = 'Item removed successfully.';
        this.loadCart();
      },
      error: () => this.errorMessage = 'Failed to remove item.'
    });
  }

  checkout(): void {
    const userId = this.authService.getUserId();
    this.orderService.checkout(userId).subscribe({
      next: () => {
        this.successMessage = 'Order validated successfully.';
        this.loadCart();
      },
      error: () => this.errorMessage = 'Checkout failed. Check stock and backend order service.'
    });
  }
}
