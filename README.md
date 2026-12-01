# E-Commerce Platform & Order Management System

![Python](https://img.shields.io/badge/Python-3.11-blue?logo=python)
![Django](https://img.shields.io/badge/Django-5.2%20%7C%20DRF-green?logo=django)
![React](https://img.shields.io/badge/React-18-61DAFB?logo=react)
![MySQL](https://img.shields.io/badge/MySQL-8.0-orange?logo=mysql)
![REST API](https://img.shields.io/badge/REST%20API-Token%20Auth-purple)

## 📌 Project Overview
A full-stack e-commerce web platform and order management system engineered with a **Django REST Framework** backend, **MySQL** relational database architecture, and a modular **React.js** frontend using state management and the Fetch API.

---

## 🚀 Key Highlights & Resume Alignments
- **Product Catalog, Cart & Order Tracking**: Supports category filtering, SKU search, persistent shopping cart mutations, atomic checkout with stock deduction, and multi-stage order tracking (`PENDING` → `CONFIRMED` → `SHIPPED` → `DELIVERED`).
- **RESTful APIs with Token Authentication**: Implemented DRF endpoints for CRUD operations on products, customer profiles, cart items, and orders secured via `TokenAuthentication`.
- **Modular React.js Frontend**: Built isolated components (`ProductCatalog`, `CartDrawer`, `OrderTracker`) communicating asynchronously via `src/services/api.js` using the Fetch API.
- **Optimized MySQL Schema**: Designed relational tables (`backend/sql/mysql_schema.sql`) with strict foreign key constraints (`ON DELETE RESTRICT` / `CASCADE`), unique SKU constraints, and composite indexes (`idx_product_active_cat`, `idx_order_user_status`).

---

## 📂 Repository Structure
```
Ecommerce-Platform-Order-Management/
├── backend/
│   ├── config/                # Django settings (MySQL & SQLite), root URLs
│   ├── accounts/              # Token auth, registration & CustomerProfile CRUD
│   ├── store/                 # Category & Product models, DRF ViewSets, seed command & tests
│   ├── orders/                # Cart, CartItem, atomic Checkout & Order tracking
│   ├── sql/mysql_schema.sql   # Production MySQL DDL with foreign keys & indexes
│   ├── manage.py
│   └── requirements.txt
├── frontend/
│   ├── src/
│   │   ├── components/        # ProductCatalog, CartDrawer, OrderTracker
│   │   ├── services/api.js    # Fetch API wrapper with Token auth headers
│   │   ├── App.jsx            # State management & layout
│   │   └── App.css
│   ├── package.json
│   └── vite.config.js
└── README.md
```

---

## 📊 Running Locally

### 1. Backend (Django REST API)
```bash
cd backend
python manage.py migrate
python manage.py seed_store
python manage.py test
python manage.py runserver
```
*(To use MySQL instead of local SQLite, set `DB_ENGINE=mysql`, `DB_NAME`, `DB_USER`, and `DB_PASSWORD` environment variables.)*

### 2. Frontend (React + Vite)
```bash
cd frontend
npm install
npm run dev
```

---

## 👤 Author
**Kunisetty Giridhar Sai**  
- Email: [kunisettygiridharsai@gmail.com](mailto:kunisettygiridharsai@gmail.com)  
- LinkedIn: [linkedin.com/in/kunisetty-giridhar-sai](https://linkedin.com/in/kunisetty-giridhar-sai)  
- GitHub: [github.com/KUNISETTY-GIRIDHAR-SAI](https://github.com/KUNISETTY-GIRIDHAR-SAI)
