import { Injectable, signal } from '@angular/core';
import type { User } from '@supabase/supabase-js';
import { configured, requireConfig, supabase } from './supabase.client';
@Injectable({providedIn:'root'})
export class AuthService {
 private current=signal<User|null>(null);user=this.current.asReadonly();ready:Promise<void>;
 constructor(){this.ready=this.restore();if(configured)supabase.auth.onAuthStateChange((_event,session)=>this.current.set(session?.user??null));}
 private async restore(){if(!configured)return;const {data,error}=await supabase.auth.getSession();if(!error)this.current.set(data.session?.user??null);}
 async login(email:string,password:string){requireConfig();const {data,error}=await supabase.auth.signInWithPassword({email,password});if(error)throw error;this.current.set(data.user);}
 async register(name:string,email:string,password:string){requireConfig();const {data,error}=await supabase.auth.signUp({email,password,options:{data:{display_name:name.trim()},emailRedirectTo:window.location.origin+'/acceso'}});if(error)throw error;if(data.session)this.current.set(data.user);return !!data.session;}
 async logout(){requireConfig();const {error}=await supabase.auth.signOut();if(error)throw error;this.current.set(null);}
}
