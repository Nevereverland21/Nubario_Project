const express = require('express');
const router = express.Router();
const postController = require('../controllers/posts.controller.js');

// Página principal que muestra todos los posts
router.get('/', postController.getAllPosts);

// Ruta para mostrar el formulario de un nuevo post
router.get('/nuevo', postController.showNewPostForm);

// Ruta para procesar la creación de un nuevo post
router.post('/nuevo', postController.createNewPost);

// Ruta para mostrar un post individual por su ID
router.get('/post/:id', postController.getPostById);

module.exports = router;