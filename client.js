const net=require('net');
const readline=require('readline');
const client=new net.Socket();
const rl=readline.createInterface({
    input:process.stdin,
    output:process.stdout
});
client.connect(4550,'127.0.0.1',()=>
{
    rl.question("Enter input data :",(input)=>
    {
        client.write(input);
    });

});
client.on('data',(data)=>
{
    console.log('server says :',data.toString());
    console.log("Echo recieved");
    client.end();
    rl.close();
});
client.on('close',()=>
{
    console.log("connection closed");
});

