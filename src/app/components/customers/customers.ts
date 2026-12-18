import { Component, inject, signal } from '@angular/core';

import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';

import { Customer } from '../../models/customer';
import { CustomerDialog } from '../../dialogs/customer-dialog/customer-dialog';
import { CustomerService } from '../../services/customer';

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
  private customerService = inject(CustomerService);

  customers = signal<Customer[]>([]);
  isLoading = signal(false);

  displayedColumns = [
    'name',
    'email',
    'phone',
    'actions'
  ];

  ngOnInit(): void {
    this.loadCustomers();
  }

  loadCustomers(): void {
    this.isLoading.set(true);

    this.customerService.getCustomers()
    .subscribe({
      next: (data) => {
        this.customers.set(data);
      }
    });
  }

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