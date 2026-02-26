// backend/app.js
const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const sequelize = require('./config/db');

const userRoutes = require('./routes/user');
const articleRoutes = require('./routes/article');
const authRoutes = require('./routes/auth');

const app = express();

// ----------------------------
// Middleware
// ----------------------------
app.use(cors());
app.use(bodyParser.json());

// ----------------------------
// Routes
// ----------------------------
app.use('/api/auth', authRoutes);      // login, register
app.use('/api/users', userRoutes);     // user-related routes
app.use('/api/articles', articleRoutes); // articles CRUD + /user

// ----------------------------
// Test root endpoint
// ----------------------------
app.get('/', (req, res) => {
    res.send('Knowledge Platform Backend is running');
});

// ----------------------------
// Sync database and start server
// ----------------------------
// Use { alter: true } to automatically update tables but avoid updating timestamps if not needed
sequelize.sync({ alter: true }) // change to { force: false } if you don’t want table drops
  .then(() => {
    console.log('Database & tables synced');
    app.listen(5000, () => console.log('Server running on port 5000'));
  })
  .catch(err => console.log('DB sync error:', err));
