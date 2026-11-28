# BiblioCampus | Biblioteca universitaria
Aplicativo académico en Angular para consultar libros, reservar ejemplares, guardar favoritos y participar en un chat comunitario.

## Integrantes y enlaces (completar antes de entregar)
| Integrante | Usuario GitHub | Rama | Aporte |
|---|---|---|---|
| [Nombre 1] | [usuario] | `integrante-1-catalogo` | Angular, catálogo, Trie, Heap, pila, propuesta gráfica |
| [Nombre 2] | [usuario] | `integrante-2-cuenta` | Auth, guard, acceso a datos, biblioteca, lista enlazada |
| [Nombre 3] | [usuario] | `integrante-3-comunidad` | Chat, grafo, SQL, pruebas y documentación |

- Repositorio: [PEGAR URL REAL DEL REPOSITORIO]
- Ramas: [PEGAR URL DE CADA RAMA]
- Propuesta gráfica: [public/propuesta.html](public/propuesta.html) — después de desplegar pegar la URL pública `https://TU-SITIO.netlify.app/propuesta.html`.
- Frontend Netlify: [PEGAR URL REAL DEL SITIO]
- Backend: Supabase (servicio administrado, no requiere servidor propio).
- Documento final: [PDF](docs/Documento-final.pdf) · [Markdown](docs/Documento-final.md).

## Ejecutar en local (Windows)
1. Instalar Node.js 22 LTS (mínimo 22.12), con npm. Abrir el proyecto en VS Code, terminal PowerShell ubicada donde está `package.json`.
2. Crear un único proyecto en [Supabase](https://supabase.com/dashboard), ejecutar una sola vez `supabase/schema.sql` en SQL Editor y configurar la URL y clave pública en `src/app/core/supabase.config.ts`.
3. Authentication > URL Configuration: añadir `http://localhost:4200/acceso` a Redirect URLs y configurar Site URL. Mantener Email habilitado; si está activa la confirmación, confirmar el correo antes de iniciar sesión.
4. Ejecutar:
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

## Colaboración (sin comandos Git)
Ver [docs/Guia-de-entrega.md](docs/Guia-de-entrega.md). Usar una cuenta por integrante, crear ramas desde `main`, subir únicamente los archivos asignados y realizar tres pull requests con destino `main`. No borrar las ramas. La app se integra cuando las tres aportaciones están en main. Revisar, probar y personalizar cada módulo antes del commit; no afirmar autoría individual que no corresponda.

## Publicar
Conectar el repositorio a Netlify, rama `main`, build `npm run build`, directorio `dist/bibliocampus/browser`. `netlify.toml` contiene configuración y redirección SPA. En Supabase añadir también `https://TU-SITIO.netlify.app/acceso` a Redirect URLs y usar el dominio real como Site URL. Completar los enlaces del README.

## Validación
Las cinco estructuras cuentan con pruebas unitarias (`npm test`). Probar también registro, ingreso, rutas privadas, reserva/devolución, persistencia de favoritos y chat con dos cuentas distintas. No se incluyen credenciales reales, despliegue ni usuarios precreados. Los libros iniciales son datos ilustrativos de catálogo, no archivos de libros completos.
