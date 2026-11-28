import { Component, input, output } from '@angular/core';
import { Book } from '../core/models';
@Component({selector:'app-book-card',template:`<article class="book"><div class="cover" [style.background]="book().color"><span>BC / {{book().category}}</span><strong>{{book().title}}</strong><small>{{book().author}}</small></div><div class="book-body"><span class="tag">{{book().category}}</span><h3>{{book().title}}</h3><p>{{book().author}}</p><div class="between"><span [class.unavailable]="!book().available" class="stock">{{book().available}} disponibles</span><button class="outline" (click)="selected.emit(book())">Ver libro</button></div></div></article>`})
export class BookCardComponent {book=input.required<Book>();selected=output<Book>();}
