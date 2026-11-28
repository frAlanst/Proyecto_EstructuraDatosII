export interface Book {id:number; title:string; author:string; category:string; description:string; total:number; available:number; color:string}
export interface Loan {id:number; book_id:number; user_id:string; created_at:string; returned_at:string|null; books:Book|null}
export interface Message {id:number; user_id:string; body:string; created_at:string; display_name:string}
