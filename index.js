const express = require('express');

const app = express();
const PORT = process.env.PORT || 3000;

app.get('/', (req, res) => {
    res.send(`
        <!DOCTYPE html>
        <html lang="vi">
        <head>
            <meta charset="UTF-8">
            <title>Node.js CI/CD</title>
            <style>
                body {
                    font-family: Arial, sans-serif;
                    background: #f4f6f9;
                    text-align: center;
                    padding: 60px;
                }

                h1 {
                    color: #339933;
                }
            </style>
        </head>
        <body>
            <h1>Hello Node.js - Version 1</h1>
            <h2>GitHub Actions CI/CD</h2>
            <p>Framework: Express</p>
            <p>Hosting: Render</p>
            <p>Node.js: ${process.version}</p>
            <p>Sinh vien: Danh Mui</p>
        </body>
        </html>
    `);
});

app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on port ${PORT}`);
});
