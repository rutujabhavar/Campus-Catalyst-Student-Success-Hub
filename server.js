// server.js
const express = require('express');
const mysql = require('mysql2');
const app = express();

// Built-in body parsing
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// MySQL connection
const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',       // your DB username
  password: 'pal250714',       // your DB password
  database: 'campuscatalyst'
});

db.connect((err) => {
  if (err) throw err;
  console.log('Connected to MySQL database!');
});

// Registration endpoint
app.post('/register', (req, res) => {
  const { full_name, email, password, college_name, course, year_of_study } = req.body;

  // Check if email already exists
  const checkSql = 'SELECT * FROM users WHERE email = ?';
  db.query(checkSql, [email], (err, result) => {
    if (err) return res.status(500).send('Database error');
    if (result.length > 0) return res.status(400).send('Email already registered');

    // Insert new user
    const insertSql = `INSERT INTO users (full_name, email, password, college_name, course, year_of_study)
                       VALUES (?, ?, ?, ?, ?, ?)`;
    db.query(insertSql, [full_name, email, password, college_name, course, year_of_study], (err, result) => {
      if (err) return res.status(500).send('Error inserting user');
      res.send('User registered successfully!');
    });
  });
});

// Start server
app.listen(3000, () => {
  console.log('Server running on http://localhost:3000');
});