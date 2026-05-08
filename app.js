const express = require('express');
const cors = require('cors');
const authRoutes = require('./routes/auth');
const userRoutes = require('./routes/users');
const habitRoutes = require('./routes/habits');
const checkinRoutes = require('./routes/checkins');
const partnerRoutes = require('./routes/partners');
const adminRoutes = require('./routes/admin');
const errorHandler = require('./middleware/errorHandler');
const { authenticateRequired } = require('./middleware/authMiddleware');

const app = express();

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => res.json({ status: 'HabitForge API is running', documentation: '/api/docs' }));
app.get('/api', (req, res) => res.json({ status: 'HabitForge API is running', documentation: '/api/docs' }));

app.use('/api/auth', authRoutes);
app.use('/api/users', authenticateRequired, userRoutes);
app.use('/api/habits', authenticateRequired, habitRoutes);
app.use('/api/habits/:habitId/checkins', authenticateRequired, checkinRoutes);
app.use('/api/partners', authenticateRequired, partnerRoutes);
app.use('/api/admin', authenticateRequired, adminRoutes);

app.use(errorHandler);

module.exports = app;
