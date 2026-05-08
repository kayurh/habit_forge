const express = require('express');
const partnerService = require('../services/partnerService');
const router = express.Router();

router.get('/', async (req, res, next) => {
  try {
    const partners = await partnerService.getPartners(req.user.id);
    res.json(partners);
  } catch (err) { next(err); }
});

router.post('/', async (req, res, next) => {
  try {
    const { email } = req.body;
    const partner = await partnerService.addPartnerByEmail(req.user.id, email);
    res.status(201).json(partner);
  } catch (err) { next(err); }
});

router.delete('/:id', async (req, res, next) => {
  try {
    await partnerService.removePartner(req.user.id, req.params.id);
    res.status(204).end();
  } catch (err) { next(err); }
});

router.get('/:id/habits', async (req, res, next) => {
  try {
    const habits = await partnerService.getPartnerHabits(req.user.id, req.params.id);
    res.json(habits);
  } catch (err) { next(err); }
});

module.exports = router;
