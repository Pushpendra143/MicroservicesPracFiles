var express = require('express');
var path = require("path");
var bodyParser = require('body-parser');
var app = express();

// Employee data
var employees = [
    { name: 'Pushpendra', designation: 'Manager', email: 'pushpendra@example.com', phone: '9876543210' },
    { name: 'Meet', designation: 'Developer', email: 'meet@example.com', phone: '9876543211' }
];

app.use(bodyParser.urlencoded({ extended: false }));
app.use(express.static(path.join(__dirname, './public')));

// Homepage
app.get('/', function (req, res) {
    res.sendFile(path.join(__dirname, './public/index.html'));
});

// Get all employees
app.get('/api/all', (req, res) => {
    res.send(employees);
});

// Get employee by name
app.post('/api/getByName', (req, res) => {
    const emp = employees.find(e => e.name.toLowerCase() === req.body.name.toLowerCase());
    if (!emp) return res.status(404).send('<h2 style="color:red;">Employee Not Found</h2>');
    res.send(emp);
});

// Add new employee
app.post('/api/employees', (req, res) => {
    var employee = {
        name: req.body.name,
        designation: req.body.designation,
        email: req.body.email,
        phone: req.body.phone
    };
    employees.push(employee);
    res.send(employee);
});

// Update employee by Name
app.post('/api/updateByName', (req, res) => {
    var emp = employees.find(e => e.name.toLowerCase() === req.body.currentName.toLowerCase());
    if (!emp) return res.status(404).send('<h2 style="color:red;">Employee Not Found</h2>');

    // Update only provided fields
    if (req.body.name) emp.name = req.body.name;
    if (req.body.designation) emp.designation = req.body.designation;
    if (req.body.email) emp.email = req.body.email;
    if (req.body.phone) emp.phone = req.body.phone;

    res.send(emp);
});

// Delete employee by Name
app.post('/api/deleteByName', (req, res) => {
    const emp = employees.find(e => e.name.toLowerCase() === req.body.name.toLowerCase());
    if (!emp) return res.status(404).send('<h2 style="color:red;">Employee Not Found</h2>');

    const index = employees.indexOf(emp);
    employees.splice(index, 1);
    res.send(`<h3 style="color:green;">Deleted Employee: ${emp.name}</h3>`);
});

// Start server
const port = process.env.PORT || 3000;
app.listen(port, function () {
    console.log(`Server running on http://localhost:${port}`);
});