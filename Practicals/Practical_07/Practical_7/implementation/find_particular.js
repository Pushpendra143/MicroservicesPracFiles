var MongoClient =require('mongodb').MongoClient;
var url="mongodb://localhost:27017/";
var query = {name:/^c/};
MongoClient.connect(url, function(err,db2) {
    if(err) throw err;
    var dbo=db2.db("qwerty");
    dbo.collection("mycollection1").find(query).toArray(function(err,result)
    {
    if(err) throw err;
 // console.log(result);
   console.log(result);
    db2.close();

    });
});
