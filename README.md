# 🚀 Zorvyn Assignment

A full-stack web application built using modern technologies to demonstrate core development skills including authentication, CRUD operations, and deployment.

---

## 📌 Project Overview

This project is developed as part of an assignment to showcase full-stack development capabilities. It includes:

- User authentication & authorization
- Role-based access (Admin / Analyst / User)
- CRUD operations
- Responsive frontend UI
- RESTful API integration

---

### You can explore the deployed application here:
You can explore the application using the links below:

🌐 Frontend (Live App):
https://zorvyn-assignment-woad.vercel.app/

⚙️ Backend (API Server):
https://zorvyn-assignment-hr7c.onrender.com/


Use the following credentials to log in:

👑 Admin
Email: email-admin@gmail.com
Password: qwerty

📊 Analyst
Email: email-analyst@gmail.com
Password: qwerty

👀 Viewer
Email: email-viewer@gmail.com
Password: qwerty

---
## 🛠️ Tech Stack

### Frontend
- React.js (Vite)
- Tailwind CSS / CSS
- Axios

### Backend
- Node.js
- Express.js

### Database
- MongoDB (Mongoose)

### Deployment
- Frontend: Vercel
- Backend: Render

---

## ⚙️ Features

- 🔐 User Authentication (Login/Register)
- 👥 Role-based Access Control
- 📊 Record Management (Create, Read, Update, Delete)
- 📈 Dashboard Summary (Income/Expense aggregation)
- 🌐 REST API Integration
- 📱 Responsive UI

---

## 📂 Project Structure
```
zorvyn_assignment/
│
├── frontend/ # React frontend (Vite)
│ ├── src/
│ ├── public/
│ └── package.json
│
├── backend/ # Node.js backend
│ ├── controllers/
│ ├── models/
│ ├── routes/
│ ├── middleware/
│ └── server.js
│
└── README.md
```

---

## 🚀 Getting Started

### 1️⃣ Clone the Repository

```
git clone https://github.com/Vedant2210/zorvyn_assignment.git
cd zorvyn_assignment
```
### 2️⃣ Setup Backend
```
cd backend
npm install
npm run dev
```
### Create a .env file in backend:
```
PORT=5000
MONGO_URI=your_mongodb_connection
JWT_SECRET=your_secret_key
```

### 3️⃣ Setup Frontend
```
cd frontend
npm install
npm run dev
```
### 🌐 Environment Variables

Frontend .env (Vite):
```
VITE_API_URL=http://localhost:5000/api
```
