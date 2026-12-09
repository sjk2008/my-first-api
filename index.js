
const express = require("express");

const app = express();
const PORT = 3000;

app.use(express.json());

// Home API
app.get("/", (req, res) => {
    res.json({
        message: "Welcome to jaipal page. the sexy guy is here.",
        status: "Running"
    });
});

// Test API
app.get("/api/test", (req, res) => {
    res.json({
        success: true,
        message: "API is working successfully!"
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
            { id: 2, name: "Rahul" },
            { id: 3, name: "Ramesh" },
            { id: 4, name: "Suresh" }
        ]
    });
});


app.get("/api/visitor", (req, res) => {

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


// Start server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});