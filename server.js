const express = require('express');
const path = require('path');
const app = express();

app.use(express.urlencoded({ extended: true }));

let user_name = "";

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

app.post('/submit', (req, res) => {
    user_name = req.body.userName;
    res.redirect('/hello');
});

app.get('/hello', (req, res) => {
    res.send(`
        <div style="font-family: sans-serif; text-align: center; margin-top: 150px;">
            <h1 style="font-size: 60px;">Hello, ${user_name}!</h1>
            <a href="/" style="font-size: 18px;">Back to start</a>
        </div>
    `);
});

app.listen(3000, () => console.log('Server is running on http://localhost:3000'));