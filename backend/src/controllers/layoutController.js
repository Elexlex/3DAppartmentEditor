const pool = require('../db/database');

const getLayouts = async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM apartment_layouts ORDER BY room_count ASC');
    res.json(result.rows);
  } catch (error) {
    console.error('Get layouts error:', error.message);
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = {
  getLayouts,
};