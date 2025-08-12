 //client side
 const socket=io()//ye chlana pdta h pehle connection establise krne ke liye

 $('#chat-box').hide()

 $('#send-btn').on('click',()=>{//jb btn click ho tb ye event trigger hoga
    const msgText=$('#inp').val();//then wo input se value lega

    if(!msgText)return;
    else{
      socket.emit('send-msg',{msg:msgText})//use emit karega-jb send-msg(user defined event) trigger ho to ye msg bhejega
      $('#inp').val("")//aur input ko empty kr dega
    }
 })

 socket.on('received-msg',(data)=>{
    console.log(data)
    $('#chat').append(`<li class="border mt-2 p-2 rounded-pill"><span class="fw-bold">${data.username}</span>${data.msg}</li>`)
 })

 $('#login-btn').on('click',()=>{
  const username= $('#username').val();

  socket.emit('login',{
   username:username
  })

  $('#login').hide()
  $('#chat-box').show()

    $('#username').val("");

 })