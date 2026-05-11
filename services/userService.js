const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

async function getAllActiveUsersWithPosts() {
  const users = await prisma.user.findMany({
    where: { isActive: true },
    include: { posts: true },
  });
  return users.map((u) => ({
    ...u,
    fullName: `${u.firstName} ${u.lastName}`,
  }));
}

async function getUserById(id) {
  const user = await prisma.user.findUnique({
    where: { id },
    include: { posts: true },
  });
  if (!user) return null;
  return {
    ...user,
    fullName: `${user.firstName} ${user.lastName}`,
  };
}

async function createUser({ firstName, lastName, email }) {
  const existing = await prisma.user.findUnique({ where: { email } });
  if (existing) {
    const error = new Error('Email already in use');
    error.status = 409;
    throw error;
  }
  return prisma.user.create({
    data: { firstName, lastName, email, isActive: true },
  });
}

async function deactivateUser(id) {
  return prisma.user.update({
    where: { id },
    data: { isActive: false },
  });
}

module.exports = {
  getAllActiveUsersWithPosts,
  getUserById,
  createUser,
  deactivateUser,
};
