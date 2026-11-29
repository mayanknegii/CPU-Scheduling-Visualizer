const $=id=>document.getElementById(id);
const example=()=>[{id:'P1',arrival:0,burst:7,priority:2},{id:'P2',arrival:2,burst:4,priority:1},{id:'P3',arrival:4,burst:1,priority:3}];
let processes=example();
function cell(row,value){const td=document.createElement('td');td.textContent=value;row.append(td);return td;}
function renderQueue(){ $('queue').replaceChildren(); processes.forEach((p,i)=>{const tr=document.createElement('tr');[p.id,p.arrival,p.burst,p.priority].forEach(v=>cell(tr,v));const td=cell(tr,'');const button=document.createElement('button');button.textContent='Remove';button.onclick=()=>{processes.splice(i,1);renderQueue();run();};td.append(button);$('queue').append(tr);});}
function run(){
  $('error').textContent=''; ['metrics','gantt','results','compare'].forEach(id=>$(id).replaceChildren());
  try{
    const quantum=Number($('quantum').value); const data=schedule(processes,$('algorithm').value,quantum);
    [['Avg waiting',data.avgWaiting.toFixed(2)],['Avg turnaround',data.avgTurnaround.toFixed(2)],['CPU utilization',data.utilization.toFixed(1)+'%'],['Elapsed ticks',data.elapsed]].forEach(([label,value])=>{const box=document.createElement('div');box.className='metric';box.textContent=label;const strong=document.createElement('strong');strong.textContent=value;box.append(strong);$('metrics').append(box);});
    data.timeline.forEach(s=>{const div=document.createElement('div');div.className='segment'+(s.id===null?' idle':'');div.style.width=Math.max(44,(s.end-s.start)*24)+'px';div.textContent=s.id??'Idle';const small=document.createElement('small');small.textContent=s.start+'–'+s.end;div.append(small);$('gantt').append(div);});
    data.rows.forEach(p=>{const tr=document.createElement('tr');[p.id,p.completion,p.turnaround,p.waiting].forEach(v=>cell(tr,v));$('results').append(tr);});
    ['FCFS','SJF','RR','Priority'].forEach(a=>{const r=schedule(processes,a,quantum);const tr=document.createElement('tr');[a,r.avgWaiting.toFixed(2),r.avgTurnaround.toFixed(2),r.utilization.toFixed(1)+'%'].forEach(v=>cell(tr,v));$('compare').append(tr);});
  }catch(e){$('error').textContent=e.message;}
}
$('form').onsubmit=e=>{e.preventDefault();const p={id:$('pid').value.trim(),arrival:Number($('arrival').value),burst:Number($('burst').value),priority:Number($('priority').value)};if(processes.length>=20){$('error').textContent='Maximum 20 processes';return;}try{schedule([...processes,p],'FCFS');processes.push(p);$('pid').value='';renderQueue();run();}catch(e){$('error').textContent=e.message;}};
$('reset').onclick=()=>{processes=example();renderQueue();run();};$('run').onclick=run;renderQueue();run();
