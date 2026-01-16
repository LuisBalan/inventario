import { Routes } from '@angular/router';
import { LoginComponent } from './login/login';
import { InventoryEntryComponent } from './inventory-entry/inventory-entry';
import { MenuComponent } from './menu/menu';
import { NuevoServicioComponent } from './nuevo-servicio/nuevo-servicio';

export const routes: Routes = [
  { path: '', redirectTo: '/login', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  { path: 'menu', component: MenuComponent },
  { path: 'nueva-entrada', component: InventoryEntryComponent },
  { path: 'nuevo-servicio', component: NuevoServicioComponent }
];
