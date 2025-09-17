const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

// Servicio para buscar todos los posts
const findAll = async () => {
    return await prisma.post.findMany({
        orderBy: { createdAt: 'desc' }
    });
};

// Servicio para buscar un post por ID
const findById = async (id) => {
    return await prisma.post.findUnique({
        where: { id: Number(id) }
    });
};

// Servicio para crear un nuevo post
const create = async (postData) => {
    return await prisma.post.create({
        data: postData
    });
};

module.exports = {
    findAll,
    findById,
    create
};