import express from 'express';
import { pool } from '../db.js';

const router = express.Router();

// GET /api/products
router.get('/', async (req, res) => {
  try {
    const [rows] = await pool.query(
      `SELECT product_id, name, brand, price, image_url, category
       FROM products
       ORDER BY created_at DESC
       LIMIT 50`
    );
    res.json(rows);
  } catch (err) {
    console.error('Error fetching products', err);
    res.status(500).json({ message: 'Error fetching products' });
  }
});

// GET /api/products/:id
router.get('/:id', async (req, res) => {
  try {
    const [rows] = await pool.query(
      `SELECT *
       FROM products
       WHERE product_id = ?`,
      [req.params.id]
    );
    if (rows.length === 0) {
      return res.status(404).json({ message: 'Product not found' });
    }
    res.json(rows[0]);
  } catch (err) {
    console.error('Error fetching product', err);
    res.status(500).json({ message: 'Error fetching product' });
  }
});

export default router;