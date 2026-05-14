const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const profilesRouter = require('./routes/profiles');

const app = express();
const PORT = process.env.PORT || 3002;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/profilesdb';

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB Connection
mongoose.connect(MONGO_URI)
  .then(() => console.log('✅ MongoDB connected to profilesdb'))
  .catch(err => console.error('❌ MongoDB connection error:', err));

// Routes
app.use('/api/profiles', profilesRouter);

// Health check
app.get('/', (req, res) => {
  res.json({ message: 'Project 3 - Profiles API is running', status: 'OK' });
});

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
