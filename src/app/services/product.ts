import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Product, ProductDTO} from '../models/product';

@Injectable({
  providedIn: 'root',
})
export class ProductService {
  private apiUrl = 'https://controllerbasedsalesapi-production.up.railway.app/api/products';

  constructor(private http: HttpClient) { }

  getProducts(): Observable<Product[]> {
    return this.http.get<Product[]>(this.apiUrl);
  }

  getProduct(id: number): Observable<Product>{
    return this.http.get<Product>(`${this.apiUrl}/${id}`);
  }

  updateProduct(product: Product) : Observable<void>{
    return this.http.put<void>(`${this.apiUrl}/${product.id}`, product);
  }

  postProduct(product: ProductDTO) : Observable<void>{
    return this.http.post<void>(`${this.apiUrl}`, product);
  }

  deleteProdcut(id: number) : Observable<void>{
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
