# Camera Store & Photography Photo Web App

This is a simple full-stack prototype for an e-commerce camera store that can also store and display different kinds of photography photos.

It includes:
- A React front-end (Vite) for browsing products and uploading photos.
- A Node.js / Express API server.
- A MySQL schema for products and uploaded photos.

## Getting Started

### 1. Backend (server)

```bash
cd server
cp .env.example .env   # then edit with your MySQL credentials
mysql -u your_user -p -e "CREATE DATABASE camera_store_db;"
mysql -u your_user -p camera_store_db < models/schema.sql
npm install
npm run dev
```

The API will run at `http://localhost:5000`.

### 2. Frontend (client)

```bash
cd client
npm install
npm run dev
```

The React app will run at `http://localhost:5173` and talk to the API.

You can upload photography photos in the UI, and they will be stored on the server file system with metadata recorded in the MySQL `photos` table.