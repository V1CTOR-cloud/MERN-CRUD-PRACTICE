# 👥 User Management App

## 📋 Overview

This project is a **User Management Application** with basic CRUD operations. It includes both backend and frontend parts. User passwords are **encrypted before saving** to the database for security.

---

## ⚙️ Backend

### 🧱 User Schema

Each user includes:

* `photo`: URL or path to the user's photo.
* `username`: Unique string, required.
* `email`: Unique string, required.
* `password`: Encrypted with **bcrypt** before saving to the database.

### 🗂️ API Endpoints

| Method | Route          | Description             |
| ------ | -------------- | ----------------------- |
| POST   | `/users`     | Create a new user       |
| GET    | `/users`     | List all users          |
| GET    | `/users/:id` | Get user details by ID  |
| PUT    | `/users/:id` | Update user information |
| DELETE | `/users/:id` | Delete a user           |

---

## 💻 Frontend

### 🧭 Pages

1. **Create User Form** – Form to register a new user.
2. **Update User Form** – Same UI as Create, pre-filled with selected user data.
3. **User List** – Displays all registered users (name, email, photo).
4. **User Detail** – Shows complete information of a selected user.

### ⚙️ Behavior

* All routes are public (no authentication required).
* Passwords are not displayed in any frontend component.

---

## 🛠️ Tech Stack

**Backend:** Node.js, Express, MongoDB (Mongoose), bcrypt

**Frontend:** React (or preferred framework0, Axios, React Router

**Documentación:** JSDoc

---

## 🚀 Getting Started

<pre class="overflow-visible!" data-start="1508" data-end="1663"><div class="contain-inline-size rounded-2xl relative bg-token-sidebar-surface-primary"><div class="sticky top-9"><div class="absolute end-0 bottom-0 flex h-9 items-center pe-2"><div class="bg-token-bg-elevated-secondary text-token-text-secondary flex items-center gap-4 rounded-sm px-2 font-sans text-xs"></div></div></div><div class="overflow-y-auto p-4" dir="ltr"><code class="whitespace-pre! language-bash"><span><span># Clone repository</span><span>
git </span><span>clone</span><span> <repo_url>

</span><span># Backend setup</span><span>
</span><span>cd</span><span> backend
npm install
npm run dev

</span><span># Frontend setup</span><span>
</span><span>cd</span><span> frontend
npm install
npm start
</span></span></code></div></div></pre>

---

## 🧾 Notes

* Passwords are always hashed before saving.
* The `photo` field can be an image URL or file path.
* API endpoints are public (no JWT protection).
