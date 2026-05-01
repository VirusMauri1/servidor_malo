
import http from "http"
import fs from "fs/promises"
import path from "path"

const PORT = 3000

const server = http.createServer(async (req, res) => {

  // CORRECCIÓN #6
  const url = new URL(req.url, `http://${req.headers.host}`)

  if (url.pathname === "/") {
    res.writeHead(200, { "Content-Type": "text/plain" })
    res.end("Servidor activo")
    return
  }

  // CORRECCIÓN #1
  if (url.pathname === "/info") {
    res.writeHead(200, { "Content-Type": "application/json" })
    res.end(JSON.stringify({ mensaje: "Ruta de información" }))
    return
  }

  if (url.pathname === "/api/student") {
    // CORRECCIÓN #5
    try {
      const filePath = path.join(process.cwd(), "datos.json")
      // CORRECCIÓN #2
      const texto = await fs.readFile(filePath, "utf-8")
      res.writeHead(200, { "Content-Type": "application/json" })
      // CORRECCIÓN #3
      res.end(texto)
    } catch (error) {
      res.writeHead(500, { "Content-Type": "text/plain" })
      res.end("Error interno del servidor")
    }
    return
  }

  // CORRECCIÓN #4
  res.writeHead(404, { "Content-Type": "text/plain" })
  res.end("Ruta no encontrada")
})

server.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`)
})
