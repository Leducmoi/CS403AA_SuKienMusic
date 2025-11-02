const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const morgan = require('morgan');
const cors = require('cors');
const path = require('path');

dotenv.config();

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb+srv://leducmoi_db_user:bU8Yx50E9VmYuJRf@cluster0.6cxqtrq.mongodb.net/?appName=Cluster0';

// Connect to MongoDB
mongoose.connect(MONGODB_URI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log('Connected to MongoDB'))
  .catch(err => console.error('MongoDB connection error:', err.message));

const app = express();
app.use(morgan('dev'));
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Static public folder
app.use(express.static(path.join(__dirname, 'public')));

// API routes
const apiRouter = require('./routes/api');
app.use('/api', apiRouter);

// Admin page
app.get('/admin', (req, res) => {
  res.sendFile(path.join(__dirname, 'views', 'admin.html'));
});

// Registration page at /dang-ky
app.get('/dang-ky', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'register.html'));
});

// Root -> serve main index.html (start page)
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

const PORT = parseInt(process.env.PORT, 10) || 3121;
const server = app.listen(PORT, () => console.log(`Server listening on port ${PORT}`));

server.on('error', (err) => {
  if (err.code === 'EADDRINUSE') {
    console.error(`Port ${PORT} is already in use. Please stop the process using that port or set a different PORT.`);
  } else {
    console.error('Server error:', err);
  }
  process.exit(1);
});
