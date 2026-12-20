function Debounce(fn , Delay){
  let timerId ;
  return function(...args){
    clearTimeout(timerId);
    timerId = setTimeout(()=>{
      fn(...args)
    } , Delay)
  }
}

const search = (query) =>{
  console.log(`searching for ${query}`);
  
}
const debounce = Debounce(search , 1000);

debounce('h')
debounce('ha')
debounce('har')
debounce('hard que')
debounce('hard question of javascript')