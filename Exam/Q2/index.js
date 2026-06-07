const http = require("http");
const url = require("url");

function checkEligibility(age, weight) {
  if (age > 18 && weight > 40) {
    return "Eligible";
  } else {
    return "Not eligible";
  }
}

const server = http.createServer((req, res) => {
  const query = url.parse(req.url, true).query;
  let age = parseInt(query.age);
  let weight = parseInt(query.weight);

  res.writeHead(200, { "Content-Type": "text/plain" });

  if (!isNaN(age) && !isNaN(weight)) {
    res.end(checkEligibility(age, weight));
  } else {
    res.end("Please provide age and weight like: http://localhost:3000/?age=20&weight=50");
  }
});

server.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});