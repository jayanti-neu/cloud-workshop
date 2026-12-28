import {useEffect,useState,type ReactNode} from 'react';
import type {Device,NetworkResult,Target} from './simulation.ts';

const C:Record<string,string>={ink:'#dceaff',muted:'#91a8c3',blue:'#65a3ff',cyan:'#58d8ee',green:'#4adea3',amber:'#ffc16b',red:'#ff849b',border:'#344c70',deep:'#0e192b',panel:'#162943'};
function useMedia(query:string){
  const [matches,setMatches]=useState(()=>window.matchMedia(query).matches);
  useEffect(()=>{const mq=window.matchMedia(query);const update=()=>setMatches(mq.matches);update();mq.addEventListener('change',update);return()=>mq.removeEventListener('change',update)},[query]);
  return matches;
}
function Text({x,y,children,size=14,color=C.ink,weight=500,anchor='start',mono=false}:{x:number;y:number;children:ReactNode;size?:number;color?:string;weight?:number;anchor?:'start'|'middle'|'end';mono?:boolean}){
  return <text x={x} y={y} fill={color} fontSize={size} fontWeight={weight} textAnchor={anchor} fontFamily={mono?'ui-monospace, SFMono-Regular, Consolas, monospace':undefined}>{children}</text>
}
function Frame({height,width,label,children}:{height:number;width:number;label:string;children:ReactNode}){
  return <div className="diagram scene-diagram" role="img" aria-label={label}><svg className="scene-svg" viewBox={'0 0 '+width+' '+height} xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs>
      <linearGradient id="scene-bg" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#172c49"/><stop offset="1" stopColor="#0c1627"/></linearGradient>
      <linearGradient id="device-frame" x1="0" y1="0" x2="0.9" y2="1"><stop stopColor="#415879"/><stop offset=".44" stopColor="#233958"/><stop offset="1" stopColor="#17273e"/></linearGradient>
      <linearGradient id="device-screen" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#101f34"/><stop offset="1" stopColor="#0c1627"/></linearGradient>
      <linearGradient id="active-card" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#13414a"/><stop offset="1" stopColor="#172943"/></linearGradient>
      <linearGradient id="file-card" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#23416c"/><stop offset="1" stopColor="#142843"/></linearGradient>
      <pattern id="scene-grid" width="24" height="24" patternUnits="userSpaceOnUse"><path d="M24 0H0V24" fill="none" stroke="#93baf5" strokeOpacity=".075" strokeWidth=".7"/></pattern>
      <filter id="packet-glow" x="-100%" y="-100%" width="300%" height="300%"><feGaussianBlur stdDeviation="3" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
    </defs>
    <rect width={width} height={height} fill="url(#scene-bg)"/>
    <rect width={width} height={height} fill="url(#scene-grid)"/>
    {children}
  </svg></div>
}
function Laptop({x,y,w,h,children}:{x:number;y:number;w:number;h:number;children:ReactNode}){
  return <g transform={'translate('+x+' '+y+')'}>
    <ellipse cx={w/2} cy={h+20} rx={w*.49} ry="10" fill="#050b14" opacity=".5"/>
    <rect width={w} height={h} rx="13" fill="url(#device-frame)" stroke="#527096" strokeWidth="1.5"/>
    <rect x="10" y="12" width={w-20} height={h-24} rx="7" fill="url(#device-screen)" stroke="#0b1321"/>
    <circle cx={w/2} cy="6" r="2" fill="#7f96b2"/>
    {children}
    <path d={'M-12 '+(h+1)+'H'+(w+12)+'L'+(w+1)+' '+(h+14)+'H-1Z'} fill="#536a8c" stroke="#829abb" strokeWidth=".8"/>
    <path d={'M'+(w/2-26)+' '+(h+1)+'H'+(w/2+26)+'L'+(w/2+20)+' '+(h+5)+'H'+(w/2-20)+'Z'} fill="#15263c"/>
    <circle cx={w-15} cy={h+7} r="2.5" fill={C.green}/>
  </g>
}
function Shop({x,y,scale=1,color=C.green}:{x:number;y:number;scale?:number;color?:string}){
  return <g transform={'translate('+x+' '+y+') scale('+scale+')'} stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" fill="none">
    <rect x="1" y="1" width="32" height="32" rx="8" fill={color} fillOpacity=".12" strokeOpacity=".38"/>
    <path d="M8 14h18l-2-6H10zM9 16v11h16V16M9 14q2 4 5 0q3 4 6 0q3 4 6 0M15 27v-7h5v7"/>
  </g>
}
function FileIcon({x,y,scale=1}:{x:number;y:number;scale?:number}){
  return <g transform={'translate('+x+' '+y+') scale('+scale+')'} fill="none" stroke={C.blue} strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round">
    <rect x="1" y="1" width="32" height="32" rx="8" fill={C.blue} fillOpacity=".13" strokeOpacity=".45"/>
    <path d="M9 9h8l3 3h6v14H9z" fill={C.blue} fillOpacity=".15"/><path d="m15 16-3 3 3 3m5-6 3 3-3 3"/>
  </g>
}
function Check({x,y,color=C.green}:{x:number;y:number;color?:string}){
  return <g transform={'translate('+x+' '+y+')'}><circle r="9" fill={color} fillOpacity=".16" stroke={color} strokeOpacity=".55"/><path d="m-4 0 3 3 5-6" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></g>
}
function Cross({x,y}:{x:number;y:number}){
  return <g transform={'translate('+x+' '+y+')'}><circle r="10" fill="#321d38" stroke={C.red}/><path d="m-4-4 8 8m0-8-8 8" stroke={C.red} strokeWidth="2" strokeLinecap="round"/></g>
}
function Trace({path,color=C.cyan,active=false,end,reduced=false}:{path:string;color?:string;active?:boolean;end:[number,number];reduced?:boolean}){
  return <g>
    <path d={path} fill="none" stroke={active?color:'#59718f'} strokeWidth={active?3:1.6} strokeOpacity={active?.8:.5} strokeLinecap="round" strokeDasharray={active?undefined:'5 6'}/>
    {active&&<>{reduced?<circle cx={end[0]} cy={end[1]} r="5" fill={color}/>:<circle r="5" fill="#e8fbff" stroke={color} strokeWidth="2" filter="url(#packet-glow)"><animateMotion path={path} dur="1.15s" fill="freeze"/></circle>}</>}
  </g>
}
function Browser({x,y,w,h,address,status,accent=C.cyan}:{x:number;y:number;w:number;h:number;address:string;status:string;accent?:string}){
  return <g transform={'translate('+x+' '+y+')'}>
    <rect width={w} height={h} rx="8" fill="#112238" stroke="#43617d"/>
    <rect x="1" y="1" width={w-2} height="18" rx="7" fill="#29405e"/>
    {[0,1,2].map(i=><circle key={i} cx={9+i*8} cy="9" r="2" fill={i===0?'#ff91a2':i===1?'#ffd189':'#63dda5'}/>)}
    <rect x="7" y="24" width={w-14} height="24" rx="4" fill="#0c192a" stroke="#45668f"/>
    <Text x={w/2} y={40} size={w<150?11:13} color={accent} anchor="middle" mono>{address}</Text>
    <Text x={w/2} y={h-9} size={12} color={C.muted} anchor="middle">{status}</Text>
  </g>
}

export function ProcessScene({running,label,intro=false}:{running:boolean;label:string;intro?:boolean}){
  const narrow=useMedia('(max-width: 510px)');
  const width=narrow?340:640,height=narrow?270:312,w=narrow?306:526,h=narrow?188:224,x=(width-w)/2,y=narrow?32:36;
  const cw=(w-47)/2,cardY=52,cardH=narrow?108:136,rx=22+cw+3;
  const pColor=running?C.green:C.amber;
  return <Frame width={width} height={height} label={label}>
    <Text x={width/2} y={20} anchor="middle" size={15} weight={650}>Your laptop</Text>
    <Laptop x={x} y={y} w={w} h={h}>
      <Text x={23} y={35} size={12} color={C.muted} weight={650}>{intro?"Host":"Operating system"}</Text>
      <circle cx={w-51} cy="29" r="4" fill={C.green}/><Text x={w-42} y={34} size={12} color={C.green}>On</Text>
      <rect x={22} y={cardY} width={cw} height={cardH} rx="9" fill="url(#file-card)" stroke="#507bb7"/>
      <FileIcon x={22+(cw-34)/2} y={cardY+12}/>
      <Text x={22+cw/2} y={cardY+61} size={narrow?13:17} anchor="middle" weight={650}>App files</Text>
      <Text x={22+cw/2} y={cardY+80} size={12} color={C.blue} anchor="middle">TinyShop code</Text>
      {!narrow&&<Text x={22+cw/2} y={cardY+108} size={12} color={C.muted} anchor="middle">Stored on disk</Text>}
      <rect x={rx} y={cardY} width={cw} height={cardH} rx="9" fill={running?'url(#active-card)':'#202b3d'} stroke={running?'#3baf90':'#68758d'} strokeDasharray={running?undefined:'5 4'}/>
      <Shop x={rx+(cw-34)/2} y={cardY+12} color={pColor}/>
      <Text x={rx+cw/2} y={cardY+61} size={narrow?13:17} weight={650} anchor="middle">{intro?"TinyShop":"App process"}</Text>
      <Text x={rx+cw/2} y={cardY+80} size={12} color={pColor} anchor="middle">{running?'Running':'Not running'}</Text>
      {!narrow&&<g>{running?<path d={'M'+(rx+cw/2-49)+' '+(cardY+112)+'h14l7-10 9 18 9-14 8 6h50'} fill="none" stroke={C.green} strokeWidth="2" className="activity-wave"/>:<path d={'M'+(rx+cw/2-49)+' '+(cardY+112)+'h98'} fill="none" stroke={C.amber} strokeWidth="2" opacity=".65"/>}</g>}
      <path d={'M'+(22+cw)+' '+(cardY+cardH/2)+'H'+rx} stroke={C.blue} strokeWidth="2"/>
    </Laptop>
    <g><circle cx={width/2-(!narrow?112:80)} cy={height-12} r="4" fill={C.green}/><Text x={width/2-(!narrow?102:70)} y={height-7} size={narrow?12:14} color={C.muted}>{running?'Computer and app are on':'Computer stays on'}</Text></g>
  </Frame>
}

export function LoopbackScene({active,label}:{active:boolean;label:string}){
  const narrow=useMedia('(max-width: 510px)'),reduced=useMedia('(prefers-reduced-motion: reduce)');
  const width=narrow?340:640,height=narrow?296:316,w=narrow?306:522,h=narrow?210:225,x=(width-w)/2,y=32;
  const bw=narrow?126:177,bx=20,dx=w-(narrow?129:176),dw=narrow?109:155,cy=68;
  const start:[number,number]=[bx+bw,cy+36],end:[number,number]=[dx,cy+36];
  const route='M'+start[0]+' '+start[1]+' Q'+(w/2)+' '+(cy-22)+' '+end[0]+' '+end[1];
  return <Frame width={width} height={height} label={label}>
    <Text x={width/2} y={20} anchor="middle" size={15} weight={650}>Your laptop</Text>
    <Laptop x={x} y={y} w={w} h={h}>
      <Text x={w/2} y={37} anchor="middle" size={12} color={C.muted}>Inside the same device</Text>
      <Browser x={bx} y={cy} w={bw} h={77} address="localhost" status="Browser"/>
      <Trace path={route} active={active} reduced={reduced} end={end}/>
      <rect x={dx} y={cy} width={dw} height="77" rx="8" fill="#103947" stroke={C.cyan} strokeOpacity={active?1:.5}/>
      <Text x={dx+dw/2} y={cy+24} anchor="middle" size={narrow?12:15} weight={650} color={C.cyan}>Loopback</Text>
      <Text x={dx+dw/2} y={cy+46} anchor="middle" size={narrow?11.5:14} mono>127.0.0.1</Text>
      {active&&<Check x={dx+dw/2} y={cy+63} color={C.cyan}/>}
      <path d={'M'+(w/2)+' 155v10'} stroke={C.cyan} strokeOpacity=".55" strokeWidth="1.5"/>
      <Text x={w/2} y={185} anchor="middle" size={narrow?12:14} color={active?C.cyan:C.muted}>{active?'Destination stays on this device':'No app selected yet'}</Text>
    </Laptop>
    <Text x={width/2} y={height-12} size={13} color={C.muted} anchor="middle">No Wi-Fi or internet needed</Text>
  </Frame>
}

function Router({x,y}:{x:number;y:number}){
  return <g transform={'translate('+x+' '+y+')'}><rect x="-27" y="-15" width="54" height="30" rx="7" fill="#213e63" stroke="#6a92c4"/><path d="M-19-15v-9M19-15v-9" stroke="#8caedf" strokeWidth="2" strokeLinecap="round"/><path d="M-12-6q12-10 24 0M-7-1q7-6 14 0M-2 4q2-2 4 0" fill="none" stroke={C.cyan} strokeWidth="1.8" strokeLinecap="round"/><circle cx="18" cy="8" r="2.5" fill={C.green}/></g>
}
function Phone({x,y,w,h,selected,address}:{x:number;y:number;w:number;h:number;selected:boolean;address:string}){
  return <g transform={'translate('+x+' '+y+')'}>
    <rect width={w} height={h} rx="12" fill="url(#device-frame)" stroke={selected?C.cyan:'#6b86ab'} strokeWidth={selected?2:1}/>
    <rect x="6" y="12" width={w-12} height={h-23} rx="5" fill="#101e33"/>
    <rect x={w*.34} y="5" width={w*.32} height="3" rx="1.5" fill="#6b86ab"/>
    <rect x="11" y="22" width={w-22} height="23" rx="4" fill="#203a55" stroke="#426b8f"/>
    <Text x={w/2} y={38} size={10.5} mono anchor="middle" color={C.cyan}>{address==='localhost:3000'?'localhost':'LAN IP'}</Text>
    <path d={'M'+(w/2-19)+' 59h38m-38 7h31m-31 7h23'} stroke="#547391" strokeWidth="2.5" strokeLinecap="round"/>
    <rect x={w*.32} y={h-6} width={w*.36} height="3" rx="1.5" fill="#7398bd"/>
  </g>
}
export function NetworkScene({device,target,result,label}:{device:Device;target:Target;result:NetworkResult|null;label:string}){
  const narrow=useMedia('(max-width: 510px)'),reduced=useMedia('(prefers-reduced-motion: reduce)');
  const width=narrow?340:640,height=narrow?338:345;
  const lx=narrow?21:55,ly=narrow?128:118,lw=narrow?171:250,lh=narrow?119:136;
  const px=narrow?230:470,py=narrow?128:124,pw=narrow?83:95,ph=narrow?119:130,routerX=width/2,routerY=61;
  const fromX=px+pw/2,fromY=py; const laptopTop=lx+lw/2;
  const sharedPath='M'+fromX+' '+fromY+' V'+(routerY+34)+' H'+routerX+' V'+(routerY+16)+' M'+routerX+' '+(routerY+16)+' V'+(routerY+34)+' H'+laptopTop+' V'+ly;
  const deliveryPath='M'+fromX+' '+fromY+' V'+(routerY+34)+' H'+routerX+' V'+(routerY+16)+' V'+(routerY+34)+' H'+laptopTop+' V'+ly;
  const phoneEnd:[number,number]=[px+pw/2,py+92];
  const phonePath='M'+(px+pw/2)+' '+(py+51)+' C'+(px+pw-14)+' '+(py+53)+' '+(px+pw-14)+' '+(py+91)+' '+phoneEnd[0]+' '+phoneEnd[1];
  const laptopPath='M'+(lx+31)+' '+(ly+42)+' Q'+(lx+lw/2)+' '+(ly+16)+' '+(lx+lw-28)+' '+(ly+68);
  const lan=result==='lan-no-listener',local=result==='local-success',phone=result==='phone-no-listener';
  return <Frame width={width} height={height} label={label}>
    <rect x="10" y="10" width={width-20} height={height-20} rx="15" fill="#142843" fillOpacity=".42" stroke="#46668e" strokeDasharray="5 6"/>
    <Text x={22} y={30} size={12} color={C.muted} weight={650}>Home Wi-Fi network</Text>
    <Router x={routerX} y={routerY}/>
    <path d={sharedPath} fill="none" stroke="#5c769b" strokeWidth="1.8" strokeDasharray="5 6"/>
    <Text x={laptopTop} y={ly+lh+26} anchor="middle" size={13} color={device==='laptop'?C.cyan:C.ink} weight={650}>Your laptop</Text>
    <Laptop x={lx} y={ly} w={lw} h={lh}>
      <rect x="18" y="23" width={lw-36} height={lh-44} rx="6" fill="#133447" stroke={device==='laptop'?C.cyan:'#426481'}/>
      <Shop x={25} y={32} scale={.72}/>
      <Text x={57} y={45} size={narrow?11.5:15} weight={650}>TinyShop</Text>
      <Text x={57} y={62} size={narrow?10.5:12.5} color={C.green}>Listening</Text>
      <Text x={lw/2} y={lh-29} size={narrow?10.5:13} mono anchor="middle">127.0.0.1:3000</Text>
    </Laptop>
    <Text x={laptopTop} y={ly+lh+43} size={narrow?12:13} anchor="middle" mono color={C.blue}>192.168.1.10</Text>
    <Text x={fromX} y={py+ph+26} anchor="middle" size={13} color={device==='phone'?C.cyan:C.ink} weight={650}>Your phone</Text>
    <Phone x={px} y={py} w={pw} h={ph} selected={device==='phone'} address={target}/>
    <Text x={fromX} y={py+ph+43} size={narrow?11:13} anchor="middle" mono color={C.blue}>192.168.1.20</Text>
    {lan&&<><Trace path={deliveryPath} color={C.amber} active reduced={reduced} end={[laptopTop,ly]}/><Cross x={laptopTop} y={ly}/></>}
    {phone&&<><Trace path={phonePath} color={C.red} active reduced={reduced} end={phoneEnd}/><Cross x={phoneEnd[0]} y={phoneEnd[1]}/></>}
    {local&&<><Trace path={laptopPath} color={C.green} active reduced={reduced} end={[lx+lw-28,ly+68]}/><Check x={lx+lw-28} y={ly+68}/></>}
    <Text x={width/2} y={height-23} anchor="middle" size={narrow?12:14} weight={650} color={lan?C.amber:phone?C.red:local?C.green:C.muted}>{lan?'Reached laptop · no matching listener':phone?'Stayed on phone · no listener':local?'Stayed on laptop · page received':'Choose a request to trace'}</Text>
  </Frame>
}

export function DeploymentScene({step,label}:{step:number;label:string}){
  const narrow=useMedia('(max-width: 510px)'),reduced=useMedia('(prefers-reduced-motion: reduce)');
  const width=narrow?340:640,height=narrow?371:312;
  const lx=narrow?91:32,ly=narrow?25:100,lw=narrow?158:200,lh=narrow?91:139;
  const sx=narrow?26:345,sy=narrow?174:30,sw=narrow?288:266,sh=narrow?174:247;
  const ax=narrow?width/2:lx+lw,ay=narrow?ly+lh+14:ly+lh/2;
  const bx=narrow?width/2:sx,by=narrow?sy:sy+sh/2;
  const path='M'+ax+' '+ay+' L'+bx+' '+by;
  const rowH=narrow?37:48,rowX=sx+14,rowW=sw-28,rowY=sy+43;
  const labels=[['Application code','Copied','Missing'],['Runtime setup','Ready','Not prepared'],['App process','Running','Not running']];
  return <Frame width={width} height={height} label={label}>
    <Text x={lx+lw/2} y={ly-8} anchor="middle" size={13} weight={650}>Your laptop</Text>
    <Laptop x={lx} y={ly} w={lw} h={lh}>
      <FileIcon x={(lw-34)/2} y={narrow?19:25}/>
      <Text x={lw/2} y={narrow?69:82} anchor="middle" size={13} color={C.blue} weight={650}>TinyShop code</Text>
      {!narrow&&<Text x={lw/2} y={105} anchor="middle" size={12} color={C.muted}>Original stays here</Text>}
    </Laptop>
    <Trace path={path} color={C.blue} active={step===1} end={[bx,by]} reduced={reduced}/>
    <Text x={narrow?width/2:(lx+lw+sx)/2} y={narrow?148:ay-10} anchor="middle" size={narrow?12:11} color={step>0?C.blue:C.muted}>{step>0?'Code copied':'No code sent'}</Text>
    <g>
      <path d={'M'+(sx+sw-4)+' '+(sy+5)+'l10 9v'+(sh-28)+'l-10 10z'} fill="#213653" stroke="#5e799c" strokeWidth=".9"/>
      <path d={'M'+(sx+sw+1)+' '+(sy+28)+'v'+(sh-58)} stroke="#87a3c4" strokeDasharray="2 4" strokeOpacity=".6"/>
      <rect x={sx} y={sy} width={sw} height={sh} rx="12" fill="url(#device-frame)" stroke="#5c80b0" strokeWidth="1.5"/>
      <rect x={sx+7} y={sy+7} width={sw-14} height={sh-14} rx="8" fill="#101f34" stroke="#294565"/>
      <Text x={sx+17} y={sy+28} size={14} weight={680}>Remote host</Text><circle cx={sx+sw-42} cy={sy+23} r="4" fill={C.green}/><Text x={sx+sw-33} y={sy+28} size={12} color={C.green}>On</Text>
      {labels.map(([name,yes,no],i)=>{
        const ready=step>i,ry=rowY+i*rowH,color=ready?(i===2?C.green:C.blue):C.muted;
        return <g key={name}>
          <rect x={rowX} y={ry} width={rowW} height={rowH-5} rx="6" fill={ready?(i===2?'#123c42':'#18395d'):'#1b293e'} stroke={ready?color:'#3a4b64'} strokeOpacity={ready?.7:1}/>
          {ready?<Check x={rowX+17} y={ry+(rowH-5)/2} color={color}/>:<circle cx={rowX+17} cy={ry+(rowH-5)/2} r="6" fill="none" stroke={C.muted} strokeDasharray="2 2"/>}
          <Text x={rowX+32} y={ry+(rowH-5)/2+4} size={narrow?12:13} weight={600}>{name}</Text>
          <Text x={rowX+rowW-8} y={ry+(rowH-5)/2+4} anchor="end" size={narrow?11:12} color={color}>{ready?yes:no}</Text>
        </g>
      })}
      {narrow&&step===4&&<g><Check x={sx+25} y={sy+sh-13}/><Text x={sx+39} y={sy+sh-9} size={11} color={C.green}>Local test passed</Text></g>}
      {!narrow&&<g><rect x={sx+15} y={sy+sh-52} width={sw-30} height="35" rx="6" fill={step===4?'#123c42':'#182a40'} stroke={step===4?C.green:'#435b78'}/><Text x={sx+sw/2} y={sy+sh-30} anchor="middle" size={12} weight={620} color={step===4?C.green:C.muted}>{step===4?'Local response verified':'Local response not tested'}</Text></g>}
    </g>
    <Text x={width/2} y={height-10} anchor="middle" size={narrow?11.5:13} color={C.muted}>Public access not configured</Text>
  </Frame>
}
