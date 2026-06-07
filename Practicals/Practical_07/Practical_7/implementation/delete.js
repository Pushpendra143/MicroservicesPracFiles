var MongoClient =require('mongodb').MongoClient;
var url="mongodb://localhost:27017/";
MongoClient.connect(url, function(err,db2) {
    if(err) throw err;
    var dbo=db2.db("qwerty");
    dbo.collection("mycollection1").deleteOne({},function(err,res)
    {
    if(err) throw err;
    console.log("Single Record Deleted");
    db2.close();
    });
});
