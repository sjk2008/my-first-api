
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
let users = [];

//get users list
app.get("/api/users", (req, res) => {
    res.json({
        success: true,
        users: users
    });
});


//post users list
app.post("/api/users", (req, res) => {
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

// // GET API
// app.get("/api/users", (req, res) => {
//     res.json({
//         success: true,
//         users: [
//             { id: 1, name: "Suraj", email: "suraj@example.com" },
//             { id: 2, name: "Rahul", email: "rahul@example.com" },
//             { id: 3, name: "Ramesh", email: "ramesh@example.com" },
//             { id: 4, name: "Suresh", email: "suresh@example.com" }
//         ]
//     });
// });


// // POST API
// app.post("/api/users", (req, res) => {
//     const { name, email } = req.body;

//     if (!name || !email) {
//         return res.status(400).json({
//             success: false,
//             message: "Name and email are required"
//         });
//     }

//     res.status(201).json({
//         success: true,
//         message: "User received successfully",
//         user: { name, email }
//     });
//     console.log("Received User:", req.body);
// });


//api visitors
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


// Start server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});