const net=require('net');
const readline=require('readline');
const server=net.createServer((socket)=>
{
    console.log("connection is estasblished");
    socket.on('data',(data)=>
    {
        console.log("Message from cleint :",data.toString());
        
    });
    const rl=readline.createInterface(
        {
            input:process.stdin,
            output:process.stdout
        });
    rl.on('line',(input)=>
    {
        socket.write(input);
    });
    socket.on('close',()=>
    {   console.log("connection closed");
        rl.close();
    });
});
server.listen(1328,'localhost',()=>
{
    console.log("server is listening on port 1328");
});