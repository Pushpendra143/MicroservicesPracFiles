var mysql = require('mysql2');

var con = mysql.createConnection(
{
    host: "localhost",
    user: "admin",
    password: "admin",
    database: "pushpendra",
    port: 50997
}
);

con.connect(function(err) {
    if (err) throw err;
    console.log("Connected");

    con.query(
        "Create table customer (order_id int primary key, name varchar(50), address varchar(100), phone varchar(20))",
        function(err) {
            if (err) throw err;
            console.log("Created Table");
        }
    );
});