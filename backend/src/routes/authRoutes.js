const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const pool = require('../db/database');
require('dotenv').config();

router.post('/register', async (req, res) => {
  const { email, password } = req.body;
  try {
    const hashedPassword = await bcrypt.hash(password, 10);
    const result = await pool.query(
      'INSERT INTO users (email, password) VALUES ($1, $2) RETURNING id, email',
      [email, hashedPassword]
    );
    const user = result.rows[0];
    console.log('Register user:', user);
    if (!user.email) {
      console.error('Register error: Email is undefined or null');
      return res.status(500).json({ message: 'Помилка: email користувача відсутній' });
    }
    const token = jwt.sign({ id: user.id, email: user.email }, process.env.JWT_SECRET, { expiresIn: '1h' });
    console.log('Register token payload:', { id: user.id, email: user.email });
    console.log('Register token:', token.slice(0, 10) + '...');
    res.status(201).json({ token });
  } catch (error) {
    console.error('Register error:', error.message);
    res.status(500).json({ message: 'Помилка реєстрації' });
  }
});

router.post('/login', async (req, res) => {
  const { email, password } = req.body;
  try {
    const result = await pool.query('SELECT id, email, password FROM users WHERE email = $1', [email]);
    const user = result.rows[0];
    if (!user) {
      console.error('Login error: User not found');
      return res.status(401).json({ message: 'Невалідний email або пароль' });
    }
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      console.error('Login error: Password mismatch');
      return res.status(401).json({ message: 'Невалідний email або пароль' });
    }
    console.log('Login user:', user);
    if (!user.email) {
      console.error('Login error: Email is undefined or null');
      return res.status(500).json({ message: 'Помилка: email користувача відсутній' });
    }
    const token = jwt.sign({ id: user.id, email: user.email }, process.env.JWT_SECRET, { expiresIn: '1h' });
    console.log('Login token payload:', { id: user.id, email: user.email });
    console.log('Login token:', token.slice(0, 10) + '...');
    res.json({ token });
  } catch (error) {
    console.error('Login error:', error.message);
    res.status(500).json({ message: 'Помилка входу' });
  }
});

module.exports = router;