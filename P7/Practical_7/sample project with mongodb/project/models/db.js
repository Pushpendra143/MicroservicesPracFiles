const mongoose = require('mongoose');

mongoose.connect('mongodb+srv://hem28:Hem@2810@inotebook-cluster.vkrd6d5.mongodb.net/EmployeeDB', { useNewUrlParser: true,  useUnifiedTopology: true  }, (err) => {
    if (!err) { console.log('MongoDB Connection Succeeded.') }
    else { console.log('Error in DB connection : ' + err) }
});

require('./employee.model');


//mongodb://admin:Ramanpreet%409814893327@dbaas229.hyperp-dbaas.cloud.ibm.com:30227,dbaas230.hyperp-dbaas.cloud.ibm.com:30027,dbaas231.hyperp-dbaas.cloud.ibm.com:30199/admin?replicaSet=mydatabase&authMechanism=DEFAULT&tls=true