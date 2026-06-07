var MongoClient =require('mongodb').MongoClient;
var url="mongodb://localhost:27017";
//var url="mongodb+srv://ramanpreet:ramanpreet@9814893327@cluster0.qpe2k.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0";
MongoClient.connect(url ,{useUnifiedTopology: true},function(err,db2) {

    if(err) throw err;
    var dbo=db2.db("qwerty");
    dbo.createCollection("mycollection1" ,function(err,res)
    {
    if(err) throw err;
    console.log(res);
    console.log("collection created");
    db2.close();
    });
});
