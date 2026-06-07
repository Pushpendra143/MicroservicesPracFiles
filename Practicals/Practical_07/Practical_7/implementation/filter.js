var MongoClient =require('mongodb').MongoClient;
var url="mongodb://localhost:27017/";
MongoClient.connect(url, function(err,db2) {
    if(err) throw err;
    var dbo=db2.db("qwerty");
    var query={address:/^c/};
    dbo.collection("mycollection1").find(query).toArray(function(err,result)
    {
    if(err) throw err;
console.log(result);
    db2.close();
    });
});
