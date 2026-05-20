const mongoose = require('mongoose');

const connectDB = async () => {
  const uri = process.env.MONGO_URI;

  if (!uri || uri === 'your_mongodb_connection_string') {
    console.warn('Warning: No valid MONGO_URI configured. Skipping MongoDB connection.');
    return;
  }

  try {
    await mongoose.connect(uri);
    console.log('MongoDB Connected');
  } catch (error) {
    console.log('MongoDB connection failed:', error.message || error);
    process.exit(1);
  }
};

module.exports = connectDB;
