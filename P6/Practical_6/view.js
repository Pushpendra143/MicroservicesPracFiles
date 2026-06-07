var mysql=require('mysql2');
var con =mysql.createConnection(
    {
        host:"localhost",
        user:"root",
        password:"Shreehari123",
        database:"MicroP6"
    }
);
con.connect(function(err)
{
    if(err) throw err;
    console.log("Connected");
    con.query("DELETE FROM Customers WHERE phonenumber = 1232435454;" ,function (err,result )
    {
        if(err) throw err;
        console.log(result);

});
});