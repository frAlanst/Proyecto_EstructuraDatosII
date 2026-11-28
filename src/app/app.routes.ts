import { Routes } from '@angular/router';
import { CatalogComponent } from './catalog/catalog.component';
import { authGuard } from './core/auth.guard';
export const routes: Routes = [
 {path:'',component:CatalogComponent},
 {path:'acceso',loadComponent:()=>import('./account/access.component').then(m=>m.AccessComponent)},
 {path:'mi-biblioteca',canActivate:[authGuard],loadComponent:()=>import('./account/library.component').then(m=>m.LibraryComponent)},
 {path:'chat',canActivate:[authGuard],loadComponent:()=>import('./community/chat.component').then(m=>m.ChatComponent)},
 {path:'**',redirectTo:''}
];