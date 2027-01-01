import { Component, inject} from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogModule } from '@angular/material/dialog';
import { Product } from '../../models/product';

@Component({
  selector: 'app-product-dialog',
  imports: [MatDialogModule],
  templateUrl: './product-dialog.html',
  styleUrl: './product-dialog.css',
})
export class ProductDialog {
  product = inject<Product | null>(MAT_DIALOG_DATA);
  isEditing = this.product !== null;
}
