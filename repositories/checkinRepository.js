const prisma = require('../infrastructure/database');

async function create(data) {
  return prisma.checkIn.create({ data });
}

async function findByHabitAndDate(habitId, date) {
  return prisma.checkIn.findFirst({
    where: { habit_id: habitId, check_in_date: date }
  });
}

async function findByHabit(habitId) {
  return prisma.checkIn.findMany({
    where: { habit_id: habitId },
    orderBy: { check_in_date: 'desc' }
  });
}

module.exports = { create, findByHabitAndDate, findByHabit };
