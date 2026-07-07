const express = require('express')
const router = express.Router()
const data = require('../data.js')

// Get /api/gastos (con filtro)
router.get('/', (request, response) => {
  const categoriaQuery = request.query.categoria
  if (categoriaQuery) {
    const categoriaEncontrada = data.categorias.find(
      c => c.nombre.toLowerCase() === categoriaQuery.toLowerCase()
    )
    if (categoriaEncontrada) {
      const gastosFiltrados = data.gastos.filter(g => g.categoriaId === categoriaEncontrada.id)
      return response.json(gastosFiltrados)
    } else {
      return response.json([])
    }
  }
  response.json(data.gastos)
})

// Get /api/gastos/resumen
router.get('/resumen', (request, response) => {
  if (data.gastos.length === 0) {
    return response.json({ totalGastado: 0, gastoMasAlto: null })
  }

  const total = data.gastos.reduce((acumulador, gasto) => acumulador + gasto.monto, 0) // Sumamos todos los montos
  
  // Buscamos el gasto con el monto mayor
  const gastoMasAlto = data.gastos.reduce((maximo, gasto) => {
    return gasto.monto > maximo.monto ? gasto : maximo
  }, data.gastos[0])

  response.json({
    totalGastado: total,
    gastoMasAlto: gastoMasAlto
  })
})

// Get /api/gastos/:id
router.get('/:id', (request, response) => {
  const id = Number(request.params.id)
  const gasto = data.gastos.find(g => g.id === id)
  if (gasto) {
    response.json(gasto)
  } else {
    response.status(404).json({ error: 'Gasto no encontrado' })
  }
})

// Delete /api/gastos/:id
router.delete('/:id', (request, response) => {
  const id = Number(request.params.id)
  const gastoExiste = data.gastos.find(g => g.id === id)
  
  if (gastoExiste) {
    data.gastos = data.gastos.filter(g => g.id !== id)
    response.status(204).end()
  } else {
    response.status(404).json({ error: 'Gasto no encontrado' })
  }
})

// Post /api/gastos
router.post('/', (request, response) => {
  const body = request.body

  if (!body.descripcion || body.monto === undefined) {
    return response.status(400).json({ error: 'Faltan datos: la descripción y el monto son obligatorios' })
  }
  if (typeof body.monto !== 'number' || body.monto <= 0) {
    return response.status(400).json({ error: 'El monto debe ser un número mayor a 0' })
  }

  let catId = body.categoriaId
  const categoriaValida = data.categorias.find(c => c.id === catId)
  if (!categoriaValida) {
    catId = 5
  }

  const fechaAsignada = body.fecha ? body.fecha : new Date().toISOString().split('T')[0]
  const maxId = data.gastos.length > 0 ? Math.max(...data.gastos.map(g => g.id)) : 0

  const nuevoGasto = {
    id: maxId + 1,
    descripcion: body.descripcion,
    monto: body.monto,
    categoriaId: catId,
    fecha: fechaAsignada
  }

  data.gastos = data.gastos.concat(nuevoGasto)
  response.json(nuevoGasto)
})

// Put /api/gastos/:id (para editar un gasto existente)
router.put('/:id', (request, response) => {
  const id = Number(request.params.id)
  const body = request.body
  
  // Buscamos la posición del gasto en el array
  const index = data.gastos.findIndex(g => g.id === id)
  
  // Si findIndex devuelve -1, significa que no lo encontró
  if (index === -1) {
    return response.status(404).json({ error: 'Gasto no encontrado' })
  }

  // Validaciones
  if (!body.descripcion || body.monto === undefined) {
    return response.status(400).json({ error: 'Faltan datos: la descripción y el monto son obligatorios' })
  }
  if (typeof body.monto !== 'number' || body.monto <= 0) {
    return response.status(400).json({ error: 'El monto debe ser un número mayor a 0' })
  }

  // Armamos el gasto actualizado conservando el ID original
  const gastoActualizado = {
    id: id,
    descripcion: body.descripcion,
    monto: body.monto,
    categoriaId: body.categoriaId || data.gastos[index].categoriaId,
    fecha: body.fecha || data.gastos[index].fecha
  }

  data.gastos[index] = gastoActualizado // Reemplazamos el viejo por el nuevo en el array
  
  response.json(gastoActualizado)
})

module.exports = router