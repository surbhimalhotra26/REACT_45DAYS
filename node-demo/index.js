const fs = require("fs");

fs.writeFileSync("test.txt", "Good morning");

let data = fs.readFileSync("test.txt", "utf-8");
console.log(data);

const http = require("http");

const server = http.createServer((req, res) => {
  res.write("Hello Surbhi");
  res.end();
});

server.listen(5001, () => {
  console.log("Server running on port 5001");
});