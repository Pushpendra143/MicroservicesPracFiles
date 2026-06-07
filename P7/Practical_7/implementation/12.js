var MongoClient = require('mongodb').MongoClient;
var url = "mongodb://localhost:27017/";

MongoClient.connect(url, function(err, db2) {
    if (err) throw err;
    var dbo = db2.db("student");
    dbo.collection("cba").find({ age: { $gt: 16 } }).toArray(function(err, result) {
        if (err) throw err;
        console.log("Students with age > 16:");
        console.log(result);
        db2.close();
    });
});