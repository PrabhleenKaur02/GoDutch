# 💰 GoDutch Finance Backend

A production-ready backend system for managing financial records with role-based access control and analytics dashboards.

---

## 🚀 Features

* 🔐 JWT Authentication
* 🛡️ Role-Based Access Control (Admin, Analyst, Viewer)
* 💰 Financial Records Management (CRUD + Soft Delete)
* 📊 Advanced Dashboard Analytics
* 📄 Pagination & Filtering
* ⚡ Optimized Queries with Indexing
* 🧠 Centralized Error Handling

## 🧠 Key Design Decisions

### 1. Layered Architecture

Separated routes, services, and models to maintain clean code and scalability.

### 2. RBAC Implementation

Used a reusable `requireRole()` middleware to enforce role-based access at the route level.

### 3. Soft Deletes

Used `deleted_at` instead of hard deletes to preserve historical financial data.

### 4. Pagination + Filtering

Implemented dynamic SQL queries with pagination to handle large datasets efficiently.

### 5. Dashboard Analytics

Built a single endpoint to return:

* Total Income
* Total Expense
* Net Balance
* Top Categories
* Monthly Breakdown

### 6. Indexing

Added index on `user_id` to optimize query performance.

---

## 🛠️ Tech Stack

* Node.js + Express
* TypeScript
* PostgreSQL
* JWT (Authentication)


### Run

```bash
npm run dev
```

---

## 💡 Future Improvements

* 📈 Predictive analytics (regression-based forecasting)
* ⚡ Redis caching for dashboard
* 🔐 Multi-factor authentication
* 🌐 API Gateway integration

---

## 👩‍💻 Author

Prabhleen Kaur
Backend Developer | Data Enthusiast
