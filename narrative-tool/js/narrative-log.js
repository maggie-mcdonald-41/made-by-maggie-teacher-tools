/* Meaningful revision batches, not a keystroke recorder. No clipboard contents. */
window.NarrativeLog = (() => {
  const words = t => (String(t || '').trim().match(/\S+/g) || []).length;
  const fresh = () => ({events:[],sections:{},startedAt:Date.now(),dropped:0});
  let data=fresh(), pending={}, lastActivity=null;
  const ensure=id => data.sections[id] ||= {activeMs:0,revisions:0,added:0,removed:0,pastes:0,pastedWords:0,pastedChars:0,starters:0,coaches:0,first:null,latest:null};
  function event(action,id='',extra={}){
    data.events.push({ts:Date.now(),action,id,...extra});
    if(data.events.length>500){data.events.shift();data.dropped++;}
  }
  function activity(id){const now=Date.now();if(!document.hidden && lastActivity?.id===id){const elapsed=now-lastActivity.ts;if(elapsed<=15000)ensure(id).activeMs+=Math.max(0,elapsed);}lastActivity={id,ts:now};}
  function delta(before,after){let a=before.trim().split(/\s+/).filter(Boolean),b=after.trim().split(/\s+/).filter(Boolean);let i=0,j=0;while(i<a.length&&i<b.length&&a[i]===b[i])i++;while(j<a.length-i&&j<b.length-i&&a[a.length-1-j]===b[b.length-1-j])j++;return {added:b.length-i-j,removed:a.length-i-j};}
  function flush(id){for(const key of id?[id]:Object.keys(pending)){const p=pending[key];if(!p)continue;clearTimeout(p.timer);delete pending[key];if(p.before===p.after)continue;const s=ensure(key);const d=delta(p.before,p.after);if(s.first===null&&p.after.trim())s.first=p.after;s.latest=p.after;s.revisions++;s.added+=d.added;s.removed+=d.removed;event('revision',key,{beforeWords:words(p.before),afterWords:words(p.after),...d,source:p.source});} }
  function change(id,before,after,source='input') {if(before===after)return;activity(id);let p=pending[id];if(p&&p.source!==source){flush(id);p=null;}if(!p)p=pending[id]={before,after,source};p.after=after;clearTimeout(p.timer);p.timer=setTimeout(()=>{flush(id);window.Narrative?.persist();},1800);}
  function baseline(id,text){flush(id);const s=ensure(id);if(s.first===null&&text.trim())s.first=text;s.latest=text;}
  function paste(id,text){const s=ensure(id);s.pastes++;s.pastedWords+=words(text);s.pastedChars+=text.length;event('paste',id,{words:words(text),chars:text.length});}
  function starter(id){ensure(id).starters++;event('starter',id);}
  function coach(id,tips){const s=ensure(id);s.coaches++;const now=tips.filter(x=>!['reflection','empty'].includes(x));if(s.lastCoachChecks&& !tips.includes('empty')){const resolved=s.lastCoachChecks.filter(x=>!now.includes(x));if(resolved.length)event('coach flags no longer detected',id,{checks:resolved});}s.lastCoachChecks=now;event('coach',id,{checks:tips});}
  function reset(){for(const p of Object.values(pending))clearTimeout(p.timer);pending={};data=fresh();lastActivity=null;}
  function restore(value){reset();if(value&&Array.isArray(value.events)&&value.sections&&typeof value.sections==='object'){data=structuredClone(value);data.events=data.events.slice(-500);}}
  function snapshot(finalize=true){if(finalize)flush();return structuredClone(data);}
  const stamp=t=>new Date(t).toLocaleString(); const duration=ms=>`${Math.floor((ms||0)/60000)}m ${Math.floor(((ms||0)%60000)/1000)}s`;
  function report(labels,final,checks){const d=snapshot();const entries=Object.entries(d.sections);const sum=k=>entries.reduce((n,[,s])=>n+(s[k]||0),0);const lines=['Teacher Writing Process Report','Generated: '+stamp(Date.now()),'First recorded session: '+stamp(d.startedAt),'Final word count: '+words(final),'Estimated active writing time: '+duration(sum('activeMs')),'Editing batches: '+sum('revisions'),'Paste events: '+sum('pastes')+' ('+sum('pastedWords')+' words, '+sum('pastedChars')+' characters)','Sentence starter uses: '+sum('starters'),'Writing coach uses: '+sum('coaches'),'Revision checklist: '+checks,'','Time estimate counts gaps up to 15 seconds between recorded writing changes in the same field while the page is visible. It excludes reading/planning time without edits and may undercount. Editing batches group changes after a short pause; word changes are approximate. Paste and input activity cannot establish authorship. Assistive input may appear as input. First snapshots are early recorded batches, not necessarily complete first drafts.','', 'SECTION SUMMARY'];
    for(const [id,s] of entries)lines.push(`${labels[id]||id}: ${duration(s.activeMs)} active | ${s.revisions} editing batches | ~${s.added} added / ${s.removed} removed words | ${s.pastes} pastes | ${s.starters} starters | ${s.coaches} coach uses`);
    lines.push('','REVISION SNAPSHOTS (first recorded / latest)');for(const [id,s] of entries){if(s.first===null)continue;lines.push('',labels[id]||id,'First recorded: '+s.first,'Latest: '+(s.latest||''));}
    lines.push('','ACTIVITY LOG (most recent 500 events)');if(d.dropped)lines.push(`${d.dropped} older events omitted; section totals retained.`);
    for(const e of d.events){let detail=e.action;if(e.action==='revision')detail=`Editing batch (${e.source}): ${e.beforeWords} → ${e.afterWords} words; approx. +${e.added}/-${e.removed}`;if(e.action==='paste')detail=`Paste: ${e.words} words / ${e.chars} characters`;if(e.action==='coach')detail='Writing coach reviewed: '+(e.checks||[]).join(', ');if(e.action==='coach flags no longer detected')detail='On coach recheck, flags no longer detected: '+(e.checks||[]).join(', ')+' (not a verified correction)';lines.push(`${stamp(e.ts)} | ${labels[e.id]||e.id||'Story'} | ${detail}`);}return lines.join('\n');}
  document.addEventListener('visibilitychange',()=>{lastActivity=null;flush();window.Narrative?.persist();});window.addEventListener('blur',()=>{lastActivity=null;flush();window.Narrative?.persist();});
  return {words,event,change,baseline,paste,starter,coach,flush,reset,restore,snapshot,report};
})();
