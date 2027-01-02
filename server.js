const express = require("express");

const app = express();
const PORT = 3000;

app.use(express.json());

// Home page
app.get("/", (req, res) => {
    res.send(`
        <html>
        <head>
            <title>Jenis DevOps Application</title>
            <style>
                body {
                    background: #101827;
                    color: white;
                    font-family: Arial;
                    text-align: center;
                    padding: 80px;
                }
                h1 { color: #38bdf8; }
                .card {
                    background: #1e293b;
                    padding: 30px;
                    border-radius: 15px;
                    display: inline-block;
                }
            </style>
        </head>
        <body>
            <div class="card">
                <h1>Welcome to Jenis DevOps App</h1>
                <h2>Node.js Application</h2>
                <p>Docker + Jenkins + SonarQube</p>
                <p>CI/CD Pipeline Successfully Running!</p>
                <a href="/api/health">Check API Health</a>
            </div>
        </body>
        </html>
    `);
});

// Health check
app.get("/api/health", (req, res) => {
    res.status(200).json({
        status: "UP",
        application: "Jenis DevOps App",
        version: "1.0.0"
    });
});

// API information
app.get("/api/info", (req, res) => {
    res.json({
        developer: "Jenis",
        application: "Sample Sonar",
        technology: "Node.js",
        port: PORT,
        environment: "Docker"
    });
});

// Start server
app.listen(PORT, "0.0.0.0", () => {
    console.log(`Application running on port ${PORT}`);
});
