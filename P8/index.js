const express = require("express");
const path = require("path");
const bodyParser = require("body-parser");

const app = express();

// ===== simple request logger (helps debug) =====
app.use((req, res, next) => {
  console.log(new Date().toISOString(), req.method, req.url, 'AUTH=', req.headers.authorization || '<none>');
  next();
});

// ===== BASIC AUTH MIDDLEWARE (robust) =====
function authentication(req, res, next) {
  const authheader = req.headers.authorization;

  if (!authheader || !authheader.startsWith('Basic ')) {
    res.setHeader('WWW-Authenticate', 'Basic realm="Employee Management"');
    return res.status(401).send('Authentication required.');
  }

  const base64 = authheader.split(' ')[1] || '';
  let decoded = '';
  try {
    decoded = Buffer.from(base64, 'base64').toString('utf8');
  } catch (err) {
    res.setHeader('WWW-Authenticate', 'Basic realm="Employee Management"');
    return res.status(400).send('Bad Authorization header.');
  }

  const parts = decoded.split(':');
  const user = parts[0];
  const pass = parts.slice(1).join(':'); // in case password contains ':'

  if (user === 'admin' && pass === 'pass') {
    return next();
  } else {
    res.setHeader('WWW-Authenticate', 'Basic realm="Employee Management"');
    return res.status(401).send('Invalid Credentials');
  }
}

// ===== apply authentication for everything =====
app.use(authentication);

// ===== middleware =====
app.use(bodyParser.urlencoded({ extended: false }));
app.use(bodyParser.json());

// ===== static files (protected because auth is applied first) =====
app.use(express.static(path.join(__dirname, 'public')));

// ===== test routes =====
app.get('/force401', (req, res) => {
  // Force a 401 with the header so we can test the popup
  res.setHeader('WWW-Authenticate', 'Basic realm="Force-Test"');
  return res.status(401).send('Force auth required.');
});

// quick whoami to inspect what auth header the browser sent
app.get('/whoami', (req, res) => {
  res.json({ authorization: req.headers.authorization || null });
});

// existing data & API (example)
let employees = [
  { name: 'Pushpendra', designation: 'Manager', email: 'pushpendra@example.com', phone: '9876543210' },
  { name: 'Meet', designation: 'Developer', email: 'meet@example.com', phone: '9876543211' }
];

app.get('/api/all', (req, res) => res.json(employees));

const port = process.env.PORT || 5050;
app.listen(port, () => console.log(` Server running at http://localhost:${port}`));