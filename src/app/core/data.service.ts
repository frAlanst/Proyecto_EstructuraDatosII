import { Injectable } from '@angular/core';
import { supabase, requireConfig } from './supabase.client';
import { Book, Loan } from './models';
@Injectable({providedIn:'root'})
export class DataService {
 async books():Promise<Book[]>{requireConfig();const {data,error}=await supabase.from('books').select('*').order('title');if(error)throw error;return data as Book[];}
 async reserve(id:number){requireConfig();const {error}=await supabase.rpc('reserve_book',{p_book_id:id});if(error)throw error;}
 async giveBack(id:number){requireConfig();const {error}=await supabase.rpc('return_book',{p_loan_id:id});if(error)throw error;}
 async loans():Promise<Loan[]>{requireConfig();const {data,error}=await supabase.from('loans').select('*, books(*)').order('created_at',{ascending:false});if(error)throw error;return data as unknown as Loan[];}
 async favorites():Promise<Book[]>{requireConfig();const {data,error}=await supabase.from('favorites').select('books(*)').order('created_at');if(error)throw error;return (data as unknown as {books:Book|null}[]).flatMap(row=>row.books?[row.books]:[]);}
 async addFavorite(id:number){requireConfig();const {error}=await supabase.from('favorites').upsert({book_id:id},{onConflict:'user_id,book_id',ignoreDuplicates:true});if(error)throw error;}
 async removeFavorite(id:number){requireConfig();const {error}=await supabase.from('favorites').delete().eq('book_id',id);if(error)throw error;}
}
