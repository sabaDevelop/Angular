import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  private baseUrl = 'https://restaurant.stepprojects.ge/api';

  constructor(private http: HttpClient) {}

  getCategories(): Observable<any> {
    return this.http.get(`${this.baseUrl}/Categories/GetAll`);
  }

  getProducts(): Observable<any> {
    return this.http.get(`${this.baseUrl}/Products/GetAll`);
  }

  getFilteredProducts(categoryId: string): Observable<any> {
    return this.http.get(`${this.baseUrl}/Products/GetFiltered?categoryId=${categoryId}`);
  }

  addToBasket(productId: number, price: number, quantity: number = 1): Observable<any> {
    return this.http.post(`${this.baseUrl}/Baskets/AddToBasket`, {
      quantity: quantity,
      price: price,
      productId: productId
    });
  }
}