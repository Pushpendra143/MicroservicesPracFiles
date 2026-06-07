var MongoClient = require('mongodb').MongoClient;
var url = "mongodb://localhost:27017/";

MongoClient.connect(url, function(err, db2) {
  if (err) throw err;
  var dbo = db2.db("qwerty");
  var myquery = { address: 'chandigarh' };
  dbo.collection("mycollection1").deleteMany(myquery, function(err, obj) {
    if (err) throw err;
    console.log("document deleted");
    db2.close();
  });
});