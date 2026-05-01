# Laboratorio 4 — Node.js + Express + API REST

## Parte 1: Servidor corregido (HTTP nativo)

```bash
# Desde la carpeta laboratorio4/
node servidor-corregido.js
```

Rutas disponibles:
- `GET http://localhost:3000/`           
- `GET http://localhost:3000/info`       
- `GET http://localhost:3000/api/student`
- Cualquier otra ruta                  
---

## Parte 2: API REST con Express

```bash
# Desde la carpeta laboratorio4/api-express/
npm install
npm start
```

> **Requiere Node.js 18+** (para `crypto.randomUUID()` nativo)

---

## Endpoints de la API

### GET /api/libros
Retorna todos los libros.

```bash
curl http://localhost:3000/api/libros
```

### GET /api/libros?genero=distopia
Filtra libros por género.

```bash
curl "http://localhost:3000/api/libros?genero=distopia"
```

### GET /api/libros/:id
Retorna un libro por ID.

```bash
curl http://localhost:3000/api/libros/<id-aqui>
```

### POST /api/libros
Crea un nuevo libro (todos los campos son obligatorios).

```bash
curl -X POST http://localhost:3000/api/libros \
  -H "Content-Type: application/json" \
  -d '{
    "titulo": "El Quijote",
    "autor": "Miguel de Cervantes",
    "genero": "clasico",
    "año": 1605,
    "disponible": true,
    "paginas": 863
  }'
```

### PUT /api/libros/:id
Reemplaza un libro completo.

```bash
curl -X PUT http://localhost:3000/api/libros/<id-aqui> \
  -H "Content-Type: application/json" \
  -d '{
    "titulo": "El Quijote (edición revisada)",
    "autor": "Miguel de Cervantes",
    "genero": "clasico",
    "año": 1615,
    "disponible": false,
    "paginas": 900
  }'
```

### PATCH /api/libros/:id
Actualiza campos específicos de un libro.

```bash
curl -X PATCH http://localhost:3000/api/libros/<id-aqui> \
  -H "Content-Type: application/json" \
  -d '{ "disponible": false }'
```

### DELETE /api/libros/:id
Elimina un libro.

```bash
curl -X DELETE http://localhost:3000/api/libros/<id-aqui>
```

---

## Formato de respuestas

**Éxito:**
```json
{ "ok": true, "data": ... }
```

**Error:**
```json
{ "ok": false, "error": "mensaje descriptivo" }
```

**Ruta no encontrada:**
```json
{
  "error": "Ruta no encontrada",
  "ruta": "/ruta-que-no-existe",
  "metodo": "GET",
  "sugerencia": "Visita / para ver los endpoints disponibles"
}
```

---
