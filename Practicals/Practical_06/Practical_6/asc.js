var mysql=require('mysql2');
var con =mysql.createConnection(
    {
        host:"localhost",
        user:"root",
        password:"Shreehari123",
        database:"usersmanagement"
    }
);
con.connect(function(err)
{
    if(err) throw err;
    console.log("Connected");
    con.query("select * from customers order by order_id ;" ,function (err,result )
    {
        if(err) throw err;
        console.log(result);

});
});