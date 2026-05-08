const prisma = require('../infrastructure/database');

async function create(data) {
  return prisma.habit.create({ data });
}

async function findByUserId(userId) {
  return prisma.habit.findMany({ 
    where: { user_id: userId },
    include: { streaks: true },
    orderBy: { created_at: 'desc' }
  });
}

async function findById(id) {
  return prisma.habit.findUnique({ where: { id } });
}

async function update(id, data) {
  return prisma.habit.update({ where: { id }, data });
}

async function remove(id) {
  return prisma.habit.delete({ where: { id } });
}

module.exports = { create, findByUserId, findById, update, remove };
