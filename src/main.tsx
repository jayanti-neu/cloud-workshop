import React, {useEffect, useReducer, useState} from 'react';
import {createRoot} from 'react-dom/client';
import {baseline, buildScenarios, deliver, withPort, withProcess, type Frame, type Result, type Scenario, type Scene} from './model.ts';
import {initialPlayback, playbackReducer} from './playback.ts';
import './style.css';
import starterSource from '../starter/server.mjs?raw';

const scenes=buildScenarios();
const lengths={normal:scenes.normal.length,mismatch:scenes.mismatch.length,stopped:scenes.stopped.length};
const choices:{id:Scenario;name:string;desc:string}[]=[
  {id:'normal',name:'Working request',desc:'Correct destination'},
  {id:'mismatch',name:'Wrong port',desc:'No matching listener'},
  {id:'stopped',name:'Stopped app',desc:'Host stays running'},
];
function Glyph({name,size=20}:{name:string;size?:number}){
  const lines:Record<string,React.ReactNode>={
    layers:<><path d="m12 3-9 5 9 5 9-5-9-5Z"/><path d="m3 12 9 5 9-5M3 16l9 5 9-5"/></>,
    browser:<><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M7 6.5h.01M10 6.5h.01"/></>,
    terminal:<><rect x="3" y="4" width="18" height="16" rx="2"/><path d="m7 9 3 3-3 3m6 0h4"/></>,
    play:<path d="m8 5 12 7-12 7V5Z"/>,
    pause:<><path d="M9 5v14M15 5v14"/></>,
    next:<><path d="m6 5 12 7-12 7V5ZM20 5v14"/></>,
    back:<><path d="m18 5-12 7 12 7V5ZM4 5v14"/></>,
    reset:<><path d="M3 12a9 9 0 1 0 9-9 9 9 0 0 0-6.5 2.8L3 8"/><path d="M3 3v5h5"/></>,
    check:<path d="m5 12 4 4L19 6"/>,
    info:<><circle cx="12" cy="12" r="9"/><path d="M12 11v6m0-10h.01"/></>,
    chevron:<path d="m9 18 6-6-6-6"/>,
    sliders:<><path d="M4 7h16M4 17h16"/><circle cx="9" cy="7" r="2" fill="currentColor"/><circle cx="15" cy="17" r="2" fill="currentColor"/></>,
  };
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round">{lines[name]||lines.layers}</svg>
}
function ResultPanel({result}:{result?:Result}){
  if(!result)return null;
  return <div className={'result '+(result.kind==='response'?'ok':'fail')} role="status">
    <span className="result-mark" aria-hidden="true">{result.kind==='response'?'✓':'×'}</span>
    <div><strong>{result.kind==='response'?'HTTP 200 OK':'Connection failed'}</strong><span>{result.kind==='response'?('App '+result.app+' answered the request.'):'No running listener matches the destination. No HTTP response was received.'}</span></div>
  </div>
}
function Diagram({state,phase,result}:{state:Scene;phase:Frame['phase'];result?:Result}){
  const matched=state.apps.find(a=>a.port===state.destination&&a.running);
  const active=phase==='target'||phase==='lookup'||phase==='handle'||phase==='return'||phase==='fail';
  const pathVisible=phase==='lookup'||phase==='handle'||phase==='return';
  const noListener=(phase==='lookup'||phase==='fail')&&!matched;
  const x=matched?.id==='A'?150:450;
  const path=`M300 0 V28 H${x} V76`;
  const pathColor=phase==='return'?'#087f70':'#376fbd';
  const status=phase==='return'?'Response returning':phase==='handle'?'HTTP request delivered':phase==='lookup'?(matched?'Listener found':'No matching listener'):phase==='target'?'Checking destination':phase==='fail'?'Connection failed':phase==='stop'?'App A stopped':'Waiting for a request';
  return <div className="diagram-wrap" role="group" aria-label={`Host running. Browser destination localhost:${state.destination}. ${state.apps.map(a=>'App '+a.id+' port '+a.port+' '+(a.running?'listening':'stopped')).join('. ')}. ${status}.`}>
    <div className="host-head"><span><Glyph name="layers" size={17}/> Your computer <span className="muted">(localhost)</span></span><span className="host-status"><i/> Host running</span></div>
    <div className="scene">
      <div className={'browser-node '+(active?'node-active':'')}>
        <div className="node-top"><Glyph name="browser" size={20}/><strong>Browser</strong><span>Client</span></div>
        <div className="address"><span>http://localhost:</span><b>{state.destination}</b></div>
      </div>
      <div className="wire-first"><span className={active?'energized':''}/></div>
      <div className={'lookup-node '+(noListener?'lookup-fail':active?'lookup-active':'')}>
        <span className="lookup-icon">{noListener?'×':'↳'}</span>
        <div><strong>{noListener?'No listener at port '+state.destination:'Operating system'}</strong><small>{noListener?'Connection cannot be established':active?'Destination TCP port '+state.destination:'Matches destination to a listener'}</small></div>
      </div>
      <svg className="wires" viewBox="0 0 600 76" preserveAspectRatio="none" aria-hidden="true">
        <path d="M300 0V28H150V76M300 28H450V76" stroke="#a9b8b7" strokeDasharray="4 5" strokeWidth="1.6" fill="none" vectorEffect="non-scaling-stroke"/>
        {matched&&pathVisible&&<><path d={path} stroke={pathColor} strokeWidth="3" fill="none" vectorEffect="non-scaling-stroke"/><path d={path} stroke="#fff" strokeOpacity=".85" strokeWidth="2" className={'packet-motion '+(phase==='return'?'returning':'')} strokeDasharray="5 18" fill="none" vectorEffect="non-scaling-stroke"/></>}
        {noListener&&<><path d="M300 0V26" stroke="#b94b39" strokeWidth="2.5" fill="none" vectorEffect="non-scaling-stroke"/><circle cx="300" cy="35" r="7" fill="#f8ece7" stroke="#b94b39" vectorEffect="non-scaling-stroke"/><path d="m296 31 8 8m0-8-8 8" stroke="#b94b39" strokeWidth="1.6" vectorEffect="non-scaling-stroke"/></>}
      </svg>
      <div className="apps">
        {state.apps.map(app=>{
          const selected=matched?.id===app.id&&pathVisible;
          const handling=selected&&(phase==='handle'||phase==='return');
          const stopped=!app.running;
          return <div key={app.id} className={'app-node '+(selected?'selected ':'')+(stopped?'offline':'')}>
            <div className="node-top"><Glyph name="terminal" size={20}/><strong>App {app.id}</strong></div>
            <div className="port-label">TCP PORT <b>{app.port}</b></div>
            <div className={'app-status '+(stopped?'offline':'')}><i/>{stopped?'Stopped · no listener':handling?(phase==='return'?'Responded':'Handling request'):'Listening'}</div>
          </div>
        })}
      </div>
      <div className="diagram-status"><span className={'status-dot '+(noListener?'red':active?'teal':'')}/>{status}</div>
    </div>
    <ResultPanel result={result}/>
    <div className="diagram-foot"><span className="legend-line"/><span>Logical request path</span><span className="legend-divider"/><span className="legend-dashed"/><span>Possible endpoints</span></div>
  </div>
}
function StepTrace({frames,index}:{frames:Frame[];index:number}){
  return <ol className="trace" aria-label="Demonstration steps">{frames.map((frame,i)=><li key={i} className={i===index?'current':i<index?'complete':'pending'} aria-current={i===index?'step':undefined}><span className="step-dot">{i<index?<Glyph name="check" size={12}/>:i+1}</span><span>{frame.title}</span></li>)}</ol>
}
function Exploration(){
  const [state,setState]=useState<Scene>(()=>baseline());
  const [result,setResult]=useState<Result|undefined>();
  function update(next:Scene){setState(next);setResult(undefined)}
  return <details className="secondary-panel" id="explore">
    <summary><span className="section-icon"><Glyph name="sliders"/></span><span><strong>Explore on your own</strong><small>Optional — try a different port or stop App A.</small></span><span className="summary-arrow"><Glyph name="chevron"/></span></summary>
    <div className="explore-body">
      <div className="explore-controls">
        <fieldset><legend>Destination port</legend><div className="port-options">{[3000,3001,4000].map(p=><label key={p} className={state.destination===p?'chosen':''}><input type="radio" name="explore-port" value={p} checked={state.destination===p} onChange={()=>update(withPort(state,p))}/>{p}</label>)}</div></fieldset>
        <label className="toggle"><input type="checkbox" checked={state.apps[0].running} onChange={e=>update(withProcess(state,'A',e.target.checked))}/><span>App A is running</span></label>
        <div className="explore-buttons"><button className="primary" onClick={()=>setResult(deliver(state))}><Glyph name="play" size={17}/> Send request</button><button className="secondary" onClick={()=>update(baseline())}>Reset experiment</button></div>
        <p className="fine">This is a simplified model of TCP listeners, not a real networking tool.</p>
      </div>
      <Diagram state={state} phase={result?(result.kind==='response'?'return':'fail'):'orient'} result={result}/>
    </div>
  </details>
}
function CopyCommand({command}:{command:string}){
  const [copied,setCopied]=useState(false);
  async function copy(){try{await navigator.clipboard.writeText(command);setCopied(true)}catch{setCopied(false)}}
  return <div className="command"><code>{command}</code><button className="copy" onClick={copy} aria-label={'Copy '+command}>{copied?'Copied':'Copy'}</button></div>
}
function Apply(){
  return <section className="apply" id="apply">
    <span className="section-icon"><Glyph name="terminal"/></span>
    <div className="apply-content"><h2>Try it on your own computer</h2><p>Now reproduce the same behavior with two real HTTP applications, using the downloadable starter script. These commands are not a simulation.</p>
      <ol className="apply-list">
        <li><strong>Start the two applications</strong><p><a className="starter-download" href={'data:text/plain;charset=utf-8,'+encodeURIComponent(starterSource)} download="server.mjs">Download server.mjs</a>. Open two terminals in the folder containing the downloaded file. Run one command in each. Requires Node.js 20 or later.</p><CopyCommand command="node server.mjs A 3000"/><CopyCommand command="node server.mjs B 4000"/></li>
        <li><strong>Send a real HTTP request</strong><p>In a third terminal, use curl (on Windows PowerShell, use curl.exe). Each app answers differently.</p><CopyCommand command="curl http://127.0.0.1:3000/"/><CopyCommand command="curl http://127.0.0.1:4000/"/></li>
        <li><strong>Investigate a connection failure</strong><p>Try port 3001 if nothing else uses it. Then stop App A with Ctrl+C in its terminal and retry port 3000. App B should still respond. Restart A to verify recovery; stop both when finished.</p><CopyCommand command="curl http://127.0.0.1:3001/"/><CopyCommand command="curl http://127.0.0.1:3000/"/><p>On Linux or WSL, check listeners with <code>ss -lnt</code>; on macOS use <code>lsof -nP -iTCP -sTCP:LISTEN</code>; on Windows PowerShell use <code>Get-NetTCPConnection -State Listen</code>. The exact connection-error text varies by system.</p></li>
      </ol>
      <details className="note"><summary>Optional unfamiliar scenario</summary><p>Stop App A, then restart it on a different unused port (for example 3100). The browser still requests port 3000. Inspect the listener, repair the destination, and explain why a running host did not guarantee a working request. Verify that App B was unaffected.</p><p>There is no required quiz or score. The goal is to reproduce, diagnose and explain the behavior.</p></details>
    </div>
  </section>
}
function App(){
  const [playback,dispatch]=useReducer((s:ReturnType<typeof initialPlayback>,a:Parameters<typeof playbackReducer>[1])=>playbackReducer(s,a,lengths),undefined,initialPlayback);
  const {scenario,index,playing,epoch}=playback;
  const frames=scenes[scenario], frame=frames[index], last=index===frames.length-1;
  useEffect(()=>{
    if(!playing)return;
    const handle=window.setTimeout(()=>dispatch({type:'tick',epoch}),index===0?850:4200);
    return ()=>window.clearTimeout(handle);
  },[playing,index,epoch]);
  return <>
    <header className="topbar"><a className="brand" href="#lesson"><span className="brand-icon"><Glyph name="layers" size={22}/></span>Cloud Workshop</a><nav aria-label="Lesson sections"><a href="#lesson" className="active-link">Lesson</a><a href="#explore">Explore</a><a href="#apply">Practice</a></nav><span className="top-info">Cloud foundations</span></header>
    <main id="lesson">
      <div className="intro"><div className="breadcrumb">Foundations <Glyph name="chevron" size={13}/> Networking <Glyph name="chevron" size={13}/> Ports &amp; listeners</div>
        <div className="intro-layout"><div><h1>Where does a request go?</h1><p>A computer can run many applications at once. Discover how a browser reaches the right one — and what happens when it can't.</p></div><div className="lesson-meta"><span>VISUAL LESSON</span><strong>Ports &amp; listeners</strong><small>About 5–8 minutes</small></div></div>
      </div>
      <div className="concept-strip"><div><strong>Host</strong><span>The computer running your applications.</span></div><div><strong>Process</strong><span>An application that's currently running.</span></div><div><strong>Listening port</strong><span>A numbered endpoint for accepting connections.</span></div></div>
      <section className="lesson-card" aria-label="Guided visual demonstration">
        <div className="scenario-bar" role="group" aria-label="Choose a demonstration">{choices.map(choice=><button key={choice.id} className={'scenario '+(choice.id===scenario?'selected':'')} onClick={()=>dispatch({type:'select',scenario:choice.id})} aria-pressed={scenario===choice.id}><span>{choice.name}</span><small>{choice.desc}</small></button>)}</div>
        <div className="player">
          <div className="player-actions"><button className="primary" onClick={()=>dispatch({type:playing?'pause':'play'})}><Glyph name={playing?'pause':'play'} size={18}/>{playing?'Pause':last?'Replay':index===0?'Show a request':'Continue'}</button><button className="icon-btn" aria-label="Previous step" title="Previous step" onClick={()=>dispatch({type:'back'})} disabled={index===0}><Glyph name="back" size={18}/></button><button className="secondary next-button" disabled={last} onClick={()=>dispatch({type:'next'})}><Glyph name="next" size={18}/> Next step</button><button className="icon-btn reset" aria-label="Reset demonstration" title="Reset demonstration" onClick={()=>dispatch({type:'reset'})}><Glyph name="reset" size={18}/></button></div>
          <div className="player-note">{last?'Demonstration complete. Try another scenario.':'Pause or step through at your own pace.'}</div>
        </div>
        <div className="lesson-grid">
          <div className="stage"><Diagram state={frame.state} phase={frame.phase} result={frame.result}/></div>
          <div className="guide">
            <div className="guide-head"><span>GUIDED EXPLANATION</span><span>Step {index+1} of {frames.length}</span></div>
            <div className="progress" aria-hidden="true">{frames.map((_,i)=><span key={i} className={i<=index?'filled':''}/>)}</div>
            <div className="explanation" aria-live="polite" aria-atomic="true"><h2>{frame.title}</h2><p>{frame.caption}</p></div>
            <StepTrace frames={frames} index={index}/>
          </div>
        </div>

      </section>
      <div className="takeaway"><span className="section-icon"><Glyph name="info"/></span><div><strong>Remember the distinction.</strong><p>The address identifies the destination host; a TCP port identifies a listening endpoint on that host. If no process is listening, the connection fails before HTTP can be exchanged.</p></div></div>
      <Exploration/>
      <Apply/>
      <footer><span>Cloud Workshop · Prototype lesson</span><span>Illustrative IPv4 loopback TCP/HTTP model. DNS, TLS and routing come later.</span></footer>
    </main>
  </>
}
createRoot(document.getElementById('root')!).render(<App/>);
