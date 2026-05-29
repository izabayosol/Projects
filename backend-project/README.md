# SMS Backend

Stock Management System Backend API

## Installation

1. Install dependencies:
```bash
npm install
```

2. Setup MySQL database:
   - Import `database.sql` into your MySQL server
   - Update db.js with your MySQL credentials if needed

3. Start the server:
```bash
npm run dev
```

Server will run on http://localhost:5000

## API Endpoints

### Authentication
- POST /api/auth/login - Login user
- POST /api/auth/logout - Logout user
- GET /api/auth/check - Check authentication status

### Products
- GET /api/products - Get all products
- POST /api/products - Add new product

### Warehouses
- GET /api/warehouses - Get all warehouses
- POST /api/warehouses - Add new warehouse

### Transactions
- GET /api/transactions - Get all transactions
- POST /api/transactions - Add new transaction
- PUT /api/transactions/:id - Update transaction
- DELETE /api/transactions/:id - Delete transaction
- GET /api/transactions/reports - Get report data

## Database

Database name: SMS

### Tables
1. users - User authentication
2. Product - Product inventory
3. Warehouse - Warehouse locations
4. StockTransaction - Stock movements

Default credentials:
- Username: Joelitta
- Password: joelittai8!
