const prisma = require('../infrastructure/database');

async function findByEmail(email) {
  return prisma.user.findUnique({ where: { email } });
}

async function create(data) {
  return prisma.user.create({ data });
}

async function findById(id) {
  return prisma.user.findUnique({ where: { id } });
}

async function findAll() {
  return prisma.user.findMany({ select: { id: true, email: true, role: true, created_at: true } });
}

module.exports = { findByEmail, create, findById, findAll };
