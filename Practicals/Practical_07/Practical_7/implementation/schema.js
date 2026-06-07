var parseSchema = require('mongodb-schema');
const MongoClient = require("mongodb").MongoClient;
const url = 'mongodb://localhost:27017/';

// Database name
/*const databasename = "db2";

MongoClient.connect(url).then((client) => {
const connect = client.db(databasename)
connect.listCollections().toArray(function(err, names) {
	if(!err) {
		console.log(names)
	}
});
}).catch((err) => {

// Printing the error message
console.log(err.Message);
})

*/

MongoClient.connect(url, { useNewUrlParser: true }, function(err, client) {
    if (err) return console.error(err);
    const db = client.db("db2");
    parseSchema(db.collection('mycollection').find().limit(1), {semanticTypes: true},function(err, schema) {
        if (err) return console.error(err);
        //console.log(schema);
        schema.fields.forEach(element=>{
            console.log(element.name + " - " + element.type);
        });
        client.close();
    });
});
