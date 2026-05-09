import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

import { environment } from '../../../environments/environment';

import { Product } from '../../models/product.model';
import { Category } from '../../models/category.model';

@Injectable({
  providedIn: 'root'
})
export class ProductService {

  private readonly apiUrl = `${environment.apiUrl}`;

  constructor(private http: HttpClient) {}

  // GET ALL PRODUCTS
  getProducts(keyword = '', categoryId = ''): Observable<Product[]> {

    let params = new HttpParams();

    if (keyword) {
      params = params.set('keyword', keyword);
    }

    if (categoryId) {
      params = params.set('categoryId', categoryId);
    }

    return this.http.get<Product[]>(
      `${this.apiUrl}/products`,
      { params }
    );
  }

  // GET PRODUCT BY ID
  getProductById(id: number): Observable<Product> {
    return this.http.get<Product>(
      `${this.apiUrl}/products/${id}`
    );
  }

  // GET CATEGORIES
  getCategories(): Observable<Category[]> {
    return this.http.get<Category[]>(
      `${this.apiUrl}/categories`
    );
  }
}