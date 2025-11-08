#  Proyecto Steam (Prototipo)

Sistema web que simula una versión básica de Steam con integración MySQL + Firebase.

## Tecnologías
- Node.js / Express
- MySQL
- Firebase (Firestore y Storage)
- HTML / JavaScript (frontend)

## Estructura del proyecto
- `/routes` → rutas para MySQL y Firebase
- `/services` → lógica de conexión Firebase
- `/public` → frontend (HTML + JS)
- `/sql` → script de base de datos
- `/env` → claves privadas (no se suben)
- `/firebase_structure.md` → documentación de Firebase

## Base de datos relacional
Tablas: `Usuario`, `Juego`, `Biblioteca`  
Relaciones: un usuario puede tener muchos juegos.

## Firebase
Colección: `games`  
Subcolección: `analytics` (por usuario).

## Paginación
- SQL: usando `LIMIT` y `OFFSET`
- Firebase: usando `startAfter()` y `limit()`

## Imágenes
- MySQL almacena imágenes de usuarios.
- Firebase guarda datos de juegos (sin imagen en esta versión).

## Autores
Desarrollado por [tu nombre]
