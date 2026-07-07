let gastos = [
  {
    id: 1,
    descripcion: "Almuerzo",
    monto: 1500,
    categoriaId: 1,
    fecha: "2024-06-01"
  },
  {
    id: 2,
    descripcion: "Juego Steam",
    monto: 800,
    categoriaId: 3,
    fecha: "2024-06-02"
  }
]

const categorias = [
  { id: 1, nombre: "comida" },
  { id: 2, nombre: "transporte" },
  { id: 3, nombre: "ocio" },
  { id: 4, nombre: "salud" },
  { id: 5, nombre: "otro" }
]

module.exports = { gastos, categorias }