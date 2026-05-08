const prisma = require('../infrastructure/database');

async function findByHabitId(habitId) {
  return prisma.streak.findFirst({ where: { habit_id: habitId } });
}

async function upsert(habitId, data) {
  const existing = await findByHabitId(habitId);
  if (existing) {
    return prisma.streak.update({ where: { id: existing.id }, data });
  } else {
    return prisma.streak.create({ data: { habit_id: habitId, ...data } });
  }
}

module.exports = { findByHabitId, upsert };
