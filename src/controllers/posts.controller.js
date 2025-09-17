const postService = require('../services/posts.service.js');

const getAllPosts = async (req, res) => {
    try {
        const posts = await postService.findAll();
        res.status(200).json({ success: true, data: posts });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Error al obtener los posts' });
    }
};

const getPostById = async (req, res) => {
    try {
        const post = await postService.findById(req.params.id);
        if (post) {
            res.render('post', { post }); // 'post' se refiere a post.ejs
        } else {
            res.status(404).send('Post no encontrado');
        }
    } catch (error) {
        res.status(500).send('Error al obtener el post');
    }
};

const showNewPostForm = (req, res) => {
    res.render('nuevo-post'); // 'nuevo-post' se refiere a nuevo-post.ejs
};

const createNewPost = async (req, res) => {
    try {
        const newPost = await postService.create(req.body);
        res.status(201).json({ success: true, data: newPost });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Error al crear el post' });
    }
};

module.exports = {
    getAllPosts,
    getPostById,
    showNewPostForm,
    createNewPost
};