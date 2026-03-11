const mongoose = require('mongoose');

const CourseSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String },
  seats: { type: Number, default: 30 }
});

module.exports = mongoose.model('Course', CourseSchema);