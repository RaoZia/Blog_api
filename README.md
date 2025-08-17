# Blog API 📝

A RESTful Blog API built with **Node.js**, **Express.js**, and **MongoDB**.  
This API allows users to **register, log in, create, read, update posts**, and only **admins can delete posts**.  
It uses **JWT Authentication** for security.

---

## 🚀 Features

- User Registration & Login with JWT Authentication
- Role-based Access Control (User & Admin)
- Create, Read, Update blog posts (CRUD)
- Admin-only access to delete posts
- Passwords hashed securely using **bcrypt**

---

## 🛠 Tech Stack

- **Node.js**
- **Express.js**
- **MongoDB + Mongoose**
- **JWT (JSON Web Token)** for authentication
- **bcrypt** for password hashing

---

## 📌 API Endpoints

### **Auth Routes**

- `POST /api/register` → Register new user
- `POST /api/login` → Login user and get token

### **Post Routes**

- `POST /api/posts` → Create a new post (Requires login)
- `GET /api/posts` → Get all posts (Public)
- `GET /api/posts/:id` → Get a single post by ID (Public)
- `PUT /api/posts/:id` → Update a post (Owner only)
- `DELETE /api/posts/:id` → Delete a post (Admin only)

---

## 🔐 Authentication

- Register or login to get a **JWT token**.
- Pass the token in **Authorization header** as:
  ```
  Authorization: Bearer <your_token_here>
  ```

---

## ⚡ Installation & Setup

1. Clone this repo:

   ```bash
   git clone https://github.com/YOUR_USERNAME/blog_api.git
   ```

2. Install dependencies:

   ```bash
   cd blog_api
   npm install
   ```

3. Create a `.env` file in the root and add:

   ```env
   PORT=4000
   MONGO_URL=mongodb://127.0.0.1:27017/users
   JWT_SECRET=your_secret_key
   ```

4. Start the server:
   ```bash
   npm start
   ```

---

## 👨‍💻 Roles

- **User** → Can create, view, and update their own posts.
- **Admin** → Can delete any post.

---
