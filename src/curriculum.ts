export type Beat = Readonly<{action:string;caption:string}>;
export type Lesson = Readonly<{
  id:string;
  section:'Inside your laptop'|'Connecting devices'|'A different host';
  title:string;
  introduction:string;
  caption:string;
  bridge:string;
  beats?:readonly Beat[];
}>;

const inside='Inside your laptop' as const;
const network='Connecting devices' as const;
const remote='A different host' as const;

// Authoritative pilot sequence: docs/curriculum-architecture.md.
// Each initial explanation makes sense without a click. A beat demonstrates why.
export const lessons:readonly Lesson[]=[
  {id:'host',section:inside,title:'Your shop starts on your laptop.',introduction:'Imagine you’ve built TinyShop. It works on your laptop, but you want a friend to visit it. Before sharing anything, let’s see what makes it work. The computer that runs the app is its host.',caption:'For now, your laptop hosts TinyShop.',bridge:'Having the files on a computer is only the beginning.'},
  {id:'process',section:inside,title:'An app needs to be running.',introduction:'TinyShop’s files are on your laptop. But the files alone cannot answer a customer. When you start the program, the operating system creates a running instance of it, called a process.',caption:'TinyShop is installed but not running.',beats:[{action:'Start TinyShop',caption:'TinyShop is now a running process on your laptop.'}],bridge:'Let’s see what changes if we stop just that process.'},
  {id:'stopped',section:inside,title:'What if the app stops?',introduction:'Your laptop is still on. You can use other programs. But stopping TinyShop removes the running process that answers its visitors. The host being on and the app running are different things.',caption:'The laptop is on, and TinyShop is running.',beats:[{action:'Stop the app',caption:'The laptop is still on. TinyShop has stopped and cannot answer requests.'}],bridge:'A host can also run more than one process.'},
  {id:'multiple',section:inside,title:'One host, many apps.',introduction:'You need a small Stockroom app alongside TinyShop. They can run on the same laptop as separate processes, using the same computer’s resources.',caption:'TinyShop is running on your laptop.',beats:[{action:'Start Stockroom',caption:'Both apps are running separately on the same host.'}],bridge:'How does your browser ask one of these apps for a page?'},
  {id:'request',section:inside,title:'Your browser asks for a page.',introduction:'Your browser sends a message called a request. TinyShop replies with a response. The rules they use to exchange web messages are called HTTP (Hypertext Transfer Protocol).',caption:'The browser and TinyShop are on the same laptop.',beats:[{action:'Send a request',caption:'TinyShop receives the HTTP request and sends a response. Now the browser can display the page.'}],bridge:'When computers communicate, each message needs a destination.'},
  {id:'ip',section:inside,title:'Give each computer an address.',introduction:'An Internet Protocol (IP) address helps network messages find their destination. Your laptop and phone can have different addresses on the same home network. Here we use addresses meant for the home network.',caption:'Your laptop: 192.168.1.10. Your phone: 192.168.1.20.',beats:[{action:'Choose the laptop’s address',caption:'192.168.1.10 identifies the laptop’s destination in this example, not TinyShop or Stockroom specifically.'}],bridge:'But what address do we use when the browser and app are on the same computer?'},
  {id:'localhost',section:inside,title:'Localhost means this device.',introduction:'A loopback address is a special IP address that directs network traffic back to the same device that sends it. In our IPv4 example, that address is 127.0.0.1. Localhost is a name that normally points to a loopback address. The operating system keeps this traffic inside your computer.',caption:'Your browser uses the name localhost, which points to 127.0.0.1 in this example.',beats:[{action:'Trace localhost',caption:'The traffic loops back and stays inside your laptop, without using Wi-Fi or the internet. We have not selected an app yet.'}],bridge:'Both apps share that address. How do we select one of them?'},
  {id:'port',section:inside,title:'A port selects the destination endpoint.',introduction:'An address identifies a network destination. A port is a number that distinguishes destinations for connections at that address. We choose different port numbers for our two apps.',caption:'TinyShop is configured for port 3000. Stockroom is configured for 4000.',beats:[{action:'Choose port 3000',caption:'The destination is now 127.0.0.1:3000. The address and port together identify where to connect, not a physical plug.'}],bridge:'Before any web message can arrive, we need a connection.'},
  {id:'tcp',section:inside,title:'First, establish a connection.',introduction:'In our example, HTTP travels over TCP (Transmission Control Protocol). TCP provides a connection that delivers bytes reliably and in order. The browser first connects to the chosen address and port.',caption:'The browser wants to connect to 127.0.0.1:3000.',beats:[{action:'Establish a TCP connection',caption:'The connection can now carry the web request. We have not sent the HTTP message yet.'}],bridge:'Why is the application ready to accept that connection?'},
  {id:'listener',section:inside,title:'An application waits for connections.',introduction:'TinyShop asks the operating system to accept incoming TCP connections at its address and port. We say it is listening there; the waiting endpoint is a listener. A running program need not be listening.',caption:'TinyShop accepts connections at 127.0.0.1:3000. Stockroom uses port 4000.',beats:[{action:'Connect to TinyShop',caption:'The operating system matches port 3000 on the requested address. TinyShop can receive the HTTP request after the connection is established.'}],bridge:'What happens if we choose a port where nothing is listening?'},
  {id:'wrong-port',section:inside,title:'The wrong port won’t work.',introduction:'Imagine typing 3001 instead of 3000. Both apps are still running, but neither is waiting for connections at that endpoint. In this controlled example, nothing can accept the connection.',caption:'TinyShop listens on 3000. Stockroom listens on 4000.',beats:[{action:'Request port 3001',caption:'No listener matches. The TCP connection fails before any HTTP response. That is different from an HTTP error returned by an app.'}],bridge:'Now let’s try sending our working localhost address to someone else.'},
  {id:'phone-localhost',section:network,title:'Localhost on your phone is your phone.',introduction:'You open http://localhost:3000 on your phone. But localhost always refers to the device making the request. Your phone looks for TinyShop on itself, not on your laptop.',caption:'TinyShop is still running on your laptop, not on your phone.',beats:[{action:'Try localhost on your phone',caption:'The phone tries to connect to its own loopback address. There is no TinyShop listener there, so the request fails.'}],bridge:'To reach the laptop, we need its address on the local network.'},
  {id:'lan',section:network,title:'Try the laptop’s local network address.',introduction:'Your phone and laptop are on the same Wi-Fi network, a local area network (LAN). Instead of localhost, the phone can use the laptop’s private network address, 192.168.1.10 in our example.',caption:'The phone and laptop are separate devices on this example LAN.',beats:[{action:'Try 192.168.1.10:3000',caption:'The message targets the laptop, but TinyShop is still listening only on 127.0.0.1. A correct destination address alone does not make the app reachable.'}],bridge:'The address an application listens on matters too.'},
  {id:'binding',section:network,title:'Choose where the app accepts connections.',introduction:'Binding means choosing the address and port where a program accepts connections. If TinyShop is bound only to loopback, another device cannot connect to its LAN address. Let’s change the illustration.',caption:'The app is bound to 127.0.0.1:3000, only inside the laptop.',beats:[{action:'Bind to the LAN address in the model',caption:'TinyShop now accepts connections at 192.168.1.10:3000. Whether the phone can reach it also depends on network rules.'}],bridge:'An app can be ready to receive traffic and still be blocked.'},
  {id:'firewall',section:network,title:'A firewall can block the path.',introduction:'A firewall controls which network traffic is permitted. TinyShop is now accepting connections at its LAN address, but a rule can still prevent your phone’s connection. These changes are only a simulation.',caption:'TinyShop is listening at the LAN address. In this example, the firewall blocks the phone.',beats:[{action:'Permit only the intended phone in the model',caption:'With a reachable LAN path and an appropriate rule, the phone can connect and receive the page. Other traffic need not be allowed.'}],bridge:'Would a friend on a different network have the same access?'},
  {id:'outside',section:network,title:'Sharing the address is not enough.',introduction:'Your friend is outside your home network. 192.168.1.10 is a private IPv4 address, not a public internet destination. The same private address can be used in other homes. Sharing it does not create a path to your app.',caption:'Your home network contains your laptop. Your friend is on a different network.',beats:[{action:'Try the private address from outside',caption:'The friend cannot directly reach your private LAN address across the public internet in this example. Public access needs an intended, secured path.'}],bridge:'Rather than opening access to your home, consider running TinyShop elsewhere.'},
  {id:'remote',section:remote,title:'Renting a computer is not deploying.',introduction:'A cloud provider can supply a computer on demand. We can rent one for TinyShop so it need not rely on our laptop. But renting a computer gives us infrastructure, not our running application.',caption:'TinyShop is still on the laptop. There is no remote host yet.',beats:[{action:'Rent a host in the model',caption:'A remote computer exists. It has an operating system, but TinyShop’s code and running process are not there.'}],bridge:'We must actually get the application onto the new host and start it.'},
  {id:'deployment',section:remote,title:'Move the application, then run it.',introduction:'Deployment makes an application available in a target environment. For our rented host, we need to deliver the application, prepare what it needs, start it, and verify that it responds. This is a guided model, not a real cloud lab.',caption:'The rented host is on. There is no TinyShop code or process on it.',beats:[
    {action:'Deliver the application code',caption:'An application copy is now on the remote host. Files alone cannot answer web requests.'},
    {action:'Prepare the runtime and configuration',caption:'The software needed to run TinyShop and its settings are now prepared. TinyShop still is not running.'},
    {action:'Start the app',caption:'A TinyShop process is running on the remote host. In our controlled example it listens on localhost:3000.'},
    {action:'Verify from the remote host',caption:'A request from inside the remote host receives a response. We have verified local operation on that host, not public internet access.'},
  ],bridge:'Now the running application no longer has to depend on your laptop.'},
  {id:'cloud',section:remote,title:'The laptop can turn off.',introduction:'TinyShop is running on a different host. The provider looks after the underlying physical infrastructure, while we still manage our app. We can turn off the laptop without stopping that remote process.',caption:'The deployed app has been verified on the remote host. Public access is not configured in this example.',beats:[{action:'Turn off your laptop',caption:'The remote host and TinyShop continue running. Customers still need a reachable, secured entry point; we have not configured it yet.'}],bridge:'You now understand why we might use cloud hosting. In a later chapter, we’ll learn how to make that service safely reachable.'},
];

export function demoCaption(lesson:Lesson,step:number):string{
  return step>0?lesson.beats?.[step-1]?.caption??lesson.caption:lesson.caption;
}
const reverseActions:Readonly<Record<string,string>>={
  process:'Stop TinyShop',stopped:'Restart the app',multiple:'Stop Stockroom',
  binding:'Bind to loopback again',firewall:'Block the phone again',
  remote:'Release the empty host in the model',cloud:'Turn your laptop back on'
};
const repeatActions:Readonly<Record<string,string>>={
  request:'Send another request',ip:'Choose the laptop’s address again',
  localhost:'Trace localhost again',port:'Choose port 3000 again',
  tcp:'Establish another connection',listener:'Connect again',
  'wrong-port':'Try port 3001 again','phone-localhost':'Send another request',
  lan:'Send another request',outside:'Try the private address again'
};
export function demoButtonLabel(lesson:Lesson,step:number):string|null{
  if(!lesson.beats?.length)return null;
  return lesson.beats[step]?.action??reverseActions[lesson.id]??repeatActions[lesson.id]??null;
}
export function nextDemoStep(lesson:Lesson,step:number):number{
  const count=lesson.beats?.length??0;
  return step<count?step+1:reverseActions[lesson.id]?0:count;
}

export const pageIds = [...lessons.map(l=>l.id),'complete','practice'] as const;
export type LearningProgress = {version:2;lastPage:string;completed:string[]};
export const defaultProgress = ():LearningProgress=>({version:2,lastPage:lessons[0].id,completed:[]});
export const isPage = (id:unknown):id is string=>typeof id==='string'&&pageIds.includes(id);
export function readProgress(raw:string|null):LearningProgress{
  try{
    if(!raw)return defaultProgress();
    const p=JSON.parse(raw);
    if(p.version!==2||!isPage(p.lastPage)||!Array.isArray(p.completed))return defaultProgress();
    return {version:2,lastPage:p.lastPage,completed:lessons.filter(l=>p.completed.includes(l.id)).map(l=>l.id)};
  }catch{return defaultProgress();}
}
export function navigateProgress(progress:LearningProgress,page:string,complete?:string):LearningProgress{
  if(!isPage(page))return progress;
  const completed=new Set(progress.completed);
  if(complete&&lessons.some(l=>l.id===complete))completed.add(complete);
  return {...progress,lastPage:page,completed:lessons.filter(l=>completed.has(l.id)).map(l=>l.id)};
}
export function adjacentLesson(id:string,direction:-1|1):string|null{
  const i=lessons.findIndex(l=>l.id===id);
  if(i<0)return null;
  const next=i+direction;
  return next<0?null:next>=lessons.length?'complete':lessons[next].id;
}
export function pageFromHash(hash:string):string|null{
  const page=hash.replace(/^#/,'');
  return isPage(page)?page:null;
}
