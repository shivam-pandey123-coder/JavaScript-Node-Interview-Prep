function throttle(fn , delay){
  let lastCall = 0 ;
  return function(...args){
    const now = Date.now();
    if(now - lastCall < delay ){
      return;
    }
    lastCall = now ;
    return fn(...args)
  }
}

const Message = (query) =>{
  console.log(`Sending messages ${query}`)
}

const sendMessageWithDelay = throttle(Message , 1000 * 2)
sendMessageWithDelay("hi")
sendMessageWithDelay("hi sir")
sendMessageWithDelay("hi sir how are you ")
sendMessageWithDelay("hi sir ji when will our noext cohort will come ")