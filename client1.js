const net=require('net');
const readline=require('readline');
const client=new net.Socket();
const rl=readline.createInterface({
    input:process.stdin,
    output:process.stdout
});
client.connect(1328,'localhost',()=>
{
    console.log("connection established ");
    
});
rl.on('line',(input)=>
    {
        client.write(input);
    });
client.on('data',(data)=>
{
    console.log("server says :",data.toString());
    client.end();
    rl.close();
});
client .on('close',()=>
{
    console.log("connection closed");
});