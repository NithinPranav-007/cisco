const net=require('net');
const server= net.createServer((socket)=>
{
    console.log("connection established");
    socket.on('data',(data)=>
    {
        console.log("Client says:",data.toString());
        socket.write(data.toString());
    });
    socket.on('close',()=>{
        console.log("Connection closed");
    });
});
server.listen(4550,'127.0.0.1',()=>
{
    console.log("Server listening on port 127.0.0.1:4550");
});