const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
let code=fs.readFileSync(__dirname+'/../dist/app.js','utf8');const a=code.indexOf('(async()=>{try{db='),b=code.indexOf('\n\nfunction reviewCard',a);code=code.slice(0,a)+code.slice(b);
let now=Date.parse('2026-11-13T20:00:00Z');class Clock extends Date{static now(){return now}}
const nodes=new Map(),get=k=>{if(!nodes.has(k))nodes.set(k,{innerHTML:'',style:{},dataset:{},showModal(){},close(){},setAttribute(){}});return nodes.get(k)};
const c=vm.createContext({Date:Clock,fixture:require('./legacy-fixture.cjs'),document:{querySelector:get},window:{addEventListener(){},scrollTo(){}},location:{hash:''},navigator:{onLine:true},setTimeout(){},setInterval(){}});vm.runInContext(code,c);const run=s=>vm.runInContext(s,c);let n=0;const check=v=>{assert.ok(v);n++};
(async()=>{
 run('state=seed();save=async()=>{};render=()=>{}');check(run('state.version===2&&state.date==="2026-11-13"'));check(run('[state.tasks,state.events,state.blocks,state.records,state.history].every(x=>x.length===0)'));check(run('valid(state)'));
 check(run('todayKey(Date.parse("2026-07-01T23:30:00Z"))==="2026-07-02"'));check(run('todayKey(Date.parse("2026-11-01T23:30:00Z"))==="2026-11-01"'));
 check(run('!validDate("2026-02-30")&&validDate("2028-02-29")'));check(run('deadlineText(null,null)==="No deadline"'));
 run('state=migrate(fixture())');check(run('state.tasks.length===3&&state.records.length===0'));check(run('state.tasks[0].deadlineDate==="2026-10-14"'));check(run('state.blocks[0].date==="2026-10-14"&&dayBlocks().length===0'));check(run('valid(state)'));
 run('state=seed();state.tasks=[{id:"a",title:"My task",minutes:30,minimum:15,split:false,deadline:null,originalDeadline:null,deadlineDate:null,originalDeadlineDate:null,history:[]}]');
 await run('beginSession("a",540,true)');now+=5*60000;await run('finish("completed")');check(run('state.records.length===0&&state.session.pendingOutcome==="completed"&&!state.session.running'));
 const stopped=run('elapsed(state.session)');now+=60000;check(run('elapsed(state.session)')===stopped);run('recover()');check(run('state.session.pendingOutcome==="completed"'));
 await run('classifySession("wasted")');check(run('state.records.length===1&&state.records[0].timeUse==="wasted"'));check(run('state.records[0].outcome==="partial"&&!done("a")&&actual("a")===0'));check(run('timeUseTotals(state.records).wasted===5'));
 await run('classifySession("useful")');check(run('state.records.length===1'));
 await run('beginSession("a",540,true)');now+=10*60000;await run('finish("partial")');await run('classifySession("useful")');check(run('actual("a")===10&&!done("a")'));check(run('timeUseTotals(state.records).useful===10&&timeUseTotals(state.records).wasted===5'));
 await run('beginSession("a",540,true)');check(run('focusStats(state.session,task("a")).remaining===20*60000'));await run('finish("completed")');await run('classifySession("useful")');check(run('done("a")'));
 const base='{id:"a",minutes:60,deadline:600,deadlineDate:"2026-11-20",minimum:15,split:false}';
 check(run(`buildProposal([${base}],[],[],"2026-11-19").blocks.length===1`));check(run(`buildProposal([${base}],[],[],"2026-11-21").blocks.length===0`));
 check(run('recordPunctuality({finishedLocal:"2026-11-20T16:20",revisedDeadline:960,revisedDeadlineDate:"2026-11-20"})==="Within 30-minute grace"'));check(run('recordPunctuality({finishedLocal:"2026-11-21T09:00",revisedDeadline:960,revisedDeadlineDate:"2026-11-20"})==="Late"'));
 check(run('timeUseTotals([{actual:12}]).unclassified===12'));check(run('valid(JSON.parse(JSON.stringify(state)))'));
 // Save failure restores the pending session and removes an uncommitted result.
 run('state.session=null;state.records=[];save=async()=>{}');await run('beginSession("a",540,true)');now+=60000;await run('finish("partial")');run('save=async()=>{throw Error("storage full")}');await run('classifySession("useful")');check(run('state.session.pendingOutcome==="partial"&&state.records.length===0&&!classifying'));
 console.log(`${n} first-use, date and time-use assertions passed`);
})().catch(e=>{console.error(e);process.exitCode=1});
