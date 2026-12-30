const express = require("express");
const cors = require("cors");
require("dotenv").config();

// Create Express application
const app = express();

// Allow frontend to communicate with backend
app.use(cors({
    origin: "http://localhost:5173"
}));

// Allow backend to receive JSON data
app.use(express.json());

// Test API route
app.get("/", (req, res) => {
    res.send("Welcome to Lumora Backend!");
});

// Start backend server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Lumora server running on port ${PORT}`);
});