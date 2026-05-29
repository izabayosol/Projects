# SETUP GUIDE

## Prerequisites
- Node.js (v14 or higher)
- npm or yarn
- MySQL Server

## Step 1: Database Setup
1. Open MySQL client or MySQL Workbench
2. Execute the SQL file:
   ```sql
   SOURCE backend-project/database.sql;
   ```
3. Verify database and tables are created:
   ```sql
   USE SMS;
   SHOW TABLES;
   ```

## Step 2: Backend Setup
1. Navigate to backend directory:
   ```bash
   cd backend-project
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Update database credentials in db.js if needed (default: root/no password)

4. Start the backend server:
   ```bash
   npm run dev
   ```
   
   You should see: "SMS Backend Server running on port 5000"

## Step 3: Frontend Setup
1. Open a new terminal and navigate to frontend directory:
   ```bash
   cd frontend-project
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the frontend development server:
   ```bash
   npm start
   ```
   
   Application will automatically open at http://localhost:3000

## Step 4: Login
Use the default credentials:
- Username: Joelitta
- Password: joelittai8!

## Troubleshooting

### MySQL Connection Error
- Ensure MySQL is running
- Check credentials in backend-project/db.js
- Verify database SMS is created

### Port Already in Use
- Backend (5000): `netstat -ano | findstr :5000` (Windows)
- Frontend (3000): `netstat -ano | findstr :3000` (Windows)
- Kill process or change port in server.js and API config

### CORS Issues
- Ensure backend is running on http://localhost:5000
- Frontend CORS settings are in server.js
- Check axiosConfig.js baseURL

### Module Not Found
- Delete node_modules and reinstall: `npm install`
- Clear npm cache: `npm cache clean --force`

## Development

### File Structure
- Backend API routes: backend-project/routes/
- Frontend pages: frontend-project/src/pages/
- API services: frontend-project/src/api/

### Adding Features
1. Backend: Add route in routes/ folder
2. Frontend: Create API service in src/api/
3. Frontend: Create page component in src/pages/
4. Update App.jsx for new routes

## Production Build

Frontend build:
```bash
cd frontend-project
npm run build
```

Output will be in frontend-project/build/ directory

## Database Seeding

Default user:
- Username: Joelitta
- Password: joelittai8! (bcrypt hashed)

Sample data includes:
- 5 Products (Laptops, Accessories)
- 3 Warehouses (Central, North, East)
- 5 Sample Transactions

## API Documentation

See backend-project/README.md for complete API endpoint documentation
