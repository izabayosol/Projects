# Stock Management System (SMS)

Complete full-stack web application for managing stock inventory and transactions.

## Project Structure

```
Irafa_Practical_Exam_2026/
├── backend-project/          # Node.js/Express backend
│   ├── routes/              # API routes
│   ├── db.js               # Database connection
│   ├── server.js           # Express server
│   ├── database.sql        # SQL database schema
│   ├── package.json
│   └── README.md
├── frontend-project/        # React frontend
│   ├── src/
│   │   ├── api/            # API service files
│   │   ├── pages/          # Page components
│   │   ├── components/     # Reusable components
│   │   ├── App.jsx
│   │   ├── index.js
│   │   └── index.css
│   ├── public/
│   │   └── index.html
│   ├── tailwind.config.js
│   ├── postcss.config.js
│   ├── package.json
│   └── README.md
└── package.json
```

## Tech Stack

### Backend
- Node.js
- Express.js
- MySQL2
- bcryptjs
- express-session
- CORS

### Frontend
- React.js (Create React App)
- React Router v6
- Axios
- Tailwind CSS

## Quick Start

### 1. Setup MySQL Database
- Import `backend-project/database.sql` into your MySQL server

### 2. Install Dependencies

**Option A: Install individually**
```bash
# Backend
cd backend-project
npm install

# Frontend
cd ../frontend-project
npm install
```

**Option B: Install all at once**
```bash
npm run install:all
```

### 3. Configure Backend
- Update `backend-project/db.js` with your MySQL credentials if needed

### 4. Run the Application

**Terminal 1 - Start Backend (Port 5000)**
```bash
cd backend-project
npm run dev
```

**Terminal 2 - Start Frontend (Port 3000)**
```bash
cd frontend-project
npm start
```

## Default Credentials

- **Username**: Joelitta
- **Password**: joelittai8!

## Features

### Dashboard
- Summary cards showing total products, warehouses, and transactions
- Recent transactions table
- Quick navigation

### Products Management
- View all products
- Add new products
- Display: code, name, category, quantity, price, supplier, date received

### Warehouses Management
- View all warehouses
- Add new warehouses
- Display: code, name, location

### Transactions Management (Full CRUD)
- View all transactions with product and warehouse details
- Add new transactions
- Edit existing transactions
- Delete transactions
- Transaction types: Stock In / Stock Out

### Reports
- Generate daily, weekly, or monthly reports
- Summary statistics (total in, total out, net movement)
- Printable report views
- Filter by date and report type

## API Endpoints

### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/logout` - User logout
- `GET /api/auth/check` - Check authentication status

### Products
- `GET /api/products` - Get all products
- `POST /api/products` - Add new product

### Warehouses
- `GET /api/warehouses` - Get all warehouses
- `POST /api/warehouses` - Add new warehouse

### Transactions
- `GET /api/transactions` - Get all transactions
- `POST /api/transactions` - Add new transaction
- `PUT /api/transactions/:id` - Update transaction
- `DELETE /api/transactions/:id` - Delete transaction
- `GET /api/transactions/reports` - Generate report

## Database Schema

### users
- userID (INT, PK, Auto Increment)
- username (VARCHAR 50, UNIQUE)
- password (VARCHAR 255)

### Product
- productCode (VARCHAR 20, PK)
- productName (VARCHAR 100)
- category (VARCHAR 50)
- quantityInStock (INT, Default 0)
- unitPrice (DECIMAL 15,2)
- supplierName (VARCHAR 100)
- dateReceived (DATE)

### Warehouse
- warehouseCode (VARCHAR 20, PK)
- warehouseName (VARCHAR 100)
- warehouseLocation (VARCHAR 200)

### StockTransaction
- transactionID (INT, PK, Auto Increment)
- transactionDate (DATE)
- quantityMoved (INT)
- transactionType (ENUM: 'Stock In', 'Stock Out')
- productCode (VARCHAR 20, FK)
- warehouseCode (VARCHAR 20, FK)

## Key Features

✅ User authentication with session persistence
✅ Responsive design (mobile, tablet, desktop)
✅ Form validation with inline error messages
✅ Number and date formatting
✅ Modal dialogs for editing
✅ Delete confirmation dialogs
✅ Print functionality for reports
✅ RESTful API architecture
✅ Session management
✅ CORS enabled for frontend-backend communication

## Notes

- All number values use `toLocaleString()` for formatting
- All dates use `toLocaleDateString()` for formatting
- Session persists on page refresh
- Protected routes redirect unauthenticated users to login
- Mobile-responsive hamburger menu on small screens
- Print styles for report generation
