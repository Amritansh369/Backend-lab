const fs = require('fs')
const path = require('path')
const url = require('url')
const http = require('http')
http.createServer((req, res) => {
    let filepath = ''
    const urli = url.parse(req.url, true)
    if (urli.pathname === '/') {
        filepath = path.join(__dirname, 'index.html')
    }
    else if (urli.pathname === '/services') {
        filepath = path.join(__dirname, 'services.html')
    }
    else if (urli.pathname === '/contact') {
        filepath = path.join(__dirname, 'contact.html')
    }
    else {
        filepath = path.join(__dirname, 'about.html')
    }
    fs.readFile(filepath, (err, data) => {
        if (err) {
            res.writeHead(404, { 'Content-Type': 'text/html' })
            res.end('<h1>404 Page Not Found</h1>')
        }
        else {
            res.writeHead(200,{'Content-Type':'text/html'})
            res.end(data)
        }
    })
}).listen(3000, () => {
    console.log("Server is listening on port 3000 http://127.0.0.1:3000")
})
