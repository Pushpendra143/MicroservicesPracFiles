var MongoClient = require('mongodb').MongoClient;
var url = "mongodb://localhost:27017/";

MongoClient.connect(url, function(err, db2) {
    if (err) throw err;
    var dbo = db2.db("student");
    var students = [
        { name: "Pushpa", age: 17, address: "Delhi", phone: "9876543210", email: "Pushpa@gmail.com" },
        { name: "Jiya", age: 15, address: "Mumbai", phone: "9876543280", email: "jiya@gmail.com" },
        { name: "Saumya", age: 18, address: "Kolkata", phone: "9988776655", email: "saumya@gmail.com" },
        { name: "Sneha", age: 14, address: "Chennai", phone: "6789012345", email: "sneha@gmail.com" },
        { name: "Arjun", age: 20, address: "Pune", phone: "9988223344", email: "arjun@gmail.com" },
        { name: "Swayam", age: 16, address: "Hyderabad", phone: "9988223344", email: "swayam@gmail.com" },
        { name: "Vikas", age: 19, address: "Jaipur", phone: "9900990099", email: "vikas@gmail.com" },
        { name: "Neha", age: 13, address: "Bangalore", phone: "9060969", email: "neha@gmail.com" },
        { name: "Kiran", age: 21, address: "Lucknow", phone: "9123994560", email: "kiran@gmail.com" },
        { name: "Riya", age: 17, address: "Patna", phone: "7894561230", email: "riya@gmail.com" }
    ];
    dbo.collection("cba").insertMany(students, function(err, res) {
        if (err) throw err;
        console.log("10 student records inserted");
        db2.close();
    });
});