import type {ReactNode} from 'react';
import type {Lesson} from './curriculum.ts';

function AppTile({name='TinyShop',status='Running',port,off=false}:{name?:string;status?:string;port?:number;off?:boolean}){
  return <div className={'app-tile'+(off?' off':'')}>
    <div className="app-symbol" aria-hidden="true"><span></span><span></span><span></span></div>
    <strong>{name}</strong><span className="tile-status"><i aria-hidden="true"/>{status}</span>
    {port!==undefined&&<span className="port">Port {port}</span>}
  </div>
}
function Host({children,label='Host computer',off=false}:{children:ReactNode;label?:string;off?:boolean}){
  return <div className={'host'+(off?' off':'')}><div className="host-label"><span className="computer-icon" aria-hidden="true"/><strong>{label}</strong><span className="host-status"><i aria-hidden="true"/>{off?'Off':'On'}</span></div><div className="host-body">{children}</div></div>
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
export function Diagram({lesson,activated}:{lesson:Lesson;activated:boolean}){
  const id=lesson.id;
  let content:ReactNode;
  switch(id){
    case 'host':content=<Host><AppTile/></Host>;break;
    case 'process':content=<Host><AppTile status={activated?'Running':'Installed · not running'} off={!activated}/></Host>;break;
    case 'stopped':content=<Host><AppTile status={activated?'Stopped':'Running'} off={activated}/></Host>;break;
    case 'multiple':content=<Host><AppTile/>{activated&&<AppTile name="Stockroom"/>}</Host>;break;
    case 'request':content=<div className="network"><BrowserNode status={activated?'Page received':'Needs a page'}/><LinkLine state={activated?'both':'idle'} label={activated?'Request → response':'Request'}/><Host><AppTile/></Host></div>;break;
    case 'ip':content=<div className="ip-scene"><BrowserNode label="Sender" status={activated?'Message sent':'Ready'}/><LinkLine state={activated?'out':'idle'} label={activated?'192.0.2.20':'Destination'}/><div className="ip-stack"><IPNode address="192.0.2.10" label="Computer A"/><IPNode address="192.0.2.20" label="Computer B" active={activated}/></div></div>;break;
    case 'port':
    case 'wrong-port':{
      const failure=id==='wrong-port';
      content=<div className="network port-scene"><BrowserNode status={activated?(failure?'Connection failed':'Page received'):'Ready'}/><LinkLine state={activated?(failure?'failed':'both'):'idle'} label={failure?'Port 3001':'Port 3000'}/><Host><div className={activated&&!failure?'chosen-app':''}><AppTile port={3000}/></div><AppTile name="Stockroom" port={4000}/>{activated&&failure&&<span className="failure-note">No listener on 3001</span>}</Host></div>;
      break;
    }
    case 'remote':content=<div className="remote-scene"><div className="remote-top"><Host label="Your laptop" off={activated}><span className="empty-tile">{activated?'Powered off':'Not hosting TinyShop'}</span></Host></div><div className="network"><BrowserNode label="Customer" status={activated?'Can still visit':'Ready'}/><LinkLine state={activated?'both':'idle'} label="Internet"/><Host label="Remote host"><AppTile/></Host></div></div>;break;
    case 'cloud':content=<div className="network"><BrowserNode label="Developer" status={activated?'App deployed':'Needs a host'}/><LinkLine state={activated?'out':'idle'} label={activated?'Deploy':'Choose resources'}/><div className="provider"><span>Cloud provider</span><Host label="Cloud host"><AppTile status={activated?'Running':'Not deployed'} off={!activated}/></Host></div></div>;break;
    default:content=null;
  }
  return <div className={'diagram diagram-'+id} role="img" aria-label={activated&&lesson.revealed?lesson.revealed:lesson.caption}>{content}</div>
}
