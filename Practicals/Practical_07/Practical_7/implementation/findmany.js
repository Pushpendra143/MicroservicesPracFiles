var MongoClient = require('mongodb').MongoClient;
var url = "mongodb://localhost:27017/";
MongoClient.connect(url, function(err, db2) {
  if (err) throw err;
  var dbo = db2.db("qwerty");
  dbo.collection("mycollection1").find({}).toArray(function(err, result) {
    if (err) throw err;
    console.log(result);
    db2.close();
  });
});


//{ quantity: { $gt: 10 } }
///{ $and: [{ status: "active" }, { quantity: { $gt: 10 } }] }
////{ name: /^a/ }
{ name: /a/ }