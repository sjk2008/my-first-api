
const express = require("express");

const app = express();

// Middleware
app.use(express.json());

// Home API
app.get("/", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Welcome to my Node.js backend!",
        developer: "My First API",
        version: "1.0.0"
    });
});

// Health Check API
app.get("/api/health", (req, res) => {
    res.status(200).json({
        success: true,
        status: "Server is running",
        timestamp: new Date().toISOString()
    });
});

// GET API
app.get("/api/users", (req, res) => {
    res.json({
        success: true,
        users: [
            { id: 1, name: "Suraj" },
            { id: 2, name: "Rahul" }
        ]
    });
});

// POST API
app.post("/api/users", (req, res) => {
    const { name, email } = req.body;

    if (!name || !email) {
        return res.status(400).json({
            success: false,
            message: "Name and email are required"
        });
    }

    res.status(201).json({
        success: true,
        message: "User received successfully",
        user: { name, email }
    });
});

// Server configuration
const PORT = process.env.PORT || 3000;

app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
});
