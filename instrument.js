/* Fictional engineering exhibit. Geometry never owns interaction hit areas. */
(() => {
 const root=document.querySelector('.intelligence-engine');if(!root)return;
 const layers=[{"name": "Model intelligence", "short": "Models", "insight": "Integrated and evaluated LLMs across enterprise AI applications, prototypes and independent products.", "tech": "Azure OpenAI · Azure AI Foundry · NVIDIA Nemotron · Gemini", "href": "project-enterprise-ai.html#agents", "link": "Explore AI engineering"}, {"name": "Agentic systems", "short": "Agents", "insight": "Co-developed multi-agent workflows and integrated AI with enterprise business services and human-assisted workflows.", "tech": "Microsoft Agent Framework · LangGraph · Python · REST APIs", "href": "project-enterprise-ai.html#agents", "link": "Explore agentic systems"}, {"name": "Knowledge engineering", "short": "Knowledge", "insight": "Owned cross-channel retrieval in professional AI work and independently built source-grounded document intelligence.", "tech": "Azure AI Search · FAISS · Cloudflare Vectorize · Embeddings", "href": "project-enterprise-ai.html#integration", "link": "Explore knowledge engineering"}, {"name": "Perception & real-time AI", "short": "Perception", "insight": "Independently engineered browser voice applications. Separately trained and evaluated computer-vision models, with mAP50 of 0.764.", "tech": "PyTorch · Ultralytics YOLO · OpenCV · WebRTC · WebSockets", "href": "projects.html#ppe", "link": "Explore independent vision work"}, {"name": "Production AI engineering", "short": "Production", "insight": "I traced reported failures across search, inference and gateway acceptance, then replayed repaired journeys.", "tech": "Azure · Application Insights · OpenTelemetry · AI safety", "href": "project-enterprise-ai.html#delivery", "link": "Explore live delivery experience"}, {"name": "Cloud & software engineering", "short": "Software", "insight": "I built Budget’s interface, backend APIs and persistent records, and operate its Cloudflare deployment.", "tech": "Python · FastAPI · Azure · Cloudflare Workers · React · Docker", "href": "live-project-budget.html", "link": "Explore independent products"}];
 const stage=root.querySelector('.engine-stage'),assembly=root.querySelector('.engine-assembly'),auto=root.querySelector('.engine-auto'),clear=root.querySelector('.engine-clear');
 const controls=[...root.querySelectorAll('[data-engine-select]')],boards=[...root.querySelectorAll('[data-engine-layer]')].sort((a,b)=>+a.dataset.engineLayer-+b.dataset.engineLayer);
 const floor=root.querySelector('.engine-floor'),buses=[...root.querySelectorAll('.interconnect')];
 const heading=root.querySelector('.engine-insight h2'),insight=root.querySelector('.engine-contribution'),tech=root.querySelector('.engine-technologies'),link=root.querySelector('.engine-project'),announcement=root.querySelector('.engine-announcement');
 const reduced=matchMedia('(prefers-reduced-motion: reduce)'),fine=matchMedia('(hover:hover) and (pointer:fine)'),abort=new AbortController(),options={signal:abort.signal};
 const model={state:'assembled',target:0,manual:'auto',selected:null,inside:false,visible:false,enabled:false,destroyed:false};
 const progress=Array(6).fill(0),velocity=Array(6).fill(0),dest=Array(6).fill(0),activate=Array(6).fill(0);
 const tilt={x:0,y:0,toX:0,toY:0};let frame=0,lastFrame=0,deadline=0,timerGeneration=0,bounds=null,lastPointer=null,touchStart=null,sequencePending=false,sequences=[],restoringFocus=false;
 const vertices=[[18,0],[282,0],[300,18],[300,282],[282,300],[18,300],[0,282],[0,18]];
 const regions=layers.map((_,i)=>vertices.map(([x,y])=>[280+.75*x-.75*y,-4+.36*x+.36*y+60*i]));
 const on=(node,name,fn,extra={})=>node.addEventListener(name,fn,{...options,...extra});
 function cancelDeadline(){clearTimeout(deadline);deadline=0;timerGeneration++;}
 function arm(ms){cancelDeadline();if(model.manual!=='auto'||!model.visible||document.hidden)return;const generation=timerGeneration;deadline=setTimeout(()=>{deadline=0;if(!model.destroyed&&generation===timerGeneration&&model.manual==='auto')target(0);},ms);}
 function stopSequence(){sequences.forEach(a=>a.cancel());sequences=[];}
 function sequence(){
  stopSequence();if(model.selected===null||model.state!=='exploded'||!model.enabled)return;
  const board=boards[model.selected];sequencePending=false;
  board.querySelectorAll('.discipline-signal,.resilience-route').forEach(path=>{
   const phase=Number(path.dataset.phase||0),length=path.getTotalLength();path.style.strokeDasharray=`5 ${Math.max(10,length)}`;
   sequences.push(path.animate([{strokeDashoffset:5,opacity:0},{offset:.08,opacity:1},{offset:.9,opacity:1},{strokeDashoffset:-length,opacity:0}],{duration:900,delay:phase*330,easing:'linear',fill:'none'}));
  });
  board.querySelectorAll('.evidence-node,.detection-corners,.telemetry-trace,.core-tile').forEach((el,i)=>sequences.push(el.animate([{opacity:.45},{opacity:1},{opacity:.65}],{duration:1400,delay:(i%3)*100,fill:'none'})));
 }
 function details(){
  const i=model.selected;
  if(i===null){delete root.dataset.active;heading.textContent='Applied Intelligence Engine';insight.textContent='Select a layer to see where I’ve used it.';tech.textContent='';link.href='project-enterprise-ai.html';link.textContent='Explore engineering work ↗';}
  else{const l=layers[i];root.dataset.active=String(i);heading.textContent=l.name;insight.textContent=l.insight;tech.textContent=l.tech;link.href=l.href;link.textContent=l.link+' ↗';}
  clear.hidden=i===null;controls.forEach((c,j)=>c.setAttribute('aria-pressed',String(i===j)));boards.forEach((b,j)=>b.classList.toggle('is-active',i===j));
 }
 function select(i){if(i===model.selected)return;model.selected=i;details();sequencePending=true;if(model.state==='exploded')sequence();}
 function status(state){model.state=state;root.dataset.state=state;root.dataset.assembled=String(state==='assembled');root.dataset.artworkReady=String(state==='exploded');assembly.textContent=model.target?'Assemble view':'Explode view';assembly.setAttribute('aria-pressed',String(Boolean(model.target)));}
 function paint(){
  boards.forEach((board,i)=>board.style.transform=`translateY(${(98+20*i+(60*i-98-20*i)*progress[i]).toFixed(3)}px)`);
  const base=198+102*progress[5];floor.setAttribute('transform',`translate(0 ${base.toFixed(3)})`);floor.style.opacity=(1-.36*progress[0]).toFixed(3);
  buses.forEach(bus=>{const x=bus.dataset.busX,a=Number(bus.dataset.busAnchor);bus.setAttribute('d',`M${x} ${(a+98-98*progress[0]).toFixed(3)}V${(a+base).toFixed(3)}`);});
  root.querySelector('.engine-object').style.transform=`rotateX(${tilt.x.toFixed(3)}deg) rotateY(${tilt.y.toFixed(3)}deg)`;
 }
 function queue(){if(!frame&&!model.destroyed&&model.enabled){lastFrame=performance.now();frame=requestAnimationFrame(step);}}
 function step(now){
  frame=0;if(model.destroyed||!model.enabled)return;const dt=Math.min(.032,Math.max(.001,(now-lastFrame)/1000));lastFrame=now;let moving=false;
  for(let i=0;i<6;i++){
   if(now>=activate[i])dest[i]=model.target;
   const count=Math.ceil(dt/.008),h=dt/count;
   for(let n=0;n<count;n++){velocity[i]+=(175*(dest[i]-progress[i])-26*velocity[i])*h;progress[i]+=velocity[i]*h;}
   if(Math.abs(model.target-progress[i])>.001||Math.abs(velocity[i])>.01||now<activate[i])moving=true;
  }
  const planesMoving=moving;
  for(const [axis,to] of [['x','toX'],['y','toY']]){tilt[axis]+=(tilt[to]-tilt[axis])*Math.min(1,dt*13);if(Math.abs(tilt[to]-tilt[axis])>.008)moving=true;else tilt[axis]=tilt[to];}
  if(!planesMoving){progress.fill(model.target);velocity.fill(0);dest.fill(model.target);if(model.state!==(model.target?'exploded':'assembled')){status(model.target?'exploded':'assembled');if(sequencePending&&model.target)sequence();}}
  paint();if(moving)frame=requestAnimationFrame(step);
 }
 function snap(){if(frame)cancelAnimationFrame(frame);frame=0;progress.fill(model.target);velocity.fill(0);dest.fill(model.target);activate.fill(0);tilt.x=tilt.y=tilt.toX=tilt.toY=0;status(model.target?'exploded':'assembled');paint();}
 function target(value){
  if(model.target===value&&['assembled','exploded'].includes(model.state))return;
  if(model.target!==value){model.target=value;const now=performance.now();activate.forEach((_,i)=>activate[i]=now+(value?i:5-i)*16);stopSequence();status(value?'exploding':'assembling');}
  if(!model.enabled)snap();else queue();
 }
 function activity(){if(model.manual!=='auto')return;target(1);arm(3000);}
 function manual(value){cancelDeadline();model.manual=value?'exploded':'assembled';root.dataset.manual=model.manual;auto.hidden=false;target(value);announcement.textContent=value?'Manual exploded view. Use Resume auto or Escape to return to automatic views.':'Manual assembled view. Automatic explosion is paused.';}
 function resume(){cancelDeadline();model.manual='auto';root.dataset.manual='auto';auto.hidden=true;target(0);announcement.textContent='Automatic view restored.';}
 function point(event){bounds??=stage.getBoundingClientRect();const scale=Math.min(bounds.width/560,bounds.height/550);return [(event.clientX-bounds.left-(bounds.width-560*scale)/2)/scale,(event.clientY-bounds.top-(bounds.height-550*scale)/2)/scale];}
 function inside(p,polygon){let odd=false;for(let i=0,j=polygon.length-1;i<polygon.length;j=i++){const a=polygon[i],b=polygon[j];if((a[1]>p[1])!==(b[1]>p[1])&&p[0]<(b[0]-a[0])*(p[1]-a[1])/(b[1]-a[1])+a[0])odd=!odd;}return odd;}
 function distance(p,a,b){const x=b[0]-a[0],y=b[1]-a[1],t=Math.max(0,Math.min(1,((p[0]-a[0])*x+(p[1]-a[1])*y)/(x*x+y*y)));return Math.hypot(p[0]-a[0]-t*x,p[1]-a[1]-t*y);}
 function hit(event){if(event.target.closest('button'))return;
  if(model.state!=='exploded'){if(event.type==='click'&&model.manual!=='assembled'&&model.selected===null)select(0);return;}const p=point(event),i=regions.findIndex(r=>inside(p,r));if(i>=0&&regions[i].every((a,j,r)=>distance(p,a,r[(j+1)%r.length])>2.5))select(i);}
 controls.forEach((control,i)=>{
  on(control,'pointerenter',e=>{if(e.pointerType==='mouse'){activity();select(i);}});
  on(control,'focus',()=>{if(!restoringFocus){activity();select(i);}});
  on(control,'click',()=>{activity();if(model.selected===i){sequencePending=true;sequence();}else select(i);});
 });
 on(stage,'pointerenter',e=>{if(e.pointerType!=='mouse')return;model.inside=true;bounds=stage.getBoundingClientRect();lastPointer={x:e.clientX,y:e.clientY};activity();});
 on(stage,'pointermove',e=>{
  if(e.pointerType!=='mouse')return;if(lastPointer&&Math.hypot(e.clientX-lastPointer.x,e.clientY-lastPointer.y)<4)return;
  lastPointer={x:e.clientX,y:e.clientY};activity();hit(e);
  if(model.enabled&&fine.matches){const p=point(e);tilt.toX=-(p[1]/550-.5)*3;tilt.toY=(p[0]/560-.5)*4;queue();}
 },{passive:true});
 on(stage,'pointerleave',()=>{model.inside=false;lastPointer=null;tilt.toX=tilt.toY=0;queue();if(model.manual==='auto')arm(450);});
 on(stage,'pointerdown',e=>{if(e.pointerType!=='mouse'&&!e.target.closest('button'))touchStart={x:e.clientX,y:e.clientY};},{passive:true});
 on(stage,'pointerup',e=>{if(e.pointerType==='mouse'||!touchStart)return;const down=touchStart;touchStart=null;if(Math.hypot(e.clientX-down.x,e.clientY-down.y)<8){activity();hit(e);}},{passive:true});
 on(stage,'pointercancel',()=>{touchStart=null;});on(assembly,'click',()=>manual(model.target?0:1));on(auto,'click',resume);
 on(stage,'click',e=>{if(!e.target.closest('button')){activity();hit(e);}});
 on(root.querySelector('.engine-reset'),'click',()=>{model.selected=null;stopSequence();sequencePending=false;details();resume();});
 on(clear,'click',()=>{const old=model.selected;model.selected=null;stopSequence();sequencePending=false;details();if(old!==null){restoringFocus=true;controls[old].focus({preventScroll:true});restoringFocus=false;}});
 on(root,'keydown',e=>{if(e.key==='Escape'){model.selected=null;stopSequence();sequencePending=false;details();resume();}if(['ArrowDown','ArrowUp','Home','End'].includes(e.key)&&controls.includes(document.activeElement)){e.preventDefault();const i=controls.indexOf(document.activeElement);controls[e.key==='Home'?0:e.key==='End'?5:(i+(e.key==='ArrowDown'?1:5))%6].focus();}});
 function motion(){model.enabled=model.visible&&!document.hidden&&!reduced.matches&&document.documentElement.dataset.ambientMotion==='running';root.dataset.motion=String(model.enabled);if(!model.enabled){stopSequence();if(!model.visible||document.hidden){cancelDeadline();if(model.manual==='auto')model.target=0;}snap();}if(model.visible&&!document.hidden&&model.manual==='auto'&&model.target&&!deadline)arm(3000);}
 const intersection=new IntersectionObserver(entries=>{model.visible=entries[0].isIntersecting;motion();},{threshold:.05});intersection.observe(root);
 const mutation=new MutationObserver(motion);mutation.observe(document.documentElement,{attributes:true,attributeFilter:['data-ambient-motion']});
 const resize=new ResizeObserver(()=>{bounds=null;});resize.observe(stage);on(document,'visibilitychange',motion);on(reduced,'change',motion);on(window,'scroll',()=>{bounds=null;},{passive:true});
 function destroy(){model.destroyed=true;cancelDeadline();if(frame)cancelAnimationFrame(frame);stopSequence();intersection.disconnect();mutation.disconnect();resize.disconnect();abort.abort();}
 on(window,'pagehide',e=>{if(!e.persisted)destroy();else{cancelDeadline();if(frame)cancelAnimationFrame(frame);frame=0;stopSequence();}});
 on(window,'pageshow',e=>{if(e.persisted){bounds=null;motion();if(model.target&&model.enabled)queue();}});
 root.dataset.enhanced='true';controls.forEach(c=>c.disabled=false);assembly.disabled=false;details();status('assembled');paint();
})();