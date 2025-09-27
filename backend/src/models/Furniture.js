const pool = require('../db/database');

class Furniture {
  static async create(name, modelUrl, defaultMaterialId, isDefault = false, userId = null) {
    const result = await pool.query(
      `INSERT INTO furniture (name, model_url, default_material_id, is_default, user_id)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING *`,
      [name, modelUrl, defaultMaterialId, isDefault, userId]
    );
    return result.rows[0];
  }

  static async findAllDefault() {
    const result = await pool.query(
      `SELECT * FROM furniture WHERE is_default = TRUE`
    );
    return result.rows;
  }

  static async findByUserId(userId) {
    const result = await pool.query(
      `SELECT * FROM furniture WHERE user_id = $1 AND is_default = FALSE`,
      [userId]
    );
    return result.rows;
  }

  static async delete(id, userId) {
    try {
      const furnitureCheck = await pool.query(
        `SELECT * FROM furniture WHERE id = $1 AND user_id = $2`,
        [id, userId]
      );
      if (furnitureCheck.rows.length === 0) {
        return null;
      }

      await pool.query(
        `DELETE FROM project_objects WHERE furniture_id = $1`,
        [id]
      );

      const result = await pool.query(
        `DELETE FROM furniture WHERE id = $1 AND user_id = $2 RETURNING *`,
        [id, userId]
      );
      return result.rows[0];
    } catch (error) {
      console.error('Furniture.delete error:', {
        message: error.message,
        code: error.code,
        detail: error.detail,
      });
      throw error;
    }
  }
}

module.exports = Furniture;