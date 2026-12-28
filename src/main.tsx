import React,{useEffect,useRef,useState} from 'react';
import {createRoot} from 'react-dom/client';
import {adjacentLesson,defaultProgress,demoButtonLabel,demoCaption,nextDemoStep,lessons,navigateProgress,pageFromHash,readProgress,type LearningProgress} from './curriculum.ts';
import {Diagram} from './diagram.tsx';
import starterSource from '../starter/server.mjs?raw';
import './style.css';

const storageKey='cloud-workshop:foundations:v2';
function load():LearningProgress{
  try{return readProgress(localStorage.getItem(storageKey))}catch{return defaultProgress()}
}
function save(progress:LearningProgress){try{localStorage.setItem(storageKey,JSON.stringify(progress))}catch{/* private browsing and disabled storage must never prevent learning */}}
function iconArrow(direction:'left'|'right'){return <span className={'arrow '+direction} aria-hidden="true"/>}
function CopyCommand({command}:{command:string}){
  const [copied,setCopied]=useState(false);
  async function copy(){try{await navigator.clipboard.writeText(command);setCopied(true)}catch{setCopied(false)}}
  return <div className="command"><code>{command}</code><button className="quiet-button" onClick={copy} aria-label={'Copy '+command}>{copied?'Copied':'Copy'}</button></div>
}
function Practice({go,titleRef}:{go:(page:string)=>void;titleRef:React.RefObject<HTMLHeadingElement|null>}){
  return <section className="end-page"><span className="eyebrow">Optional practice</span><h1 ref={titleRef} tabIndex={-1}>Try it on your own computer.</h1><p className="intro">Run two real apps and trace local web requests. This exercise uses 127.0.0.1 (IPv4 loopback), so traffic stays inside your computer. It takes approximately 10–15 minutes and requires Node.js 20+.</p>
    <ol className="practice-list">
      <li><h2>Download the starter.</h2><p><a className="download" href={'data:text/plain;charset=utf-8,'+encodeURIComponent(starterSource)} download="server.mjs">Download server.mjs</a>. Open two terminals in the folder where you saved it. Start one app in each terminal.</p><CopyCommand command="node server.mjs A 3000"/><CopyCommand command="node server.mjs B 4000"/></li>
      <li><h2>Make a request.</h2><p>Open a third terminal. On Windows PowerShell use <code>curl.exe</code>. Each app should give a different HTTP response. You can also try typing http://localhost:3000 in your browser; in this IPv4-only lab, use 127.0.0.1 if localhost resolves differently.</p><CopyCommand command="curl http://127.0.0.1:3000/"/><CopyCommand command="curl http://127.0.0.1:4000/"/></li>
      <li><h2>Try a port with no listener.</h2><p>Choose an unused port, such as 3001 if available. Notice the connection fails rather than returning an application response.</p><CopyCommand command="curl http://127.0.0.1:3001/"/></li>
      <li><h2>Stop and restart one app.</h2><p>Press Ctrl+C in App A’s terminal. Retry 3000 and 4000. App B should still work. Restart App A to verify recovery. Stop both when finished.</p><CopyCommand command="curl http://127.0.0.1:3000/"/><CopyCommand command="curl http://127.0.0.1:4000/"/></li>
    </ol>
    <p className="fine">These real servers bind only to IPv4 loopback. This practice does not open firewall or router ports or require a cloud account. Adjust the commands if the suggested ports are occupied. Exact errors differ by system.</p><button className="secondary-button" onClick={()=>go('complete')}>{iconArrow('left')} Back to chapter</button>
  </section>
}
function App(){
  const [progress,setProgress]=useState(()=>{const p=load();return navigateProgress(p,pageFromHash(window.location.hash)??p.lastPage)});
  const [page,setPage]=useState(()=>pageFromHash(window.location.hash)??load().lastPage);
  const [step,setStep]=useState(0);
  const [outline,setOutline]=useState(false);
  const titleRef=useRef<HTMLHeadingElement>(null);
  const didMount=useRef(false);
  const index=lessons.findIndex(l=>l.id===page);
  const lesson=index>=0?lessons[index]:null;
  function go(next:string,complete?:string){
    setProgress(p=>{const n=navigateProgress(p,next,complete);save(n);return n});
    setPage(next);setStep(0);setOutline(false);
    if(window.location.hash!=='#'+next)window.history.pushState(null,'','#'+next);
  }
  useEffect(()=>{
    const apply=()=>{
      const next=pageFromHash(window.location.hash);if(!next)return;
      setPage(next);setStep(0);setOutline(false);
      setProgress(p=>{const n=navigateProgress(p,next);save(n);return n});
    };
    window.addEventListener('popstate',apply);window.addEventListener('hashchange',apply);
    return()=>{window.removeEventListener('popstate',apply);window.removeEventListener('hashchange',apply)};
  },[]);
  useEffect(()=>{save(progress)},[progress]);
  useEffect(()=>{if(!pageFromHash(window.location.hash))window.history.replaceState(null,'','#'+page)},[]);
  useEffect(()=>{
    document.title=lesson?lesson.title+' | Cloud Workshop':'Cloud Workshop | Cloud foundations';
    if(didMount.current){window.scrollTo(0,0);titleRef.current?.focus({preventScroll:true});}
    didMount.current=true;
  },[page,lesson]);
  const previous=lesson?adjacentLesson(lesson.id,-1):null;
  const next=lesson?adjacentLesson(lesson.id,1):null;
  const demoLabel=lesson?demoButtonLabel(lesson,step):null;
  return <>
    <header className="header">
      <div className="brand"><span className="brand-mark" aria-hidden="true"><span/><span/><span/></span>Cloud Workshop</div>
      <button className="outline-toggle" onClick={()=>setOutline(o=>!o)} aria-expanded={outline}><span aria-hidden="true" className="menu-icon"/>Contents</button>
    </header>
    {outline&&<div className="outline" aria-label="Chapter contents">
      <div className="outline-head"><h2>From your computer to the cloud</h2><button className="quiet-button" onClick={()=>setOutline(false)}>Close</button></div><p>{progress.completed.length} of {lessons.length} lessons completed</p>
      <ol>{lessons.map((l,i)=><li key={l.id}><button className={'outline-item'+(page===l.id?' current':'')} onClick={()=>go(l.id)} aria-current={page===l.id?'page':undefined}><span className="outline-num">{progress.completed.includes(l.id)?'✓':i+1}</span><span>{l.title}</span></button></li>)}</ol><button className="text-button" onClick={()=>go('practice')}>Optional hands-on practice</button>
    </div>}
    <main className="main">
      {lesson?<article className="lesson" aria-label="Micro lesson">
        <div className="chapter-label"><span>{lesson.section}</span><span>Lesson {index+1} of {lessons.length}</span></div>
        <div className="progress-track" role="progressbar" aria-label="Current lesson" aria-valuemin={1} aria-valuemax={lessons.length} aria-valuenow={index+1}><span style={{width:((index+1)/lessons.length*100)+'%'}}/></div>
        <h1 ref={titleRef} tabIndex={-1}>{lesson.title}</h1>
        <p className="intro">{lesson.introduction}</p>
        <figure className="figure">
          <Diagram lesson={lesson} step={step}/>
          <figcaption aria-live="polite">{demoCaption(lesson,step)}</figcaption>
          {demoLabel&&<button className="demo-button" onClick={()=>setStep(s=>nextDemoStep(lesson,s))}>{demoLabel}</button>}
        </figure>
        <p className="lesson-bridge">{lesson.bridge}</p>
        <nav className="lesson-nav" aria-label="Lesson navigation">
          <button className="secondary-button" disabled={!previous} onClick={()=>previous&&go(previous)}>{iconArrow('left')} Previous</button>
          <button className="primary-button" onClick={()=>next&&go(next,lesson.id)}>{index===lessons.length-1?'Finish chapter':'Continue'} {iconArrow('right')}</button>
        </nav>
        <p className="local-note">Your place is saved on this device.</p>
      </article>:page==='complete'?<section className="end-page"><span className="eyebrow">Cloud foundations</span><h1 ref={titleRef} tabIndex={-1}>{progress.completed.length===lessons.length?'Your first chapter is complete.':'You reached the end of the chapter.'}</h1><p className="intro">{progress.completed.length===lessons.length?"You followed TinyShop from a local process to a remote host, saw what affects network reachability, and learned why deployment takes more than renting a computer.":"You can return to any lesson you skipped, or try the optional hands-on practice."}</p><div className="completion-card"><h2>{progress.completed.length} of {lessons.length} lessons completed</h2><p>Ready to apply what you learned? You can practice now or come back later. No required quiz.</p><button className="primary-button" onClick={()=>go('practice')}>Try the optional practice {iconArrow('right')}</button></div><button className="secondary-button" onClick={()=>go(lessons[0].id)}>{iconArrow('left')} Revisit chapter</button></section>:<Practice go={go} titleRef={titleRef}/>}
    </main>
  </>
}
createRoot(document.getElementById('root')!).render(<App/>);
