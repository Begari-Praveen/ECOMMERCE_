# LuxeStore - Premium E-Commerce Web App

A full-stack E-Commerce application built with Vanilla JS, Node.js, Express, and MySQL.

## Features
- **Frontend**: Single Page Application (SPA) using clean HTML, CSS, and Vanilla JavaScript.
- **Backend**: RESTful API with Node.js and Express.
- **Database**: MySQL for persistent storage of users, products, and orders.
- **Functionality**:
    - Product listing and details
    - Shopping Cart (LocalStorage)
    - User Authentication (Login/Register)
    - Order Placement

## Prerequisites
- Node.js installed.
- MySQL installed and running.

## Setup Instructions

### 1. Database Setup
1. Open your MySQL client (Workbench, Command Line, etc.).
2. Create a new database or use the existing one.
3. Run the SQL commands in `schema.sql` to create the tables (`users`, `products`, `orders`, `order_items`) and insert sample data.

### 2. Configure Environment
1. Open the `.env` file in the root directory.
2. Update the `DB_PASSWORD` (and other fields if necessary) to match your local MySQL configuration.
   ```
   DB_HOST=localhost
   DB_USER=root
   DB_PASSWORD=your_password_here
   DB_NAME=ecommerce_db
   ```

### 3. Install Dependencies
Open a terminal in the project root and run:
```bash
npm install
```

### 4. Run the Application
Start the backend server:
```bash
npm start
```
*Note: `npm start` runs `node server.js`. If you have `nodemon` installed, you can run `npm run dev`.*

The server will start at `http://localhost:3000`.

### 5. Access the App
Open your browser and visit:
```
http://localhost:3000
```

## Folder Structure
- `public/`: Frontend files (HTML, CSS, JS).
- `src/`: Backend source code.
    - `config/`: Database connection.
    - `controllers/`: Request handlers.
    - `routes/`: API route definitions.
- `server.js`: Main application entry point.
- `schema.sql`: Database initialization script.
