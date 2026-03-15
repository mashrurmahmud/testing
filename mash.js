const http = require('http');
const path = require('path');
const fs = require('fs')
// console.log(http);
// to create web server

const server = http.createServer((req, res)=>{
    // res.end('Hello world\n hope you guys doing well');
    if(req.url === '/'){
        let fileName = "index.html";
        const pathName = path.join(process.cwd(), "test", fileName);
        const ext = path.extname(pathName);
        // to read the file System require fs to read the file;
        fs.readFile(pathName, (err, content)=>{
            if(err){
                  //  to insert a status into the head 404 
                res.writeHead(404,{"Content-Type":"text/html"});
                  
                res.end(`<h1>404 page not found</h1>`,"UTF-8");
            }
            else{
                res.writeHead(200,{ "Content-Type":"text/html"});
                res.end(content,"utf-8");
            }
        })
    }


});


// to run server
// 3000 is a port number

server.listen(3000, ()=>{
    console.log(`Server running on port :3000`)
})