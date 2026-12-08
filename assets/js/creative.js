/* Creative portfolio interactions; content stays readable without JavaScript. */
(function(){
'use strict';
var motion=window.matchMedia('(prefers-reduced-motion: reduce)'),rootElement=document.documentElement,preference=document.getElementById('motion-preference');
function motionEnabled(){return rootElement.dataset.motionEffective==='on';}
function updateMotion(choice,persist){
 if(['off','on','system'].indexOf(choice)===-1)choice='system';
 rootElement.dataset.motion=choice;
 rootElement.dataset.motionEffective=choice==='on'||(choice==='system'&&!motion.matches)?'on':'off';
 if(preference)preference.value=choice;
 if(persist)try{localStorage.setItem('portfolio-motion',choice);}catch(e){}
 document.dispatchEvent(new Event('portfolio-motion-change'));
}
if(preference){preference.value=rootElement.dataset.motion||'system';preference.parentElement.hidden=false;preference.addEventListener('change',function(){updateMotion(preference.value,true);});}
function systemChanged(){if(rootElement.dataset.motion==='system')updateMotion('system',false);}
if(motion.addEventListener)motion.addEventListener('change',systemChanged);else if(motion.addListener)motion.addListener(systemChanged);
var hero=document.querySelector('.creative-hero'),canvas=hero&&hero.querySelector('canvas'),toggle=hero&&hero.querySelector('.hero-motion');
if(canvas&&toggle&&canvas.getContext){
 var ctx=canvas.getContext('2d');
 if(ctx){
 var w=0,h=0,nodes=[],frame=0,last=0,visible=true,paused=false,pointer=null;
 function resize(){
  var rect=canvas.getBoundingClientRect(),dpr=Math.min(window.devicePixelRatio||1,1.75);
  w=rect.width;h=rect.height;if(!w||!h)return;
  canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);ctx.setTransform(dpr,0,0,dpr,0,0);
  nodes=Array.from({length:w<600?20:36},function(_,i){return{x:w*(.40+.60*((i*37%101)/101)),y:h*((i*61%103)/103),vx:(i%2?1:-1)*(.13+(i%5)*.055),vy:(i%3?1:-1)*(.10+(i%7)*.04)};});
  draw(0);
 }
 function draw(dt){
  if(!w||!h)return;ctx.clearRect(0,0,w,h);
  nodes.forEach(function(p,i){
   if(dt){p.x+=p.vx*dt;p.y+=p.vy*dt;if(p.x>w||p.x<w*.38)p.vx*=-1;if(p.y>h||p.y<0)p.vy*=-1;p.x=Math.max(w*.38,Math.min(w,p.x));p.y=Math.max(0,Math.min(h,p.y));}
   for(var j=0;j<i;j++){var q=nodes[j],d=Math.hypot(p.x-q.x,p.y-q.y);if(d<110){ctx.strokeStyle='rgba(125,225,211,'+((1-d/110)*.34)+')';ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(q.x,q.y);ctx.stroke();}}
   if(pointer&&!paused&&motionEnabled()){var m=Math.hypot(p.x-pointer.x,p.y-pointer.y);if(m<135){ctx.strokeStyle='rgba(173,240,222,'+((1-m/135)*.55)+')';ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(pointer.x,pointer.y);ctx.stroke();}}
   ctx.fillStyle=i%6===0?'#b8f4e6':'#65b5ba99';ctx.beginPath();ctx.arc(p.x,p.y,i%6===0?2.5:1.5,0,Math.PI*2);ctx.fill();
  });
 }
 function active(){return visible&&!paused&&motionEnabled()&&!document.hidden;}
 function tick(t){frame=0;if(!active())return;draw(last?Math.min(2,(t-last)/16.67):1);last=t;frame=requestAnimationFrame(tick);}
 function sync(){toggle.hidden=!motionEnabled();toggle.textContent=paused?'Resume animation':'Pause animation';toggle.setAttribute('aria-pressed',String(paused));if(active()&&!frame){last=0;frame=requestAnimationFrame(tick);}else if(!active()&&frame){cancelAnimationFrame(frame);frame=0;last=0;draw(0);}}
 toggle.addEventListener('click',function(){paused=!paused;pointer=null;sync();});
 hero.addEventListener('pointermove',function(e){if(e.pointerType==='touch'||!active())return;var r=canvas.getBoundingClientRect();pointer={x:e.clientX-r.left,y:e.clientY-r.top};});
 hero.addEventListener('pointerleave',function(){pointer=null;});
 if('ResizeObserver' in window)new ResizeObserver(resize).observe(canvas);else window.addEventListener('resize',resize);
 if('IntersectionObserver' in window)new IntersectionObserver(function(entries){visible=entries[0].isIntersecting;sync();}).observe(hero);
 document.addEventListener('visibilitychange',sync);document.addEventListener('portfolio-motion-change',function(){paused=false;pointer=null;sync();});resize();sync();
 }
}
// Refresh year-based metrics on each page load, even between Jekyll builds.
document.querySelectorAll('[data-experience-years]').forEach(function(el){
 var now=new Date(),years=now.getFullYear()-Number(el.dataset.startYear);
 if(el.dataset.startMonth&&now.getMonth()+1<Number(el.dataset.startMonth))years--;
 el.textContent=String(Math.max(0,years));
});
if('IntersectionObserver' in window){
 var revealTargets=Array.from(document.querySelectorAll('.hero-copy,.preview-pillars .pillar,.creative-section-heading,.page-head,.home-news-row,.side-panel,.teaching-project,.credential,.endorsement-card,.academic-recommendation-card,.career-point,.service-overview button,.learning-paths button,.experience-metric'));
 var timelineTargets=Array.from(document.querySelectorAll('.career-timeline'));
 // The earlier deferred portfolio script has already populated filter counts.
 var counterTargets=Array.from(document.querySelectorAll('.portfolio-stats strong,.service-overview button strong,[data-topic-count],[data-experience-years]')).map(function(el){
  var original=el.textContent,parts=original.match(/^\s*(\d+)(\s.*)?$/);
  return{el:el,original:original,value:parts?Number(parts[1]):NaN,suffix:parts?(parts[2]||''):''};
 });
 var observers=[],generation=0;
 function initMotion(){
  generation++;var run=generation;
  observers.forEach(function(o){o.disconnect();});observers=[];
  revealTargets.forEach(function(el){el.classList.remove('creative-reveal');});
  timelineTargets.forEach(function(el){el.classList.remove('is-traced');});
  counterTargets.forEach(function(item){if(Number.isInteger(item.value))item.el.textContent=item.original;});
  if(!motionEnabled())return;
  var reveal=new IntersectionObserver(function(entries){entries.forEach(function(e){if(!e.isIntersecting||run!==generation)return;e.target.classList.add('creative-reveal');reveal.unobserve(e.target);});},{threshold:.10});
  revealTargets.forEach(function(el,i){el.style.setProperty('--reveal-delay',Math.min(120,(i%3)*40)+'ms');reveal.observe(el);});
  var timelines=new IntersectionObserver(function(entries){entries.forEach(function(e){if(e.isIntersecting&&run===generation){e.target.classList.add('is-traced');timelines.unobserve(e.target);}});},{threshold:.12});
  timelineTargets.forEach(function(el){timelines.observe(el);});
  var counters=new IntersectionObserver(function(entries){entries.forEach(function(e){if(!e.isIntersecting||run!==generation)return;var el=e.target;counters.unobserve(el);var item=counterTargets.find(function(t){return t.el===el;}),value=item&&item.value;if(!Number.isInteger(value)||value<2)return;var control=el.closest('button,a');if(control&&!control.hasAttribute('aria-label')){control.setAttribute('aria-label',control.innerText.replace(/\s+/g,' ').trim());}var start=performance.now();function step(t){if(run!==generation||!motionEnabled())return;var p=Math.max(0,Math.min(1,(t-start)/950));el.textContent=String(Math.max(1,Math.round(value*(.35+.65*(1-Math.pow(1-p,3))))))+item.suffix;if(p<1)requestAnimationFrame(step);else el.textContent=item.original;}requestAnimationFrame(step);});},{threshold:.5});
  counterTargets.forEach(function(item){counters.observe(item.el);});observers=[reveal,timelines,counters];
 }
 document.addEventListener('portfolio-motion-change',initMotion);initMotion();
}
// Public metrics snapshots only; API keys never enter the browser.
document.querySelectorAll('[data-openalex-metrics]').forEach(function(section){
 var keys=['citations','h_index','i10_index','profile_entries','coauthors'],status=section.querySelector('[data-openalex-status]');
 var providers={openalex:{id:'A5022962261',name:'OpenAlex',profile:'https://openalex.org/A5022962261',snapshot:section.dataset.snapshot,file:'openalex-metrics.json',cache:'portfolio-openalex-A5022962261-v2',label:'Indexed records',coauthorLabel:'Co-authors',scope:'Co-authors are distinct indexed author IDs across works, excluding this profile.'},scholar:{id:'X-tjT_EAAAAJ',name:'Google Scholar',profile:'https://scholar.google.com/citations?user=X-tjT_EAAAAJ',snapshot:section.dataset.scholarSnapshot,file:'google-scholar-metrics.json',cache:'portfolio-google-scholar-X-tjT_EAAAAJ-v2',label:'Profile entries',coauthorLabel:'Listed co-authors',scope:'Profile entries may include non-research articles. Listed co-authors include only researchers with Google Scholar profiles who are listed on this profile.'},semantic:{id:'90642309',name:'Semantic Scholar',profile:'https://www.semanticscholar.org/author/Hadi-Fadlallah/90642309',snapshot:section.dataset.semanticSnapshot,file:'semantic-scholar-metrics.json',cache:'portfolio-semantic-scholar-90642309-v2',label:'Indexed records',coauthorLabel:'Co-authors',scope:'The i10-index is calculated from indexed records, which may include separate versions of a work. Co-authors count distinct resolved author IDs across indexed papers, excluding this profile.'}};
 var selected='scholar',snapshots={},current=null,visible=false,frame=0,animated=false;
 try{var saved=localStorage.getItem('portfolio-research-provider');if(Object.prototype.hasOwnProperty.call(providers,saved))selected=saved;}catch(e){}
 var switches=section.querySelectorAll('[data-research-provider]');
 var values=keys.map(function(k){return section.querySelector('[data-openalex-value="'+k+'"]');});
 function valid(data,provider){var config=providers[provider];return data&&data.author_id===config.id&&typeof data.updated_at==='string'&&Number.isFinite(Date.parse(data.updated_at))&&['citations','h_index','i10_index'].every(function(k){return Number.isSafeInteger(data[k])&&data[k]>=0;});}
 function render(fraction){
  keys.forEach(function(k,i){var value=current&&current[k];if(k==='profile_entries'&&current&&selected==='openalex'&&!Number.isSafeInteger(value)&&Array.isArray(current.works))value=current.works.length;values[i].textContent=Number.isSafeInteger(value)&&value>=0?Math.round(value*fraction).toLocaleString('en-US'):'—';});
 }
 function finish(){if(frame)cancelAnimationFrame(frame);frame=0;render(1);}
 function animate(){
  if(!current||animated||!visible||!motionEnabled()||document.hidden)return;
  animated=true;var start=performance.now();
  function step(t){
   frame=0;if(!motionEnabled()||!visible||document.hidden){finish();return;}
   var p=Math.min(1,Math.max(0,(t-start)/950));render(.35+.65*(1-Math.pow(1-p,3)));
   if(p<1)frame=requestAnimationFrame(step);else render(1);
  }
  frame=requestAnimationFrame(step);
 }
 var results=document.getElementById('publication-results'),sortControl=document.querySelector('[data-publication-sort]'),citationStatus=document.querySelector('[data-publication-citation-status]');
 var cards=results?Array.from(results.querySelectorAll('[data-publication-citations]')).map(function(label,i){return {entry:label.closest('[data-entry]'),label:label,value:label.querySelector('[data-citation-value]'),index:i,count:null};}):[];
 function doiKey(s){return String(s||'').trim().toLowerCase().replace(/^https?:\/\/(?:dx\.)?doi\.org\//,'').replace(/^doi:\s*/,'');}
 function titleKey(s){return String(s||'').normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{N}]+/gu,'');}
 function sortPublications(){
  if(!results||!sortControl)return;
  var mode=sortControl.value,ordered=cards.filter(function(card){return selected==='scholar'||!card.entry.hasAttribute('data-scholar-only');});
  ordered.sort(function(a,b){
   if(mode.indexOf('citations')===0){
    if(a.count===null&&b.count!==null)return 1;if(b.count===null&&a.count!==null)return -1;
    if(a.count!==null&&b.count!==null&&a.count!==b.count)return mode==='citations-asc'?a.count-b.count:b.count-a.count;
   }
   var cmp=String(b.entry.dataset.publicationDate||'').localeCompare(String(a.entry.dataset.publicationDate||''));
   return (mode==='date-asc'?-cmp:cmp)||a.index-b.index;
  });
  ordered.forEach(function(card){results.appendChild(card.entry);});
 }
 if(sortControl){sortControl.closest('label').hidden=false;sortControl.addEventListener('change',sortPublications);}
 function publicationCounts(data){
  if(!cards.length)return;
  var provider=providers[selected];
  var byDoi=new Map(),byTitle=new Map(),byId=new Map();
  function add(map,key,work){if(!key)return;var list=map.get(key)||[];list.push(work);map.set(key,list);}
  (data&&Array.isArray(data.works)?data.works:[]).forEach(function(work){if(!work||!Number.isSafeInteger(work.citations)||work.citations<0)return;add(byDoi,doiKey(work.doi),work);add(byTitle,titleKey(work.title),work);add(byId,work.id,work);});
  var activeCards=cards.filter(function(card){return selected==='scholar'||!card.entry.hasAttribute('data-scholar-only');});
  activeCards.forEach(function(card){
   var doi=doiKey(card.entry.dataset.publicationDoi),title=titleKey(card.entry.dataset.title);
   var matches=card.entry.dataset.scholarId?byId.get(card.entry.dataset.scholarId):(doi?byDoi.get(doi):byTitle.get(title));
   if(!matches&&selected==='scholar'&&!card.entry.dataset.scholarId)matches=byTitle.get(title);
   if(!matches&&selected==='semantic'){var exact=byTitle.get(title);if(exact&&exact.length===1&&(!doi||!doiKey(exact[0].doi)))matches=exact;}
   var work=matches&&matches.length===1?matches[0]:null;
   card.count=work?work.citations:null;
   if(card.value)card.value.textContent=work?work.citations.toLocaleString('en-US'):'—';
   card.label.setAttribute('aria-label',provider.name+' citation count');
   card.label.title=work?provider.name+' · '+new Date(data.updated_at).toISOString().slice(0,10):'No unique matching '+provider.name+' record';
  });
  if(citationStatus)citationStatus.textContent='Publication citations: '+provider.name+' · '+activeCards.filter(function(card){return card.count!==null;}).length+' of '+activeCards.length+' matched · — means unavailable.';
  if(sortControl)sortPublications();
 }
 function showProvider(){
  finish();current=snapshots[selected]||null;animated=false;
  var provider=providers[selected];
  switches.forEach(function(button){button.setAttribute('aria-pressed',String(button.dataset.researchProvider===selected));});
  section.querySelectorAll('[data-impact-logo]').forEach(function(logo){logo.hidden=logo.dataset.impactLogo!==selected;});
  var link=section.querySelector('[data-impact-profile]');link.href=provider.profile;link.textContent=provider.name+' profile ↗';
  section.querySelector('[data-impact-fourth-label]').textContent=provider.label;
  section.querySelector('[data-impact-fifth-label]').textContent=provider.coauthorLabel;
  section.querySelector('[data-impact-third-label]').textContent=selected==='semantic'?'i10-index (calculated)':'i10-index';
  section.querySelector('[data-impact-scope]').textContent=provider.scope+(selected==='scholar'?" Other entries appear only in this view and are excluded from the website’s research publication totals.":" Publication filters below reflect this website’s own records.");
  if(results)results.closest('.filter-area').dispatchEvent(new CustomEvent('research-provider-change',{detail:{provider:selected}}));
  render(1);publicationCounts(current);
  status.textContent=current?'Updated '+new Date(current.updated_at).toISOString().slice(0,16).replace('T',' ')+' (UTC)':'Statistics awaiting first successful refresh.';
  animate();
 }
 function accept(data,provider){
  if(!valid(data,provider)||(snapshots[provider]&&Date.parse(snapshots[provider].updated_at)>=Date.parse(data.updated_at)))return false;
  snapshots[provider]=data;
  try{localStorage.setItem(providers[provider].cache,JSON.stringify(data));}catch(e){}
  if(provider===selected)showProvider();return true;
 }
 Object.keys(providers).forEach(function(provider){try{accept(JSON.parse(localStorage.getItem(providers[provider].cache)),provider);}catch(e){}});
 switches.forEach(function(button){button.addEventListener('click',function(){
  var next=button.dataset.researchProvider;if(next===selected||!Object.prototype.hasOwnProperty.call(providers,next))return;
  selected=next;try{localStorage.setItem('portfolio-research-provider',selected);}catch(e){}
  showProvider();
 });});
 section.querySelector('[data-research-provider-switch]').hidden=false;showProvider();
 if('IntersectionObserver' in window){
  new IntersectionObserver(function(entries){visible=entries[0].isIntersecting;if(visible)animate();else finish();},{threshold:.15}).observe(section);
 }
 document.addEventListener('portfolio-motion-change',function(){finish();if(motionEnabled()){animated=false;animate();}});
 document.addEventListener('visibilitychange',function(){if(document.hidden)finish();else animate();});
 function load(url,provider){return fetch(url,{credentials:'omit',cache:'no-cache'}).then(function(r){if(!r.ok)throw Error('Snapshot unavailable');return r.json();}).then(function(data){return accept(data,provider);}).catch(function(){return false;});}
 Object.keys(providers).forEach(function(provider){
  var config=providers[provider];
  load(config.snapshot,provider);load('https://raw.githubusercontent.com/HadiFadl/hadifadl.github.io/master/assets/data/'+config.file,provider);
 });
});
// Only public aggregated counts are fetched; analytics credentials remain in Actions.
document.querySelectorAll('[data-visitor-metrics]').forEach(function(section){
 var keys=['visitors','page_views','countries'],status=section.querySelector('[data-visitor-status]');
 var values=keys.map(function(k){return section.querySelector('[data-visitor-value="'+k+'"]');});
 var cacheKey='portfolio-visitor-metrics-v1',current=null,visible=false,animated=false,frame=0;
 function valid(d){return d&&d.start_date==='2020-10-14'&&typeof d.updated_at==='string'&&Number.isFinite(Date.parse(d.updated_at))&&keys.every(function(k){return Number.isSafeInteger(d[k])&&d[k]>=0;});}
 function render(f){if(current)keys.forEach(function(k,i){values[i].textContent=Math.round(current[k]*f).toLocaleString('en-US');});}
 function finish(){if(frame)cancelAnimationFrame(frame);frame=0;render(1);}
 function animate(){
  if(!current||animated||!visible||!motionEnabled()||document.hidden)return;
  animated=true;var start=performance.now();
  function step(t){frame=0;if(!visible||!motionEnabled()||document.hidden){finish();return;}var p=Math.min(1,Math.max(0,(t-start)/950));render(.35+.65*(1-Math.pow(1-p,3)));if(p<1)frame=requestAnimationFrame(step);}
  frame=requestAnimationFrame(step);
 }
 function accept(d){
  if(!valid(d)||(current&&Date.parse(current.updated_at)>=Date.parse(d.updated_at)))return;
  finish();current=d;render(1);status.textContent='Google Analytics · Updated '+new Date(d.updated_at).toISOString().slice(0,16).replace('T',' ')+' (UTC)';
  status.title='Reporting baseline: '+d.start_date+' · GA4 statistics from available property history through yesterday; unknown country locations excluded.';
  try{localStorage.setItem(cacheKey,JSON.stringify(d));}catch(e){}
  animate();
 }
 try{accept(JSON.parse(localStorage.getItem(cacheKey)));}catch(e){}
 if('IntersectionObserver' in window)new IntersectionObserver(function(entries){visible=entries[0].isIntersecting;if(visible)animate();else finish();},{threshold:.15}).observe(section);
 document.addEventListener('portfolio-motion-change',function(){finish();if(motionEnabled()){animated=false;animate();}});
 document.addEventListener('visibilitychange',function(){if(document.hidden)finish();else animate();});
 function load(url){return fetch(url,{credentials:'omit',cache:'no-cache'}).then(function(r){if(!r.ok)throw Error('Snapshot unavailable');return r.json();}).then(accept).catch(function(){});}
 Promise.all([load(section.dataset.snapshot),load('https://raw.githubusercontent.com/HadiFadl/hadifadl.github.io/master/assets/data/visitor-stats.json')]).then(function(){if(!current)status.textContent='Google Analytics · Statistics unavailable';});
});
document.querySelectorAll('[data-research-network]').forEach(function(root){
 var links=Array.from(root.querySelectorAll('[data-network-topic]')),panels=Array.from(root.querySelectorAll('[data-network-panel]'));
 var diagram=root.querySelector('.network-diagram'),svg=diagram&&diagram.querySelector('.network-edges');
 if(!links.length||!panels.length||!svg)return;
 var ns='http://www.w3.org/2000/svg',edges=Array.from(svg.querySelectorAll('[data-edge]')),secondary=svg.querySelector('.network-secondary-edge');
 var selected='quality',preview=null,inView=false,introPlayed=false,frame=0,previous=0,elapsed=0,positions={};
 var traces=document.createElementNS(ns,'g'),particles=document.createElementNS(ns,'g');
 traces.setAttribute('class','network-traces');particles.setAttribute('class','network-particles');svg.appendChild(traces);svg.appendChild(particles);
 var flows=edges.map(function(edge,i){
  var trace=document.createElementNS(ns,'path'),dot=document.createElementNS(ns,'circle');
  trace.setAttribute('pathLength','1');trace.setAttribute('class','network-trace');
  trace.style.setProperty('--trace-delay',(i*75)+'ms');traces.appendChild(trace);
  dot.setAttribute('r','2.6');dot.setAttribute('class','network-particle');particles.appendChild(dot);
  return{edge:edge,topic:edge.dataset.edge,trace:trace,dot:dot,phase:i/6,duration:2200+i*250,reverse:i%2===1};
 });
 function resize(){
  var r=svg.getBoundingClientRect();if(!r.width||!r.height)return;
  links.forEach(function(link){var b=link.getBoundingClientRect();positions[link.dataset.networkTopic]={x:(b.left+b.width/2-r.left)*600/r.width,y:(b.top+b.height/2-r.top)*300/r.height};});
  var hub=positions.quality;if(!hub)return;
  flows.forEach(function(flow){var end=positions[flow.topic];if(!end)return;var d='M'+hub.x+' '+hub.y+'L'+end.x+' '+end.y;flow.edge.setAttribute('d',d);flow.trace.setAttribute('d',d);});
  function point(id){return positions[id].x+' '+positions[id].y;}
  if(secondary&&positions.context&&positions.ai&&positions.bigdata&&positions.sql)secondary.setAttribute('d','M'+point('context')+'L'+point('bigdata')+'M'+point('ai')+'L'+point('sql')+'M'+point('bigdata')+'L'+point('sql'));
 }
 function highlight(){
  var topic=preview||selected;
  flows.forEach(function(flow){var active=topic==='quality'||flow.topic===topic;flow.edge.classList.toggle('is-active',active);flow.dot.classList.toggle('is-active',active);});
  links.forEach(function(link){link.classList.toggle('is-preview',!!preview&&link.dataset.networkTopic===preview);});
 }
 function select(id){
  selected=id;preview=null;
  links.forEach(function(link){if(link.dataset.networkTopic===id)link.setAttribute('aria-current','true');else link.removeAttribute('aria-current');});
  panels.forEach(function(panel){panel.hidden=panel.dataset.networkPanel!==id;});
  highlight();
 }
 function active(){return inView&&motionEnabled()&&!document.hidden;}
 function tick(t){
  frame=0;if(!active())return;
  if(previous)elapsed+=Math.min(64,t-previous);previous=t;
  var hub=positions.quality;
  if(hub)flows.forEach(function(flow){var end=positions[flow.topic];if(!end)return;var p=(elapsed/flow.duration+flow.phase)%1;if(flow.reverse)p=1-p;flow.dot.setAttribute('cx',hub.x+(end.x-hub.x)*p);flow.dot.setAttribute('cy',hub.y+(end.y-hub.y)*p);});
  frame=requestAnimationFrame(tick);
 }
 function sync(){
  var running=active();root.classList.toggle('network-motion-active',running);
  if(!motionEnabled()){introPlayed=false;root.classList.remove('network-intro-played');}
  if(running){
   if(!introPlayed){introPlayed=true;root.classList.add('network-intro-played');}
   if(!frame){resize();previous=0;frame=requestAnimationFrame(tick);}
  }else{if(frame)cancelAnimationFrame(frame);frame=0;previous=0;}
 }
 var initial=links.find(function(link){return link.hash===location.hash;});select(initial?initial.dataset.networkTopic:'quality');root.classList.add('is-ready');resize();
 if('ResizeObserver' in window)new ResizeObserver(resize).observe(diagram);else window.addEventListener('resize',resize);
 if('IntersectionObserver' in window)new IntersectionObserver(function(entries){inView=entries[0].isIntersecting;sync();},{threshold:.05}).observe(diagram);
 // No continuous animation without a visibility observer.
 document.addEventListener('visibilitychange',sync);document.addEventListener('portfolio-motion-change',sync);
 links.forEach(function(link,i){
  link.style.setProperty('--node-delay',(i*65)+'ms');
  link.addEventListener('pointerenter',function(e){if(e.pointerType==='touch')return;preview=link.dataset.networkTopic;highlight();});
  link.addEventListener('pointerleave',function(){preview=null;highlight();});
  link.addEventListener('focus',function(){preview=link.dataset.networkTopic;highlight();});
  link.addEventListener('blur',function(){preview=null;highlight();});
  link.addEventListener('click',function(event){if(event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;event.preventDefault();select(link.dataset.networkTopic);var panel=panels.find(function(p){return p.dataset.networkPanel===link.dataset.networkTopic;});if(panel)panel.focus({preventScroll:true});if(panel&&matchMedia('(max-width:760px)').matches)panel.scrollIntoView({block:'nearest',behavior:motionEnabled()?'smooth':'auto'});});
 });
 window.addEventListener('hashchange',function(){var link=links.find(function(a){return a.hash===location.hash;});if(link)select(link.dataset.networkTopic);});
});
}());
