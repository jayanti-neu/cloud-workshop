// Real HTTP server; not part of the browser simulation.
import http from 'node:http';
const [name,rawPort]=process.argv.slice(2);
const port=Number(rawPort);
if(!['A','B'].includes(name)||!Number.isInteger(port)||port<1||port>65535){
  console.error('Usage: node starter/server.mjs A 3000 (or B 4000)');
  process.exit(1);
}
const server=http.createServer((_request,response)=>{
  response.writeHead(200,{'Content-Type':'text/plain; charset=utf-8'});
  response.end(`Hello from App ${name}, listening on port ${port}.\n`);
});
server.on('error',error=>{console.error('Could not listen:',error.message);process.exitCode=1;});
server.listen(port,'127.0.0.1',()=>console.log(`App ${name} listening on http://127.0.0.1:${port}/ — Ctrl+C to stop.`));
for(const signal of ['SIGINT','SIGTERM'])process.on(signal,()=>server.close(()=>process.exit(0)));
