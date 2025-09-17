const express = require('express');
const cors = require('cors'); // <-- Importar

const app = express();
const PORT = process.env.PORT || 3000;

// Importar el enrutador principal
const postRoutes = require('./src/routes/posts.routes.js');


app.use(cors()); // <-- Habilitar CORS
app.use(express.json()); // <-- IMPORTANTE: Para entender JSON en las peticiones POST/PUT
app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));

// Usar el enrutador
app.use('/api/posts', postRoutes);

// Iniciar el servidor
app.listen(PORT, () => {
  console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
});