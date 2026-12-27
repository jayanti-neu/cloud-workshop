import {test} from 'node:test';
import assert from 'node:assert/strict';
import {adjacentLesson,defaultProgress,lessons,navigateProgress,pageFromHash,readProgress} from '../src/curriculum.ts';
test('chapter has ten unique, ordered concepts, each self-contained',()=>{
  assert.equal(lessons.length,10);
  assert.equal(new Set(lessons.map(l=>l.id)).size,10);
  assert.equal(lessons[0].id,'host');
  assert.equal(lessons[9].id,'cloud');
  for(const l of lessons){
    assert.ok(l.introduction.length<260);
    assert.ok(l.caption.length<160);
    assert.equal(Boolean(l.action),Boolean(l.revealed));
  }
});
test('previous and next respect boundaries and finish after the tenth concept',()=>{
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
test('invalid, unsupported or duplicate local progress is handled safely',()=>{
  assert.deepEqual(readProgress('broken'),defaultProgress());
  assert.deepEqual(readProgress('{"version":2,"lastPage":"host","completed":[]}'),defaultProgress());
  assert.deepEqual(readProgress('{"version":1,"lastPage":"cloud","completed":["host","fake","host"]}').completed,['host']);
  assert.equal(pageFromHash('#practice'),'practice');
  assert.equal(pageFromHash('#not-a-page'),null);
});
