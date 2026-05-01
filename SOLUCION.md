### 1. Tipo de contenido incorrecto en `/info`

**Error:**
res.writeHead(200, { "Content-Type": "application-json" })


El MIME type `application-json` no es valido. El estandar correcto es `application/json`.

**Solucion:**

res.writeHead(200, { "Content-Type": "application/json" })


### 2. Falta de `await` en lectura de archivo

**Error:**
const texto = fs.readFile(filePath, "utf-8")

`fs.readFile` devuelve una promesa. Al no usar `await`, `texto` es una promesa en lugar del contenido real del archivo.

**Solucion:**

const texto = await fs.readFile(filePath, "utf-8")

### 3. Doble serializacion innecesaria en JSON

**Error:**
res.end(JSON.stringify(texto))


Si `texto` ya es un string JSON, aplicar `JSON.stringify` lo convierte en un string escapado, lo cual no es correcto para APIs.

**Solucion:**

res.end(texto)


### 4. Codigo HTTP incorrecto para rutas no encontradas

**Error:**
res.writeHead(200, { "Content-Type": "text/plain" })
res.end("Ruta no encontrada")

Se devuelve `200 OK` cuando deberia ser `404 Not Found`.

**Solucion:**

res.writeHead(404, { "Content-Type": "text/plain" })
res.end("Ruta no encontrada")


### 5. Falta de manejo de errores

Si ocurre un error al leer el archivo, el servidor puede fallar porque no hay manejo de excepciones.

**Solucion:**

try {
  const texto = await fs.readFile(filePath, "utf-8")
  res.end(texto)
} catch (error) {
  res.writeHead(500, { "Content-Type": "text/plain" })
  res.end("Error interno del servidor")
}

### 6. Validacion incorrecta de rutas con query params

Comparar `req.url === "/ruta"` falla si hay parametros en la URL.

**Solucion:**

const url = new URL(req.url, `http://${req.headers.host}`)
if (url.pathname === "/info") {


