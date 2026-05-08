const habitRepository = require('../repositories/habitRepository');
const { NotFoundError, AuthorizationError, ValidationError } = require('../errors');

async function createHabit(userId, name, type) {
  if (!name || !type) throw new ValidationError('Name and type are required');
  if (!['build', 'break'].includes(type)) throw new ValidationError('Type must be build or break');
  
  return habitRepository.create({ user_id: userId, name, type });
}

async function getHabits(userId) {
  return habitRepository.findByUserId(userId);
}

async function getHabit(userId, habitId) {
  const habit = await habitRepository.findById(habitId);
  if (!habit) throw new NotFoundError('Habit not found');
  if (habit.user_id !== userId) throw new AuthorizationError('Not authorized');
  return habit;
}

async function deleteHabit(userId, habitId) {
  await getHabit(userId, habitId); // Check ownership
  return habitRepository.remove(habitId);
}

module.exports = { createHabit, getHabits, getHabit, deleteHabit };
