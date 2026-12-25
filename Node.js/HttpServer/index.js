
const http = require("http")
const fs = require("fs")
const server = http.createServer((req ,res) =>{
  const log = `${Date.now()} , ${req.url}: New Request Recived :\n`
  fs.appendFile("./log.txt" , log , (err , data) =>{
     res.end("hello Form server")
  })
  
})

server.listen(8080 ,()=> console.log("Servert id s atarded")
 )