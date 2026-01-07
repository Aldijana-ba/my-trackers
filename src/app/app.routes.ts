import { Routes } from '@angular/router';
import { LoginComponent } from './login/login.component';
import { PopisComponent } from './popis/popis.component'; 

export const routes: Routes = [
  { path: 'login', component: LoginComponent },
  { path: 'popis', component: PopisComponent }, 
  { path: '', redirectTo: '/login', pathMatch: 'full' }
];