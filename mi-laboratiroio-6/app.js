import express from "express"
import { randomUUID } from "crypto"

const app = express()
const PORT = 3000

app.use(express.json()) 

// Cada libro tiene: id, titulo, autor, genero, año, disponible, paginas
let libros = [
  {
    id: randomUUID(),
    titulo: "Cien años de soledad",
    autor: "Gabriel García Márquez",
    genero: "realismo magico",
    año: 1967,
    disponible: true,
    paginas: 471
  },
  {
    id: randomUUID(),
    titulo: "1984",
    autor: "George Orwell",
    genero: "distopia",
    año: 1949,
    disponible: true,
    paginas: 328
  },
  {
    id: randomUUID(),
    titulo: "El nombre de la rosa",
    autor: "Umberto Eco",
    genero: "misterio",
    año: 1980,
    disponible: false,
    paginas: 592
  },
  {
    id: randomUUID(),
    titulo: "Dune",
    autor: "Frank Herbert",
    genero: "ciencia ficcion",
    año: 1965,
    disponible: true,
    paginas: 688
  }
]


const CAMPOS_REQUERIDOS = ["titulo", "autor", "genero", "año", "disponible", "paginas"]

const ok = (res, data, status = 200) => res.status(status).json({ ok: true, data })

const err = (res, mensaje, status = 400) => res.status(status).json({ ok: false, error: mensaje })


app.get("/", (req, res) => {
  res.json({
    mensaje: "API de Libros — Laboratorio 4",
    endpoints: [
      "GET    /api/libros              → todos los libros (soporta ?genero=)",
      "GET    /api/libros/:id          → un libro por ID",
      "POST   /api/libros              → crear libro",
      "PUT    /api/libros/:id          → reemplazar libro completo",
      "PATCH  /api/libros/:id          → actualizar campos parciales",
      "DELETE /api/libros/:id          → eliminar libro"
    ]
  })
})

app.get("/api/libros", (req, res) => {
  const { genero } = req.query

  if (genero) {
    const filtrados = libros.filter(
      (l) => l.genero.toLowerCase() === genero.toLowerCase()
    )
    return ok(res, filtrados)
  }

  ok(res, libros)
})


app.get("/api/libros/:id", (req, res) => {
  const libro = libros.find((l) => l.id === req.params.id)
  if (!libro) return err(res, `No se encontró el libro con id: ${req.params.id}`, 404)
  ok(res, libro)
})

app.post("/api/libros", (req, res) => {
  const body = req.body

  // Validación: campos faltantes
  const faltantes = CAMPOS_REQUERIDOS.filter((campo) => body[campo] === undefined)
  if (faltantes.length > 0) {
    return err(res, `Faltan los siguientes campos obligatorios: ${faltantes.join(", ")}`, 400)
  }

  const nuevoLibro = {
    id: randomUUID(),
    titulo: body.titulo,
    autor: body.autor,
    genero: body.genero,
    año: body.año,
    disponible: body.disponible,
    paginas: body.paginas
  }

  libros.push(nuevoLibro)
  ok(res, nuevoLibro, 201) 
})


app.put("/api/libros/:id", (req, res) => {
  const index = libros.findIndex((l) => l.id === req.params.id)
  if (index === -1) return err(res, `No se encontró el libro con id: ${req.params.id}`, 404)

  const body = req.body
  const faltantes = CAMPOS_REQUERIDOS.filter((campo) => body[campo] === undefined)
  if (faltantes.length > 0) {
    return err(res, `PUT requiere todos los campos. Faltan: ${faltantes.join(", ")}`, 400)
  }

  const libroActualizado = {
    id: req.params.id, 
    titulo: body.titulo,
    autor: body.autor,
    genero: body.genero,
    año: body.año,
    disponible: body.disponible,
    paginas: body.paginas
  }

  libros[index] = libroActualizado
  ok(res, libroActualizado)
})

app.patch("/api/libros/:id", (req, res) => {
  const index = libros.findIndex((l) => l.id === req.params.id)
  if (index === -1) return err(res, `No se encontró el libro con id: ${req.params.id}`, 404)

  // Proteger el campo id: no puede ser modificado con PATCH
  const { id: _ignorado, ...cambios } = req.body

  libros[index] = { ...libros[index], ...cambios }
  ok(res, libros[index])
})

app.delete("/api/libros/:id", (req, res) => {
  const index = libros.findIndex((l) => l.id === req.params.id)
  if (index === -1) return err(res, `No se encontró el libro con id: ${req.params.id}`, 404)

  const eliminado = libros.splice(index, 1)[0]
  ok(res, { mensaje: "Libro eliminado correctamente", libro: eliminado })
})

app.use((req, res) => {
  res.status(404).json({
    error: "Ruta no encontrada",
    ruta: req.url,
    metodo: req.method,
    sugerencia: "Visita / para ver los endpoints disponibles"
  })
})

app.use((error, req, res, _next) => {
  console.error("Error interno:", error)
  res.status(500).json({ ok: false, error: "Error interno del servidor" })
})

app.listen(PORT, () => {
  console.log(`\nServidor corriendo en http://localhost:${PORT}`)
  console.log(` API de Libros lista. Visita http://localhost:${PORT}/ para ver los endpoints.\n`)
})
