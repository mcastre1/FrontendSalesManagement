import { Component, inject } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';

import {
  MatDialogModule,
  MatDialogRef,
  MAT_DIALOG_DATA
} from '@angular/material/dialog';

import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';

import { Customer } from '../../models/customer';

@Component({
  selector: 'app-customer-dialog',
  imports: [
    ReactiveFormsModule,
    MatDialogModule,
    MatButtonModule,
    MatFormFieldModule,
    MatInputModule
  ],
  templateUrl: './customer-dialog.html',
  styleUrl: './customer-dialog.css'
})
export class CustomerDialog {

  private fb = inject(FormBuilder);

  private dialogRef = inject(
    MatDialogRef<CustomerDialog>
  );

  customer = inject<Customer | null>(MAT_DIALOG_DATA);

  isEditing = this.customer !== null;

  form = this.fb.nonNullable.group({
    firstName: [this.customer?.firstName ?? '', Validators.required],
    lastName: [this.customer?.lastName ?? '', Validators.required],
    email: [
      this.customer?.email ?? '',
      [Validators.required, Validators.email]
    ],
    phoneNumber: [this.customer?.phone ?? '', [Validators.required, Validators.pattern(/^\+?[0-9\s().-]{7,20}$/)]]
  });

  save(): void {

    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.dialogRef.close(this.form.getRawValue());

  }

}