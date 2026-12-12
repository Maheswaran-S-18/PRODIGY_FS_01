
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const session = require("express-session");
const MongoStore = require("connect-mongo");
require("dotenv").config();

const User = require("./models/UserModel");

const app = express();

// Middleware
app.use(cors({
    origin: "http://127.0.0.1:5500",
    credentials: true
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Session configuration
app.use(session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    store: MongoStore.create({
        mongoUrl: process.env.MONGO_URI,
        collectionName: "sessions"
    }),
    cookie: {
        maxAge: 24 * 60 * 60 * 1000,
        httpOnly: true,
        secure: false,
        sameSite: "lax"
    }
}));

// Home route
app.get("/", (req, res) => {
    res.send("Welcome to Secure Authentication Backend!");
});

// Registration
app.post("/register", async (req, res) => {
    try {
        const { name, email, password } = req.body;

        if (!name || !email || !password) {
            return res.status(400).send("Please fill all fields!");
        }

        const existingUser = await User.findOne({ email });

        if (existingUser) {
            return res.status(400).send("Email already registered!");
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const newUser = new User({
            name,
            email,
            password: hashedPassword,
            role: "user"
        });

        await newUser.save();

        res.send("Registration successful!");

    } catch (error) {
        console.log("Registration Error:", error);
        res.status(500).send("Registration failed!");
    }
});

// Login
app.post("/login", async (req, res) => {
    try {
        const { email, password } = req.body;

        const user = await User.findOne({ email });

        if (!user) {
            return res.status(400).send("User not found!");
        }

        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) {
            return res.status(400).send("Incorrect password!");
        }

        req.session.userId = user._id;

        res.send("Login successful!");

    } catch (error) {
        console.log("Login Error:", error);
        res.status(500).send("Login failed!");
    }
});

// Authentication middleware
function isAuthenticated(req, res, next) {
    if (req.session.userId) {
        return next();
    }

    return res.status(401).send("Please login first!");
}

// Role-based authorization
async function isAdmin(req, res, next) {
    try {
        const user = await User.findById(req.session.userId);

        if (!user || user.role !== "admin") {
            return res.status(403).send("Access denied!");
        }

        next();

    } catch (error) {
        res.status(500).send("Authorization error!");
    }
}

// Protected dashboard
app.get("/dashboard", isAuthenticated, async (req, res) => {
    try {
        const user = await User.findById(req.session.userId)
            .select("-password");

        if (!user) {
            return res.status(404).send("User not found!");
        }

        res.json({
            message: "Dashboard access granted",
            user
        });

    } catch (error) {
        res.status(500).send("Dashboard error!");
    }
});

// Admin-only route
app.get("/admin", isAuthenticated, isAdmin, (req, res) => {
    res.send("Welcome Admin!");
});

// Logout
app.post("/logout", (req, res) => {
    req.session.destroy((error) => {
        if (error) {
            return res.status(500).send("Logout failed!");
        }

        res.clearCookie("connect.sid");
        res.send("Logout successful!");
    });
});

// MongoDB connection
mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log("MongoDB Connected Successfully!");

        app.listen(5000, () => {
            console.log("Server running on port 5000");
        });
    })
    .catch((error) => {
        console.log("MongoDB Connection Error:", error.message);
    });
