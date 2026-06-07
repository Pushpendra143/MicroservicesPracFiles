var MongoClient = require('mongodb').MongoClient;
var url = "mongodb://localhost:27017/";

MongoClient.connect(url, function(err, db2) {
    if (err) throw err;
    
    var dbo = db2.db("prac7");
    
    // Find employees with age greater than 17
    dbo.collection("employee").find({ age: { $gt: 17 } }).toArray(function(err, result) {
        if (err) throw err;
        console.log("employee with age > 17:");
        console.log(result);
        db2.close();
    });
});