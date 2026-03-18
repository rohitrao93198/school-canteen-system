# 🍽️ School Canteen Management System

## 📌 Overview

This is a frontend application built using React that simulates a school canteen ordering system.

Users can:

- View snacks
- Create students
- Place orders
- Track total spending per student

---

## ⚙️ Setup Instructions

### 1. Clone Repository

git clone <your-github-link>

### 2. Install Dependencies

npm install

### 3. Run Frontend

npm run dev

### 4. Run Mock Backend (JSON Server)

npx json-server --watch db.json --port 3000

---

## 🛠️ Libraries Used

- React (Vite)
- React Router DOM
- React Hook Form
- Tailwind CSS
- JSON Server (Mock API)

---

## 🧪 Mock Data Approach

Since no real backend was provided, a mock backend was created using JSON Server.

- All data is stored in a local `db.json` file
- REST APIs are simulated using JSON Server
- CRUD operations are handled using fetch API

### API Endpoints Used:

- GET /snacks
- GET /students
- GET /orders
- POST /students
- POST /orders
- PATCH /snacks/:id
- PATCH /students/:id

---

## 🚀 Features

- Snack listing
- Student management
- Order placement
- Real-time UI updates
- Order history tracking

---

## 👨‍💻 Author

Rohit Yadav

---
