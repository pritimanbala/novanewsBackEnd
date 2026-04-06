// const express = require('express');
// const cors = require('cors');
// const app = express();
import express from "express";
import cors from "cors";

const app = express();

app.use(cors());
app.use(express.json());

app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body;
  
  // Your authentication logic here
  if (email && password) {
    res.json({ success: true, data: {email, password}});
  } else {
    res.status(400).json({ error: 'Email and password required' });
  }
});

app.listen(3001, () => {
  console.log('Backend server running on port 3001');
});