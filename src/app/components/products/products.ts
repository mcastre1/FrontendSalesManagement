import { Component, signal, inject} from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { Product } from '../../models/product';
import { AuthService } from '../../services/auth';
import { ProductService } from '../../services/product';

@Component({
  selector: 'app-products',
  imports: [MatCardModule],
  templateUrl: './products.html',
  styleUrl: './products.css',
})
export class Products {
  authService = inject(AuthService);
  private productService = inject(ProductService);
  products = signal<Product[]>([]);

  ngOnInit():void{
    this.loadProducts();
  }

  loadProducts() : void {
    this.productService.getProducts()
    .subscribe({
      next: (data) => {
        this.products.set(data);
      }
    });
  }
}
