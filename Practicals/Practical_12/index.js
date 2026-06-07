const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// In-memory "database"
let students = [
  { id: 1, name: "Pushpendra Thakkar", age: 20 },
];
let nextId = students.length ? Math.max(...students.map(s => s.id)) + 1 : 1;

/*
Features:
- GET /students           
- POST /students          
- GET /students/:id       
- PUT /students/:id       
- DELETE /students/:id    
*/

// Retrieve all students
app.get('/students', (req, res) => {
  res.json(students);
});

// Add a new student
app.post('/students', (req, res) => {
  const { name, age } = req.body;
  if (typeof name !== 'string' || typeof age !== 'number') {
    return res.status(400).json({ error: "Invalid payload. 'name' (string) and 'age' (number) required." });
  }
  const newStudent = { id: nextId++, name, age };
  students.push(newStudent);
  res.status(201).json(newStudent);
});

// Retrieve a specific student by ID
app.get('/students/:id', (req, res) => {
  const id = parseInt(req.params.id, 10);
  const s = students.find(x => x.id === id);
  if (!s) return res.status(404).json({ error: "Student not found." });
  res.json(s);
});

// Update existing student by ID
app.put('/students/:id', (req, res) => {
  const id = parseInt(req.params.id, 10);
  const { name, age } = req.body;
  const idx = students.findIndex(x => x.id === id);
  if (idx === -1) return res.status(404).json({ error: "Student not found." });

  if (name !== undefined) {
    if (typeof name !== 'string') return res.status(400).json({ error: "'name' must be a string." });
    students[idx].name = name;
  }
  if (age !== undefined) {
    if (typeof age !== 'number') return res.status(400).json({ error: "'age' must be a number." });
    students[idx].age = age;
  }

  res.json(students[idx]);
});

// Delete student by ID
app.delete('/students/:id', (req, res) => {
  const id = parseInt(req.params.id, 10);
  const idx = students.findIndex(x => x.id === id);
  if (idx === -1) return res.status(404).json({ error: "Student not found." });
  const deleted = students.splice(idx, 1)[0];
  res.json({ deleted });
});

// Root health check
app.get('/', (req, res) => res.send('Student API is running'));

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});