import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {adjacentLesson,defaultProgress,demoButtonLabel,demoCaption,nextDemoStep,lessons,navigateProgress,pageFromHash,readProgress} from '../src/curriculum.ts';

test('pilot matches the single authoritative chapter order',()=>{
  const doc=readFileSync(new URL('../docs/curriculum-architecture.md',import.meta.url),'utf8');
  const table=doc.split('### Pilot chapter: exact authored order')[1].split('### Validation gate')[0];
  const ids=[...table.matchAll(/^\| ([a-z][a-z-]+) \|/gm)].map(m=>m[1]);
  assert.deepEqual(lessons.map(l=>l.id),ids);
  assert.equal(ids.length,19);
  assert.equal(new Set(ids).size,ids.length);
  for(const l of lessons){
    assert.ok(l.introduction.length<=420,l.id);
    assert.ok(l.caption.length<=220,l.id);
    assert.ok(l.bridge.length>0,l.id);
    for(const beat of l.beats??[]) assert.ok(beat.action&&beat.caption,l.id);
  }
});
test('definitions precede practice, remote rental precedes actual deployment',()=>{
  const ids=lessons.map(l=>l.id);
  for(const [before,after] of [['request','tcp'],['localhost','port'],['port','tcp'],['tcp','listener'],['listener','wrong-port'],['phone-localhost','lan'],['lan','binding'],['binding','firewall'],['remote','deployment'],['deployment','cloud']]) assert.ok(ids.indexOf(before)<ids.indexOf(after));
  assert.match(lessons.find(l=>l.id==='remote')!.beats![0].caption,/code and running process are not there/);
  const localhost=lessons.find(l=>l.id==='localhost')!;
  assert.match(localhost.introduction,/A loopback address is.*back to the same device/);
  assert.match(localhost.introduction,/127\.0\.0\.1/);
  assert.match(localhost.introduction,/keeps this traffic inside/);
  const deployment=lessons.find(l=>l.id==='deployment')!;
  assert.deepEqual(deployment.beats!.map(b=>b.action),['Deliver the application code','Prepare the runtime and configuration','Start the app','Verify from the remote host']);
  assert.match(demoCaption(deployment,4),/not public internet access/);
  let step=0;
  for(const beat of deployment.beats!){
    assert.equal(demoButtonLabel(deployment,step),beat.action);
    step=nextDemoStep(deployment,step);
    assert.equal(demoCaption(deployment,step),beat.caption);
  }
  assert.equal(demoButtonLabel(deployment,step),null);
  assert.equal(nextDemoStep(deployment,step),4);
});
test('previous and next respect boundaries',()=>{
  assert.equal(adjacentLesson('host',-1),null);
  assert.equal(adjacentLesson('host',1),'process');
  assert.equal(adjacentLesson('cloud',1),'complete');
  assert.equal(adjacentLesson('practice',1),null);
});
test('progress saves location and explicit completion only; navigation never locks',()=>{
  let p=navigateProgress(defaultProgress(),'port');
  assert.deepEqual(p.completed,[]);
  p=navigateProgress(p,'wrong-port','port');
  p=navigateProgress(p,'wrong-port','port');
  assert.deepEqual(p.completed,['port']);
  assert.equal(readProgress(JSON.stringify(p)).lastPage,'wrong-port');
  assert.deepEqual(navigateProgress(p,'unknown'),p);
});
test('invalid, old or duplicate local progress is handled safely',()=>{
  assert.deepEqual(readProgress('broken'),defaultProgress());
  assert.deepEqual(readProgress('{"version":1,"lastPage":"cloud","completed":["host"]}'),defaultProgress());
  assert.deepEqual(readProgress('{"version":2,"lastPage":"cloud","completed":["host","fake","host"]}').completed,['host']);
  assert.equal(pageFromHash('#practice'),'practice');
  assert.equal(pageFromHash('#not-a-page'),null);
});

test('controls reverse system states or repeat the action rather than resetting generically',()=>{
  const process=lessons.find(l=>l.id==='process')!;
  assert.equal(demoButtonLabel(process,1),'Stop TinyShop');
  assert.equal(nextDemoStep(process,1),0);
  const stopped=lessons.find(l=>l.id==='stopped')!;
  assert.equal(demoButtonLabel(stopped,1),'Restart the app');
  assert.equal(nextDemoStep(stopped,1),0);
  const loop=lessons.find(l=>l.id==='localhost')!;
  assert.equal(demoButtonLabel(loop,1),'Trace localhost again');
  assert.equal(nextDemoStep(loop,1),1);
  for(const lesson of lessons)assert.notEqual(demoButtonLabel(lesson,lesson.beats?.length??0),'Reset illustration');
});
