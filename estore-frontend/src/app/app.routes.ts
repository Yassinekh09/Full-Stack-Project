import { Routes } from '@angular/router';
import { HomeComponent } from './features/home/home.component';
import { HommeComponent } from './features/homme/homme.component';
import { FemmeComponent } from './features/femme/femme.component';
import { CategoriesComponent } from './features/categories/categories.component';
import { ProductListComponent } from './features/catalog/pages/product-list/product-list.component';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home', component: HomeComponent },
  { path: 'homme', component: HommeComponent },
  { path: 'femme', component: FemmeComponent },
  { path: 'catalog', component: ProductListComponent },
  { path: 'categories/montres', component: CategoriesComponent },
  { path: 'categories/sacs', component: CategoriesComponent },
  { path: 'categories/ceintures', component: CategoriesComponent },
  { path: 'categories/lunettes', component: CategoriesComponent },

  { 
    path: 'login', 
    loadComponent: () => import('./features/auth/pages/login/login.component').then(m => m.LoginComponent) 
  },
  { 
    path: 'register', 
    loadComponent: () => import('./features/auth/pages/register/register.component').then(m => m.RegisterComponent) 
  },

  // 🔴 NOUVELLES ROUTES
  { 
    path: 'profile', 
    loadComponent: () => import('./features/profile/pages/profile/profile.component').then(m => m.ProfileComponent) 
  },
  { 
    path: 'orders', 
    loadComponent: () => import('./features/orders/pages/orders/orders.component').then(m => m.OrdersComponent) 
  },

  { 
    path: 'checkout', 
    loadComponent: () => import('./features/checkout/checkout.component').then(m => m.CheckoutComponent) 
  },

  { path: '**', redirectTo: 'home' }
];