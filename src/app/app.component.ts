import { Component, inject } from '@angular/core';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { AuthService } from './core/auth.service';
@Component({selector:'app-root',imports:[RouterLink,RouterLinkActive,RouterOutlet],template:`
<header class="top"><a class="brand" routerLink="/"><span class="brand-icon">B</span><span>Biblio<strong>Campus</strong><small> BIBLIOTECA UNIVERSITARIA</small></span></a>
<nav aria-label="Navegación principal"><a routerLink="/" routerLinkActive="active" [routerLinkActiveOptions]="{exact:true}">Catálogo</a>
@if(auth.user()){<a routerLink="/mi-biblioteca" routerLinkActive="active">Mi biblioteca</a><a routerLink="/chat" routerLinkActive="active">Comunidad</a><button class="outline" (click)="logout()">Cerrar sesión</button>}@else{<a class="button" routerLink="/acceso">Ingresar</a>}</nav></header>
@if(error){<p class="notice error" role="alert">{{error}}</p>}
<main class="shell"><router-outlet/></main><footer> BiblioCampus · Proyecto académico Angular <span>Aprender, compartir, crecer.</span></footer>`})
export class AppComponent { auth=inject(AuthService); router=inject(Router); error=''; async logout(){try{await this.auth.logout();await this.router.navigateByUrl('/');}catch(e){this.error=(e as Error).message;}} }
