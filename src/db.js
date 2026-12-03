const mongoose = require('mongoose');

const uri = process.env.MONGODB_URI || 'mongodb://localhost/simple-mern';

mongoose
  .connect(uri, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.error('MongoDB connection error:', err.message));

module.exports = mongoose;
