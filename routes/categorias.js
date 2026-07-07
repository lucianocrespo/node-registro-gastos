const express = require('express')
const router = express.Router()
const data = require('../data.js') // Importamos todo el objeto data

router.get('/', (request, response) => {
  response.json(data.categorias)
})

module.exports = router