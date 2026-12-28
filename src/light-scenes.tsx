import {useEffect,useState,type ReactNode} from 'react';
import laptopArt from './art/laptop.webp?inline';

const P={white:'#ecf6ff',muted:'#9daecb',faint:'#61728f',cyan:'#6ee7f8',lavender:'#b2a2ff',green:'#6df0ad',amber:'#ffd089',blue:'#91bdff'};
const useMedia=(query:string)=>{
  const [v,set]=useState(()=>window.matchMedia(query).matches);
  useEffect(()=>{const mq=window.matchMedia(query),change=()=>set(mq.matches);change();mq.addEventListener('change',change);return()=>mq.removeEventListener('change',change)},[query]);return v;
};
function Label({x,y,children,color=P.white,size=14,weight=550,anchor='middle',mono=false}:{x:number;y:number;children:ReactNode;color?:string;size?:number;weight?:number;anchor?:'middle'|'start'|'end';mono?:boolean}){
  return <text x={x} y={y} fill={color} fontSize={size} fontWeight={weight} textAnchor={anchor} fontFamily={mono?'ui-monospace, SFMono-Regular, Consolas, monospace':undefined}>{children}</text>
}
function Field({width,height,label,children}:{width:number;height:number;label:string;children:ReactNode}){
  return <div className="diagram scene-diagram thin-scene" role="img" aria-label={label}><svg className="scene-svg" viewBox={'0 0 '+width+' '+height} aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <radialGradient id="field-spot" cx=".30" cy=".15" r=".95"><stop stopColor="#212c4d"/><stop offset=".62" stopColor="#101a2e"/><stop offset="1" stopColor="#0d1525"/></radialGradient>
      <radialGradient id="node-halo"><stop stopColor="#a6afff" stopOpacity=".19"/><stop offset="1" stopColor="#a6afff" stopOpacity="0"/></radialGradient>
      <pattern id="dot-field" width="19" height="19" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r=".75" fill="#8aade0" fillOpacity=".17"/></pattern>
      <filter id="trace-glow" x="-100%" y="-100%" width="300%" height="300%"><feGaussianBlur stdDeviation="2.5" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
      <linearGradient id="doc-front" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#9cbaff"/><stop offset="1" stopColor="#526ebd"/></linearGradient>
      <linearGradient id="process-core" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#1c574e"/><stop offset="1" stopColor="#1c3048"/></linearGradient>
    </defs>
    <rect width={width} height={height} fill="url(#field-spot)"/><rect width={width} height={height} fill="url(#dot-field)"/>
    {children}
  </svg></div>
}
function DeviceArt({cx,cy,w,h}:{cx:number;cy:number;w:number;h:number}){
  return <g>
    <ellipse cx={cx} cy={cy+h*.28} rx={w*.43} ry={h*.25} fill="url(#node-halo)"/>
    <image href={laptopArt} x={cx-w/2} y={cy-h/2} width={w} height={h} preserveAspectRatio="xMidYMid meet"/>
  </g>
}
function Files({x,y}:{x:number;y:number}){
  return <g transform={'translate('+x+' '+y+')'}>
    <circle r="45" fill="url(#node-halo)"/>
    <path d="M-26-23H6l17 16v35h-49z" fill="#263f6f" stroke="#6385cf" strokeWidth="1.4" transform="translate(-7 -7)"/>
    <path d="M-26-23H6l17 16v35h-49z" fill="url(#doc-front)" stroke="#a0b9f5" strokeWidth="1.2"/>
    <path d="M6-23v16h17" fill="#3b548a" stroke="#c4d5ff" strokeWidth="1.1" strokeLinejoin="round"/>
    <path d="m-11-1-6 6 6 6m14-12 6 6-6 6m-8 4 4-20" stroke="#17284b" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M-15 19H12" stroke="#e0eaff" strokeOpacity=".7" strokeWidth="1.5" strokeLinecap="round"/>
  </g>
}
function AppCore({x,y,running}:{x:number;y:number;running:boolean}){
  const color=running?P.green:P.amber;
  return <g transform={'translate('+x+' '+y+')'}>
    {running&&<circle r="44" fill="#5df2a8" fillOpacity=".06" stroke={color} strokeOpacity=".3" strokeDasharray="2 5"/>}
    {[-19,-8,3,14].map(n=><g key={n} stroke={color} strokeOpacity={running?.9:.5} strokeWidth="2" strokeLinecap="round"><path d={'M'+n+' -29v-6 M'+n+' 29v6 M-29 '+n+'h-6 M29 '+n+'h6'}/></g>)}
    <rect x="-29" y="-29" width="58" height="58" rx="9" fill={running?'url(#process-core)':'#253043'} stroke={color} strokeWidth="1.4" strokeOpacity={running?1:.65}/>
    <rect x="-23" y="-23" width="46" height="46" rx="6" fill="none" stroke={color} strokeOpacity=".23"/>
    <path d="M-15-6h30l-4-11h-22zM-13-3v19h26V-3M-13-6q4 7 8 0q5 7 10 0q4 7 8 0M-4 16V5h8v11" fill="none" stroke={color} strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round"/>
    {running&&<circle cx="26" cy="-25" r="3.5" fill={color} filter="url(#trace-glow)"/>}
  </g>
}
function FineTrace({path,active,end,color=P.cyan,reduced=false,duration='1.8s'}:{path:string;active:boolean;end:[number,number];color?:string;reduced?:boolean;duration?:string}){
  return <g><path d={path} stroke={active?color:P.faint} strokeOpacity={active?.8:.65} strokeWidth={active?2.1:1.4} strokeDasharray={active?undefined:'3 5'} fill="none" strokeLinecap="round"/>
    {active&&(reduced?<circle cx={end[0]} cy={end[1]} r="4" fill={color}/>:<circle r="4.5" fill="#f9fcff" stroke={color} strokeWidth="1.5" filter="url(#trace-glow)"><animateMotion path={path} dur={duration} fill="freeze"/></circle>)}</g>
}
export function ArtProcess({running,label,intro=false}:{running:boolean;label:string;intro?:boolean}){
  const narrow=useMedia('(max-width:510px)'),reduced=useMedia('(prefers-reduced-motion: reduce)');
  const width=narrow?340:640, height=narrow?300:242;
  if(intro){
    const cx=width/2;
    return <Field width={width} height={narrow?242:234} label={label}>
      <circle cx={cx} cy={111} r="91" fill="none" stroke="#7f91e2" strokeOpacity=".23" strokeDasharray="2 7"/>
      <DeviceArt cx={cx-16} cy={106} w={narrow?177:211} h={narrow?150:176}/>
      <g transform={'translate('+(cx+72)+' 63)'}><circle r="20" fill="#193b3c" stroke={P.green} strokeOpacity=".55"/><path d="M-9-3h18l-2-6H-7ZM-8-1v11H8V-1M-2 10V3h4v7" stroke={P.green} strokeWidth="1.6" fill="none" strokeLinecap="round" strokeLinejoin="round"/></g>
      <Label x={cx+72} y={92} size={12} color={P.green}>TinyShop</Label>
      <Label x={cx} y={205} size={17} weight={650}>Your laptop</Label>
      <Label x={cx} y={223} size={12} color={P.muted}>The host that runs TinyShop</Label>
    </Field>
  }
  const deviceX=narrow?170:112,deviceY=narrow?51:104,bx=narrow?17:224,by=narrow?121:32,bw=narrow?306:392,bh=narrow?162:180;
  const left=bx+bw*.26,right=bx+bw*.74,ny=by+67;
  const route='M'+(left+38)+' '+ny+' H'+(right-38);
  return <Field width={width} height={height} label={label}>
    <DeviceArt cx={deviceX} cy={deviceY} w={narrow?112:165} h={narrow?85:130}/>
    <Label x={deviceX} y={narrow?105:183} size={14} weight={650}>Your laptop</Label>
    {!narrow&&<><circle cx={deviceX-13} cy={202} r="3.5" fill={P.green}/><Label x={deviceX+8} y={206} size={12} color={P.green}>On</Label></>}
    <path d={narrow?'M170 111v10':'M180 104h44'} stroke="#7186b1" strokeWidth="1.2" strokeDasharray="4 4"/>
    <rect x={bx} y={by} width={bw} height={bh} rx="7" fill="none" stroke="#6880a9" strokeOpacity=".55" strokeDasharray="3 5"/>
    <Label x={bx+12} y={by+20} anchor="start" color={P.muted} size={12}>Inside the computer</Label>
    {narrow&&<Label x={bx+bw-12} y={by+20} anchor="end" color={P.green} size={12}>On</Label>}
    <Files x={left} y={ny}/><AppCore x={right} y={ny} running={running}/>
    <FineTrace path={route} active={running} end={[right-38,ny]} color={P.lavender} reduced={reduced} duration=".8s"/>
    <Label x={left} y={ny+55} size={15} weight={650}>App files</Label>
    <Label x={left} y={ny+74} size={12} color={P.blue}>Stored on disk</Label>
    <Label x={right} y={ny+55} size={15} weight={650}>App process</Label>
    <Label x={right} y={ny+74} size={12} color={running?P.green:P.amber}>{running?'Running':'Not running'}</Label>
  </Field>
}
export function ArtLoopback({active,label}:{active:boolean;label:string}){
  const narrow=useMedia('(max-width:510px)'),reduced=useMedia('(prefers-reduced-motion: reduce)');
  const width=narrow?340:640,height=narrow?312:255;
  const dx=narrow?170:112,dy=narrow?48:112,bx=narrow?17:222,by=narrow?111:20,bw=narrow?306:395,bh=narrow?186:216,cx=bx+bw/2;
  const y0=by+49,yLoop=by+103;
  // A return path begins and ends at the same computer; no socket/application
  // endpoint is implied before ports are introduced in the following lesson.
  const path='M'+(cx-61)+' '+yLoop+' C'+(cx-61)+' '+(yLoop-44)+' '+(cx+61)+' '+(yLoop-44)+' '+(cx+61)+' '+yLoop+' S'+(cx-61)+' '+(yLoop+46)+' '+(cx-61)+' '+(yLoop+4);
  return <Field width={width} height={height} label={label}>
    <DeviceArt cx={dx} cy={dy} w={narrow?112:163} h={narrow?85:130}/>
    <Label x={dx} y={narrow?99:188} size={14} weight={650}>Your laptop</Label>
    <path d={narrow?'M170 104v7':'M180 112h42'} stroke="#7186b1" strokeWidth="1.2" strokeDasharray="4 4"/>
    <rect x={bx} y={by} width={bw} height={bh} rx="7" fill="none" stroke={active?P.cyan:'#6880a9'} strokeOpacity={active?.62:.55} strokeDasharray="3 5"/>
    <Label x={bx+12} y={by+19} anchor="start" size={12} color={P.muted}>Inside the computer</Label>
    <Label x={cx-18} y={y0} anchor="end" size={13} mono color={P.lavender}>localhost</Label>
    <path d={'M'+(cx-10)+' '+(y0-5)+'h20m-5-5 5 5-5 5'} stroke={P.muted} fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.3"/>
    <Label x={cx+18} y={y0} anchor="start" size={13} mono color={P.cyan}>127.0.0.1</Label>
    <FineTrace path={path} active={active} end={[cx-61,yLoop+4]} reduced={reduced} duration="1.9s"/>
    <circle cx={cx-61} cy={yLoop+4} r="5" stroke={active?P.cyan:P.faint} strokeWidth="1.3" fill="#132039"/>
    <Label x={cx} y={yLoop+5} size={16} weight={650} color={active?P.cyan:P.white}>Loopback</Label>
    <Label x={cx} y={yLoop+20} size={11.5} color={P.muted}>Returns to itself</Label>
    <Label x={cx} y={by+bh-25} size={13} weight={600} color={active?P.green:P.muted}>{active?'Traffic never leaves this device':'Trace the internal return path'}</Label>
    {!narrow&&<Label x={cx} y={by+bh-9} size={11.5} color={P.muted}>No Wi-Fi or internet needed</Label>}
  </Field>
}
