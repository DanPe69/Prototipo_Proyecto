# Estructura de Colecciones en Firebase

Este documento describe la estructura de las colecciones en **Firebase Firestore** utilizadas por el proyecto Steam.

---

## Colección principal: `games`

Cada documento dentro de la colección `games` representa un **juego** registrado en la plataforma.

### Ejemplo de documento:
```json
{
  "title": "Elden Ring",
  "genre": "RPG",
  "releaseDate": "2022-02-25",
  "imageUrl": "https://example.com/image.jpg",
  "createdAt": "2025-11-07T00:00:00Z"
}
