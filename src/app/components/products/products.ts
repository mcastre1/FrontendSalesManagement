import { Component, signal, inject } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { Product } from '../../models/product';
import { AuthService } from '../../services/auth';
import { ProductService } from '../../services/product';
import { MatTableModule } from '@angular/material/table';
import { MatIconModule } from '@angular/material/icon';
import { MatAnchor } from '@angular/material/button';
import { MatDialog } from '@angular/material/dialog';
import { ProductDialog } from '../../dialogs/product-dialog/product-dialog';

@Component({
  selector: 'app-products',
  imports: [MatCardModule, MatTableModule, MatIconModule, MatAnchor],
  templateUrl: './products.html',
  styleUrl: './products.css',
})
export class Products {
  authService = inject(AuthService);
  private productService = inject(ProductService);
  products = signal<Product[]>([]);
  displayedColumns = ["name", "price", "actions"];
  dialog = inject(MatDialog);

  ngOnInit(): void {
    this.loadProducts();
  }

  loadProducts(): void {
    this.productService.getProducts()
      .subscribe({
        next: (data) => {
          this.products.set(data);
        }
      });
  }

  deleteProduct(product: Product): void {
    console.log("deleting-> " + product);
  }

  openProductDialog(product?: Product): void {
    console.log("opening-> " + product)
    const dialogRef = this.dialog.open(ProductDialog, {
      width: '520px',
      maxWidth: '95vw',
      data: product ?? null
    });
  }
}
