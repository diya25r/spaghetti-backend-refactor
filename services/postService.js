const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

async function getPublishedPostsWithAuthor() {
  return prisma.post.findMany({
    where: { published: true },
    include: { author: true },
    orderBy: { createdAt: 'desc' },
  });
}

async function getPostById(id) {
  return prisma.post.findUnique({
    where: { id },
    include: { author: true },
  });
}

async function createPost({ title, content, authorId }) {
  return prisma.post.create({
    data: { title, content, authorId, published: false },
  });
}

async function publishPost(id) {
  return prisma.post.update({
    where: { id },
    data: { published: true },
  });
}

module.exports = {
  getPublishedPostsWithAuthor,
  getPostById,
  createPost,
  publishPost,
};
