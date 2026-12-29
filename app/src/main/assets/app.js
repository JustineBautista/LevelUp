const KEY='levelup-v1';
const $=s=>document.querySelector(s);
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const day=(n=0)=>{const d=new Date();d.setDate(d.getDate()+n);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const dayNo=()=>Math.floor(Date.parse(day())/864e5);
const pick=a=>a[dayNo()%a.length];
const peso=n=>'₱'+Number(n).toLocaleString('en-PH',{maximumFractionDigits:2});
const fresh=()=>({name:'',pin:'',start:day(),missions:MISSIONS.map((m,i)=>({id:'m'+i,cat:m[0],title:m[1],desc:m[2],time:TIMES[i]})),done:{},xp:{},checks:{},lists:{},budget:{},accent:'#4f46e5',light:false,showWeek:true,showQuote:true,think:30,speak:60,ex:[['Goblet squat','Heels flat, chest up.',30],['Floor press','Lower slowly, then press.',30],['One-arm row','Flat back. Switch arms halfway.',40],['Plank','Straight line, keep breathing.',20]].map(([name,tip,work],i)=>({id:'e'+i,name,tip,sets:2,work,rest:30}))});
let S;try{S={...fresh(),...JSON.parse(localStorage.getItem(KEY))}}catch(e){S=fresh()}
const save=()=>localStorage.setItem(KEY,JSON.stringify(S));
const L=n=>S.lists[n]||(S.lists[n]=[]);
const totalXP=()=>Object.values(S.xp).reduce((a,b)=>a+b,0);
const level=()=>Math.floor(totalXP()/200)+1;
let page='home',tab='',edit=null,unlocked=!S.pin,question='';

function toast(t){const e=$('#toast');e.textContent=t;e.className='on';clearTimeout(e.t);e.t=setTimeout(()=>e.className='',1600)}
// Each key earns XP once, so repeating an action cannot farm points.
function award(k,n){if(!(k in S.xp)){S.xp[k]=n;toast('+'+n+' XP')}}
const doneCount=d=>S.missions.filter(m=>S.done[d]?.[m.id]).length;
function streak(){let n=0,i=doneCount(day())?0:-1;while(Object.keys(S.done[day(i)]||{}).length){n++;i--}return n}

const card=(t,h,c='')=>`<div class="card ${c}">${t?`<h2>${t}</h2>`:''}${h}</div>`;
const bar=p=>`<div class="bar"><i style="width:${Math.min(100,p)}%"></i></div>`;
const btn=(label,act,arg='',c='')=>`<button class="${c}" data-act="${act}" data-arg="${esc(arg)}">${label}</button>`;
const tabs=list=>{if(!list.includes(tab))tab=list[0];return `<div class="tabs">${list.map(t=>btn(t,'tab',t,t===tab?'on':'')).join('')}</div>`};
const check=(k,label,sub='')=>`<label class="row"><input type="checkbox" data-check="${esc(k)}" ${S.checks[k]?'checked':''}><div>${esc(label)}${sub?`<div class="mut">${esc(sub)}</div>`:''}</div></label>`;

// fields: [name, label, type or options]
function form(list,fields,label='Save'){
 const old=edit&&edit.list===list?(list==='missions'?S.missions:L(list)).find(x=>x.id===edit.id):null;
 return `<form data-list="${list}">${fields.map(([n,l,t='text'])=>{
  const v=old?old[n]:(t==='date'?day():'');
  if(Array.isArray(t))return `<select name="${n}" aria-label="${l}">${t.map(o=>`<option ${o===v?'selected':''}>${o}</option>`).join('')}</select>`;
  if(t==='area')return `<textarea name="${n}" placeholder="${l}" required>${esc(v)}</textarea>`;
  return `<input name="${n}" type="${t}" placeholder="${l}" aria-label="${l}" value="${esc(v)}" ${t==='number'?'min="0" step="any"':''} required>`;
 }).join('')}<button>${old?'Update':label}</button></form>`;
}
function rows(list,show,items){
 const a=items||(list==='missions'?S.missions:L(list).slice().reverse());
 return a.length?a.map(x=>`<div class="row"><div>${show(x)}</div>${btn('Edit','edit',list+':'+x.id,'s')}${btn('✕','del',list+':'+x.id,'s')}</div>`).join(''):'<p class="mut">Nothing yet.</p>';
}
const entry=x=>`<b>${esc(x.date||'')}</b> ${esc(x.kind||'')}\n${esc(x.text)}`;
const journal=(kind,hint)=>card(kind,form('j_'+kind,[['date','Date','date'],['text',hint,'area']])+rows('j_'+kind,entry));

function home(){
 const n=S.missions.length,c=doneCount(day()),pct=n?Math.round(c/n*100):0,xp=totalXP();
 const todo=byTime().find(m=>!S.done[day()]?.[m.id]),dest={body:'workout',talk:'speaking'};
 const coach=card('Your coach · do this next',todo?`<b>${esc(todo.title)}</b><p class="mut">${GUIDES[todo.cat]||esc(todo.desc)}</p>${btn(todo.cat==='body'?'Start workout':todo.cat==='talk'?'Train speaking':'Guide me','go',dest[todo.cat]||todo.cat)}`:'All done for today. Rest well.','coach');
 const week=[-6,-5,-4,-3,-2,-1,0].map(i=>{const d=day(i);return `<div><i style="height:${n?doneCount(d)/n*60:0}px"></i>${new Date(d+'T00:00').toLocaleDateString('en',{weekday:'narrow'})}</div>`}).join('');
 return `<h1>Hi${S.name?', '+esc(S.name):''} 👋</h1><div class="mut">Build yourself. One day at a time.</div>
 ${card('',`<h2>Level ${level()}</h2><div>${xp} XP · 🔥 ${streak()}-day streak</div>${bar(xp%200/2)}<div class="mut">${200-xp%200} XP to next level</div>`,'hero')}
 ${coach}
 ${card(`Today's missions · ${pct}%`,bar(pct)+missionList())}
 ${S.showWeek?card('This week',`<div class="week">${week}</div>`):''}
 <div class="grid">${Object.entries(CATS).map(([k,[i,t]])=>`<div class="card" data-act="go" data-arg="${k}">${i} <b>${t}</b></div>`).join('')}</div>
 ${card('Weekly challenge',check('week:'+Math.floor((dayNo()+3)/7),WEEKLY[Math.floor((dayNo()+3)/7)%WEEKLY.length]))}
 ${S.showQuote?card('',`<i>${pick(QUOTES)}</i>`):''}`;
}
const byTime=()=>[...S.missions].sort((a,b)=>(a.time||'99').localeCompare(b.time||'99'));
const missionList=()=>byTime().map(m=>`<label class="row"><input type="checkbox" data-mission="${m.id}" ${S.done[day()]?.[m.id]?'checked':''}><div>${CATS[m.cat]?.[0]||'⭐'} ${esc(m.title)}<div class="mut">${m.time?m.time+' · ':''}${esc(m.desc)}</div></div></label>`).join('')||'<p class="mut">Add a mission in the Missions tab.</p>';

function missions(){
 const past=Object.keys(S.done).sort().reverse().slice(0,14);
 return '<h1>Daily missions</h1>'+tabs(['Today','Customize','History'])+(
 tab==='Today'?card('',missionList()):
 tab==='Customize'?card('Your schedule',form('missions',[['cat','Area',Object.keys(CATS)],['title','Mission'],['time','Time','time'],['desc','Details']],'Add mission')+rows('missions',m=>`${CATS[m.cat]?.[0]||''} ${esc(m.title)}`)):
 card('Last 14 active days',past.map(d=>`<div class="row"><div><b>${d}</b>\n${esc(Object.values(S.done[d]).join('\n'))}</div></div>`).join('')||'<p class="mut">Complete a mission first.</p>'));
}
function body(){
 const today=PLAN[new Date().getDay()];
 let h='<h1>💪 Body</h1>'+btn('Open my workout timer','go','workout','big')+tabs(['Today','Library','Log','Wellness']);
 if(tab==='Today'){
  h+=card('Today: '+today,ROUTINES[today]?ROUTINES[today].split('\n').map(x=>check('w:'+day()+':'+x,x)).join(''):'<p>Recovery day. Easy walking and 10 minutes of stretching are enough.</p>');
  h+=card('Week plan',PLAN.map((p,i)=>`<div class="row"><div>${['Sun','Mon','Tue','Wed','Thu','Fri','Sat'][i]}: ${p}</div></div>`).join(''));
  h+=card('Safe progression','<div class="mut">Beginner: 2 sets. Intermediate: 3-4 sets. Add reps first, then weight. Warm up 5 minutes. Stop if you feel pain, dizziness or chest discomfort.</div>');
 }else if(tab==='Library')h+=EXERCISES.map(e=>card(e[0],`${e[1]}<div class="mut">${e[2]}</div>`)).join('');
 else if(tab==='Log')h+=card('Sets and reps',form('workouts',[['date','Date','date'],['exercise','Exercise'],['sets','Sets','number'],['reps','Reps','number'],['kg','Weight in kg (0 if none)','number']])+rows('workouts',x=>`${x.date} · ${esc(x.exercise)}\n${x.sets} x ${x.reps} @ ${x.kg} kg`));
 else h+=card('Sleep and wellness',form('sleep',[['date','Date','date'],['hours','Hours slept','number'],['feel','Feeling',['Good','Okay','Tired','Sore']]])+rows('sleep',x=>`${x.date} · ${x.hours} h · ${x.feel}`));
 return h;
}
function mind(){
 let h='<h1>🧠 Mind</h1>'+tabs(['Today','Journal','Check-in']);
 if(tab==='Today'){
  h+=card('Confidence challenge',check('conf:'+day(),pick(CONFIDENCE)));
  h+=card('Discipline tracker',['Started my most important task first','Kept phone away while working','Did one thing I did not feel like doing'].map(x=>check('disc:'+day()+':'+x,x)).join(''));
  h+=journal('Decision','Decision, 2-3 options, pros and cons, what I choose and why');
 }else if(tab==='Journal')h+=journal('Reflection','What happened, and what did I learn?')+journal('Gratitude','Three things I am grateful for')+journal('Emotion','What I feel, what triggered it, what I need');
 else h+=card('Weekly self-assessment (1 low, 5 high)',form('assess',[['date','Date','date'],...['Discipline','Confidence','Focus','Mood'].map(n=>[n,n,[1,2,3,4,5].map(i=>n+' '+i)])])+rows('assess',x=>`${x.date}\n${x.Discipline} · ${x.Confidence} · ${x.Focus} · ${x.Mood}`));
 return h;
}
function money(){
 const m=day().slice(0,7),tx=L('money').filter(x=>x.date.startsWith(m));
 const sum=t=>tx.filter(x=>x.type===t).reduce((a,x)=>a+Number(x.amount),0);
 const cats=['Food','Transport','School','Bills','Wants','Business','Other'];
 const spent=c=>tx.filter(x=>x.type==='Expense'&&x.cat===c).reduce((a,x)=>a+Number(x.amount),0);
 let h='<h1>💰 Finance</h1>'+tabs(['Tracker','Budget','Savings','Lessons']);
 if(tab==='Tracker'){
  h+=card('Report for '+m,`Income ${peso(sum('Income'))}<br>Expenses ${peso(sum('Expense'))}<br><b>Left ${peso(sum('Income')-sum('Expense'))}</b>`+cats.filter(spent).map(c=>`<div class="mut">${c}: ${peso(spent(c))}</div>${bar(spent(c)/sum('Expense')*100)}`).join(''));
  h+=card('Add income or expense',form('money',[['date','Date','date'],['type','Type',['Expense','Income']],['cat','Category',cats],['amount','Amount','number'],['note','Note']])+rows('money',x=>`${x.date} · ${x.type} ${peso(x.amount)}\n${x.cat}: ${esc(x.note)}`));
 }else if(tab==='Budget')h+=card('Monthly budget',cats.map(c=>`<div class="mut">${c}: spent ${peso(spent(c))}${S.budget[c]?' of '+peso(S.budget[c]):''}${S.budget[c]&&spent(c)>S.budget[c]?' ⚠️ over':''}</div><input type="number" min="0" data-budget="${c}" value="${S.budget[c]||''}" placeholder="Limit for ${c}" aria-label="Limit for ${c}">${bar(S.budget[c]?spent(c)/S.budget[c]*100:0)}`).join(''));
 else if(tab==='Savings')h+=card('Savings goals',form('savings',[['title','Goal'],['target','Target amount','number'],['saved','Saved so far','number']])+rows('savings',x=>`${esc(x.title)}\n${peso(x.saved)} of ${peso(x.target)}${bar(x.saved/x.target*100)}`));
 else h+=LESSONS.map(l=>card(l[0],l[1])).join('');
 return h;
}
// Offline rule-based feedback. It checks structure and common mistakes, not meaning.
function feedback(text,method){
 const t=text.trim(),words=t.toLowerCase().match(/[a-z']+/g)||[],sent=t.split(/[.!?]+/).filter(s=>s.trim()),tips=[];
 const n=words.length,avg=n/Math.max(1,sent.length),unique=n?Math.round(new Set(words).size/n*100):0;
 tips.push(n<30?'Clarity: add more detail. Aim for 40-100 words.':avg>25?'Clarity: your sentences are long. Split them.':'Clarity: good length.');
 const need=method==='WWH'?[['why (because)',/because|so that|important|helps/i],['how (by, first, then)',/\b(by|first|then|using|through)\b/i]]:[['a reason (because)',/because|since|the reason/i],['an example (for example)',/for example|for instance|such as|when i/i],['a closing point (so, that is why)',/\bso\b|therefore|that is why|overall|in short/i]];
 const miss=need.filter(x=>!x[1].test(t)).map(x=>x[0]);
 tips.push(miss.length?'Organization: add '+miss.join(', ')+'.':'Organization: all the parts are there.');
 const g=[];
 if(/(^|\s)i(\s|'|$)/.test(t))g.push('capitalize "I"');
 if(sent.some(s=>/^\s*[a-z]/.test(s)))g.push('start sentences with a capital');
 if(t&&!/[.!?]$/.test(t))g.push('end with punctuation');
 if(/\b(he|she|it) (don't|have|do|go)\b/i.test(t)&&!/\b(does|did|can|will|should|would|could|may|might|must) (he|she|it) (have|do|go)\b/i.test(t))g.push('check verb agreement after he, she, it');
 if(/\b(\w+) \1\b/i.test(t))g.push('remove repeated words');
 tips.push(g.length?'Grammar: '+g.join('; ')+'.':'Grammar: no common mistakes found (this is a basic check).');
 const filler=words.filter(w=>['like','basically','actually','very','stuff','things','um'].includes(w));
 tips.push(filler.length>2?'Vocabulary: replace some of these: '+[...new Set(filler)].join(', ')+'.':`Vocabulary: ${unique}% of your words are different.`);
 return tips.join('\n');
}
function talk(){
 let h='<h1>🗣️ Communication</h1>'+btn('Start speaking practice','go','speaking','big')+tabs(['Practice','Grammar','Words','Journal']);
 if(tab==='Practice'){
  question=question||pick(QUESTIONS);
  h+=card('Your question',`<p><b>${esc(question)}</b></p>${['Daily','Random','Interview','Public speaking','Conversation'].map(k=>btn(k,'q',k,'s')).join(' ')}
  <select id="method" aria-label="Method"><option value="PREP">PREP: Point, Reason, Example, Point</option><option value="WWH">What, Why, How</option></select>
  <p class="mut">Say it aloud for 1 minute first, then type it.</p><textarea id="answer" placeholder="Type your answer in English"></textarea>${btn('Get feedback','feedback')}<div id="fb" style="white-space:pre-wrap;margin-top:8px"></div>`);
  h+=card('Examples (use the shape, not the words)',Object.values(EXAMPLES).map(e=>`<p style="white-space:pre-wrap">${e}</p>`).join(''));
 }else if(tab==='Grammar')h+=card('Grammar practice',GRAMMAR.map((q,i)=>`<div class="row"><div>${q[0]}<br>${q[1].map((o,j)=>btn(o,'quiz',i+':'+j,'s')).join(' ')}</div></div>`).join(''));
 else if(tab==='Words')h+=card('Vocabulary notebook',form('vocab',[['word','Word'],['meaning','Meaning'],['sentence','My own sentence']])+rows('vocab',x=>`<b>${esc(x.word)}</b>: ${esc(x.meaning)}\n<i>${esc(x.sentence)}</i>`));
 else h+=card('Speaking journal',rows('speak',x=>`<b>${x.date}</b> ${esc(x.q)}\n${esc(x.text)}\n<span class="mut">${esc(x.fb)}</span>`).replace(/<button class="s" data-act="edit"[^>]*>Edit<\/button>/g,''));
 return h;
}
function career(){
 const all=Object.entries(SKILLS).flatMap(([k,v])=>v.map(s=>'skill:'+k+':'+s)),got=all.filter(k=>S.checks[k]).length;
 let h='<h1>💻 Career</h1>'+tabs(['Skills','Projects','Challenge']);
 if(tab==='Skills')h+=card(`Progress ${got}/${all.length}`,bar(got/all.length*100))+Object.entries(SKILLS).map(([k,v])=>card(k+(v.every(s=>S.checks['skill:'+k+':'+s])?' ✅':''),v.map(s=>check('skill:'+k+':'+s,s)).join(''))).join('');
 else if(tab==='Projects')h+=card('Project tracker',form('projects',[['title','Project name'],['status','Status',['Idea','Building','Testing','Done']],['next','Next step']])+rows('projects',x=>`<b>${esc(x.title)}</b> · ${x.status}\nNext: ${esc(x.next)}`));
 else h+=card('Coding challenge today',check('code:'+day(),pick(CHALLENGES)))+card('Career milestones',['First finished project','Portfolio online','First job application','First interview','First paying client'].map(x=>check('mile:'+x,x)).join(''));
 return h;
}

const stepper=(label,act,key,value)=>`<div class="row"><div>${label}</div>${btn('−',act,key+':-1','s')}<input class="num" type="number" inputmode="numeric" data-${act}="${key}" value="${value}" aria-label="${label}">${btn('+',act,key+':1','s')}</div>`;
const clock=s=>Math.floor(s/60)+':'+String(s%60).padStart(2,'0');
const clamp=(v,min,max)=>Math.min(max,Math.max(min,Math.round(Number(v))||min));
let W={i:0,set:1,phase:'ready',left:0,run:false},T={phase:'ready',left:0};
const resetW=()=>W={i:0,set:1,phase:'ready',left:0,run:false};
const resetT=()=>T={phase:'ready',left:0};
let audio;
function beep(){try{audio=audio||new AudioContext();audio.resume();const o=audio.createOscillator();o.frequency.value=880;o.connect(audio.destination);o.start();o.stop(audio.currentTime+.25);navigator.vibrate&&navigator.vibrate(250)}catch(e){}}
const awake=()=>{try{Android.keepOn(W.run||T.phase==='think'||T.phase==='speak')}catch(e){}};
function stepW(){
 const e=S.ex[W.i];if(!e)return;
 const lastSet=W.set>=e.sets,lastEx=W.i>=S.ex.length-1;
 if(W.phase==='work'){
  if(lastSet&&lastEx){W.phase='done';W.left=0;W.run=false;
   const m=S.missions.find(x=>x.cat==='body');
   if(m){(S.done[day()]=S.done[day()]||{})[m.id]=m.title;award('m:'+day()+':'+m.id,10);save()}}
  else{W.phase='rest';W.left=e.rest}
 }else{if(lastSet){W.i++;W.set=1}else W.set++;W.phase='work';W.left=S.ex[W.i].work}
 W.end=Date.now()+W.left*1000;beep();
}
function toTalk(phase){T={phase,left:phase==='think'?S.think:phase==='speak'?S.speak:0};T.end=Date.now()+T.left*1000;if(phase!=='think')beep()}
// End times keep the clocks accurate even if the phone slows the app down.
setInterval(()=>{
 let changed=false;
 if(W.run){const left=Math.max(0,Math.ceil((W.end-Date.now())/1000));if(left!==W.left){W.left=left;changed=true}if(!left)stepW()}
 if(T.phase==='think'||T.phase==='speak'){const left=Math.max(0,Math.ceil((T.end-Date.now())/1000));if(left!==T.left){T.left=left;changed=true}if(!left)toTalk(T.phase==='think'?'speak':'done')}
 if(changed){awake();if(page==='workout')paint('#timer',timerHTML());if(page==='speaking')paint('#talkclock',talkHTML())}
},250);
const paint=(sel,h)=>{const el=$(sel);if(el)el.innerHTML=h};
function timerHTML(){
 const e=S.ex[W.i];if(!e)return '<p>Add an exercise below.</p>';
 const next=S.ex[W.set>=e.sets?W.i+1:W.i];
 return `<b>${W.phase==='work'?'WORK · SET '+W.set+' OF '+e.sets:W.phase.toUpperCase()}</b><div class="clock">${clock(W.phase==='ready'?e.work:W.left)}</div><b>${W.phase==='rest'&&next?'Next: '+esc(next.name):esc(e.name)}</b><div>${W.phase==='done'?'Nice work. Your move mission is done.':W.phase==='rest'?'Breathe and sip water.':esc(e.tip)}</div><p>${btn(W.run?'Pause':W.phase==='ready'?'Start':W.phase==='done'?'Again':'Resume','wgo')} ${btn('Skip','wskip')} ${btn('Reset','wreset')}</p>`;
}
function workout(){
 const first=S.ex[0]||{work:30,rest:30};
 return `<h1>My workout</h1><div class="card hero center" id="timer">${timerHTML()}</div>
 ${card('Set the clock (all exercises, seconds)',stepper('Work','all','work',first.work)+stepper('Rest','all','rest',first.rest))}
 ${S.ex.map((e,i)=>card(esc(e.name),stepper('Sets','ex',i+'.sets',e.sets)+stepper('Work seconds','ex',i+'.work',e.work)+stepper('Rest seconds','ex',i+'.rest',e.rest)+btn('Remove exercise','exdel',e.id,'s'))).join('')}
 ${card('Add an exercise',`<input id="exname" placeholder="Exercise name">${btn('Add','exadd')}`)}
 <p class="mut">Warm up first. Stop if you feel pain, dizziness or chest discomfort.</p>`;
}
function talkHTML(){
 const msg={ready:`Think ${S.think} seconds, then speak ${S.speak} seconds`,think:'THINK: plan your points',speak:'SPEAK out loud now',done:'Done. Type it below.'}[T.phase];
 return `<div>${msg}</div><div class="clock">${clock(T.phase==='ready'?S.think:T.left)}</div>${btn(T.phase==='ready'?'Start':T.phase==='think'?'Speak now':T.phase==='speak'?'Finish':'Again','tgo')}`;
}
function speaking(){
 question=question||pick(QUESTIONS);
 return `<h1>Speaking trainer</h1><div class="card hero center"><h2>${esc(question)}</h2><div id="talkclock">${talkHTML()}</div></div>
 <p>${['Random','Interview','Public speaking','Conversation'].map(k=>btn(k,'q',k,'s')).join(' ')}</p>
 ${card('Time (seconds)',stepper('Think','talk','think',S.think)+stepper('Speak','talk','speak',S.speak))}
 ${card('Your answer',`<select id="method" aria-label="Method"><option value="PREP">PREP: Point, Reason, Example, Point</option><option value="WWH">What, Why, How</option></select><textarea id="answer" placeholder="Type what you said"></textarea>${btn('Check my answer','feedback')}<div id="fb" style="white-space:pre-wrap;margin-top:8px"></div>`)}
 ${card('Examples (use the shape, not the words)',Object.values(EXAMPLES).map(e=>`<p style="white-space:pre-wrap">${e}</p>`).join(''))}`;
}
const STATUS=['To message','Sent','Replied','Paid'];
function earn(){
 const a=L('leads');
 return `<h1>💼 Earn</h1>${card('',`<h2>${a.filter(x=>x.status!=='To message').length} sent · ${a.filter(x=>x.status==='Paid').length} paid</h2><div class="mut">${GUIDES.earn}</div>`,'hero')}
 ${card('Leads and applications',form('leads',[['title','Business or job'],['status','Status',STATUS],['note','Note']])+rows('leads',x=>`<b>${esc(x.title)}</b> · ${x.status}\n${esc(x.note)}`))}
 ${card('Message template (hold to copy)',`<p class="select">Hi! I'm ${esc(S.name||'[your name]')}, an IT student who builds websites. I can make a simple page for your business with your menu or services, location and contact details. May I send you a sample?</p>`)}
 <p class="mut">Never pay to get a job. Agree on price and scope before you start.</p>`;
}
function custom(){
 const colors=[['#4f46e5','Indigo'],['#1d4ed8','Blue'],['#7c3aed','Violet'],['#0f766e','Teal'],['#be185d','Pink']];
 const sw=(k,label)=>`<label class="row"><input type="checkbox" data-pref="${k}" ${S[k]?'checked':''}><div>${label}</div></label>`;
 return `<h1>Make it yours</h1>${card('Accent color',colors.map(([c,n])=>`<button class="dot ${S.accent===c?'on':''}" style="background:${c}" data-act="accent" data-arg="${c}" aria-label="${n}"></button>`).join(''))}
 ${card('Look',sw('light','Light theme')+sw('showWeek','Show weekly chart')+sw('showQuote','Show motivation'))}
 ${profileCards()}`;
}
function profileCards(){
 let h='';
  h+=card('Profile',`<input id="name" placeholder="Your name" value="${esc(S.name)}"><input id="pin" type="password" inputmode="numeric" placeholder="${S.pin?'New PIN (blank keeps current)':'4-digit PIN (optional)'}">${btn('Save profile','profile')} ${S.pin?btn('Remove PIN','nopin','','s'):''}`);
  h+=card('Personal goals',form('goals',[['title','Goal'],['cat','Area',Object.keys(CATS)],['status','Status',['Active','Done']]])+rows('goals',x=>`${CATS[x.cat][0]} ${esc(x.title)} · ${x.status}`));
  h+=card('Backup',`<p class="mut">Copy this text and keep it somewhere safe. To restore, paste a backup and tap Restore.</p><textarea id="backup"></textarea>${btn('Show backup','export','','s')} ${btn('Restore','import','','s')}`);
 return h;
}
function badges(){
 const n=Object.values(S.done).reduce((a,d)=>a+Object.keys(d).length,0);
 return [['First step',n>=1],['25 missions',n>=25],['100 missions',n>=100],['7-day streak',streak()>=7],['30-day streak',streak()>=30],['Level 5',level()>=5],['Speaker: 10 answers',L('speak').length>=10],['Money tracker: 30 entries',L('money').length>=30],['Builder: a project done',L('projects').some(p=>p.status==='Done')]];
}
function more(){
 let h='<h1>Progress</h1>'+tabs(['Badges','Roadmap','Report']);
 const month=Math.min(12,Math.floor((Date.parse(day())-Date.parse(S.start))/864e5/30.44)+1);
 // Badges stay earned even if a streak later ends.
 if(tab==='Badges')h+=card('Achievements',badges().map(([t,ok])=>{const got=ok||S.checks['badge:'+t];return `<div class="row"><div>${got?'🏅':'🔒'} ${t}</div></div>`}).join(''));
 else if(tab==='Roadmap')h+=card('You are in month '+month,bar(month/12*100))+ROADMAP.map((p,i)=>card(`Months ${i*3+1}-${i*3+3}: ${p[0]}`,p.slice(1).map(x=>check('road:'+x,x)).join(''))).join('')+card('Monthly review',form('reviews',[['date','Date','date'],['text','Wins, struggles, and next month\'s focus','area']])+rows('reviews',entry));
 else{
  const days=[...Array(30)].map((_,i)=>day(-i));
  h+=card('Last 30 days',`Active days: ${days.filter(d=>doneCount(d)).length}<br>Missions done: ${days.reduce((a,d)=>a+Object.keys(S.done[d]||{}).length,0)}<br>Workouts logged: ${L('workouts').filter(x=>days.includes(x.date)).length}<br>Speaking answers: ${L('speak').filter(x=>days.includes(x.date)).length}`);
 }
 return h;
}
const PAGES={home,missions,body,mind,money,talk,career,earn,workout,speaking,more,custom};
const NAV=[['home','🏠','Home'],['missions','✅','Missions'],['more','📈','Journey'],['custom','🎨','Customize']];
function render(){
 document.documentElement.style.setProperty('--a',S.accent);document.body.classList.toggle('light',S.light);
 if(!unlocked){$('#nav').innerHTML='';$('#view').innerHTML=card('Enter PIN',`<input id="unlock" type="password" inputmode="numeric">${btn('Unlock','unlock')}`);return}
 badges().forEach(([t,ok])=>{if(ok)S.checks['badge:'+t]=true});save();
 $('#view').innerHTML=PAGES[page]();
 $('#nav').innerHTML=NAV.map(([p,i,t])=>`<button class="${p===page?'on':''}" data-act="go" data-arg="${p}"><b>${i}</b>${t}</button>`).join('');
}
function go(p){page=p;tab='';edit=null;question='';resetW();resetT();awake();render();scrollTo(0,0)}
function goBack(){if(page==='home'||!unlocked)return false;go('home');return true}

const keep=()=>{const y=scrollY;render();scrollTo(0,y)};
const setAll=(k,v)=>{S.ex.forEach(e=>e[k]=clamp(v,5,3600));resetW();awake();keep()};
const setEx=(key,v)=>{const[i,k]=key.split('.');S.ex[i][k]=clamp(v,k==='sets'?1:5,k==='sets'?20:3600);resetW();awake();keep()};
const setTalk=(k,v)=>{S[k]=clamp(v,10,600);resetT();awake();keep()};
const ACT={
 go,
 all:a=>{const[k,n]=a.split(':');setAll(k,(S.ex[0]?.[k]||30)+5*n)},
 ex:a=>{const[key,n]=a.split(':'),[i,k]=key.split('.');setEx(key,S.ex[i][k]+(k==='sets'?1:5)*n)},
 talk:a=>{const[k,n]=a.split(':');setTalk(k,S[k]+10*n)},
 exadd:()=>{const name=$('#exname').value.trim();if(!name)return toast('Type a name first');S.ex.push({id:'e'+Date.now(),name,tip:'Move with control.',sets:2,work:30,rest:30});resetW();keep()},
 exdel:id=>{if(!confirm('Remove this exercise?'))return;S.ex=S.ex.filter(x=>x.id!==id);resetW();keep()},
 wgo:()=>{if(!S.ex.length)return;if(W.phase==='done')resetW();else if(W.phase==='ready'){W={i:0,set:1,phase:'work',left:S.ex[0].work,run:true,end:Date.now()+S.ex[0].work*1000};beep()}else{W.run=!W.run;if(W.run)W.end=Date.now()+W.left*1000}awake();paint('#timer',timerHTML())},
 wskip:()=>{if(W.phase==='ready'||W.phase==='done')return;stepW();awake();paint('#timer',timerHTML())},
 wreset:()=>{resetW();awake();paint('#timer',timerHTML())},
 tgo:()=>{T.phase==='ready'?toTalk('think'):T.phase==='think'?toTalk('speak'):T.phase==='speak'?toTalk('done'):resetT();awake();paint('#talkclock',talkHTML())},
 accent:c=>{S.accent=c;keep()},
 tab:t=>{tab=t;edit=null;render()},
 edit:a=>{const[list,id]=a.split(':');edit={list,id};render();$(`form[data-list="${list}"]`)?.scrollIntoView()},
 del:a=>{const[list,id]=a.split(':');if(!confirm('Delete this?'))return;if(list==='missions')S.missions=S.missions.filter(x=>x.id!==id);else S.lists[list]=L(list).filter(x=>x.id!==id);edit=null;render()},
 q:k=>{const set={Daily:QUESTIONS,Random:QUESTIONS,Interview:INTERVIEW,'Public speaking':TALKS,Conversation:CONVO}[k];question=k==='Daily'?pick(set):set[Math.random()*set.length|0];resetT();awake();render()},
 feedback:()=>{const text=$('#answer').value.trim();if(!text)return toast('Type an answer first');const fb=feedback(text,$('#method').value);$('#fb').textContent=fb;L('speak').push({id:'x'+Date.now(),date:day(),q:question,text,fb});award('speak:'+day(),15);save()},
 quiz:a=>{const[i,j]=a.split(':').map(Number);const ok=GRAMMAR[i][2]===j;if(ok)award('quiz:'+day()+':'+i,2);toast(ok?'Correct ✅':'Answer: '+GRAMMAR[i][1][GRAMMAR[i][2]]);save()},
 profile:()=>{S.name=$('#name').value.trim();const p=$('#pin').value;if(p){if(!/^\d{4}$/.test(p))return toast('PIN must be 4 digits');S.pin=p}render();toast('Saved')},
 nopin:()=>{S.pin='';render()},
 unlock:()=>{if($('#unlock').value===S.pin){unlocked=true;render()}else toast('Wrong PIN')},
 export:()=>{$('#backup').value=JSON.stringify(S);$('#backup').select()},
 import:()=>{try{const d=JSON.parse($('#backup').value);if(!Array.isArray(d.missions)||!d.done||!d.xp)throw 0;if(!confirm('Replace all current data?'))return;S={...fresh(),...d};save();go('home')}catch(e){toast('That is not a valid backup')}}
};
document.addEventListener('click',e=>{const b=e.target.closest('[data-act]');if(b){e.preventDefault();ACT[b.dataset.act](b.dataset.arg)}});
document.addEventListener('change',e=>{
 const t=e.target,d=day();
 if(t.dataset.all)setAll(t.dataset.all,t.value);
 else if(t.dataset.ex)setEx(t.dataset.ex,t.value);
 else if(t.dataset.talk)setTalk(t.dataset.talk,t.value);
 else if(t.dataset.pref){S[t.dataset.pref]=t.checked;keep()}
 else if(t.dataset.mission){const m=S.missions.find(x=>x.id===t.dataset.mission);S.done[d]=S.done[d]||{};
  if(t.checked){S.done[d][m.id]=m.title;award('m:'+d+':'+m.id,10)}else{delete S.done[d][m.id];delete S.xp['m:'+d+':'+m.id];if(!Object.keys(S.done[d]).length)delete S.done[d]}render()}
 else if(t.dataset.check){const k=t.dataset.check;if(t.checked){S.checks[k]=true;if(!k.startsWith('w:')&&!k.startsWith('disc:'))award('c:'+k,k.startsWith('week:')?50:10);else award('c:'+k.slice(0,k.lastIndexOf(':')),10)}else{delete S.checks[k];delete S.xp['c:'+k]}const y=scrollY;render();scrollTo(0,y)}
 else if(t.dataset.budget){S.budget[t.dataset.budget]=Number(t.value)||0;render()}
});
document.addEventListener('submit',e=>{
 e.preventDefault();const f=e.target,list=f.dataset.list,data=Object.fromEntries(new FormData(f));
 for(const k in data)data[k]=data[k].trim();
 if(Object.values(data).some(v=>!v))return toast('Fill in all fields');
 const arr=list==='missions'?S.missions:L(list),old=edit&&edit.list===list&&arr.find(x=>x.id===edit.id);
 if(old)Object.assign(old,data);else{arr.push({id:'x'+Date.now(),...data});if(list!=='missions')award(list+':'+day(),5)}
 edit=null;render();
});
render();
