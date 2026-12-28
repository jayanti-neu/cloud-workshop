import {useState} from 'react';
import {demoButtonLabel,demoCaption,nextDemoStep,type Lesson} from './curriculum.ts';
import {Diagram} from './diagram.tsx';
import {DeploymentScene,NetworkScene} from './scenes.tsx';
import {ArtProcess,ArtLoopback} from './light-scenes.tsx';
import {traceRequest,requestExplanation,type Device,type Target,type NetworkResult} from './simulation.ts';

function ReplayIcon(){return <svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M4 8a6 6 0 1 1 0 5M4 3v5h5"/></svg>}
function ActionIcon({kind}:{kind:'play'|'stop'|'send'|'check'}){
  return <svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">{kind==='play'?<path d="m7 4 9 6-9 6Z" fill="currentColor" stroke="none"/>:kind==='stop'?<rect x="5" y="5" width="10" height="10" rx="1.5" fill="currentColor" stroke="none"/>:kind==='check'?<path d="m4 10 4 4 8-8"/>:<path d="M3 4h14v12H3zM3 5l7 6 7-6"/>}</svg>
}
function NetworkExperiment({lesson}:{lesson:Lesson}){
  const isLan=lesson.id==='lan';
  const [device,setDevice]=useState<Device>('phone');
  const [target,setTarget]=useState<Target>(isLan?'192.168.1.10:3000':'localhost:3000');
  const [result,setResult]=useState<NetworkResult|null>(null);
  const [attempt,setAttempt]=useState(0);
  const caption=result?requestExplanation(result):lesson.caption;
  function send(){setResult(traceRequest(device,target));setAttempt(n=>n+1)}
  return <figure className="figure simulation-figure">
    <div className="sim-header"><span className="sim-header-title"><span className="sim-symbol"/>Network experiment</span><span className="sim-mode">Simulation</span></div>
    <NetworkScene key={attempt} device={device} target={target} result={result} label={caption}/>
    <div className="sim-console">
      <fieldset className="sim-options"><legend>{isLan?'Address to try from your phone':'Request from'}</legend>
        {(isLan?(['localhost:3000','192.168.1.10:3000'] as const):(['laptop','phone'] as const)).map(value=><label className={'sim-option '+((value===device||value===target)?'selected-option':'')} key={value}>
          <input type="radio" name={'source-'+lesson.id} value={value} checked={value===device||value===target} onChange={()=>{if(isLan)setTarget(value as Target);else setDevice(value as Device);setResult(null)}}/>
          <span>{value==='laptop'?'Laptop':value==='phone'?'Phone':value}</span>
        </label>)}
      </fieldset>
      {!isLan&&<div className="sim-address"><span>Address</span><code>localhost:3000</code></div>}
      <figcaption aria-live="polite">{caption}</figcaption>
      <button className="demo-button" onClick={send}><ActionIcon kind="send"/>{result?'Send another request':'Send request'}</button>
    </div>
  </figure>
}
export function SimulationPanel({lesson}:{lesson:Lesson}){
  if(lesson.id==='phone-localhost'||lesson.id==='lan')return <NetworkExperiment lesson={lesson}/>;
  return <GuidedSimulation lesson={lesson}/>;
}
function GuidedSimulation({lesson}:{lesson:Lesson}){
  const [step,setStep]=useState(0);
  const [attempt,setAttempt]=useState(0);
  const caption=demoCaption(lesson,step),action=demoButtonLabel(lesson,step),active=step>0;
  const isProcess=['host','process','stopped'].includes(lesson.id),isDeployment=lesson.id==='deployment';
  const running=lesson.id==='host'||lesson.id==='process'&&active||lesson.id==='stopped'&&!active;
  const header=isProcess?'Local computer':lesson.id==='localhost'?'Loopback experiment':isDeployment?'Deployment workspace':lesson.section==='A different host'?'Hosting model':'Network model';
  const icon=isProcess?(running?'stop':'play'):isDeployment&&step===3?'check':'send';
  function perform(){setStep(s=>nextDemoStep(lesson,s));setAttempt(n=>n+1)}
  function restart(){setStep(0);setAttempt(n=>n+1)}
  return <figure className={'figure simulation-figure'+(isProcess||lesson.id==='localhost'?' lightweight-figure':'')}>
    <div className="sim-header">
      <span className="sim-header-title"><span className="sim-symbol"/>{header}</span>
      {isDeployment?<button className="sim-replay" onClick={restart} aria-label="Restart deployment simulation" title="Restart deployment simulation" disabled={step===0}><ReplayIcon/></button>:<span className="sim-mode">Simulation</span>}
    </div>
    {isProcess?<ArtProcess key={attempt} running={running} label={caption} intro={lesson.id==='host'}/>:lesson.id==='localhost'?<ArtLoopback key={attempt} active={active} label={caption}/>:isDeployment?<DeploymentScene key={attempt} step={step} label={caption}/>:<Diagram key={attempt} lesson={lesson} step={step}/>}
    <div className="sim-console">
      {isDeployment&&<div className="deploy-progress" aria-label={step+' of 4 deployment steps complete'}><div className="deploy-steps">{[1,2,3,4].map(i=><span key={i} className={step>=i?'done':step===i-1?'current':''}/>)}</div><span>{step} of 4 complete</span></div>}
      <figcaption aria-live="polite">{caption}</figcaption>
      {action&&<button className="demo-button" onClick={perform}><ActionIcon kind={icon}/>{action}</button>}
    </div>
  </figure>
}
