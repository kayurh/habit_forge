const express = require('express');
const checkinService = require('../services/checkinService');
const router = express.Router({ mergeParams: true });

router.post('/', async (req, res, next) => {
  try {
    const { date } = req.body;
    const checkin = await checkinService.checkIn(req.user.id, req.params.habitId, date);
    res.status(201).json(checkin);
  } catch (err) { next(err); }
});

router.get('/', async (req, res, next) => {
  try {
    const checkins = await checkinService.getCheckins(req.user.id, req.params.habitId);
    res.json(checkins);
  } catch (err) { next(err); }
});

module.exports = router;
