export type AppId = 'A'|'B';
export type Scenario = 'normal'|'mismatch'|'stopped';
export type App = Readonly<{id:AppId;port:number;running:boolean}>;
export type Scene = Readonly<{destination:number;apps:readonly App[]}>;
export type Result = {kind:'response';app:AppId;status:200}|{kind:'connection-failed';reason:'no-listener'};
export type Phase = 'orient'|'stop'|'target'|'lookup'|'handle'|'return'|'fail';
export type Frame = {phase:Phase;state:Scene;title:string;caption:string;result?:Result};
export const validatePort=(n:number)=>Number.isInteger(n)&&n>=1&&n<=65535;
export const baseline=():Scene=>({destination:3000,apps:[{id:'A',port:3000,running:true},{id:'B',port:4000,running:true}]});
export function withPort(state:Scene,port:number):Scene{
  if(!validatePort(port))throw new RangeError('Port must be an integer from 1 to 65535.');
  return {...state,destination:port};
}
export function withProcess(state:Scene,id:AppId,running:boolean):Scene{
  return {...state,apps:state.apps.map(app=>app.id===id?{...app,running}:app)};
}
export function deliver(state:Scene):Result{
  const matched=state.apps.filter(app=>app.running&&app.port===state.destination);
  if(matched.length>1)throw new Error('Duplicate listening endpoint');
  return matched.length===1?{kind:'response',app:matched[0].id,status:200}:{kind:'connection-failed',reason:'no-listener'};
}
export function buildScenarios():Record<Scenario,Frame[]>{
  const normal=baseline(), mismatch=withPort(normal,3001), stopped=withProcess(normal,'A',false);
  const frame=(state:Scene,phase:Phase,title:string,caption:string,result?:Result):Frame=>({state,phase,title,caption,...(result?{result}:{})});
  const orient=frame(normal,'orient','Meet the host and its two apps','Both applications run on the same computer. App A listens on port 3000; App B listens on port 4000. The browser is also on this computer.');
  return {
    normal:[
      orient,
      frame(normal,'target','Choose a destination','The browser requests http://localhost:3000. Localhost points to this computer; port 3000 specifies the destination endpoint.'),
      frame(normal,'lookup','Find a listening process','The operating system finds a TCP listener on port 3000. Only App A is listening there; App B does not receive this request.'),
      frame(normal,'handle','The application handles the request','After the connection is established, the browser sends an HTTP request. App A processes it.'),
      frame(normal,'return','The response returns','App A sends an HTTP 200 OK response to the browser. The address and port matched a running listener.',deliver(normal)),
    ],
    mismatch:[
      frame(mismatch,'orient','Same host, a different port','Both apps are still running. This time the browser will target port 3001, where neither app is listening.'),
      frame(mismatch,'target','Try port 3001','The destination address still identifies the same computer. Changing the port changes the endpoint the browser tries to reach.'),
      frame(mismatch,'lookup','No matching listener','The operating system finds no listening application on TCP port 3001. Neither App A nor App B receives an HTTP request.'),
      frame(mismatch,'fail','The connection fails','The browser cannot establish the connection. This is not an HTTP 404 or 500 — no application answered.',deliver(mismatch))
    ],
    stopped:[
      orient,
      frame(stopped,'stop','Stop App A','App A stops and its port 3000 listener disappears. The computer and App B are still running.'),
      frame(stopped,'target','Try the original address','The browser requests localhost:3000 again. The destination is correct, but port 3000 is no longer listening.'),
      frame(stopped,'lookup','Inspect the listener','The host is available, but nothing is listening on the requested port. App B at 4000 remains reachable independently.'),
      frame(stopped,'fail','No application responds','The browser cannot establish the connection. A running computer does not guarantee that the intended process is running.',deliver(stopped))
    ]
  };
}
