# Camera Store API Server

This is the Node.js / Express API for the camera store and photography photo web app.

## Setup

1. Copy `.env.example` to `.env` and fill in your MySQL credentials.
2. Create the database in MySQL:

   ```sql
   CREATE DATABASE camera_store_db;
   ```

3. Run the schema to create tables:

   ```bash
   mysql -u your_mysql_user -p camera_store_db < models/schema.sql
   ```

4. Install dependencies and start the server:

   ```bash
   npm install
   npm run dev
   ```

The API will run on `http://localhost:5000` by default.