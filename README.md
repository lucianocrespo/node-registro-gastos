API registro de gastos

Descripción:
Esta es una API REST desarrollada con Node.js y Express para gestionar una colección de gastos personales. 
Permite realizar operaciones CRUD (Crear, Leer, Actualizar y Eliminar) sobre los gastos y consultar categorías.
Los datos se almacenan en memoria mediante arrays, sin utilizar una base de datos externa. 

 Cómo ejecutar el proyecto:
1. Clonar el repositorio y abrir la terminal en la carpeta del proyecto.
2. Instalar las dependencias necesarias ejecutando el siguiente comando: npm install
3. Crear un archivo ".env" en la raíz del proyecto y definir el puerto (ej: PORT=3001).
4. Para ejecutar el servidor: "npm run dev" en la terminal. Se puede usar también "npm start", pero con "npm run dev" utiliza nodemon para reiniciar el servidor automáticamente al detectar cambios.

La API expone los siguientes endpoints:
Gastos:
. GET /api/gastos - Retorna todos los gastos. Acepta el query param ?categoria=nombre para filtrar.
. GET /api/gastos/:id - Retorna un gasto específico por su ID.
. GET /api/gastos/resumen - Retorna el monto total gastado y el gasto más alto registrado.
. POST /api/gastos - Crea un nuevo gasto (valida descripción y monto).
. DELETE /api/gastos/:id - Elimina un gasto existente por su ID.
. PUT /api/gastos/:id - Edita un gasto existente.
Categorías e Info:
. GET /api/categorias - Devuelve la lista de categorías disponibles.
. GET /info - Muestra la cantidad actual de gastos registrados y la fecha/hora del servidor.

Para el desarrollo de esta API se aplicaron los siguientes conceptos vistos en el curso:
. Creación de servidor web: Configuración inicial utilizando el framework Express.
. Definición de rutas REST: Manejo de los distintos métodos HTTP (GET, POST, PUT, DELETE) para operar sobre los recursos.
. Manejo de Requests y Responses: Extracción de datos del request (como req.body, req.params, y req.query) y envío de respuestas en formato JSON (res.json).
. Códigos de estado HTTP: Implementación de respuestas adecuadas según la situación (200 OK, 204 No Content, 400 Bad Request para validaciones fallidas, 404 Not Found).
. Uso de Middlewares: Integración de middlewares esenciales como express.json() para parsear el body de las requests, morgan para el logging en consola, y cors para permitir las peticiones desde el frontend.
. Modularización: Separación de la lógica de enrutamiento en archivos independientes usando express.Router().
. Variables de Entorno: Gestión segura del puerto de escucha del servidor utilizando dotenv.
