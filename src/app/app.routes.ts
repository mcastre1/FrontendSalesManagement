import { Routes } from '@angular/router';
import { Dashboard } from './components/dashboard/dashboard';
import { Customers } from './components/customers/customers';
import { Products } from './components/products/products';
import { SalesReps } from './components/sales-reps/sales-reps';
import { Sales } from './components/sales/sales';
import { Login } from './components/login/login';
import { authGuard } from './guards/auth.guard';
import { roleGuard } from './guards/role-guard';

export const routes: Routes = [{
  path: '',
  redirectTo: 'dashboard',
  pathMatch: 'full'
},
{
  path: 'login',
  component: Login
}, {
  path: 'dashboard',
  component: Dashboard,
  canActivate: [authGuard]
}, {
  path: 'products',
  component: Products,
  canActivate: [authGuard, roleGuard],
  data: {
    roles:['Admin','Viewer','SalesRep']
  }
}, {
  path: 'customers',
  component: Customers,
  canActivate: [authGuard, roleGuard],
  data: {
    roles:['Admin', 'SalesRep']
  }
}, {
  path: 'sales-reps',
  component: SalesReps,
  canActivate: [authGuard,roleGuard],
  data: {
    roles:['Admin']
  }
}, {
  path: 'sales',
  component: Sales,
  canActivate: [authGuard, roleGuard],
  data: {
    roles:['Admin', 'SalesRep']
  }
}];
