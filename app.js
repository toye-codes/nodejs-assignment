const http = require ("http")

const app = http.createServer((req, res) => {
    res.writeHead(200, { "Content-Type": "text/plain" });
    const route = req.url;

    //checks for routes
    if (route === "/") {
        console.log("Hello, welcome to my server")
        return res.end("Hello, welcome to my server");
    } else if (route === "/about") {
        console.log("Hi, I am Akintoye and this is my backend journey in 3D")
        return res.end("Hi, I am Akintoye and this is my backend journey in 3D")
    } else {
        res.end("404 Route not Found")
    }
    
});


app.listen(8000, () => {
  console.log("Server is running on port 8000");
})