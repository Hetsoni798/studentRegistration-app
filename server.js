const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();

app.use(cors());
app.use(bodyParser.json());
app.use(express.static('public'));

const studentRoutes = require('./routes/students');
const courseRoutes = require('./routes/courses');
const enrollmentRoutes = require('./routes/enrollments');

app.use('/api/students', studentRoutes);
app.use('/api/courses', courseRoutes);
app.use('/api/enrollments', enrollmentRoutes);

mongoose.connect('mongodb://localhost:27017/studentDB')
  .then(() => console.log('MongoDB Connected!'))
  .catch(err => console.log(err));

app.listen(3000, () => {
  console.log('Server running on http://localhost:3000');
});