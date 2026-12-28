import type {ReactNode} from 'react';
import {demoCaption,type Lesson} from './curriculum.ts';

function AppTile({name='TinyShop',status='Running',port,address,off=false}:{name?:string;status?:string;port?:number;address?:string;off?:boolean}){
  return <div className={'app-tile'+(off?' off':'')}>
    <div className="app-symbol" aria-hidden="true"><span></span><span></span><span></span></div>
    <strong>{name}</strong><span className="tile-status"><i aria-hidden="true"/>{status}</span>
    {port!==undefined&&<span className="port">{address?address+':'+port:'Port '+port}</span>}
  </div>
}
function Host({children,label='Your laptop',off=false,wide=false}:{children:ReactNode;label?:string;off?:boolean;wide?:boolean}){
  return <div className={'host'+(off?' off':'')+(wide?' host-wide':'')}><div className="host-label"><span className="computer-icon" aria-hidden="true"/><strong>{label}</strong><span className="host-status"><i aria-hidden="true"/>{off?'Off':'On'}</span></div><div className="host-body">{children}</div></div>
}
function BrowserNode({label='Browser',status='Ready'}:{label?:string;status?:string}){
  return <div className="browser-node"><div className="browser-chrome"><i/><i/><i/></div><strong>{label}</strong><span>{status}</span></div>
}
function LinkLine({state='idle',label}:{state?:'idle'|'out'|'both'|'failed';label?:string}){
  return <div className={'connection '+state} aria-hidden="true">{label&&<span>{label}</span>}<div className="connection-line"><i/></div></div>
}
function IPNode({address,active=false,label}:{address:string;active?:boolean;label:string}){
  return <div className={'ip-node'+(active?' selected':'')}><span className="computer-icon" aria-hidden="true"/><strong>{label}</strong><code>{address}</code>{active&&<span className="target-label">Destination</span>}</div>
}
function NetworkBoundary({children,label='Home network (LAN)'}:{children:ReactNode;label?:string}){
  return <div className="boundary"><span className="boundary-label">{label}</span>{children}</div>
}
const loop='127.0.0.1',lan='192.168.1.10';
export function Diagram({lesson,step}:{lesson:Lesson;step:number}){
  const active=step>0,id=lesson.id;
  let content:ReactNode;
  switch(id){
    case 'host':content=<Host><AppTile/></Host>;break;
    case 'process':content=<Host><AppTile status={active?'Running process':'Installed · not running'} off={!active}/></Host>;break;
    case 'stopped':content=<Host><AppTile status={active?'Stopped':'Running'} off={active}/></Host>;break;
    case 'multiple':content=<Host><AppTile/>{active&&<AppTile name="Stockroom"/>}</Host>;break;
    case 'request':content=<Host wide><div className="network"><BrowserNode status={active?'Page received':'Needs a page'}/><LinkLine state={active?'both':'idle'} label={active?'HTTP request / response':'HTTP request'}/><AppTile/></div></Host>;break;
    case 'ip':content=<NetworkBoundary><div className="ip-pair"><IPNode address={lan} label="Your laptop" active={active}/><IPNode address="192.168.1.20" label="Your phone"/></div></NetworkBoundary>;break;
    case 'localhost':content=<Host wide><div className="network"><BrowserNode status="localhost"/><LinkLine state={active?'out':'idle'} label="127.0.0.1 · inside this device"/><AppTile/></div></Host>;break;
    case 'port':content=<Host wide><div className="network port-scene"><BrowserNode status={active?'127.0.0.1:3000':'Choose destination'}/><LinkLine state={active?'out':'idle'} label={active?'Port 3000 selected':'Choose port'}/><div className="app-stack"><div className={active?'chosen-app':''}><AppTile port={3000}/></div><AppTile name="Stockroom" port={4000}/></div></div></Host>;break;
    case 'tcp':content=<Host wide><div className="network"><BrowserNode status={active?'Connected':'Connect first'}/><LinkLine state={active?'both':'idle'} label={active?'TCP connection established':'127.0.0.1:3000'}/><AppTile address={loop} port={3000}/></div></Host>;break;
    case 'listener':
    case 'wrong-port':{
      const failure=id==='wrong-port';
      content=<Host wide><div className="network port-scene"><BrowserNode status={active?(failure?'Connection failed':'Connected'):'Ready'}/><LinkLine state={active?(failure?'failed':'both'):'idle'} label={failure?'Port 3001':'Port 3000'}/><div className="app-stack"><div className={active&&!failure?'chosen-app':''}><AppTile status="Listening" port={3000}/></div><AppTile name="Stockroom" status="Listening" port={4000}/>{active&&failure&&<span className="failure-note">No listener on 3001</span>}</div></div></Host>;
      break;
    }
    case 'phone-localhost':content=<NetworkBoundary><div className="network"><Host label="Your phone"><BrowserNode status={active?'No local listener':'localhost:3000'}/>{active&&<span className="failure-note">Stays on phone</span>}</Host><div className="separation-label">Separate devices</div><Host label="Your laptop"><AppTile status="Listening" port={3000}/></Host></div></NetworkBoundary>;break;
    case 'lan':
    case 'binding':
    case 'firewall':{
      const address=id==='firewall'||id==='binding'&&active?lan:loop;
      const label=id==='firewall'?(active?'Allowed in model':'Blocked by firewall'):id==='binding'&&active?'Binding changed':'192.168.1.10:3000';
      content=<NetworkBoundary><div className="network"><BrowserNode label="Your phone" status={active&&id==='lan'?'Connection failed':active&&id==='firewall'?'Page received':'Wants to visit'}/><LinkLine state={id==='firewall'?(active?'both':'failed'):active&&id==='lan'?'failed':'idle'} label={label}/><Host label="Your laptop"><AppTile status="Listening" address={address} port={3000}/></Host></div></NetworkBoundary>;break;
    }
    case 'outside':content=<div className="network"><BrowserNode label="Friend" status={active?'Not reachable':'Other network'}/><LinkLine state={active?'failed':'idle'} label={active?'No public path':'Internet'}/><NetworkBoundary><Host><AppTile status="Listening" address={lan} port={3000}/></Host></NetworkBoundary></div>;break;
    case 'remote':content=<div className="network"><Host><AppTile/></Host><LinkLine label="Rent a host" state={active?'out':'idle'}/><div className="provider"><span>Cloud provider</span>{active?<Host label="Remote host"><span className="empty-tile">No TinyShop code</span></Host>:<div className="empty-host">No host rented yet</div>}</div></div>;break;
    case 'deployment':content=<div className="network"><Host><AppTile/></Host><LinkLine label={step===1?'Code delivered':step>1?'Application copy':'No code sent'} state={step>0?'out':'idle'}/><div className="provider"><span>Cloud provider</span><Host label="Remote host">{step===0?<span className="empty-tile">No TinyShop code</span>:<AppTile status={step===1?'Code only':step===2?'Runtime ready · not running':step===3?'Running · localhost:3000':'Running · local test passed'} off={step<3}/>}</Host>{step===4&&<span className="verification-note">Local response verified</span>}</div></div>;break;
    case 'cloud':content=<div className="network"><Host off={active}><span className="empty-tile">{active?'Powered off':'On'}</span></Host><div className="separation-label">Independent hosts</div><div className="provider"><span>Cloud provider</span><Host label="Remote host"><AppTile status="Running · local test passed"/></Host></div></div>;break;
    default:content=null;
  }
  return <div className={'diagram diagram-'+id} role="img" aria-label={demoCaption(lesson,step)}>{content}</div>
}
