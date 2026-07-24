const http = require("http");

const server = http.createServer((req, res) => {
  // Log the request path
  console.log(req.url);

  // Send status code
  res.writeHead(200, {
    "Content-Type": "text/plain",
  });

  // Send response body
  res.end("Hello World");
});

// Listen on port 8080
server.listen(8080, () => {
  console.log("Server is listening on port 8080");
});