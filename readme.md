# 🛍️ Inventory Management Backend

This backend service handles products, coupons, and inventory operations using **Node.js**, **Express**, and **Sequelize ORM**.

---

## ⚙️ Project Setup Instructions

Follow the steps below to set up and run the project locally:

### 1️⃣ Configure Database
Modify database credentials in:

Update:
- `username`
- `password`
- `database`
- `host`

---

### 2️⃣ Install Dependencies
```bash
npm install

mv .env.example .env

create a required database

Run Sequelize migrations to create tables:

npx sequelize db:migrate

Seed default products & coupons into the database:

npx sequelize db:seed:all

6️⃣ Start the Server
npm start