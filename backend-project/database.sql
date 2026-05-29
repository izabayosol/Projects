-- Stock Management System (SMS) Database
CREATE DATABASE IF NOT EXISTS SMS;
USE SMS;

-- Users Table
CREATE TABLE IF NOT EXISTS users (
  userID INT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(50) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL
);

-- Product Table
CREATE TABLE IF NOT EXISTS Product (
  productCode VARCHAR(20) PRIMARY KEY,
  productName VARCHAR(100) NOT NULL,
  category VARCHAR(50) NOT NULL,
  quantityInStock INT NOT NULL DEFAULT 0,
  unitPrice DECIMAL(15,2) NOT NULL,
  supplierName VARCHAR(100) NOT NULL,
  dateReceived DATE NOT NULL
);

-- Warehouse Table
CREATE TABLE IF NOT EXISTS Warehouse (
  warehouseCode VARCHAR(20) PRIMARY KEY,
  warehouseName VARCHAR(100) NOT NULL,
  warehouseLocation VARCHAR(200) NOT NULL
);

-- StockTransaction Table
CREATE TABLE IF NOT EXISTS StockTransaction (
  transactionID INT AUTO_INCREMENT PRIMARY KEY,
  transactionDate DATE NOT NULL,
  quantityMoved INT NOT NULL,
  transactionType ENUM('Stock In', 'Stock Out') NOT NULL,
  productCode VARCHAR(20) NOT NULL,
  warehouseCode VARCHAR(20) NOT NULL,
  FOREIGN KEY (productCode) REFERENCES Product(productCode),
  FOREIGN KEY (warehouseCode) REFERENCES Warehouse(warehouseCode)
);

-- Seed Admin User (password: joelittai8!)
INSERT INTO users (username, password) VALUES 
('Joelitta', '$2a$10$uVQXnRpCPo7gxWNmMQWGx.GeIj9YzZqIeJmnOj3ffBhwbPAAMsqzi');

-- Seed Sample Products
INSERT INTO Product (productCode, productName, category, quantityInStock, unitPrice, supplierName, dateReceived) VALUES
('P001', 'Laptop Dell XPS 13', 'Electronics', 15, 1299.99, 'Dell Inc', '2026-01-15'),
('P002', 'Wireless Mouse', 'Accessories', 50, 29.99, 'Logitech', '2026-01-20'),
('P003', 'USB-C Cable', 'Cables', 200, 9.99, 'Anker', '2026-02-01'),
('P004', 'Monitor LG 27 4K', 'Electronics', 8, 449.99, 'LG Corporation', '2026-02-10'),
('P005', 'Mechanical Keyboard', 'Accessories', 30, 149.99, 'Corsair', '2026-02-15');

-- Seed Sample Warehouses
INSERT INTO Warehouse (warehouseCode, warehouseName, warehouseLocation) VALUES
('W001', 'Main Warehouse', '123 Industrial Ave, Central City'),
('W002', 'Secondary Warehouse', '456 Commerce Blvd, North District'),
('W003', 'Regional Distribution Hub', '789 Logistics Lane, East Side');

-- Seed Sample Transactions
INSERT INTO StockTransaction (transactionDate, quantityMoved, transactionType, productCode, warehouseCode) VALUES
('2026-05-20', 5, 'Stock In', 'P001', 'W001'),
('2026-05-21', 10, 'Stock Out', 'P002', 'W002'),
('2026-05-22', 25, 'Stock In', 'P003', 'W003'),
('2026-05-23', 3, 'Stock Out', 'P004', 'W001'),
('2026-05-24', 15, 'Stock In', 'P005', 'W002');
