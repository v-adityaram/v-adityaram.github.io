// Standalone authored exercises. No client-system references or network/media calls.
(() => {
 document.querySelectorAll('[data-playground]').forEach(root => {
  const next=root.querySelector('[data-advance]'), reset=root.querySelector('[data-reset]'), output=root.querySelector('[data-result]'), select=root.querySelector('select');
  let cursor=0;
  function clear(){cursor=0;next.disabled=false;output.textContent='Ready.';}
  next.addEventListener('click',()=>{
   const steps=root.dataset.playground==='voice'
    ? ['1. Fictional response A is playing.','2. A user interrupts. Playback A is cancelled.','3. A new response B becomes current.','4. A late chunk from A arrives and is ignored.','5. Only current response B may continue.']
    : select.value==='present'
     ? ['1. A fictional question is received.','2. Reference DEMO-DOC says: the imaginary library opens at noon.','3. An authored answer repeats that fact and names DEMO-DOC.']
     : ['1. A fictional question is received.','2. No supporting reference is available.','3. The exercise returns: insufficient evidence, rather than inventing a fact.'];
   if(cursor<steps.length)output.textContent=steps[cursor++];next.disabled=cursor===steps.length;
  });reset.addEventListener('click',clear);select?.addEventListener('change',clear);
 });
})();
