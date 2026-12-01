const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
let source=fs.readFileSync(__dirname+'/../dist/app.js','utf8');
const begin=source.indexOf('(async()=>{try{db=');const end=source.indexOf('\n\nfunction reviewCard',begin);source=source.slice(0,begin)+source.slice(end);
let now=1000000;class Clock extends Date{static now(){return now}}
const nodes=new Map();function node(id){if(!nodes.has(id))nodes.set(id,{innerHTML:'',style:{},hidden:false,showModal(){this.open=true},close(){this.open=false},setAttribute(){}});return nodes.get(id)}
const c=vm.createContext({document:{querySelector:node},window:{addEventListener(){},scrollTo(){}},location:{hash:''},navigator:{onLine:true},Date:Clock,fixture:require('./legacy-fixture.cjs'),setTimeout(){},setInterval(){}});vm.runInContext(source,c);const run=s=>vm.runInContext(s,c);let checks=0;const check=x=>{assert.ok(x);checks++};
(async()=>{
 run('state=fixture();save=async()=>{};render=()=>{}');
 // Scheduled tasks open focus and retain the chosen simulated block.
 await run("start('t1')");check(run("state.session.taskId==='t1'&&page==='focus'&&location.hash==='focus'"));check(run('clockText(focusStats(state.session,task("t1")).remaining,true)==="01:00:00"'));
 now+=6500;check(run('focusStats(state.session,task("t1")).active===6500'));check(run('clockText(focusStats(state.session,task("t1")).remaining,true)==="59:54"'));
 await run('toggleFocus()');now+=10000;check(run('focusStats(state.session,task("t1")).active===6500'));check(run('focusStats(state.session,task("t1")).paused===10000'));
 await run('toggleFocus()');now+=3500;check(run('focusStats(state.session,task("t1")).active===10000'));
 // A second task cannot replace the active session.
 await run("start('t2')");check(run("state.session.taskId==='t1'"));
 // Finishing partial work clears the session, returns Today and counts each pause once.
 await run("finish('partial')");check(run("state.session.pendingOutcome==='partial'&&state.records.length===0"));await run("classifySession('useful')");check(run("state.session===null&&page==='progress'&&state.records[0].outcome==='partial'"));check(run('Math.abs(state.records[0].actual-1/6)<1e-8'));check(run('Math.abs(state.records[0].interruption-1/6)<1e-8'));
 // Previous work reduces the countdown on a subsequent session.
 await run("start('t1')");check(run('Math.abs(focusStats(state.session,task("t1")).remaining-3590000)<1e-6'));
 run('state.session.checkpoint=Date.now();');now+=30000;run('recover()');check(run('!state.session.running&&state.session.recovered'));check(run('Math.abs(focusStats(state.session,task("t1")).remaining-3590000)<1e-6'));
 // Unscheduled start requests confirmation, leaves approved blocks alone.
 run('state=fixture();');const blocks=run('JSON.stringify(state.blocks)');await run("start('t3')");check(run('state.session===null'));check(node('#modal').open===true);node('#confirm-start').onclick();await Promise.resolve();check(run("state.session.taskId==='t3'&&state.session.unscheduled"));check(run('JSON.stringify(state.blocks)')===blocks);
 // The block selected from a split timetable determines the session anchor.
 run("state=fixture();state.blocks=[{taskId:'t3',start:540,end:570},{taskId:'t3',start:630,end:645}]");await run("start('t3',630)");check(run('state.session.plannedStart===630'));
 // Remaining never goes negative; overtime is explicit.
 now+=50*60000;check(run('focusStats(state.session,task("t3")).remaining===0'));check(run('focusStats(state.session,task("t3")).overtime===5*60000'));
 console.log(`${checks} focus and timer assertions passed`);
})().catch(e=>{console.error(e);process.exitCode=1});
