# CPU Scheduling Visualizer

Interactive operating systems scheduling simulator built with HTML, CSS and vanilla JavaScript.

## Features
- Add and remove processes with arrival, burst and priority values.
- Compare FCFS, non-preemptive SJF, non-preemptive Priority and Round Robin.
- View Gantt chart, completion time, turnaround time, waiting time and CPU utilization.

## Run
Open `index.html` in a browser. No installation is needed. Optional algorithm tests: `node test.js`.

## Assumptions
One CPU, integer time units, no context switching overhead. Smaller priority number means higher priority. Ties use arrival and input order. Round Robin enqueues new arrivals before requeuing the expired process. Turnaround = completion - arrival; waiting = turnaround - burst. Utilization includes idle time from tick zero.
