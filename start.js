const express       = require('express'),
      bodyParser    = require('body-parser'),
      url           = require('url'),
      fs            = require('fs'),
      backend       = require('./service/main.node.js'),
      app           = express(),
      port          = 80;

let dirPath         = "./app",
    urlLinks        = ['*'];

app.get(urlLinks, (req, res) => {
    let q = url.parse(req.url, true);
    let filename
    if (q.pathname == '/') {
        filename = './app/page/home.html';
    }
    else if (q.pathname.includes('.css') || q.pathname.includes('.js') || q.pathname.includes('.html') ||
             q.pathname.includes('.png') || q.pathname.includes('.jpg') || q.pathname.includes('.woff2') || 
             q.pathname.includes('.woff')){
        filename = dirPath + q.pathname;
    }
    // all links
    else{
        filename = dirPath + "/page/" + q.pathname + '.html';
    }
    fs.readFile(filename, function(err, data) {
        if (err) {
            res.writeHead(404, {'Content-Type': 'text/html; charset=utf-8'});
            return res.end("404 Not Found");
        } 
        res.writeHead(200, {'Content-Type': 'text/html; charset=utf-8'});
        res.write(data);
        return res.end();
    });
})

app.listen(port, () => {
    console.log(`Published app on http://localhost:${port}`)
});

app.use(express.static('public'));

app.use(bodyParser.json());