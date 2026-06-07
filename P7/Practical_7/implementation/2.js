var MongoClient = require('mongodb').MongoClient;
var url = "mongodb://localhost:27017/";

MongoClient.connect(url, function(err, db2) {
    if (err) throw err;
    
    var dbo = db2.db("prac7");
    
    // Find all documents in the "employee" collection
    dbo.collection("employee").find({}).toArray(function(err, result) {
        if (err) throw err;
        console.log("All employee:");
        console.log(result);
        db2.close();
    });
});