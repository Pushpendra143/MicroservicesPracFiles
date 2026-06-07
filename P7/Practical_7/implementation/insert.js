var MongoClient =require('mongodb').MongoClient;
var url="mongodb://localhost:27017/";
MongoClient.connect(url, function(err,db2) {
    if(err) throw err;
    var dbo=db2.db("qwerty");
    var empdetails={name:"raman",address:"chandigarh"};
    dbo.collection("mycollection1").insertOne(empdetails,function(err,res)
    {
    if(err) throw err;
    console.log("single employee data inserted");
    db2.close();
    });
});
