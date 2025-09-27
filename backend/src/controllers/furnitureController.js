const { Storage } = require('@google-cloud/storage');
const pool = require('../db/database');
const path = require('path');
const Furniture = require('../models/Furniture');

const storage = new Storage({
  keyFilename: path.join(__dirname, '../path-to-your-service-account-key.json'),
});
const bucket = storage.bucket('room-design-glb-assets');

const uploadFurniture = async (req, res) => {
  try {
    console.log('Upload furniture user:', req.user);
    if (!req.file) {
      console.error('No file uploaded');
      return res.status(400).json({ message: 'No file uploaded' });
    }

    const { name, defaultMaterialId } = req.body;
    const userId = req.user.id;
    const file = req.file;
    const fileName = `${Date.now()}-${file.originalname}`;
    const blob = bucket.file(fileName);

    const blobStream = blob.createWriteStream({
      metadata: { contentType: file.mimetype },
    });

    blobStream.on('error', (error) => {
      console.error('Blob stream error:', error.message);
      if (error.code === 403) {
        res.status(403).json({ message: 'Permission denied: Unable to upload to Google Cloud Storage' });
      } else {
        res.status(500).json({ message: `Error uploading file to Google Cloud Storage: ${error.message}` });
      }
    });

    blobStream.on('finish', async () => {
      const publicUrl = `https://storage.googleapis.com/${bucket.name}/${fileName}`;
      try {
        const schemaCheck = await pool.query(
          "SELECT column_name FROM information_schema.columns WHERE table_name = 'furniture' AND column_name = 'model_url'"
        );
        if (schemaCheck.rows.length === 0) {
          console.error('Database schema error: Column model_url does not exist in furniture table');
          return res.status(500).json({ message: 'Database schema error: Missing model_url column' });
        }

        let materialId = null;
        if (defaultMaterialId && !isNaN(parseInt(defaultMaterialId, 10))) {
          materialId = parseInt(defaultMaterialId, 10);
        }

        const result = await pool.query(
          'INSERT INTO furniture (name, model_url, is_default, user_id, default_material_id) VALUES ($1, $2, $3, $4, $5) RETURNING *',
          [name, publicUrl, false, userId, materialId]
        );
        console.log('Furniture uploaded:', result.rows[0]);
        res.status(201).json(result.rows[0]);
      } catch (error) {
        console.error('Database error:', error.message);
        if (error.code === '42703') {
          res.status(500).json({ message: 'Database error: Column model_url does not exist' });
        } else if (error.code === '22P02') {
          res.status(400).json({ message: 'Database error: Invalid material ID format' });
        } else if (error.code === '23502') {
          res.status(400).json({ message: 'Database error: Model URL cannot be null' });
        } else {
          res.status(500).json({ message: `Database error: ${error.message}` });
        }
      }
    });

    blobStream.end(file.buffer);
  } catch (error) {
    console.error('Upload furniture error:', error.message);
    res.status(500).json({ message: `Server error: ${error.message}` });
  }
};

const getDefaultFurniture = async (req, res) => {
  try {
    const result = await Furniture.findAllDefault();
    res.json(result);
  } catch (error) {
    console.error('Get default furniture error:', error.message);
    res.status(500).json({ message: 'Server error' });
  }
};

const getUserFurniture = async (req, res) => {
  try {
    const userId = req.user.id;
    const result = await Furniture.findByUserId(userId);
    res.json(result);
  } catch (error) {
    console.error('Get user furniture error:', error.message);
    res.status(500).json({ message: 'Server error' });
  }
};

const deleteFurniture = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user.id;
    console.log('deleteFurniture: Attempting to delete furniture:', { id, userId });
    const deletedFurniture = await Furniture.delete(id, userId);
    if (!deletedFurniture) {
      console.log('deleteFurniture: Furniture not found or not owned by user:', { id, userId });
      return res.status(404).json({ message: 'Furniture not found or not owned by user' });
    }
    console.log('deleteFurniture: Furniture deleted:', deletedFurniture);
    res.json({ message: 'Furniture deleted' });
  } catch (error) {
    console.error('deleteFurniture error:', {
      message: error.message,
      code: error.code,
      detail: error.detail,
    });
    if (error.code === '23503') {
      // Обробка порушення зовнішнього ключа
      res.status(400).json({
        message: 'Cannot delete furniture because it is used in one or more projects',
      });
    } else {
      res.status(500).json({ message: 'Server error' });
    }
  }
};

module.exports = {
  uploadFurniture,
  getDefaultFurniture,
  getUserFurniture,
  deleteFurniture,
};