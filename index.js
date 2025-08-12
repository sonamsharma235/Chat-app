 const express=require('express')
 const app=express()
 const http=require('http')//to create server
 const server=http.createServer(app)//server create http se pr request rendering app se kr rhe h
 const path=require('path')
 const socketio= require('socket.io');
 const io=socketio(server);//return object


 const users={}

 app.use('/',express.static(path.join(__dirname,'public')))
 // middleware -for root path sb static file serve ho/run ho

 //ye io connection create krta h
 io.on('connection',(socket)=>{
    console.log(`connection established1 ${socket.id}`)

    socket.on('send-msg',(data)=>{//listen to some event
      //   console.log(data.msg)
      //  socket.emit('received-msg',{// keval individual ko dikhega
      io.emit('received-msg',{// sbko dikhega-so we use 'io'
         msg:data.msg,
         id:socket.id,
         username:users[socket.id]
       })
    })

    socket.on('login',(data)=>{
      // console.log(data)
      users[socket.id]=data.username;//mapping the socket id with username and store in users object
    })
 })
  
 const port=process.env.PORT || 3000;

 server.listen(port,()=>{
    console.log(`server connected at port ${port}`)
 })












//  socket ke 2 diff types - ek jo server side pe kaam krta history
//   -dusra jo client side pe work krta h

// io ke andr bahut socket h jo user se connect krte h
//   pipeline(bs ye ek baar create krni hoti h)
//io.on()-ye event accept krta h- mtlb .connection event chlata h
        // io
//u1------| |---socket 1
// u2-----| |---socket 2
// u3-----| |---socket 3
// u4-----| |---socket 4

// aur har ek connection ki unique id hoti h

// to ye io connection create karega
//now client----(bidirectional)-----server

