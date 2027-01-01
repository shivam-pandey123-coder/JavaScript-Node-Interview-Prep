
const http = require("http")
const fs = require("fs")
const url = require("url")
const server = http.createServer((req ,res) =>{
  const log = `${Date.now()} , ${req.url}: New Request Recived :\n`
  const myUrl = url.parse(req.url , true)
  console.log(myUrl);
  
  fs.appendFile("./log.txt" , log , (err , data) =>{
     res.end("hello Form server")
  })
  switch(myUrl.pathname){
    case "/":
      res.end("HomePage")
      break;
    case "/about":
      const username = myUrl.query.myname;
      res.end(`Hi , ${username}`)
      break;
    case "/search":
      const search = url.query.search_query
      res.end(`here are youre results for search , ${search}`)
    
    default:
      res.end("404 Not Found")
  }
  
})

server.listen(8080 ,()=> console.log("Servert id s atarded")
 )