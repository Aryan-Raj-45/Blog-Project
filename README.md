# ✍️ Blog App

Full stack blog application built with **React + Node.js/Express + MongoDB**.

## 📁 Project Structure

```
blog-project/
├── backend/
│   ├── controllers/   # Business logic
│   ├── middleware/    # JWT auth middleware
│   ├── models/        # Mongoose models (User, Post, Comment)
│   ├── routes/        # API routes
│   ├── server.js
│   └── .env.example
└── frontend/
    └── src/
        ├── api/       # Axios API calls
        ├── components/# Navbar, PostCard
        ├── context/   # Auth context
        ├── pages/     # Home, Login, Register, PostDetail, CreatePost, Dashboard
        ├── App.js
        └── index.js
```

## 🚀 Getting Started

### Prerequisites
- Node.js v16+
- MongoDB running locally

### 1. Backend
```bash
cd backend
npm install
copy .env.example .env   # Windows
# cp .env.example .env   # Mac/Linux
npm run dev
```
Runs on: http://localhost:5000

### 2. Frontend
```bash
cd frontend
npm install
npm start
```
Runs on: http://localhost:3000

## 🔌 API Endpoints

| Method | Endpoint               | Auth | Description         |
|--------|------------------------|------|---------------------|
| POST   | /api/auth/register     | No   | Register user       |
| POST   | /api/auth/login        | No   | Login user          |
| GET    | /api/auth/me           | Yes  | Get current user    |
| GET    | /api/posts             | No   | Get all posts       |
| GET    | /api/posts/:id         | No   | Get single post     |
| POST   | /api/posts             | Yes  | Create post         |
| PUT    | /api/posts/:id         | Yes  | Update post         |
| DELETE | /api/posts/:id         | Yes  | Delete post         |
| GET    | /api/posts/my/posts    | Yes  | Get my posts        |
| GET    | /api/comments/:postId  | No   | Get comments        |
| POST   | /api/comments/:postId  | Yes  | Add comment         |
| DELETE | /api/comments/:id      | Yes  | Delete comment      |

## ✨ Features
- 🔐 JWT Authentication (Register/Login)
- 📝 Create, Edit, Delete blog posts
- 💬 Comment on posts (logged-in users)
- 🔍 Search posts by title
- 🏷️ Tags support
- 🖼️ Cover image support (via URL)
- 📊 Author dashboard
