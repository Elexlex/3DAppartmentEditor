const pool = require('../db/database');

class ProjectObject {
  static async create(projectId, furnitureId, position, rotation, materialId, scale) {
    console.log('ProjectObject: Creating with:', { projectId, furnitureId, position, rotation, materialId, scale });
    const result = await pool.query(
      `INSERT INTO project_objects (project_id, furniture_id, position, rotation, material_id, scale)
       VALUES ($1, $2, $3, $4, $5, $6)
       RETURNING *,
         (SELECT row_to_json(furniture) FROM furniture WHERE id = $2) AS furniture`,
      [projectId, furnitureId, position, rotation, materialId, scale]
    );
    console.log('ProjectObject: Created:', JSON.stringify(result.rows[0], null, 2));
    return result.rows[0];
  }

  static async findByProjectId(projectId) {
    console.log('ProjectObject: Fetching for project:', projectId);
    const result = await pool.query(
      `SELECT po.*,
              (SELECT row_to_json(furniture) FROM furniture WHERE id = po.furniture_id) AS furniture
       FROM project_objects po
       WHERE po.project_id = $1`,
      [projectId]
    );
    console.log('ProjectObject: Found:', JSON.stringify(result.rows, null, 2));
    return result.rows;
  }

  static async update(id, projectId, position, rotation, materialId, scale) {
    console.log('ProjectObject: Updating:', { id, projectId, position, rotation, materialId, scale });
    const result = await pool.query(
      `UPDATE project_objects
       SET position = $1, rotation = $2, material_id = $3, scale = $4
       WHERE id = $5 AND project_id = $6
       RETURNING *,
         (SELECT row_to_json(furniture) FROM furniture WHERE id = project_objects.furniture_id) AS furniture`,
      [position, rotation, materialId, scale, id, projectId]
    );
    console.log('ProjectObject: Updated:', JSON.stringify(result.rows[0], null, 2));
    return result.rows[0];
  }

  static async delete(id, projectId) {
    console.log('ProjectObject: Deleting:', { id, projectId });
    const result = await pool.query(
      `DELETE FROM project_objects
       WHERE id = $1 AND project_id = $2
       RETURNING *,
         (SELECT row_to_json(furniture) FROM furniture WHERE id = project_objects.furniture_id) AS furniture`,
      [id, projectId]
    );
    console.log('ProjectObject: Deleted:', JSON.stringify(result.rows[0], null, 2));
    return result.rows[0];
  }
}

module.exports = ProjectObject;