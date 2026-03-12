

let currentStudent = null;

// REGISTER
async function register() {
  const name = document.getElementById('regName').value;
  const email = document.getElementById('regEmail').value;
  const password = document.getElementById('regPassword').value;

  if (!name || !email || !password) {
    document.getElementById('regMsg').innerText = 'All fields required!';
    return;
  }

  const res = await fetch('/api/students/register', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, email, password })
  });
  const data = await res.json();

  if (data.success) {
    document.getElementById('regMsg').innerText = 'Registered successfully! Now login.';
  } else {
    document.getElementById('regMsg').innerText = data.error;
  }
}

// LOGIN
async function login() {
  const email = document.getElementById('loginEmail').value;
  const password = document.getElementById('loginPassword').value;

  if (!email || !password) {
    document.getElementById('loginMsg').innerText = 'All fields required!';
    return;
  }

  const res = await fetch('/api/students/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password })
  });
  const data = await res.json();

  if (data.success) {
    currentStudent = data.student;
    document.getElementById('loginMsg').innerText = 'Login successful!';
    document.getElementById('courseSection').style.display = 'block';
    document.getElementById('enrollSection').style.display = 'block';
    loadCourses();
    loadMyCourses();
  } else {
    document.getElementById('loginMsg').innerText = data.error;
  }
}

// LOAD COURSES
async function loadCourses() {
  const res = await fetch('/api/courses');
  const courses = await res.json();
  const tbody = document.getElementById('courseTable');
  tbody.innerHTML = '';
  courses.forEach(c => {
    tbody.innerHTML += `<tr>
      <td>${c.title}</td>
      <td>${c.description}</td>
      <td>${c.seats}</td>
      <td><button onclick="enroll('${c._id}')">Enroll</button></td>
    </tr>`;
  });
}

// ENROLL
async function enroll(courseId) {
  if (!currentStudent) {
    alert('Please login first!');
    return;
  }
  const res = await fetch('/api/enrollments/enroll', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ studentId: currentStudent._id, courseId })
  });
  const data = await res.json();
  if (data.success) {
    alert('Enrolled successfully!');
    loadMyCourses();
  } else {
    alert(data.error);
  }
}

// MY COURSES
async function loadMyCourses() {
  const res = await fetch(`/api/enrollments/my-courses/${currentStudent._id}`);
  const enrollments = await res.json();
  const list = document.getElementById('myCourselist');
  list.innerHTML = '';
  enrollments.forEach(e => {
    list.innerHTML += `<li>${e.courseId.title}</li>`;
  });
}
