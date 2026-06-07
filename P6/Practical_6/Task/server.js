var mysql = require('mysql2');
const express = require('express');
const bodyParser = require('body-parser');
const path = require('path');
const app = express();

app.use(bodyParser.urlencoded({ extended: false }));
app.use(bodyParser.json());

 
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

var port = 8080;
 
var con = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "Shreehari123",    
  database: "MicroP6"          
});

 
con.connect(function(err) {
  if (err) throw err;
  console.log("Connected to MySQL");
});

 
var sql = 'INSERT INTO customers (order_id, name, address, phonenumber, age) VALUES (?, ?, ?, ?, ?)';

 
app.post('/api/store', (req, res) => {
  var order = req.body.id;
  var nme = req.body.name;
  var add = req.body.address;
  var phone = req.body.pn;    
  var ag = req.body.age;

  con.query(sql, [order, nme, add, phone, ag], function(err, result) {
    if (err) {
      console.error(err);
      if (err.code === 'ER_DUP_ENTRY') {
        return res.send("Error: Order ID already exists. Please enter a unique ID.");
      }
      return res.status(500).send("Error inserting data");
    }
    console.log(" Entry done");
    res.send("Customer entry done");
  });
});

 
app.get('/api/customers', (req, res) => {
  con.query("SELECT * FROM customers", (err, result) => {
    if (err) throw err;
    res.json(result);
  });
});

 
app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});