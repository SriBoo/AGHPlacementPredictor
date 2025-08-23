const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB Connection
mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log('✅ MongoDB connected'))
.catch(err => {
  console.error('❌ MongoDB connection error:', err.message);
  process.exit(1); // Exit if DB fails
});

// Routes
app.use('/api/score', require('./routes/score'));
app.use('/api/student', require('./routes/student'));

// Healthcheck (optional for Railway)
app.get('/health', (req, res) => res.status(200).send('OK'));

// Error Handling Middleware
app.use((err, req, res, next) => {
  console.error('❌ Server error:', err.stack);
  res.status(500).send('Internal Server Error');
});

// Start Server
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));