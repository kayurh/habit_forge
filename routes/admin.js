const express = require('express');
const userRepository = require('../repositories/userRepository');
const { requireAdmin } = require('../middleware/authMiddleware');
const router = express.Router();

router.use(requireAdmin);

router.get('/users', async (req, res, next) => {
  try {
    const users = await userRepository.findAll();
    res.json(users);
  } catch (err) { next(err); }
});

module.exports = router;
