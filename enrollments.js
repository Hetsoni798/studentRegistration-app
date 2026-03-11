const express = require('express');
const router = express.Router();
const Enrollment = require('../models/Enrollment');

// Enroll in a course
router.post('/enroll', async (req, res) => {
  try {
    const enrollment = new Enrollment(req.body);
    await enrollment.save();
    res.json({ success: true, enrollment });
  } catch (err) {
    res.json({ error: err.message });
  }
});

// Get my enrolled courses
router.get('/my-courses/:studentId', async (req, res) => {
  const enrollments = await Enrollment.find({
    studentId: req.params.studentId
  }).populate('courseId');
  res.json(enrollments);
});

module.exports = router;