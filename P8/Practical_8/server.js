const express= require('express')
const https=require('https')
const fs=require('fs')
const path=require('path')
const app=express();
app.use('/',(req,res,next)=>{
res.send('hello I am SSL Server !')
})
const options={
key:fs.readFileSync('key.pem'),
cert:fs.readFileSync('cert.pem')
}
const sslServer=https.createServer(options,app);
sslServer.listen(8080,()=>{
console.log('Secure server is listening on port 8080')
})