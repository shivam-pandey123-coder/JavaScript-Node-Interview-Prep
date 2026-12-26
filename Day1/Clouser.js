function outer(){
  let count  = 0;

  function inner(){
    count++
    console.log(count);
    
  }
  return inner;
}
const p1  = outer()
p1()
p1()
p1()