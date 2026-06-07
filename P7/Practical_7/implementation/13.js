var MongoClient = require('mongodb').MongoClient;
var url = "mongodb://localhost:27017/";

MongoClient.connect(url, function(err, db2) {
    if (err) throw err;
    var dbo = db2.db("student");
    dbo.collection("cba").deleteMany({ phone: /6/ }, function(err, obj) {
        if (err) throw err;
        console.log(obj.deletedCount + " student(s) deleted where phone contains 6");
        db2.close();
    });
});