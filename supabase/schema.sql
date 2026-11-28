-- Ejecutar una sola vez en un proyecto Supabase nuevo, en SQL Editor.
begin;
create table public.books (
 id bigint generated always as identity primary key,
 title text not null, author text not null, category text not null, description text not null,
 total integer not null check(total > 0), available integer not null check(available between 0 and total), color text not null
);
create table public.loans (
 id bigint generated always as identity primary key,
 book_id bigint not null references public.books(id), user_id uuid not null references auth.users(id),
 created_at timestamptz not null default now(), returned_at timestamptz
);
create unique index loans_one_active on public.loans(user_id,book_id) where returned_at is null;
create table public.favorites (
 user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
 book_id bigint not null references public.books(id), created_at timestamptz not null default now(), primary key(user_id,book_id)
);
create table public.messages (
 id bigint generated always as identity primary key, user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
 body text not null check(char_length(btrim(body)) between 1 and 500), created_at timestamptz not null default now(),
 display_name text not null default left(coalesce(nullif(btrim(auth.jwt()->'user_metadata'->>'display_name'),''),'Estudiante'),60)
);
alter table public.books enable row level security;
alter table public.loans enable row level security;
alter table public.favorites enable row level security;
alter table public.messages enable row level security;
revoke all on public.books,public.loans,public.favorites,public.messages from anon,authenticated;
grant select on public.books to anon,authenticated;
grant select on public.loans to authenticated;
grant select,delete on public.favorites to authenticated;
grant insert(book_id) on public.favorites to authenticated;
grant select on public.messages to authenticated;
grant insert(body) on public.messages to authenticated;
grant usage,select on sequence public.messages_id_seq to authenticated;
create policy books_read on public.books for select to anon,authenticated using(true);
create policy loans_own on public.loans for select to authenticated using((select auth.uid())=user_id);
create policy favorites_read on public.favorites for select to authenticated using((select auth.uid())=user_id);
create policy favorites_add on public.favorites for insert to authenticated with check((select auth.uid())=user_id);
create policy favorites_remove on public.favorites for delete to authenticated using((select auth.uid())=user_id);
create policy messages_read on public.messages for select to authenticated using(true);
create policy messages_add on public.messages for insert to authenticated with check((select auth.uid())=user_id);
-- Ambas funciones son transacciones atómicas: cualquier error revierte todos los cambios.
create function public.reserve_book(p_book_id bigint) returns bigint language plpgsql security definer set search_path='' as $$
declare uid uuid:=auth.uid(); new_id bigint; stock integer;
begin
 if uid is null then raise exception 'Inicia sesión'; end if;
 select available into stock from public.books where id=p_book_id for update;
 if not found then raise exception 'Libro inexistente'; end if;
 if exists(select 1 from public.loans where user_id=uid and book_id=p_book_id and returned_at is null) then raise exception 'Ya tienes una reserva activa de este libro'; end if;
 if stock<=0 then raise exception 'No quedan ejemplares disponibles'; end if;
 insert into public.loans(book_id,user_id) values(p_book_id,uid) returning id into new_id;
 update public.books set available=available-1 where id=p_book_id;
 return new_id;
end; $$;
create function public.return_book(p_loan_id bigint) returns void language plpgsql security definer set search_path='' as $$
declare uid uuid:=auth.uid(); target_book bigint;
begin
 if uid is null then raise exception 'Inicia sesión'; end if;
 select book_id into target_book from public.loans where id=p_loan_id and user_id=uid;
 if not found then raise exception 'Reserva no encontrada'; end if;
 perform 1 from public.books where id=target_book for update;
 update public.loans set returned_at=now() where id=p_loan_id and user_id=uid and returned_at is null;
 if not found then raise exception 'La reserva ya fue devuelta'; end if;
 update public.books set available=available+1 where id=target_book;
end; $$;
revoke all on function public.reserve_book(bigint),public.return_book(bigint) from public,anon,authenticated;
grant execute on function public.reserve_book(bigint),public.return_book(bigint) to authenticated;
alter publication supabase_realtime add table public.messages;
insert into public.books(title,author,category,description,total,available,color) values
('Introducción a los algoritmos','Thomas H. Cormen y otros','Tecnología','Fundamentos del diseño y análisis de algoritmos y estructuras de datos.',4,4,'#386f60'),
('Código limpio','Robert C. Martin','Tecnología','Principios y prácticas para escribir software comprensible y mantenible.',3,3,'#34546c'),
('El principito','Antoine de Saint-Exupéry','Literatura','Una historia sobre la amistad, la imaginación y el valor de las pequeñas cosas.',5,5,'#8a623d'),
('Cien años de soledad','Gabriel García Márquez','Literatura','La historia de varias generaciones de la familia Buendía en Macondo.',2,2,'#7d5243'),
('Pensar rápido, pensar despacio','Daniel Kahneman','Ciencias sociales','Una exploración de las formas en que tomamos decisiones.',2,2,'#526b40'),
('La quinta disciplina','Peter Senge','Ciencias sociales','Reflexiones sobre el aprendizaje en las organizaciones y el pensamiento sistémico.',3,3,'#53627c'),
('Eloquent JavaScript','Marijn Haverbeke','Tecnología','Introducción práctica a JavaScript y a la programación moderna.',1,1,'#795263'),
('El amor en los tiempos del cólera','Gabriel García Márquez','Literatura','Una novela sobre el amor, la espera y el paso del tiempo.',4,4,'#386a69'),
('El mundo y sus demonios','Carl Sagan','Ciencia','Una invitación al pensamiento crítico y al método científico.',2,2,'#4e5974');
commit;
