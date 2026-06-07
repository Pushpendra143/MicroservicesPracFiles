var MongoClient = require('mongodb').MongoClient;
var url = "mongodb://localhost:27017/";

MongoClient.connect(url, function(err, db2) {
    if (err) throw err;
    
    // Connect to the 'prac7' database (you can change this to 'student' as per your requirement)
    var dbo = db2.db("prac7");
    
    // Sample student data
    var students = [
        { name: "Jiya", age: 20, address: "Delhi", phone: "9876543210", email: "jiya@gmail.com" },
        { name: "Pushpa", age: 21, address: "Mumbai", phone: "9123456789", email: "pushpa@gmail.com" },
        { name: "krisha", age: 17, address: "Patna", phone: "7894561230", email: "krisha@gmail.com" }
    ];
    
    // Insert data into 'employee' collection (change to 'cba' as per your requirement)
    dbo.collection("employee").insertMany(students, function(err, res) {
        if (err) throw err;
        console.log("Employee records inserted");
        
        // Close the database connection
        db2.close();
    });
});