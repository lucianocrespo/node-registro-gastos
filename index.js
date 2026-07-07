require('dotenv').config() // Carga las variables del archivo .env
const express = require('express')
const cors = require('cors') // Importamos cors
const morgan = require('morgan')
const data = require('./data.js')
const gastosRouter = require('./routes/gastos')
const categoriasRouter = require('./routes/categorias')
const app = express()

// Middlewares
app.use(cors()) // Habilitamos cors para que el frontend en React pueda conectarse sin bloqueos
app.use(express.json())
app.use(morgan('tiny'))

// Ruta principal
app.get('/', (request, response) => {
  response.send('<h1>API de Registro de Gastos</h1>')
})

// Ruta de información
app.get('/info', (request, response) => {
  const cantidadGastos = data.gastos.length
  const fechaHora = new Date()
  response.send(`
    <p>La API tiene registro de ${cantidadGastos} gastos.</p>
    <p>${fechaHora}</p>
  `)
})

// Conectamos los routers a sus rutas base
app.use('/api/gastos', gastosRouter)
app.use('/api/categorias', categoriasRouter)

// process.env.PORT toma el valor 3001 desde el archivo .env
const PORT = process.env.PORT || 3001
app.listen(PORT, () => {
  console.log(`Servidor corriendo en el puerto ${PORT}`)
})