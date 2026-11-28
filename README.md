# BiblioCampus | Biblioteca universitaria
Aplicativo académico en Angular para consultar libros, reservar ejemplares, guardar favoritos y participar en un chat comunitario.

| Integrante | Usuario GitHub | Rama | Aporte |
|---|---|---|---|
| Alan Victoria | `Alan-catalogo` | Angular, catálogo, Trie, Heap, pila, propuesta gráfica 
| Valeri Anchico | `valeri-cuenta` | Auth, guard, acceso a datos, biblioteca, lista enlazada 
| Anderson Jurado | anderson-comunidad` | Chat, grafo, SQL, pruebas y documentación 

- Repositorio: https://github.com/frAlanst/Proyecto_EstructuraDatosII.git
- Frontend Netlify: https://proyecto-estructuradatosii.netlify.app/
- Backend: Supabase (servicio administrado, no requiere servidor propio).
## Ejecutar en local (Windows)
 Ejecutar:
```powershell
npm install
npm test
npm start
```
Abrir http://localhost:4200. `npm install` genera `package-lock.json`; no ejecutar `npm ci` antes de tenerlo. Para validar producción ejecutar `npm run build`.

## Estructuras de datos
| Estructura | Funcionalidad | Archivo |
|---|---|---|
| Pila | Regresar a la ficha anterior (LIFO) | `stack.ts` |
| Lista enlazada | Recorrer y quitar favoritos | `linked-list.ts` |
| Trie | Buscar por prefijos sin depender de tildes | `trie.ts` |
| MaxHeap | Priorizar libros con más ejemplares | `heap.ts` |
| Grafo no dirigido | Lecturas relacionadas por categoría o autor | `graph.ts` |


PD: Usar 
correo: alan.victoria@uao.edu.co 
pass: arrozconqueso

En caso que no deje registrar debido al límite de supabase.