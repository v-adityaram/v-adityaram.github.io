// Fictional authored exercises. No model, network, microphone or audio calls.
(() => {
 const roots=[...document.querySelectorAll('[data-playground]')];
 if(!roots.length)return;
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const evidence={
 present:['The question asks for the library’s opening time.','The fictional reference DEMO-DOC is available.','Retrieval selects the opening-time excerpt.','The excerpt directly supports the requested fact.','The authored answer uses only that supported fact.','The imaginary library opens at noon. Source: DEMO-DOC.'],
 missing:['The question asks for the library’s opening time.','No supporting document is supplied.','Retrieval has no excerpt to return.','Validation cannot establish an opening time.','An insufficient-evidence response is prepared.','Insufficient evidence. No supporting reference was supplied.']};
 const voice={
 replace:['Response A starts playing and is current.','A newer request B interrupts playback A.','A is cancelled; response B is pending.','A late fragment from A is ignored, leaving current work unchanged.','Only current response B continues; A remains invalid.','Only current response B completes. Late output from A remains ignored.'],
 resume:['Response A starts for the original request.','A pause interrupts playback; the request is retained.','The old playback is invalidated; its request remains resumable.','A late fragment from the old playback is ignored.','A new playback continues the retained request.','The pending request completes in a new playback, without accepting obsolete output.']};
 roots.forEach(root=>{
  const next=root.querySelector('[data-advance]'),reset=root.querySelector('[data-reset]'),select=root.querySelector('select');
  let cursor=0;
  const set=(name,value)=>{root.querySelector(`[data-${name}]`).textContent=value;};
  function renderEvidence(){
   const present=select.value==='present';
   root.classList.toggle('is-missing',!present);root.classList.toggle('is-evidence-ready',present&&cursor>=3);
   set('document-title',present?'Library opening note':'No reference supplied');set('document-id',present?'DEMO-DOC':'None');
   set('excerpt',present?'The imaginary library opens at noon.':'No supporting excerpt is available in this scenario.');
   set('document-status',cursor<2?'Not inspected':present?(cursor>=4?'Validated':'Available'):'Missing');
   set('evidence-note',cursor<2?'Next step will inspect the scenario’s evidence.':present?(cursor>=4?'This excerpt answers the question directly.':'The reference is available for retrieval and validation.'):'An opening time cannot be established from absent evidence.');
   set('response-status',cursor===6?(present?'Grounded':'Insufficient evidence'):cursor>=5?'Draft':'Waiting');
   set('response',cursor<5?'No response composed yet.':present?'The imaginary library opens at noon.':'I don’t have enough evidence to answer that question.');
   set('attribution',cursor<6?'Attribution will appear with the final outcome.':present?'Supported by the highlighted fictional reference.':'No supporting source. No opening time was invented.');
   root.querySelector('[data-source-link]').hidden=!present||cursor<6;
   set('result',cursor?`Step ${cursor} of 6. ${evidence[present?'present':'missing'][cursor-1]}`:'Ready. Choose a scenario, then advance one step at a time.');
  }
  function renderVoice(){
   const resume=select.value==='resume',a=root.querySelector('[data-turn-a]'),b=root.querySelector('[data-turn-b]');
   a.classList.toggle('is-current',cursor===1);a.classList.toggle('is-playing',cursor===1);a.classList.toggle('is-obsolete',cursor>=3);
   b.classList.toggle('is-current',cursor>=3);b.classList.toggle('is-playing',cursor===5);
   set('voice-question',resume?'A is interrupted by a pause; its original request will resume.':'A starts answering. A new request B interrupts it.');
   set('a-status',['Queued','Playing','Interrupted','Invalidated','Late output ignored','Obsolete','Obsolete'][cursor]);
   set('b-status',['Not started','Waiting','Request received','Pending','Pending','Playing','Complete'][cursor]);
   set('a-text',cursor>=4?'Late fragment A: “…at noon.”':'The imaginary library opens at…');
   set('a-note',cursor>=3?'This old playback can no longer update the interaction.':cursor?'Fictional playback only. No audio is produced.':'Original playback has not started.');
   set('b-title',resume&&cursor>=5?'A · new playback':'Response B');
   set('b-text',cursor>=5?'The imaginary library opens at noon.':cursor>=2?(resume?'Pause acknowledged; the original request is retained.':'New request: give the opening time concisely.'):'No current replacement yet.');
   set('b-note',cursor>=5?(resume?'A new playback resumes the retained request.':'Only the current response can complete.'):'The next interaction will appear here.');
   set('current',cursor===0?'None':cursor===1?'A':resume&&cursor>=5?'A · new playback':'B');
   set('pending',cursor===6?'Completed':cursor<2?(cursor?'Original request':'None'):resume?'Original request':'New request B');
   set('late',cursor<4?'Not received':'A ignored');
   set('result',cursor?`Step ${cursor} of 6. ${voice[resume?'resume':'replace'][cursor-1]}`:'Ready. The diagram is a visual exercise; no sound is played.');
  }
  function render(){
   root.dataset.phase=String(cursor);root.classList.toggle('is-finished',cursor===6);
   next.disabled=cursor===6;next.textContent=cursor===6?'Completed':'Next step';reset.disabled=cursor===0;
   set('count',`${cursor} / 6`);set('phase-label',(root.dataset.playground==='voice'?['Ready','Playback','Interrupt','Invalidate','Ignore stale','Continue','Complete']:['Ready','Question','Evidence','Retrieval','Validation','Response','Complete'])[cursor]);
   root.querySelector('progress').value=cursor;
   root.querySelectorAll('[data-step]').forEach((step,i)=>{
    const complete=cursor===6||i<cursor-1;step.classList.toggle('is-complete',complete);step.classList.toggle('is-current',i===cursor-1);
    if(i===cursor-1)step.setAttribute('aria-current','step');else step.removeAttribute('aria-current');
    step.querySelector('.pg-step-number').textContent=complete?'✓':String(i+1).padStart(2,'0');
   });
   if(root.dataset.playground==='evidence')renderEvidence();else renderVoice();
  }
  next.addEventListener('click',()=>{if(cursor<6){cursor++;render();}});
  reset.addEventListener('click',()=>{cursor=0;render();});select.addEventListener('change',()=>{cursor=0;render();});render();
 });
 function syncMotion(){const allowed=!reduced.matches&&document.documentElement.dataset.ambientMotion==='running'&&!document.hidden;roots.forEach(root=>root.dataset.motion=String(allowed&&root.dataset.visible==='true'));}
 const observer=new IntersectionObserver(entries=>{entries.forEach(entry=>entry.target.dataset.visible=String(entry.isIntersecting));syncMotion();},{threshold:.05});
 roots.forEach(root=>observer.observe(root));new MutationObserver(syncMotion).observe(document.documentElement,{attributes:true,attributeFilter:['data-ambient-motion']});
 document.addEventListener('visibilitychange',syncMotion);reduced.addEventListener('change',syncMotion);syncMotion();
})();
