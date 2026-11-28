import { Component, inject, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Book } from '../core/models';
import { DataService } from '../core/data.service';
import { AuthService } from '../core/auth.service';
import { BookCardComponent } from './book-card.component';
import { Trie, normalize } from '../structures/trie';
import { MaxHeap } from '../structures/heap';
import { Stack } from '../structures/stack';
import { RelatedBooksComponent } from '../community/related-books.component';
@Component({selector:'app-catalog',imports:[FormsModule,BookCardComponent,RelatedBooksComponent],template:`
<section class="hero"><div><span class="eyebrow"> TU ESPACIO DE APRENDIZAJE</span><h1>Un libro puede<br>cambiar tu mundo.</h1><p>Explora nuestra colección, reserva ejemplares y comparte conocimiento con tu comunidad.</p><a class="button light" href="#catalogo">Explorar colección ↓</a></div><div class="hero-art" aria-hidden="true"><div class="spine s1">IDEAS</div><div class="spine s2">LEER</div><div class="spine s3">CREAR</div></div></section>
<section id="catalogo"><div class="section-head"><div><span class="eyebrow">COLECCIÓN DIGITAL</span><h2>Encuentra tu próxima lectura</h2></div><span class="muted">{{books.length}} títulos</span></div>
<div class="filters"><label class="grow">Buscar título, autor o palabra<input [(ngModel)]="query" placeholder="Ej. programación" (ngModelChange)="filter()"></label><label>Categoría<select [(ngModel)]="category" (ngModelChange)="filter()"><option value="">Todas</option>@for(c of categories;track c){<option [value]="c">{{c}}</option>}</select></label><label>Orden<select [(ngModel)]="sort" (ngModelChange)="filter()"><option value="title">Título A–Z</option><option value="stock">Más disponibles (Heap)</option></select></label></div>
@if(status){<p class="notice" role="status">{{status}}</p>}
@if(loading){<p>Cargando catálogo…</p>}@else{<div class="book-grid">@for(b of filtered;track b.id){<app-book-card [book]="b" (selected)="open($event)"/>}@empty{<p>No hay libros para esta búsqueda.</p>}</div>}
</section>
@if(selected;as b){<section class="detail" id="detalle"><div class="between"><span class="eyebrow">FICHA DEL LIBRO</span><div class="actions"><button class="outline" (click)="back()" [disabled]="!history.size">← Anterior</button><button class="outline" (click)="close()">Cerrar</button></div></div><h2>{{b.title}}</h2><p class="muted">{{b.author}} · {{b.category}}</p><p>{{b.description}}</p><p><strong>{{b.available}}</strong> de {{b.total}} ejemplares disponibles.</p><div class="actions"><button (click)="reserve(b)" [disabled]="busy || !b.available">Reservar ejemplar</button><button class="outline" (click)="favorite(b)" [disabled]="busy">Guardar favorito</button></div><p role="status">{{detailStatus}}</p><app-related-books [books]="books" [current]="b" (selected)="open($event)"/></section>}
`})
export class CatalogComponent implements OnInit {
 private data=inject(DataService);private auth=inject(AuthService);private router=inject(Router);
 books:Book[]=[];filtered:Book[]=[];categories:string[]=[];query='';category='';sort='title';loading=true;busy=false;status='';detailStatus='';selected:Book|null=null;history=new Stack<number>();private trie=new Trie();
 async ngOnInit(){await this.load();}
 async load(){this.loading=true;this.status='';try{this.books=await this.data.books();this.categories=[...new Set(this.books.map(b=>b.category))].sort();this.trie=new Trie();for(const b of this.books){for(const word of normalize(b.title+' '+b.author+' '+b.category).split(/\s+/))this.trie.insert(word,b.id);}if(this.selected)this.selected=this.books.find(b=>b.id===this.selected!.id)??null;this.filter();}catch(e){this.status=(e as Error).message;}finally{this.loading=false;}}
 filter(){const words=normalize(this.query).split(/\s+/).filter(Boolean);const matches=words.map(w=>this.trie.search(w));const list=this.books.filter(b=>(!this.category||b.category===this.category)&&matches.every(ids=>ids.has(b.id)));if(this.sort==='stock'){const heap=new MaxHeap<Book>(b=>b.available);list.forEach(b=>heap.push(b));this.filtered=[];while(heap.size)this.filtered.push(heap.pop()!);}else this.filtered=list.sort((a,b)=>a.title.localeCompare(b.title,'es'));}
 open(b:Book){if(this.selected&&this.selected.id!==b.id)this.history.push(this.selected.id);this.selected=b;this.detailStatus='';setTimeout(()=>document.getElementById('detalle')?.scrollIntoView({behavior:'smooth'}));}
 back(){const id=this.history.pop();this.selected=this.books.find(b=>b.id===id)??null;this.detailStatus='';}
 close(){this.selected=null;this.history.clear();this.detailStatus='';}
 async reserve(b:Book){if(!this.auth.user()){await this.router.navigateByUrl('/acceso');return;}this.busy=true;try{await this.data.reserve(b.id);this.detailStatus='Reserva registrada. Consulta Mi biblioteca.';await this.load();}catch(e){this.detailStatus=(e as Error).message;}finally{this.busy=false;}}
 async favorite(b:Book){if(!this.auth.user()){await this.router.navigateByUrl('/acceso');return;}this.busy=true;try{await this.data.addFavorite(b.id);this.detailStatus='Libro guardado en tus favoritos.';}catch(e){this.detailStatus=(e as Error).message;}finally{this.busy=false;}}
}
