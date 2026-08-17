const express = require("express");
const path = require("path");

const app = express();

const PORT = process.env.PORT || 10000;

// Serve files from the same folder as server.js
app.use(express.static(__dirname));

// Health check
app.get("/health", (req, res) => {
    res.json({
        status: "ok",
        app: "StudyMate AI"
    });
});

// Main page
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "index.html"));
});

// Start server
app.listen(PORT, "0.0.0.0", () => {
    console.log(`StudyMate AI running on port ${PORT}`);
});  
 
