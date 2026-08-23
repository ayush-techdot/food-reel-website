# 🍔 Food Reel Website

Food Reel Website is a full-stack food discovery and food-partner platform where users can discover food content through short videos, while food partners can create and upload food posts.

The project provides separate authentication flows for users and food partners, video upload support, food interactions, and profile functionality.

---

## ✨ Features

* 🎥 Food discovery through short-form videos
* 👤 User authentication and profiles
* 🏪 Food-partner authentication and profiles
* ❤️ Like functionality for food posts
* 📹 Video upload support using ImageKit
* 🔐 JWT-based authentication
* 🍪 Cookie-based authentication state
* 🗄️ MongoDB database integration
* 📱 React-based frontend
* ⚡ Express.js REST API

---

## 🛠️ Tech Stack

### Frontend

* React
* Vite
* Axios
* React Router

### Backend

* Node.js
* Express.js
* MongoDB
* Mongoose
* JWT
* Multer
* bcryptjs
* cookie-parser

### Media Storage

* ImageKit

---

## 📋 Requirements

Before running the project, make sure you have:

* [Node.js](https://nodejs.org/) installed
* npm installed
* MongoDB database
* ImageKit account

For local MongoDB development, install and run MongoDB on your machine.

---

## 📁 Project Structure

```text
Food-Reel-Website/
│
├── backend/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   ├── uploads/
│   ├── .env.example
│   └── ...
│
├── frontend/
│   ├── src/
│   ├── public/
│   └── ...
│
├── .gitignore
├── package.json
├── package-lock.json
└── README.md
```

The repository is divided into two applications:

* **backend** — REST API, authentication, database operations, and media upload logic
* **frontend** — React/Vite application containing the user and food-partner interfaces

---

## 🚀 Installation

Clone the repository:

```bash
git clone <your-repository-url>
cd Food-Reel-Website
```

Install root dependencies:

```bash
npm install
```

Install backend dependencies:

```bash
cd backend
npm install
```

Install frontend dependencies:

```bash
cd ../frontend
npm install
```

Return to the project root:

```bash
cd ..
```

---

## 🔐 Environment Setup

The backend reads configuration from a `.env` file inside the `backend` directory.

Create:

```text
backend/.env
```

You can use `backend/.env.example` as a template.

Example:

```env
JWT_SECRET=your_jwt_secret_key

MONGODB_URI=mongodb://localhost:27017/food-view

IMAGEKIT_PUBLIC_KEY=your_imagekit_public_key
IMAGEKIT_PRIVATE_KEY=your_imagekit_private_key
IMAGEKIT_URL_ENDPOINT=https://ik.imagekit.io/your_imagekit_id
```

### Where to get each value

#### JWT_SECRET

Generate a long random string yourself. It is used to sign and verify JWT authentication tokens.

#### MONGODB_URI

You can either use:

* A local MongoDB instance
* MongoDB Atlas

For local development:

```env
MONGODB_URI=mongodb://localhost:27017/food-view
```

For MongoDB Atlas, copy the connection string provided by your Atlas dashboard.

#### ImageKit

Create an ImageKit account and obtain:

* `IMAGEKIT_PUBLIC_KEY`
* `IMAGEKIT_PRIVATE_KEY`
* `IMAGEKIT_URL_ENDPOINT`

**Never commit your actual `.env` file or private API keys to GitHub.**

---

## ⚠️ Frontend API Configuration

Currently, the frontend uses hardcoded backend URLs pointing to:

```text
http://localhost:3000
```

Therefore, during local development:

* Backend → `http://localhost:3000`
* Frontend → `http://localhost:5173`

If you change the backend host or deploy the application, update the API URLs in the frontend source code accordingly.

---

## ▶️ Running the Project

### Run both frontend and backend

From the project root:

```bash
npm run dev
```

This starts:

```text
Backend  → http://localhost:3000
Frontend → http://localhost:5173
```

### Run separately

Backend only:

```bash
npm run backend
```

Frontend only:

```bash
npm run frontend
```

Or run them directly from their respective directories.

#### Backend

```bash
cd backend
npm run dev
```

#### Frontend

```bash
cd frontend
npm run dev
```

---

## 📜 Available Scripts

### Root

| Command            | Description                          |
| ------------------ | ------------------------------------ |
| `npm run dev`      | Starts frontend and backend together |
| `npm run backend`  | Starts only the backend              |
| `npm run frontend` | Starts only the frontend             |

### Backend

| Command       | Description                         |
| ------------- | ----------------------------------- |
| `npm run dev` | Runs the API server with watch mode |
| `npm start`   | Runs the API server normally        |

### Frontend

| Command           | Description                        |
| ----------------- | ---------------------------------- |
| `npm run dev`     | Starts the Vite development server |
| `npm run build`   | Builds the frontend for production |
| `npm run preview` | Previews the production build      |
| `npm run lint`    | Runs ESLint                        |

---

## 🔌 API Overview

### Base URL

```text
http://localhost:3000
```

### Health Check

```http
GET /
```

### User Authentication

```http
POST /api/auth/user/register
POST /api/auth/user/login
GET  /api/auth/user/logout
```

### Food Partner Authentication

```http
POST /api/auth/food-partner/register
POST /api/auth/food-partner/login
GET  /api/auth/food-partner/logout
```

### Food

```http
GET  /api/food/
POST /api/food/
POST /api/food/like
```

### Food Partner

```http
GET /api/food-partner/:id
```

Some routes require an authenticated user or food-partner session.

---

## 🔑 Authentication

The application provides separate authentication flows for:

* Users
* Food partners

Authentication uses:

* JSON Web Tokens (JWT)
* HTTP cookies
* Protected backend routes

Passwords are securely handled using `bcryptjs`.

---

## 🌐 CORS

During local development, the backend allows requests from:

```text
http://localhost:5173
```

Make sure the frontend and backend ports match the configuration when running the project locally.

---

## 🐛 Troubleshooting

### Backend does not start

Check that:

* `backend/.env` exists
* MongoDB is running
* `MONGODB_URI` is correct
* ImageKit credentials are correct
* Port `3000` is available

### Frontend does not start

Check that:

* Node.js and npm are installed
* Frontend dependencies are installed
* Port `5173` is available

### Authentication requests fail

Make sure:

* The backend is running
* The frontend is pointing to `http://localhost:3000`
* Your JWT secret is configured
* Cookies are being handled correctly
* CORS allows `http://localhost:5173`

### Video uploads fail

Check:

* ImageKit credentials
* ImageKit endpoint
* File upload configuration
* Backend logs for upload errors

---

## 🔒 Security

The following files and directories should **not** be committed to the repository:

```text
.env
backend/.env
node_modules/
backend/uploads/
```

Make sure your `.gitignore` contains the necessary entries.

Never expose:

* ImageKit private keys
* MongoDB credentials
* JWT secrets
* Other private environment variables

---

## 📌 Development Notes

* The backend currently runs on port `3000`.
* The frontend currently runs on port `5173`.
* The frontend currently uses hardcoded local backend URLs.
* `backend/.env.example` is included as the environment configuration template.
* CORS is configured for the local Vite development server.

---

## 📄 License

Copyright © 2026 Ayush Kumar. All rights reserved.

This project is **not open source**.

You may view the source code for educational and reference purposes. However, copying, modifying, redistributing, reproducing, republishing, or using substantial portions of this project or its source code in another project is not permitted without prior permission from the author.

The repository's source code, design, implementation, and documentation remain the property of the author.

---

## 👨‍💻 Author

**Ayush Kumar**

If you find this project useful or interesting, feel free to explore the repository and learn from its implementation.
