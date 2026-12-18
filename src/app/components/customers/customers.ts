import { Component, inject, signal } from '@angular/core';

import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';

import { Customer } from '../../models/customer';
import { CustomerDialog } from '../../dialogs/customer-dialog/customer-dialog';

@Component({
  selector: 'app-customers',
  imports: [
    MatTableModule,
    MatButtonModule,
    MatIconModule,
    MatCardModule,
    MatDialogModule
  ],
  templateUrl: './customers.html',
  styleUrl: './customers.css'
})
export class Customers {

  private dialog = inject(MatDialog);

  customers = signal<Customer[]>([]);

  displayedColumns = [
    'name',
    'email',
    'phone',
    'actions'
  ];

  openCustomerDialog(customer?: Customer): void {

    const dialogRef = this.dialog.open(CustomerDialog, {
      width: '520px',
      maxWidth: '95vw',
      data: customer ?? null
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        console.log('Customer form submitted:', result);
      }
    });

  }
}