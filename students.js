const express = require('express');
const router = express.Router();
const Student = require('../models/Student');

// Register
router.post('/register', async (req, res) => {
  try {
    const student = new Student(req.body);
    await student.save();
    res.json({ success: true, student });
  } catch (err) {
    res.json({ error: err.message });
  }
});

// Login
router.post('/login', async (req, res) => {
  try {
    const student = await Student.findOne({
      email: req.body.email,
      password: req.body.password
    });
    if (student) {
      res.json({ success: true, student });
    } else {
      res.json({ error: 'Invalid email or password' });
    }
  } catch (err) {
    res.json({ error: err.message });
  }
});

module.exports = router;