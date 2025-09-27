const pool = require('../db/database');

class Project {
  static async create(userId, name, data = {}, layoutId = null) {
    const result = await pool.query(
      'INSERT INTO projects (user_id, name, data, layout_id) VALUES ($1, $2, $3, $4) RETURNING *',
      [userId, name, data, layoutId]
    );
    console.log('Project created:', result.rows[0]);
    return result.rows[0];
  }

  static async findByUserId(userId) {
    const result = await pool.query(
      'SELECT p.*, l.id as layout_id, l.name as layout_name, l.model_url as layout_model_url, l.room_count ' +
      'FROM projects p LEFT JOIN apartment_layouts l ON p.layout_id = l.id WHERE p.user_id = $1',
      [userId]
    );
    console.log('Projects found for user:', userId, result.rows);
    return result.rows;
  }

  static async findById(id, userId) {
    const result = await pool.query(
      'SELECT p.*, l.id as layout_id, l.name as layout_name, l.model_url as layout_model_url, l.room_count ' +
      'FROM projects p LEFT JOIN apartment_layouts l ON p.layout_id = l.id WHERE p.id = $1 AND p.user_id = $2',
      [id, userId]
    );
    console.log('Project found:', id, 'Data:', result.rows[0]);
    if (result.rows[0]) {
      console.log('Project layout_model_url:', result.rows[0].layout_model_url);
    }
    return result.rows[0];
  }

  static async update(id, userId, name, data) {
    const result = await pool.query(
      'UPDATE projects SET name = $1, data = $2, updated_at = CURRENT_TIMESTAMP WHERE id = $3 AND user_id = $4 RETURNING *',
      [name, data, id, userId]
    );
    console.log('Project updated:', id, result.rows[0]);
    return result.rows[0];
  }

  static async delete(id, userId) {
    const result = await pool.query(
      'DELETE FROM projects WHERE id = $1 AND user_id = $2 RETURNING *',
      [id, userId]
    );
    console.log('Project deleted:', id, result.rows[0]);
    return result.rows[0];
  }
}

module.exports = Project;