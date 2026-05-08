const checkinRepository = require('../repositories/checkinRepository');
const streakRepository = require('../repositories/streakRepository');
const habitService = require('./habitService');
const { ConflictError, ValidationError } = require('../errors');

async function checkIn(userId, habitId, dateStr) {
  const habit = await habitService.getHabit(userId, habitId);
  const date = dateStr ? new Date(dateStr) : new Date();
  date.setUTCHours(0,0,0,0);

  const existing = await checkinRepository.findByHabitAndDate(habitId, date);
  if (existing) throw new ConflictError('Already checked in for this date');

  const checkin = await checkinRepository.create({ habit_id: habitId, check_in_date: date });

  const streak = await streakRepository.findByHabitId(habitId);
  
  let current_streak = 1;
  let longest_streak = 1;

  if (streak && streak.last_check_in) {
    const lastCheckIn = new Date(streak.last_check_in);
    const diffTime = Math.abs(date - lastCheckIn);
    const diffDays = Math.round(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays === 1) {
      current_streak = streak.current_streak + 1;
    } else if (diffDays > 1) {
      current_streak = 1;
    } else {
      current_streak = streak.current_streak; // Should ideally be handled by existing check
    }
    
    longest_streak = Math.max(streak.longest_streak, current_streak);
  }

  await streakRepository.upsert(habitId, {
    current_streak,
    longest_streak,
    last_check_in: date
  });

  return checkin;
}

async function getCheckins(userId, habitId) {
  await habitService.getHabit(userId, habitId);
  return checkinRepository.findByHabit(habitId);
}

module.exports = { checkIn, getCheckins };
