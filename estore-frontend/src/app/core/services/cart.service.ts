import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Cart } from '../../models/cart.model';

@Injectable({ providedIn: 'root' })
export class CartService {
  private readonly apiUrl = `${environment.apiUrl}/cart`;

  constructor(private http: HttpClient) {}

  getCart(userId: number): Observable<Cart> {
    return this.http.get<Cart>(`${this.apiUrl}/${userId}`);
  }

  addToCart(payload: { userId: number; productId: number; quantity: number }): Observable<Cart> {
    return this.http.post<Cart>(`${this.apiUrl}/add`, payload);
  }

  updateQuantity(payload: { cartItemId: number; quantity: number }): Observable<Cart> {
    return this.http.put<Cart>(`${this.apiUrl}/update`, payload);
  }

  removeItem(cartItemId: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/remove/${cartItemId}`);
  }
}
