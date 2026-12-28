import {test} from 'node:test';
import assert from 'node:assert/strict';
import {traceRequest,requestExplanation} from '../src/simulation.ts';
test('localhost uses the requesting device and does not use LAN',()=>{
  assert.equal(traceRequest('laptop','localhost:3000'),'local-success');
  assert.equal(traceRequest('phone','localhost:3000'),'phone-no-listener');
  assert.match(requestExplanation('local-success'),/without using Wi-Fi/);
});
test('LAN address does not match a loopback-only listener',()=>{
  assert.equal(traceRequest('phone','192.168.1.10:3000'),'lan-no-listener');
  assert.equal(traceRequest('laptop','192.168.1.10:3000'),'lan-no-listener');
  assert.match(requestExplanation('lan-no-listener'),/only on 127.0.0.1/);
});
