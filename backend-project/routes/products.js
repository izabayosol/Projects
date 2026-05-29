const express = require('express');
const db = require('../db');

const router = express.Router();

// GET /api/products
router.get('/', async (req, res) => {
  try {
    const connection = await db.getConnection();
    const [products] = await connection.query('SELECT * FROM Product ORDER BY productCode');
    connection.release();

    res.status(200).json(products);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// POST /api/products
router.post('/', async (req, res) => {
  try {
    const { productCode, productName, category, quantityInStock, unitPrice, supplierName, dateReceived } = req.body;

    // Validation
    if (!productCode || !productName || !category || quantityInStock === undefined || !unitPrice || !supplierName || !dateReceived) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    const connection = await db.getConnection();
    await connection.query(
      'INSERT INTO Product (productCode, productName, category, quantityInStock, unitPrice, supplierName, dateReceived) VALUES (?, ?, ?, ?, ?, ?, ?)',
      [productCode, productName, category, quantityInStock, unitPrice, supplierName, dateReceived]
    );
    connection.release();

    res.status(201).json({ message: 'Product added successfully' });
  } catch (error) {
    console.error(error);
    if (error.code === 'ER_DUP_ENTRY') {
      return res.status(400).json({ message: 'Product code already exists' });
    }
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

module.exports = router;
