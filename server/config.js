require('dotenv').config(); // add this at the top
const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log(' MongoDB connected locally');
  } catch (err) {
    console.error(' Connection failed:', err.message);
  }
};

module.exports = connectDB;