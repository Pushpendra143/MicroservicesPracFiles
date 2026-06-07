// main file

const http = require('http');
const Pushpendra = require('./DateTimeModule');

const port = 3000;

const server = http.createServer((req, res) => {
    res.writeHead(200, {'Content-Type': 'text/html'});
    res.write(' Pushpendra!! Current Date and Time: '+ Pushpendra.currentDateTime());
    res.end();
}) 

server.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
})