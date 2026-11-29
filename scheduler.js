// All times are integer CPU ticks. Smaller priority number means higher priority.
function schedule(processes, algorithm, quantum = 2) {
  if (!['FCFS','SJF','RR','Priority'].includes(algorithm)) throw new Error('Unknown algorithm');
  if (!Number.isInteger(quantum) || quantum < 1) throw new Error('Quantum must be a positive integer');
  if (!processes.length) throw new Error('Add at least one process');
  const ids = new Set();
  const jobs = processes.map((p,i) => {
    if (!p.id || ids.has(p.id) || !Number.isInteger(p.arrival) || p.arrival < 0 || !Number.isInteger(p.burst) || p.burst < 1 || !Number.isInteger(p.priority) || p.priority < 0) throw new Error('Use unique names, nonnegative integer arrival/priority and positive integer burst');
    ids.add(p.id); return {...p, order:i, remaining:p.burst, completion:0};
  }).sort((a,b)=>a.arrival-b.arrival||a.order-b.order);
  let time=0, next=0; const ready=[], timeline=[];
  function enqueue(){while(next<jobs.length && jobs[next].arrival<=time) ready.push(jobs[next++]);}
  function segment(id,start,end){timeline.push({id,start,end});}
  while(next<jobs.length || ready.length){
    enqueue();
    if(!ready.length){const arrival=jobs[next].arrival;segment(null,time,arrival);time=arrival;enqueue();}
    if(algorithm==='SJF') ready.sort((a,b)=>a.burst-b.burst||a.arrival-b.arrival||a.order-b.order);
    if(algorithm==='Priority') ready.sort((a,b)=>a.priority-b.priority||a.arrival-b.arrival||a.order-b.order);
    const job=ready.shift(); const duration=algorithm==='RR'?Math.min(job.remaining,quantum):job.remaining;
    segment(job.id,time,time+duration); time+=duration; job.remaining-=duration; enqueue();
    if(job.remaining) ready.push(job); else job.completion=time;
  }
  const rows=jobs.sort((a,b)=>a.order-b.order).map(p=>({id:p.id,arrival:p.arrival,burst:p.burst,priority:p.priority,completion:p.completion,turnaround:p.completion-p.arrival,waiting:p.completion-p.arrival-p.burst}));
  const average=key=>rows.reduce((s,p)=>s+p[key],0)/rows.length;
  return {timeline,rows,avgWaiting:average('waiting'),avgTurnaround:average('turnaround'),utilization:100*rows.reduce((s,p)=>s+p.burst,0)/time,elapsed:time};
}
if(typeof module!=='undefined') module.exports={schedule};
