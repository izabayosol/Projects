const express = require('express');
const db = require('../db');

const router = express.Router();

// GET /api/warehouses
router.get('/', async (req, res) => {
  try {
    const connection = await db.getConnection();
    const [warehouses] = await connection.query('SELECT * FROM Warehouse');
    connection.release();

    res.status(200).json(warehouses);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// POST /api/warehouses
router.post('/', async (req, res) => {
  try {
    const { warehouseCode, warehouseName, warehouseLocation } = req.body;

    // Validation
    if (!warehouseCode || !warehouseName || !warehouseLocation) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    const connection = await db.getConnection();
    await connection.query(
      'INSERT INTO Warehouse (warehouseCode, warehouseName, warehouseLocation) VALUES (?, ?, ?)',
      [warehouseCode, warehouseName, warehouseLocation]
    );
    connection.release();

    res.status(201).json({ message: 'Warehouse added successfully' });
  } catch (error) {
    console.error(error);
    if (error.code === 'ER_DUP_ENTRY') {
      return res.status(400).json({ message: 'Warehouse code already exists' });
    }
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

module.exports = router;
