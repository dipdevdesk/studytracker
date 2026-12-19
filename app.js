const SUBJECTS = [
 {id:"english",name:"English",short:"ENG",total:19,groups:[{name:"Vistas",count:6},{name:"Flamingo",count:13}],extra:"Language topics are included in your source notes but have no unit numbers. Add the exact topics after checking your school/CBSE syllabus."},
 {id:"geography",name:"Geography",short:"GEO",total:24,groups:[{name:"India: People & Economy",count:10},{name:"Human Geography",count:9},{name:"Practical",count:5}]},
 {id:"economics",name:"Economics",short:"ECO",total:14,groups:[{name:"Indian Economic Development",count:8},{name:"Macroeconomics",count:6}]},
 {id:"political-science",name:"Political Science",short:"POL",total:15,groups:[{name:"Politics in India Since Independence",count:8},{name:"Contemporary World Politics",count:7}]},
 {id:"history",name:"History",short:"HIS",total:12,groups:[{name:"Part I",count:4},{name:"Part II",count:4},{name:"Part III",count:4}]},
 {id:"computer-science",name:"Computer Science",short:"CS",total:13,groups:[{name:"Computer",count:13}],extra:"Your source labels this section “Computer” and lists units 1–13. Individual chapter names were not visible."}
];
const WORKFLOW = [
 {title:"Watch one-shot lectures",desc:"Complete the chapter through a one-shot lecture and understand the full topic.",detail:"Focus on understanding the chapter before moving ahead.",symbol:"▶"},
 {title:"Identify chapter weightage",desc:"Check CBSE question-paper weightage and mark important, high-weightage chapters and topics.",detail:"Use the weightage to prioritise revision and practice—not to skip the rest of the syllabus.",symbol:"◎"},
 {title:"Prepare simple notes",desc:"Make short, clear notes for quick revision.",detail:"Write only key points, definitions, formulas and facts. Avoid lengthy notes.",symbol:"✎"},
 {title:"Practise previous year questions",desc:"Solve chapter-wise CBSE questions from the previous five years.",detail:"Attempt questions yourself, then review answers and note weak areas.",symbol:"▤"},
 {title:"Extreme practice",desc:"Practise sample papers and exam-oriented questions.",detail:"Work on answer writing, timing and correcting mistakes.",symbol:"✓"}
];
const STORE="class12-study-os-v1";
const blankState=()=>({done:{},journal:[],theme:"light",extras:[]});
let state=loadState();
function loadState(){try{return {...blankState(),...JSON.parse(localStorage.getItem(STORE)||"{}")}}catch{return blankState()}}
function save(){localStorage.setItem(STORE,JSON.stringify(state));renderAll()}
function allUnits(){let a=[];SUBJECTS.forEach(s=>s.groups.forEach(g=>{for(let n=1;n<=g.count;n++)a.push({key:`${s.id}|${g.name}|${n}`,subject:s.id,group:g.name,num:n})}));return a}
const UNITS=allUnits();
const doneCount=()=>UNITS.filter(u=>state.done[u.key]).length;
const pct=()=>Math.round(doneCount()/UNITS.length*100);
const subjectDone=id=>UNITS.filter(u=>u.subject===id&&state.done[u.key]).length;
const $=id=>document.getElementById(id);
function safe(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function daysLeft(){const end=new Date(2027,1,15);const now=new Date();now.setHours(0,0,0,0);return Math.max(0,Math.ceil((end-now)/86400000))}
function showToast(msg){const t=$("toast");t.textContent=msg;t.classList.add("show");clearTimeout(showToast.timer);showToast.timer=setTimeout(()=>t.classList.remove("show"),2600)}
function navigate(view){document.querySelectorAll(".view").forEach(v=>v.classList.toggle("active",v.id===`view-${view}`));document.querySelectorAll("[data-view]").forEach(b=>b.classList.toggle("active",b.dataset.view===view));window.scrollTo({top:0,behavior:"smooth"})}
document.querySelectorAll("[data-view]").forEach(b=>b.addEventListener("click",()=>navigate(b.dataset.view)));
document.querySelectorAll("[data-goto]").forEach(b=>b.addEventListener("click",()=>navigate(b.dataset.goto)));
function renderStats(){
 const d=doneCount(),p=pct(),r=UNITS.length-d;
 $("statPercent").textContent=p+"%";$("trackerPercent").textContent=p+"%";$("sidePercent").textContent=p+"%";
 $("statRemaining").textContent=r;$("statDone").textContent=`${d} of ${UNITS.length} numbered units`;
 $("sideDone").textContent=`${d} of ${UNITS.length} units completed`;$("statDays").textContent=daysLeft();
 $("mainBar").style.width=p+"%";$("sideBar").style.width=p+"%";
}
function renderOverview(){
 $("overviewSubjects").innerHTML=SUBJECTS.map((s,i)=>{let d=subjectDone(s.id),p=Math.round(d/s.total*100);return `<article class="subject-card" data-open="${s.id}"><div class="subject-card-top"><span class="subject-index">0${i+1}</span><span class="subject-code">${s.short}</span></div><h3>${s.name}</h3><div class="subject-progress"><div class="progress-track"><i style="width:${p}%"></i></div><b>${p}%</b></div><small>${d} / ${s.total} units completed</small></article>`}).join("");
 document.querySelectorAll("[data-open]").forEach(c=>c.addEventListener("click",()=>{navigate("syllabus");$("subjectFilter").value=c.dataset.open;renderSyllabus()}));
 $("homeWorkflow").innerHTML=WORKFLOW.map((p,i)=>`<article class="workflow-row"><span class="workflow-number">0${i+1}</span><div><b>${p.title}</b><p>${p.desc}</p></div><span class="workflow-symbol">${p.symbol}</span></article>`).join("");
}
function renderSyllabus(){
 const filter=$("subjectFilter").value,query=$("searchUnits").value.toLowerCase().trim();
 const list=SUBJECTS.filter(s=>filter==="all"||s.id===filter).map((s,i)=>{
  const groups=s.groups.map(g=>{
   const matching=Array.from({length:g.count},(_,j)=>j+1).filter(n=>!query||`${s.name} ${g.name} ${n}`.toLowerCase().includes(query));
   if(!matching.length)return "";
   const groupDone=matching.filter(n=>state.done[`${s.id}|${g.name}|${n}`]).length;
   return `<div class="unit-group"><div class="group-head"><b>${safe(g.name)}</b><span>${groupDone}/${matching.length} done</span></div><div class="unit-grid">${matching.map(n=>{let key=`${s.id}|${g.name}|${n}`,checked=!!state.done[key];return `<label class="unit-check ${checked?"checked":""}"><input type="checkbox" data-unit="${safe(key)}" ${checked?"checked":""}><span class="checkmark">${checked?"✓":""}</span><span>Unit ${n}</span></label>`}).join("")}</div></div>`;
  }).join("");
  const hasExtra=s.extra&&(!query||`${s.name} language topics chapter names`.toLowerCase().includes(query));
  if(!groups&&!hasExtra)return "";
  const d=subjectDone(s.id),p=Math.round(d/s.total*100);
  return `<article class="subject-accordion" data-subject="${s.id}"><button class="accordion-head" aria-expanded="true"><span class="accordion-num">${String(SUBJECTS.indexOf(s)+1).padStart(2,"0")}</span><span class="accordion-name"><b>${safe(s.name)}</b><small>${d} of ${s.total} units completed</small></span><span class="accordion-meter"><i style="width:${p}%"></i></span><span class="accordion-percent">${p}%</span><span class="chevron">⌄</span></button><div class="accordion-body">${groups}${hasExtra?`<div class="source-extra"><b>Additional note</b><p>${safe(s.extra)}</p>${s.id==="english"?`<div class="add-topic"><input type="text" class="topic-input" placeholder="Add a verified English Language topic"><button class="subtle-btn add-topic-btn">Add topic</button></div><div class="custom-topics">${(state.extras||[]).map((x,j)=>`<span class="custom-topic">${safe(x)} <button data-remove-topic="${j}" aria-label="Remove ${safe(x)}">×</button></span>`).join("")}</div>`:""}</div>`:""}</div></article>`;
 }).join("");
 $("syllabusList").innerHTML=list||`<div class="empty-state">No matching subjects or units. Try another search.</div>`;
 document.querySelectorAll("[data-unit]").forEach(input=>input.addEventListener("change",()=>{state.done[input.dataset.unit]=input.checked;if(!input.checked)delete state.done[input.dataset.unit];save();renderSyllabus()}));
 document.querySelectorAll(".accordion-head").forEach(btn=>btn.addEventListener("click",()=>{let body=btn.nextElementSibling,open=body.hidden;body.hidden=!open;btn.setAttribute("aria-expanded",String(open))}));
 document.querySelectorAll(".add-topic-btn").forEach(btn=>btn.addEventListener("click",()=>{let inp=btn.previousElementSibling,v=inp.value.trim();if(!v)return;if(!state.extras)state.extras=[];state.extras.push(v);save();renderSyllabus()}));
 document.querySelectorAll("[data-remove-topic]").forEach(btn=>btn.addEventListener("click",()=>{state.extras.splice(Number(btn.dataset.removeTopic),1);save();renderSyllabus()}));
}
function renderStrategy(){
 $("strategyPhases").innerHTML=WORKFLOW.map((p,i)=>`<article class="strategy-card"><div class="strategy-number">0${i+1}</div><div class="strategy-content"><h2>${p.title}</h2><p>${p.desc}</p><div class="strategy-detail">${p.detail}</div></div><div class="phase-symbol">${p.symbol}</div></article>`).join("");
}
function renderJournal(){
 const entries=[...state.journal].sort((a,b)=>b.date.localeCompare(a.date));
 $("sessionCount").textContent=`${entries.length} ${entries.length===1?"ENTRY":"ENTRIES"}`;
 $("journalEntries").innerHTML=entries.length?entries.map(e=>`<article class="journal-entry"><div class="entry-date">${new Date(e.date+"T00:00:00").toLocaleDateString("en-IN",{day:"2-digit",month:"short",year:"numeric"})}</div><div class="entry-main"><div class="entry-top"><b>${safe(e.subject)}</b><span>${e.duration} min</span></div><p>${safe(e.notes)}</p>${e.next?`<small>UP NEXT · ${safe(e.next)}</small>`:""}</div><button class="delete-entry" data-delete-entry="${e.id}" aria-label="Delete entry">×</button></article>`).join(""):`<div class="empty-state"><span>✎</span><b>No study sessions yet</b><p>Your saved entries will appear here.</p></div>`;
 document.querySelectorAll("[data-delete-entry]").forEach(b=>b.addEventListener("click",()=>{if(confirm("Delete this study entry?")){state.journal=state.journal.filter(e=>e.id!==b.dataset.deleteEntry);save()}}));
}

let timerElapsed=0,timerStartedAt=null,timerInterval=null;
function localDateValue(){const d=new Date();return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`;}
function formatTimer(ms){const total=Math.floor(ms/1000),h=Math.floor(total/3600),m=Math.floor((total%3600)/60),s=total%60;return [h,m,s].map(v=>String(v).padStart(2,"0")).join(":")}
function currentTimerMs(){return timerElapsed+(timerStartedAt?Date.now()-timerStartedAt:0)}
function updateTimer(){ $("timerDisplay").textContent=formatTimer(currentTimerMs()); }
function startTimer(){if(timerStartedAt)return;timerStartedAt=Date.now();$("timerStart").disabled=true;$("timerPause").disabled=false;timerInterval=setInterval(updateTimer,250);updateTimer()}
function pauseTimer(){if(!timerStartedAt)return;timerElapsed=currentTimerMs();timerStartedAt=null;clearInterval(timerInterval);timerInterval=null;$("timerStart").disabled=false;$("timerPause").disabled=true;updateTimer()}
function resetTimer(){pauseTimer();timerElapsed=0;updateTimer()}
function renderAll(){renderStats();renderOverview();renderSyllabus();renderStrategy();renderJournal()}
function setup(){
 SUBJECTS.forEach(s=>{let o=document.createElement("option");o.value=s.id;o.textContent=s.name;$("subjectFilter").append(o);let o2=o.cloneNode(true);$("entrySubject").append(o2)});
 $("todayLabel").textContent=new Date().toLocaleDateString("en-IN",{weekday:"short",day:"numeric",month:"short",year:"numeric"});
 $("entryDate").value=localDateValue();
 $("searchUnits").addEventListener("input",renderSyllabus);$("subjectFilter").addEventListener("change",renderSyllabus);
 $("collapseAll").addEventListener("click",()=>{let bodies=[...document.querySelectorAll(".accordion-body")],collapse=bodies.some(b=>!b.hidden);bodies.forEach(b=>{b.hidden=collapse;b.previousElementSibling.setAttribute("aria-expanded",String(!collapse))});$("collapseAll").textContent=collapse?"Expand all":"Collapse all"});
 $("journalForm").addEventListener("submit",e=>{e.preventDefault();let entry={id:crypto.randomUUID?crypto.randomUUID():String(Date.now()),date:$("entryDate").value,subject:SUBJECTS.find(s=>s.id===$("entrySubject").value).name,duration:Number($("entryDuration").value),notes:$("entryNotes").value.trim(),next:$("entryNext").value.trim()};state.journal.push(entry);$("journalForm").reset();$("entryDate").value=localDateValue();save();showToast("Study session saved.")});
 $("timerStart").addEventListener("click",startTimer);
 $("timerPause").addEventListener("click",pauseTimer);
 $("timerReset").addEventListener("click",resetTimer);
 $("timerUse").addEventListener("click",()=>{const minutes=Math.floor(currentTimerMs()/60000);if(minutes<1){showToast("Study for at least one minute first.");return;}$("entryDuration").value=Math.min(1440,minutes);$("entryNotes").focus();showToast(`${minutes} minutes added to your entry.`)});
 $("backupBtn").addEventListener("click",()=>{let blob=new Blob([JSON.stringify({app:"Class 12 Study OS",version:1,exportedAt:new Date().toISOString(),state},null,2)],{type:"application/json"}),a=document.createElement("a"),url=URL.createObjectURL(blob);a.href=url;a.download="class12-study-backup.json";a.click();URL.revokeObjectURL(url);showToast("Backup downloaded.")});
 $("restoreBtn").addEventListener("click",()=>$("restoreFile").click());
 $("restoreFile").addEventListener("change",async e=>{let f=e.target.files[0];if(!f)return;try{let data=JSON.parse(await f.text());if(!data.state||typeof data.state!=="object"||!data.state.done||!Array.isArray(data.state.journal))throw Error("Invalid backup");if(confirm("Restore this backup? Your current progress and journal will be replaced.")){state={...blankState(),...data.state};save();showToast("Backup restored.")}}catch{showToast("That backup file could not be read.")}e.target.value=""});
 $("themeBtn").addEventListener("click",()=>{state.theme=state.theme==="dark"?"light":"dark";document.documentElement.dataset.theme=state.theme;localStorage.setItem(STORE,JSON.stringify(state))});
 document.documentElement.dataset.theme=state.theme||"light";
 renderAll();
 if("serviceWorker" in navigator && location.protocol!=="file:")navigator.serviceWorker.register("./sw.js").catch(()=>{});
}
setup();
