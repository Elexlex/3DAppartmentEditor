const express = require('express');
const cors = require('cors');
const jwt = require('jsonwebtoken');
const authRoutes = require('./routes/authRoutes');
const projectRoutes = require('./routes/projectRoutes');
const furnitureRoutes = require('./routes/furnitureRoutes');
const projectObjectRoutes = require('./routes/projectObjectRoutes');
const layoutRoutes = require('./routes/layoutRoutes');
require('dotenv').config();

const app = express();

const allowedOrigins = [
  'https://apartment-editor-frontend.onrender.com',
  'http://localhost:3000' 
];

app.use(cors({
  origin: (origin, callback) => {
    if (!origin || allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      callback(new Error('Not allowed by CORS'));
    }
  },
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

app.use(express.json());
app.use('/api/auth', authRoutes);
app.use('/api/projects', projectRoutes);
app.use('/api/furniture', furnitureRoutes);
app.use('/api/project-objects', projectObjectRoutes);
app.use('/api/layouts', layoutRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});