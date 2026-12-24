const fs =  require("fs")

// Synchronous 
// fs.writeFileSync("./file.txt" , "HI HELLO EVERYONE")

// fs.writeFile("./file.txt" , "HI HELLO EVERYONE this file is Async" , (err)=>{})

// const result = fs.readFileSync("./file.txt", "utf-8")
// console.log(result);

fs.appendFileSync("./file.txt",  `${Date.now()} Hey There\n`);