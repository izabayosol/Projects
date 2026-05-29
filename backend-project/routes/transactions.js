const express = require('express');
const db = require('../db');

const router = express.Router();

// GET /api/transactions
router.get('/', async (req, res) => {
  try {
    const connection = await db.getConnection();
    const [transactions] = await connection.query(
      `SELECT t.*, p.productName, w.warehouseName 
       FROM StockTransaction t 
       JOIN Product p ON t.productCode = p.productCode 
       JOIN Warehouse w ON t.warehouseCode = w.warehouseCode 
       ORDER BY t.transactionID DESC`
    );
    connection.release();

    res.status(200).json(transactions);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// POST /api/transactions
router.post('/', async (req, res) => {
  try {
    const { transactionDate, quantityMoved, transactionType, productCode, warehouseCode } = req.body;

    // Validation
    if (!transactionDate || !quantityMoved || !transactionType || !productCode || !warehouseCode) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    if (!['Stock In', 'Stock Out'].includes(transactionType)) {
      return res.status(400).json({ message: 'Invalid transaction type' });
    }

    const connection = await db.getConnection();
    await connection.query(
      'INSERT INTO StockTransaction (transactionDate, quantityMoved, transactionType, productCode, warehouseCode) VALUES (?, ?, ?, ?, ?)',
      [transactionDate, quantityMoved, transactionType, productCode, warehouseCode]
    );
    connection.release();

    res.status(201).json({ message: 'Transaction added successfully' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// PUT /api/transactions/:id
router.put('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { transactionDate, quantityMoved, transactionType, productCode, warehouseCode } = req.body;

    // Validation
    if (!transactionDate || !quantityMoved || !transactionType || !productCode || !warehouseCode) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    if (!['Stock In', 'Stock Out'].includes(transactionType)) {
      return res.status(400).json({ message: 'Invalid transaction type' });
    }

    const connection = await db.getConnection();
    const [result] = await connection.query(
      'UPDATE StockTransaction SET transactionDate = ?, quantityMoved = ?, transactionType = ?, productCode = ?, warehouseCode = ? WHERE transactionID = ?',
      [transactionDate, quantityMoved, transactionType, productCode, warehouseCode, id]
    );
    connection.release();

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Transaction not found' });
    }

    res.status(200).json({ message: 'Transaction updated successfully' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// DELETE /api/transactions/:id
router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;

    const connection = await db.getConnection();
    const [result] = await connection.query('DELETE FROM StockTransaction WHERE transactionID = ?', [id]);
    connection.release();

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Transaction not found' });
    }

    res.status(200).json({ message: 'Transaction deleted successfully' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// GET /api/transactions/reports
router.get('/reports', async (req, res) => {
  try {
    const { type, date } = req.query;

    if (!type || !date) {
      return res.status(400).json({ message: 'Type and date parameters are required' });
    }

    let query = `SELECT t.*, p.productName, w.warehouseName 
                 FROM StockTransaction t 
                 JOIN Product p ON t.productCode = p.productCode 
                 JOIN Warehouse w ON t.warehouseCode = w.warehouseCode`;

    if (type === 'daily') {
      query += ' WHERE DATE(t.transactionDate) = ?';
    } else if (type === 'weekly') {
      query += ' WHERE YEARWEEK(t.transactionDate) = YEARWEEK(?)';
    } else if (type === 'monthly') {
      query += ' WHERE MONTH(t.transactionDate) = MONTH(?) AND YEAR(t.transactionDate) = YEAR(?)';
    } else {
      return res.status(400).json({ message: 'Invalid report type' });
    }

    query += ' ORDER BY t.transactionID DESC';

    const connection = await db.getConnection();
    let transactions;

    if (type === 'monthly') {
      [transactions] = await connection.query(query, [date, date]);
    } else {
      [transactions] = await connection.query(query, [date]);
    }

    connection.release();

    res.status(200).json(transactions);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

module.exports = router;
