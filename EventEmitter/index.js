
class MyEventEmitter{
  constructor(){
    this.__event_listeners = {}
  }

  on(event , listener){
    if(!(this.__event_listeners[event])){
      this.__event_listeners[event] = []
    }
    this.__event_listeners[event].push(listener);
    return true
  }

  emit(event , ...args){
    if(!(this.__event_listeners[event])){
      return false
    }

    const listeners = this.__event_listeners[event]
    listeners.forEach((listener) => listener(...args));

  }

  Off(event ,listener){
     if(!(this.__event_listeners[event])){
      return false
    }
    const index = this.__event_listeners[event].indexOf(listener)
    if(index < 0){
      return false
    }
    this.__event_listeners[event].splice(index ,1 )
    return true;
  }
  once(event , listener){
    const wrapperfn = (...args) =>{
      listener(...args)
      this.Off(event, wrapperfn)
    }
    this.on(event ,wrapperfn)
    return true
    
  }
}

const whatsapp = (username) => console.log(`whatsup to user ${username}`)
const e = new MyEventEmitter()
e.on('user:signup' , (username) => console.log("User Sign up" , username))
e.on('user:signup' , (username) => console.log(`sending mail to user ${username}`))
e.once('user:signup' ,whatsapp)
e.on('user:logout' , (username) => setTimeout(()=> console.log(`Logged out ${username}`) , 1000*5))

e.emit('user:signup' , "@Shivam Pandey ")
e.emit('user:signup' , "@Alok ")
e.emit('user:signup' , "@Shiv ")
e.Off('user:signup' , whatsapp)
e.emit('user:signup' , "@Nikhil")
e.emit('user:logout' , "@Shivam Pandey ")
e.emit('user:logout' , "@Shiv ")
e.emit('user:logout' , "@Alok ")