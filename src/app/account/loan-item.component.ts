import { Component,input,output } from '@angular/core';
import { DatePipe } from '@angular/common';
import { Loan } from '../core/models';
@Component({selector:'app-loan-item',imports:[DatePipe],template:`<article class="item"><div><h3>{{loan().books?.title || 'Libro'}}</h3><p class="muted">{{loan().created_at | date:'dd/MM/yyyy'}} · {{loan().returned_at?'Devuelto':'Reserva activa'}}</p></div>@if(!loan().returned_at){<button class="outline" [disabled]="busy()" (click)="returned.emit(loan().id)">Devolver</button>}</article>`})
export class LoanItemComponent {loan=input.required<Loan>();busy=input(false);returned=output<number>();}
