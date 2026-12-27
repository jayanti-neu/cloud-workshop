export type Lesson = Readonly<{
  id: string;
  title: string;
  introduction: string;
  caption: string;
  action?: string;
  revealed?: string;
}>;

// Keep this chapter independent of certification and implementation details.
// Each page introduces just one new mental model. Later pages reuse it.
export const lessons: readonly Lesson[] = [
  {id:'host',title:'Where does an app live?',introduction:'Every running application needs a computer. We call the computer where the app runs a host.',caption:'A host can be your laptop or a computer somewhere else.'},
  {id:'process',title:'An app needs to be running.',introduction:'Having an application installed is not the same as running it. Starting the app creates a running program, also called a process.',caption:'TinyShop is installed, but not running yet.',action:'Start the app',revealed:'TinyShop is now running on the host.'},
  {id:'stopped',title:'What if the app stops?',introduction:'A computer can stay on even when an application stops. The availability of the host and the application are two different things.',caption:'The host is on, and TinyShop is running.',action:'Stop the app',revealed:'The host is still on. TinyShop has stopped.'},
  {id:'multiple',title:'One host, many apps.',introduction:'One computer can run more than one application at the same time. Each application can be a separate running process.',caption:'TinyShop is already running.',action:'Start another app',revealed:'TinyShop and Stockroom run side by side on the same host.'},
  {id:'request',title:'Computers exchange messages.',introduction:'When your browser needs a web page, it sends a request to an application. The application can send a response back.',caption:'The browser is ready to ask TinyShop for a page.',action:'Watch the request',revealed:'TinyShop receives the request and sends a response. The browser can show the page.'},
  {id:'ip',title:'How do we find a computer?',introduction:'On a network, an IP address helps identify where a message should go. Think of it as a destination address for network traffic.',caption:'These example computers have different addresses.',action:'Send to 192.0.2.20',revealed:'The message is addressed to the second computer. The numbers identify network destinations in this example.'},
  {id:'port',title:'How do we find the right app?',introduction:'An IP address gets us to the destination. A port number helps identify the matching network endpoint on that computer.',caption:'TinyShop listens on port 3000; Stockroom listens on port 4000.',action:'Request port 3000',revealed:'The request reaches TinyShop, not Stockroom. In this example, each app listens on a different TCP port.'},
  {id:'wrong-port',title:'The wrong port won’t work.',introduction:'If no application is listening on the requested TCP port, the connection cannot be established in our simple example.',caption:'Both applications are running, but neither listens on port 3001.',action:'Request port 3001',revealed:'No listener matches. The connection fails before there is an HTTP response.'},
  {id:'remote',title:'An app can run somewhere else.',introduction:'If TinyShop runs on another computer, it no longer depends on your laptop being on. Other users can still reach that remote host if it remains available.',caption:'TinyShop runs on a separate, reachable host, not on your laptop.',action:'Turn off your laptop',revealed:'The remote host and TinyShop stay running. A customer can still request a page.'},
  {id:'cloud',title:'Why do we use the cloud?',introduction:'Cloud computing lets us use computing resources provided by someone else, on demand. We can run TinyShop without buying and maintaining its physical computer ourselves.',caption:'A provider operates the physical infrastructure. We choose resources and run our app.',action:'Run TinyShop in the cloud',revealed:'TinyShop runs on a cloud-provided host. We still need to manage the app and design for reliability.'},
];

export const pageIds = [...lessons.map(l=>l.id),'complete','practice'] as const;
export type LearningProgress = {version:1;lastPage:string;completed:string[]};
export const defaultProgress = ():LearningProgress=>({version:1,lastPage:lessons[0].id,completed:[]});
export const isPage = (id:unknown):id is string=>typeof id==='string'&&pageIds.includes(id);
export function readProgress(raw:string|null):LearningProgress{
  try{
    if(!raw)return defaultProgress();
    const p=JSON.parse(raw);
    if(p.version!==1||!isPage(p.lastPage)||!Array.isArray(p.completed))return defaultProgress();
    return {version:1,lastPage:p.lastPage,completed:lessons.filter(l=>p.completed.includes(l.id)).map(l=>l.id)};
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
