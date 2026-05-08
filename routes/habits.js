const express = require('express');
const habitService = require('../services/habitService');
const router = express.Router();

router.post('/', async (req, res, next) => {
  try {
    const { name, type } = req.body;
    const habit = await habitService.createHabit(req.user.id, name, type);
    res.status(201).json(habit);
  } catch (err) { next(err); }
});

router.get('/', async (req, res, next) => {
  try {
    const habits = await habitService.getHabits(req.user.id);
    res.json(habits);
  } catch (err) { next(err); }
});

router.get('/:id', async (req, res, next) => {
  try {
    const habit = await habitService.getHabit(req.user.id, req.params.id);
    res.json(habit);
  } catch (err) { next(err); }
});

router.delete('/:id', async (req, res, next) => {
  try {
    await habitService.deleteHabit(req.user.id, req.params.id);
    res.status(204).end();
  } catch (err) { next(err); }
});

module.exports = router;
