import { Routes } from '@angular/router';
import { Dashboard } from './components/dashboard/dashboard';
import { Customers } from './components/customers/customers';
import { Products } from './components/products/products';
import { SalesReps } from './components/sales-reps/sales-reps';
import { Sales } from './components/sales/sales';

export const routes: Routes = [{
  path: '',
  redirectTo: 'dashboard',
  pathMatch: 'full'
}, {
  path: 'dashboard',
  component: Dashboard
}, {
  path: 'products',
  component: Products
}, {
  path: 'customers',
  component: Customers
}, {
  path: 'sales-reps',
  component: SalesReps
}, {
  path: 'sales',
  component: Sales
}];
