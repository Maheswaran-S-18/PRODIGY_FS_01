# PRODIGY_FS_01
# Secure User Authentication System

## Prodigy Infotech – Full Stack Development Task 01

## 1. Project Overview

This project implements a secure user authentication system using HTML, CSS, JavaScript, Node.js, Express.js, and MongoDB.

It allows users to register, log in securely, and access protected routes. Passwords are encrypted using bcrypt hashing, and user sessions are managed using MongoDB.

## 2. Technologies Used

- **Frontend:** HTML, CSS, JavaScript
- **Backend:** Node.js, Express.js
- **Database:** MongoDB Atlas
- **Password Security:** bcryptjs
- **Session Management:** express-session
- **Session Storage:** connect-mongo

## 3. Project Structure

```text
secure-authentication/
│
├── frontend/
│   ├── index.html
│   ├── register.html
│   ├── dashboard.html
│   ├── css/
│   │   └── style.css
│   └── js/
│       └── script.js
│
└── backend/
    ├── models/
    │   └── UserModel.js
    ├── server.js
    ├── package.json
    ├── package-lock.json
    └── .env
```

## 4. Features

1. User Registration
2. Secure Password Hashing using bcrypt
3. User Login Authentication
4. Session Management
5. Protected Dashboard API
6. Role-Based Access Control
7. Admin-Only Route
8. User Logout

## 5. Installation and Setup

### Step 1: Install Node.js

Install Node.js on your computer.

### Step 2: Install Backend Dependencies

Open the terminal inside the backend folder and run:

```bash
npm install
```

### Step 3: Configure Environment Variables

Create a `.env` file inside the backend folder.

Add the following:

```env
MONGO_URI=your_mongodb_connection_string
SESSION_SECRET=your_secret_key
```

Replace the MongoDB value with your actual MongoDB Atlas connection string.

### Step 4: Start the Backend Server

Run:

```bash
node server.js
```

The server runs on:

```text
http://localhost:5000
```

### Step 5: Run the Frontend

Open the frontend folder in Visual Studio Code.

Right-click `index.html` and select **Open with Live Server**.

Use the Live Server address:

```text
http://127.0.0.1:5500
```

## 6. API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Welcome message |
| POST | `/register` | Register a new user |
| POST | `/login` | Authenticate user |
| GET | `/dashboard` | Protected dashboard API |
| GET | `/admin` | Admin-only access |
| POST | `/logout` | Logout user |

## 7. Password Security

Passwords are hashed using bcryptjs before being stored in MongoDB.

The original password is not stored in the database.

During login, bcrypt compares the entered password with the stored password hash.

## 8. Session Management

The application uses express-session to manage user sessions.

MongoDB stores session information using connect-mongo.

Authenticated users can access protected routes.

## 9. Role-Based Access Control

The application supports two roles:

- **User:** Normal registered user.
- **Admin:** User with administrative access.

Only users with the admin role can access the `/admin` route.

## 10. Database

MongoDB Atlas stores registered user information.

User details include:

- Name
- Email
- Hashed Password
- Role

## 11. Conclusion

This project demonstrates the implementation of a secure user authentication system using full stack web development technologies.

It provides user registration, password hashing, login authentication, session management, protected routes, and role-based access control.

**Project:** Secure User Authentication System  
**Internship:** Prodigy Infotech  
**Task:** Full Stack Development – Task 01
