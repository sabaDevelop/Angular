import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { Basket } from './pages/basket/basket';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'basket', component: Basket },
  { path: '**', redirectTo: '' }
];