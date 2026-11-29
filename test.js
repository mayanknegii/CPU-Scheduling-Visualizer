const assert=require('node:assert/strict');const {schedule}=require('./scheduler');
const p=[{id:'P1',arrival:0,burst:5,priority:2},{id:'P2',arrival:0,burst:2,priority:1}];
assert.deepEqual(schedule(p,'FCFS').rows.map(x=>x.waiting),[0,5]);
assert.deepEqual(schedule(p,'SJF').rows.map(x=>x.waiting),[2,0]);
assert.deepEqual(schedule(p,'Priority').rows.map(x=>x.waiting),[2,0]);
assert.deepEqual(schedule(p,'RR',2).rows.map(x=>x.completion),[7,4]);
const idle=schedule([{id:'P1',arrival:3,burst:2,priority:0}],'FCFS');assert.equal(idle.utilization,40);assert.deepEqual(idle.timeline[0],{id:null,start:0,end:3});
assert.throws(()=>schedule(p,'RR',0));assert.throws(()=>schedule([p[0],p[0]],'FCFS'));
console.log('All scheduling tests passed');
