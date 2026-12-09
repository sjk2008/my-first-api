
require("dotenv").config();

const express = require("express");
const jwt = require("jsonwebtoken");

const app = express();
const PORT = process.env.PORT || 3000;

// Validate environment variables
if (
    !process.env.JWT_SECRET ||
    !process.env.API_USERNAME ||
    !process.env.API_PASSWORD
) {
    throw new Error("Missing authentication environment variables");
}

app.use(express.json());

// ----------------------------------
// HOME API
// ----------------------------------

app.get("/", (req, res) => {
    res.json({
        message: "Welcome to My First API Page List..",
        status: "Running"
    });
});

// ----------------------------------
// TEST API
// ----------------------------------

app.get("/api/test", (req, res) => {
    res.json({
        success: true,
        message: "API is working successfully!"
    });
});

// ----------------------------------
// HEALTH CHECK API
// ----------------------------------

app.get("/api/health", (req, res) => {
    res.status(200).json({
        success: true,
        status: "Server is running",
        timestamp: new Date().toISOString()
    });
});

// ----------------------------------
// JWT LOGIN API
// ----------------------------------

app.post("/api/login", (req, res) => {

    const { username, password } = req.body;

    if (
        username !== process.env.API_USERNAME ||
        password !== process.env.API_PASSWORD
    ) {
        return res.status(401).json({
            success: false,
            message: "Invalid username or password"
        });
    }

    const token = jwt.sign(
        {
            username: username
        },
        process.env.JWT_SECRET,
        {
            expiresIn: "1h",
            algorithm: "HS256"
        }
    );

    res.status(200).json({
        success: true,
        message: "Login successful",
        token: token,
        expiresIn: "1 hour"
    });
});

// ----------------------------------
// JWT AUTHENTICATION MIDDLEWARE
// ----------------------------------

function authenticateToken(req, res, next) {

    const authHeader = req.headers.authorization;

    const token = authHeader?.startsWith("Bearer ")
        ? authHeader.split(" ")[1]
        : null;

    if (!token) {
        return res.status(401).json({
            success: false,
            message: "Access token required. Please login."
        });
    }

    try {

        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET,
            {
                algorithms: ["HS256"]
            }
        );

        req.user = decoded;

        next();

    } catch (error) {

        return res.status(403).json({
            success: false,
            message: "Invalid or expired token."
        });
    }
}

// ----------------------------------
// USERS ARRAY
// ----------------------------------

let users = [];

// ----------------------------------
// GET USERS LIST (PROTECTED)
// ----------------------------------

app.get("/api/users", authenticateToken, (req, res) => {

    res.json({
        success: true,
        message: "Users retrieved successfully",
        requestedBy: req.user.username,
        users: users
    });

});

// ----------------------------------
// POST USERS (PROTECTED)
// ----------------------------------

app.post("/api/users", authenticateToken, (req, res) => {

    const { name, email } = req.body;

    if (!name || !email) {
        return res.status(400).json({
            success: false,
            message: "Name and email are required"
        });
    }

    const newUser = {
        id: users.length + 1,
        name,
        email
    };

    users.push(newUser);

    console.log("New User:", newUser);

    res.status(201).json({
        success: true,
        message: "User saved successfully",
        user: newUser
    });

});

// ----------------------------------
// VISITOR API (PROTECTED)
// ----------------------------------

app.get("/api/visitor", authenticateToken, (req, res) => {

    const visitor = {
        ip: req.ip,
        userAgent: req.headers["user-agent"],
        time: new Date().toISOString()
    };

    console.log("Visitor:", visitor);

    res.json({
        success: true,
        visitor
    });

});

// ----------------------------------
// SERVER START
// ----------------------------------

app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
});
