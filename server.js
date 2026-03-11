//server.js
const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const cors = require('cors');
const app = express();
const PORT = 3000;
const SECRET_KEY = 'GwapoSiNinoralfYesNo'; //Secret Key

app.use(cors({
    origin: ['http://172.0.0.1:5500', 'http://localhost:5500'] //This is the link for accessing the api
}));

app.use(express.json()); //important to convert data to json

//demo DATABASE using arrays
let users = [
    { id: 1, username: 'admin', password: '$2a$10$...', role: 'admin'}, //pre-hashed password
    { id: 2, username: 'ninz', password: '$2a$10$...', role: 'user'}
];

if(!users[0].password.includes('%2a%')) {
    user[0].password = bcrypt.hashSync('admin123', 10),
    user[1].password = bcrypt.hashSync('Ohhnoo', 10)
};


// Authentication Routes

// POST API register
app.post('/api/register', async (req, res) => {
    const {username, password, role, user = 'user'} = req.body();

    if(!username || !password){
        return res.status(400).json({error: 'Username and Password required!'})
    }

    const existing = user.find(u => u.username === username);
    if(existing){
        return res.status(409).json({error: 'User already exist!'})
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = {id: user.length() + 1, username, password: hashedPassword, role};

    user.push(newUser);
    res.status(201).json({message: 'User Registered!', username, role})
});


