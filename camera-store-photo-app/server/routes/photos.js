import express from 'express';
import multer from 'multer';
import path from 'path';
import { fileURLToPath } from 'url';
import { pool } from '../db.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const router = express.Router();

// Configure multer storage
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, path.join(__dirname, '..', 'uploads'));
  },
  filename: (req, file, cb) => {
    const timestamp = Date.now();
    const safeName = file.originalname.replace(/[^a-zA-Z0-9.\-_]/g, '_');
    cb(null, `${timestamp}_${safeName}`);
  }
});

const upload = multer({
  storage,
  limits: {
    fileSize: 10 * 1024 * 1024 // 10 MB per photo
  }
});

// POST /api/photos/upload
router.post('/upload', upload.single('photo'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'No file uploaded' });
    }

    const {
      title = '',
      category = 'general',
      description = ''
    } = req.body;

    const filePath = `/uploads/${req.file.filename}`;
    const fileSizeBytes = req.file.size;

    // Insert into photos table
    await pool.query(
      `INSERT INTO photos (title, category, description, file_path, file_size_bytes)
       VALUES (?, ?, ?, ?, ?)`,
      [title, category, description, filePath, fileSizeBytes]
    );

    res.status(201).json({
      message: 'Photo uploaded successfully',
      photo: {
        title,
        category,
        description,
        filePath,
        fileSizeBytes
      }
    });
  } catch (err) {
    console.error('Error uploading photo', err);
    res.status(500).json({ message: 'Error uploading photo' });
  }
});

// GET /api/photos
router.get('/', async (req, res) => {
  try {
    const [rows] = await pool.query(
      `SELECT photo_id, title, category, description, file_path AS filePath, file_size_bytes AS fileSizeBytes, created_at
       FROM photos
       ORDER BY created_at DESC
       LIMIT 100`
    );
    res.json(rows);
  } catch (err) {
    console.error('Error fetching photos', err);
    res.status(500).json({ message: 'Error fetching photos' });
  }
});

export default router;