import { Component, inject, signal } from '@angular/core';

import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { Observable } from 'rxjs';
import { Customer } from '../../models/customer';
import { CustomerDialog } from '../../dialogs/customer-dialog/customer-dialog';
import { CustomerService } from '../../services/customer';
import { MatSnackBar } from '@angular/material/snack-bar';
import { AuthService } from '../../services/auth';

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
  private snackbar = inject(MatSnackBar);
  authService = inject(AuthService);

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

    console.log(this.customers());
  }

  openCustomerDialog(customer?: Customer): void {

    const dialogRef = this.dialog.open(CustomerDialog, {
      width: '520px',
      maxWidth: '95vw',
      data: customer ?? null
    });

    dialogRef.afterClosed().subscribe(result => {
      // If no data was passed after the dialog closed, return and do nothing.
      if (!result) {
        return;
      }

      // If the dialog was opened and we passed a customer, we call the customer service's updateCustomer method 
      // and pass in the data from the dialog
      // else we call the createCustomer method and pass in the dialog data.
      const request: Observable<Customer | void> = customer
        ? this.customerService.updateCustomer(customer.id, result)
        : this.customerService.createCustomer(result);

      request.subscribe({
        next: () => {
          this.snackbar.open(
            customer ? 'Customer updated!' : 'Customer created!',
            'Close',
            { duration: 3000 }
          );
          this.loadCustomers();
        }
      });
    });

  }

  deleteCustomer(customer: Customer): void {
    const confirmed = window.confirm(
      `Are you sure you want to delete ${customer.firstName} ${customer.lastName}?`
    );

    if (!confirmed) {
      return;
    }

    this.customerService.deleteCustomer(customer.id)
      .subscribe({
        next: () => {
          this.loadCustomers();

          this.snackbar.open(
          'Customer deleted',
          'Close',
          { duration: 3000 }
        );
        },
        error: (error) => {
          console.error('Failed to delete customer:', error);
        }
      });

  }
}