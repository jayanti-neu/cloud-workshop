import {test} from 'node:test';
import assert from 'node:assert/strict';
import {spawn} from 'node:child_process';
import {createServer} from 'node:net';
import {once} from 'node:events';
async function freePort(){
  const s=createServer();s.listen(0,'127.0.0.1');await once(s,'listening');const p=s.address().port;await new Promise(resolve=>s.close(resolve));return p;
}
async function start(name,port){
  const child=spawn(process.execPath,['starter/server.mjs',name,String(port)],{stdio:['ignore','pipe','pipe']});
  await new Promise((resolve,reject)=>{
    const timeout=setTimeout(()=>{child.kill();reject(new Error('Starter did not listen'));},3000);
    child.stdout.once('data',data=>{clearTimeout(timeout);assert.match(data.toString(),/listening/);resolve()});
    child.once('exit',code=>{clearTimeout(timeout);reject(new Error('Starter stopped '+code))});
    child.once('error',err=>{clearTimeout(timeout);reject(err)});
  });
  return child;
}
async function stop(child){if(child.exitCode!==null)return;const exit=once(child,'exit');child.kill('SIGTERM');await exit;}
test('two local processes independently respond; unused/stopped port fails; restart restores',async()=>{
  const a=await freePort();let b=await freePort();while(a===b)b=await freePort();
  let unused=await freePort();while(unused===a||unused===b)unused=await freePort();
  let A,B;
  try{
    A=await start('A',a);B=await start('B',b);
    const url=p=>`http://127.0.0.1:${p}/`;
    let response=await fetch(url(a));assert.equal(response.status,200);assert.match(await response.text(),/Hello from App A/);
    response=await fetch(url(b));assert.equal(response.status,200);assert.match(await response.text(),/Hello from App B/);
    await assert.rejects(fetch(url(unused)));
    await stop(A);await assert.rejects(fetch(url(a)));
    assert.match(await (await fetch(url(b))).text(),/Hello from App B/);
    A=await start('A',a);assert.match(await (await fetch(url(a))).text(),/Hello from App A/);
  }finally{if(A)await stop(A);if(B)await stop(B);}
});
