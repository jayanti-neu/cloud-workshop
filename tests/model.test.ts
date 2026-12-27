import {test} from 'node:test';
import assert from 'node:assert/strict';
import {baseline, deliver, withPort, withProcess, validatePort, buildScenarios} from '../src/model.ts';
import {initialPlayback, playbackReducer} from '../src/playback.ts';

test('destination matches only intended running listener', () => {
  assert.deepEqual(deliver(baseline()), {kind:'response',app:'A',status:200});
  assert.deepEqual(deliver(withPort(baseline(),4000)), {kind:'response',app:'B',status:200});
  assert.deepEqual(deliver(withPort(baseline(),3001)), {kind:'connection-failed',reason:'no-listener'});
});
test('stopped A has no listener and does not affect B', () => {
  const stopped=withProcess(baseline(),'A',false);
  assert.deepEqual(deliver(stopped),{kind:'connection-failed',reason:'no-listener'});
  assert.deepEqual(deliver(withPort(stopped,4000)),{kind:'response',app:'B',status:200});
  assert.deepEqual(deliver(baseline()),{kind:'response',app:'A',status:200});
});
test('invalid port rejected',()=>{
  for(const value of [0,-1,1.5,65536,NaN]) assert.equal(validatePort(value),false);
  assert.equal(validatePort(65535),true);
  assert.throws(()=>withPort(baseline(),0));
});
test('guided failure never generates HTTP response',()=>{
  const scenarios=buildScenarios();
  assert.equal(scenarios.normal.at(-1)?.result?.kind,'response');
  for(const key of ['mismatch','stopped'] as const) {
    assert.equal(scenarios[key].at(-1)?.result?.kind,'connection-failed');
    assert.equal(scenarios[key].some(frame=>frame.result?.kind==='response'),false);
  }
  assert.equal(scenarios.stopped.at(-1)?.state.apps[1].running,true);
  assert.deepEqual(buildScenarios(),scenarios);
});
test('playback advances, pauses, replays and rejects stale ticks',()=>{
  const lengths={normal:5,mismatch:4,stopped:5};
  let state=initialPlayback();
  const apply=(action:Parameters<typeof playbackReducer>[1])=>state=playbackReducer(state,action,lengths);
  apply({type:'play'});let epoch=state.epoch;
  apply({type:'tick',epoch});assert.equal(state.index,1);
  apply({type:'pause'}); apply({type:'tick',epoch});assert.equal(state.index,1);
  apply({type:'next'});assert.equal(state.index,2);assert.equal(state.playing,false);
  apply({type:'play'});epoch=state.epoch;
  apply({type:'select',scenario:'mismatch'});assert.equal(state.index,0);
  apply({type:'tick',epoch});assert.equal(state.index,0);
  apply({type:'next'});apply({type:'replay'});assert.equal(state.index,0);assert.equal(state.playing,true);
  apply({type:'reset'});assert.equal(state.index,0);assert.equal(state.playing,false);
  apply({type:'play'});epoch=state.epoch;
  for(let i=0;i<10;i++) apply({type:'tick',epoch});
  assert.equal(state.index,3);assert.equal(state.playing,false);
});
