(function(){
'use strict';
var root=document.documentElement,theme=document.getElementById('theme');
function setTheme(next){root.dataset.theme=next;try{localStorage.setItem('portfolio-theme',next)}catch(e){}if(theme){theme.setAttribute('aria-pressed',String(next==='dark'));theme.textContent=next==='dark'?'☀':'◐'}}
if(theme){setTheme(root.dataset.theme||'light');theme.addEventListener('click',function(){setTheme(root.dataset.theme==='dark'?'light':'dark')})}
var topics={
research:{context:/context[\s-]*(aware|driven|representation|management|awareness)|temporal evidence|context awareness/i,bigdata:/\bbig data\b|data engineering|radiation (?:data|pollution)|distributed processing|real.time surveillance/i,quality:/data quality|quality assessment|quality assurance|data cleaning|quality governance|bigqa|ctxdq|feddq/i,ai:/\bai\b|agentic|intelligent|llm|retrieval.augmented|retrieval framework|machine learning|federated learning|knowledge graph embeddings|semantic intelligence|prompting/i,governance:/governance|blockchain|semantic enrichment/i},
articles:{sql:/\bsql\b|sql server|t.sql|tsql|database engine|stored procedure/i,etl:/\bssis\b|\betl\b|\belt\b|data integration|biml|script task|script component|data pipeline/i,bigdata:/big data|hadoop|hdfs|kafka|spark|pyspark|flume|hive|data engineering|distributed processing|mongodb|neo4j|arangodb|graph database/i,ai:/python|chatgpt|artificial intelligence|\bai\b|machine learning|deep learning|llm|pyspark/i,bi:/power bi|data visualization|dashboard|business intelligence|ssas|ssrs|olap|reporting|tableau|excel/i,quality:/data quality|data profil|data valid|data clean|data assessment/i}};
function matchesTopic(e,kind,key){if(!key)return true;var explicit=(e.dataset.topics||'').split('|').filter(Boolean);if(explicit.length)return explicit.indexOf(key)!==-1;return !!(topics[kind]&&topics[kind][key]&&topics[kind][key].test((e.dataset.title||'')+' '+(e.dataset.tags||'')))}
function category(e){var r=(e.dataset.role||'').toLowerCase(),s=((e.dataset.source||'')+' '+(e.dataset.title||'')).toLowerCase();if(r==='reviewing editor')return 'journal';if(/tpc|program committee|programme committee/.test(r))return 'committee';if(/review/.test(r)){if(/journal peer review|journal of|international journal|^intelligent data analysis/.test(s))return 'journal';return 'conference'}return 'other'}
document.querySelectorAll('.filter-area').forEach(function(area){
var entries=Array.from(area.querySelectorAll('[data-entry]')),search=area.querySelector('[data-search]'),filters=Array.from(area.querySelectorAll('[data-filter]')),count=area.querySelector('[data-count]'),empty=area.querySelector('[data-empty]'),more=area.querySelector('[data-more]'),limit=more?24:Infinity,topic='',group='';
if(!search)return;
var filterPanel=area.querySelector('[data-filter-panel]'),toggle=area.querySelector('[data-filter-toggle]'),done=area.querySelector('[data-filter-done]'),quickClear=area.querySelector('[data-filter-quick-clear]'),activeList=area.querySelector('[data-filter-active]'),filterLabel=area.querySelector('[data-filter-label]');
function setFilterOpen(open,focus){if(!toggle||!filterPanel)return;filterPanel.hidden=!open;toggle.setAttribute('aria-expanded',String(open));if(focus){if(open)search.focus();else toggle.focus()}}
if(toggle&&filterPanel){toggle.hidden=false;if(done)done.hidden=false;setFilterOpen(false,false);toggle.addEventListener('click',function(){setFilterOpen(filterPanel.hidden,false)});if(done)done.addEventListener('click',function(){setFilterOpen(false,true)});filterPanel.addEventListener('keydown',function(e){if(e.key==='Escape'){e.preventDefault();setFilterOpen(false,true)}})}
function openFromHash(){if(filterPanel&&location.hash==='#'+filterPanel.id){setFilterOpen(true,false);search.focus({preventScroll:true})}}
window.addEventListener('hashchange',openFromHash);
var explorer=Array.from(document.querySelectorAll('[data-explorer]')).find(function(e){return e.dataset.target===area.id}),kind=explorer?explorer.dataset.explorer:'';
var panel=explorer&&explorer.closest('.explore-panel'),topicButtons=panel?Array.from(panel.querySelectorAll('[data-topic]')):[],summary=panel&&panel.querySelector('[data-topic-summary]'),serviceButtons=Array.from(area.querySelectorAll('[data-service-group]'));
filters.forEach(function(select){var key=select.dataset.filter,values=Array.from(new Set(entries.map(function(e){return e.dataset[key]}).filter(Boolean)));values.sort(function(a,b){return key==='year'?b.localeCompare(a):a.localeCompare(b)});values.forEach(function(v){var opt=document.createElement('option');opt.value=v;opt.textContent=v.replace(/_/g,' ');select.appendChild(opt)})});
var publicationOverview=area.querySelector('.publication-overview, .certification-overview'),publicationSelect=area.querySelector('[data-filter="subtype"]'),publicationButtons=publicationOverview?Array.from(publicationOverview.querySelectorAll('[data-publication-type], [data-certification-type]')):[];
function typeFilterValue(button){return button.hasAttribute('data-certification-type')?button.dataset.certificationType:button.dataset.publicationType}
var scholarOnly=entries.filter(function(e){return e.hasAttribute('data-scholar-only')}),researchProvider='scholar';
if(scholarOnly.length){try{var savedProvider=localStorage.getItem('portfolio-research-provider');if(['scholar','openalex','semantic'].indexOf(savedProvider)!==-1)researchProvider=savedProvider}catch(e){}}
function providerAvailable(e){return !e.hasAttribute('data-scholar-only')||researchProvider==='scholar'}
function syncScholarFilters(){
 if(!scholarOnly.length||!publicationSelect)return;
 var show=researchProvider==='scholar',otherButton=area.querySelector('[data-scholar-only-filter]'),otherOption=Array.from(publicationSelect.options).find(function(o){return o.value==='Other'}),allButton=publicationButtons.find(function(b){return !typeFilterValue(b)});
 if(!show&&publicationSelect.value==='Other')publicationSelect.value='';
 if(otherButton)otherButton.hidden=!show;
 if(otherOption){otherOption.hidden=!show;otherOption.disabled=!show}
 if(allButton){allButton.querySelector('strong').textContent=entries.filter(providerAvailable).length;allButton.querySelector('span').textContent=show?'All entries':'All publications'}
}
if(scholarOnly.length){
 area.addEventListener('research-provider-change',function(event){
  researchProvider=event.detail.provider;var results=area.querySelector('#publication-results');
  scholarOnly.forEach(function(e){if(providerAvailable(e)){if(e.parentNode!==results)results.appendChild(e)}else{e.hidden=true;e.remove()}});
  syncScholarFilters();resetLimit();
 });
 syncScholarFilters();
}
if(publicationOverview&&publicationSelect){publicationOverview.hidden=false;publicationButtons.forEach(function(b){b.addEventListener('click',function(){publicationSelect.value=typeFilterValue(b);resetLimit()})})}
var serviceList=area.querySelector('[data-service-list]'),groups=[];
if(serviceList){var labels={journal:'Journal peer reviewing',committee:'Program committee memberships',conference:'Conference & workshop reviewing',other:'Other academic service'};Object.keys(labels).forEach(function(key){var subset=entries.filter(function(e){return category(e)===key});if(!subset.length)return;var section=document.createElement('section');section.className='service-group stack';section.dataset.serviceCategory=key;var heading=document.createElement('h3');heading.className='service-group-title';heading.textContent=labels[key];section.appendChild(heading);subset.forEach(function(e){var badge=e.querySelector('.kind');if(badge){if(key==='journal'){badge.classList.add('kind-journal-review');badge.textContent=e.dataset.role==='Reviewing Editor'?'Reviewing Editor':'Journal reviewer'}else if(key==='committee'){badge.classList.add('kind-tpc-member');badge.textContent='TPC member'}else if(key==='conference'){badge.classList.add('kind-conference-review');badge.textContent='Conference reviewer'}}section.appendChild(e)});serviceList.appendChild(section);groups.push({section:section,entries:subset})})}
topicButtons.forEach(function(b){var key=b.dataset.topic,n=entries.filter(function(e){return matchesTopic(e,kind,key)}).length,slot=b.querySelector('[data-topic-count]');if(slot)slot.textContent=n+' '+(kind==='research'?(n===1?'work':'works'):(n===1?'article':'articles'));b.setAttribute('aria-pressed',String(!key));b.addEventListener('click',function(){topic=key;resetLimit();})});
serviceButtons.forEach(function(b){var key=b.dataset.serviceGroup,slot=b.querySelector('[data-service-count]');if(slot)slot.textContent=entries.filter(function(e){return !key||category(e)===key}).length;b.addEventListener('click',function(){group=key;resetLimit()})});
function render(){if(publicationSelect)publicationButtons.forEach(function(b){b.setAttribute('aria-pressed',String(typeFilterValue(b)===publicationSelect.value))});var q=search.value.trim().toLowerCase().split(/\s+/).filter(Boolean),matches=0;
entries.forEach(function(e){var text=(e.textContent+' '+(e.dataset.tags||'')).toLowerCase(),ok=providerAvailable(e)&&q.every(function(word){return text.indexOf(word)!==-1})&&filters.every(function(f){return !f.value||e.dataset[f.dataset.filter]===f.value})&&matchesTopic(e,kind,topic)&&(!group||category(e)===group);if(ok)matches++;e.hidden=!ok||matches>limit});
groups.forEach(function(g){g.section.hidden=g.entries.every(function(e){return e.hidden})});topicButtons.forEach(function(b){b.setAttribute('aria-pressed',String(b.dataset.topic===topic))});serviceButtons.forEach(function(b){b.setAttribute('aria-pressed',String(b.dataset.serviceGroup===group))});if(summary){var active=topicButtons.find(function(b){return b.dataset.topic===topic});summary.textContent=topic&&active?'Showing '+active.querySelector('strong').textContent+' · '+matches+' matching entries.':(kind==='research'?'Select a theme to filter the publications below.':'Choose a path to explore its articles.')}
if(count){var activeTopic=topicButtons.find(function(b){return b.dataset.topic===topic});count.textContent=matches+' '+(matches===1?'entry':'entries')+(matches>limit?' · showing '+limit:'')+(topic&&activeTopic?' · '+activeTopic.querySelector('strong').textContent:'')}if(toggle){var active=[],redundantCategoryChips=[];if(search.value.trim())active.push('Search: '+search.value.trim());filters.forEach(function(f){if(f.value){var label=f.closest('label'),name=label&&label.firstChild?label.firstChild.textContent.trim():f.dataset.filter;var labelText=name+': '+f.options[f.selectedIndex].textContent;active.push(labelText);if(f===publicationSelect&&publicationButtons.some(function(b){return typeFilterValue(b)===f.value}))redundantCategoryChips.push(labelText)}});var topicButton=topicButtons.find(function(b){return b.dataset.topic===topic});if(topic&&topicButton)active.push(topicButton.querySelector('strong').textContent);var groupButton=serviceButtons.find(function(b){return b.dataset.serviceGroup===group});if(group&&groupButton){var groupLabel=groupButton.querySelector('span').textContent;active.push(groupLabel);redundantCategoryChips.push(groupLabel)}filterLabel.textContent='Filters'+(active.length?' ('+active.length+')':'');toggle.classList.toggle('is-active',active.length>0);if(quickClear)quickClear.hidden=!active.length;if(activeList){activeList.replaceChildren();active.filter(function(value){return redundantCategoryChips.indexOf(value)===-1}).forEach(function(value){var chip=document.createElement('span');chip.textContent=value;activeList.appendChild(chip)});activeList.hidden=!activeList.children.length}}if(empty)empty.hidden=matches!==0;if(more)more.hidden=matches<=limit}
function resetLimit(){limit=more?24:Infinity;render()}
search.addEventListener('input',resetLimit);filters.forEach(function(f){f.addEventListener('change',resetLimit)});var clear=area.querySelector('[data-clear]');function clearFilters(){search.value='';filters.forEach(function(f){f.value=''});topic='';group='';resetLimit()}if(clear)clear.addEventListener('click',function(){clearFilters();search.focus()});if(quickClear)quickClear.addEventListener('click',function(){clearFilters();if(toggle)toggle.focus()});if(more)more.addEventListener('click',function(){limit+=24;render()});render();openFromHash()});
document.querySelectorAll('[data-related]').forEach(function(section){var keys=Object.keys(topics.research).filter(function(k){return k!=='quality'&&topics.research[k].test(section.dataset.currentTitle+' '+section.dataset.currentTags)});var candidates=Array.from(section.querySelectorAll('[data-related-paper]')).map(function(e){return {e:e,score:keys.filter(function(k){return topics.research[k].test(e.dataset.title+' '+e.dataset.tags)}).length}}).filter(function(x){return x.score>0}).sort(function(a,b){return b.score-a.score}).slice(0,3);candidates.forEach(function(x){x.e.hidden=false});section.hidden=!candidates.length});
var dialog=null,previous=null;
function showCertificate(a){if(!('HTMLDialogElement' in window))return false;if(!dialog){dialog=document.createElement('dialog');dialog.className='certificate-dialog';dialog.setAttribute('aria-label','Certificate preview');dialog.innerHTML='<div class="certificate-toolbar"><strong></strong><a class="button" target="_blank" rel="noopener">Open full image ↗</a><button class="button" type="button" aria-label="Close certificate">Close ×</button></div><img alt="Certificate">';document.body.appendChild(dialog);dialog.querySelector('button').addEventListener('click',function(){dialog.close()});dialog.addEventListener('click',function(e){if(e.target===dialog)dialog.close()});dialog.addEventListener('close',function(){dialog.querySelector('img').removeAttribute('src');if(previous)previous.focus()})}if(typeof dialog.showModal!=='function')return false;previous=a;var kind=a.dataset.previewType||'Certificate';dialog.setAttribute('aria-label',kind+' preview');dialog.querySelector('button').setAttribute('aria-label','Close '+kind.toLowerCase());dialog.querySelector('strong').textContent=a.dataset.certificateTitle||kind;dialog.querySelector('img').src=a.href;dialog.querySelector('img').alt=a.dataset.certificateTitle||kind;dialog.querySelector('a').href=a.href;dialog.showModal();return true}
document.addEventListener('click',function(e){var cert=e.target.closest('[data-certificate]');if(cert&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey&&!e.altKey&&showCertificate(cert)){e.preventDefault();return}var button=e.target.closest('[data-copy]');if(!button)return;var label=button.dataset.copyLabel||'Copy DOI';function done(){button.textContent='Copied';setTimeout(function(){button.textContent=label},1500)}if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(button.dataset.copy).then(done,function(){window.prompt(label,button.dataset.copy)})}else{window.prompt(label,button.dataset.copy)}});
if(location.hash==='#search'){var s=document.querySelector('[data-search]');if(s)s.focus()}
})();
// Close dropdowns on outside interaction or Escape and keep legacy section URLs working.
(function(){var menus=Array.from(document.querySelectorAll(".nav-dropdown"));function position(menu){var panel=menu.querySelector(".nav-dropdown-menu");panel.style.removeProperty("--nav-offset");if(!menu.open)return;var r=panel.getBoundingClientRect(),w=document.documentElement.clientWidth,dx=r.right>w-8?w-8-r.right:0;if(r.left+dx<8)dx=8-r.left;if(dx)panel.style.setProperty("--nav-offset",dx+"px")}menus.forEach(function(menu){document.addEventListener("click",function(e){if(!menu.contains(e.target))menu.open=false});menu.addEventListener("toggle",function(){if(menu.open){menus.forEach(function(other){if(other!==menu)other.open=false});position(menu)}});menu.addEventListener("keydown",function(e){if(e.key==="Escape"&&menu.open){menu.open=false;menu.querySelector("summary").focus()}})});window.addEventListener("resize",function(){menus.forEach(position)});function redirectLegacy(){var id=location.hash.slice(1);if(!id)return;var link=document.getElementById(id);if(link&&link.matches("a[data-legacy-section],a#academic-service"))location.replace(link.href)}redirectLegacy();window.addEventListener("hashchange",redirectLegacy)})();

/* Independent endorsement disclosures; without JavaScript all cards remain readable. */
(function(){
  document.querySelectorAll('[data-endorsement-toggle]').forEach(function(button){
    var grid=document.getElementById(button.getAttribute('aria-controls'));
    if(!grid)return;
    var extra=grid.children.length-2;
    if(extra<1)return;
    function render(expanded){
      grid.dataset.expanded=String(expanded);
      button.setAttribute('aria-expanded',String(expanded));
      button.querySelector('span').textContent=expanded?'Show less':'Show '+extra+' more '+button.dataset.label;
    }
    render(false);button.hidden=false;
    button.addEventListener('click',function(){render(button.getAttribute('aria-expanded')!=='true')});
  });
})();
/* Use Stack Exchange's own live flair themes, synchronized with the site toggle. */
(function(){
  var root=document.documentElement,images=document.querySelectorAll('[data-stack-flair-image]');
  if(!images.length)return;
  function syncFlairTheme(){
    var url='https://stackexchange.com/users/flair/9455902.png?theme='+(root.dataset.theme==='dark'?'dark':'clean');
    images.forEach(function(image){if(image.getAttribute('src')!==url)image.setAttribute('src',url)});
  }
  syncFlairTheme();
  new MutationObserver(syncFlairTheme).observe(root,{attributes:true,attributeFilter:['data-theme']});
})();
/* Load the last verified network snapshot; fall back to the official flair. */
(function(){
  var flairs=document.querySelectorAll('[data-stack-flair]');
  if(!flairs.length)return;
  var fields=['reputation','gold','silver','bronze'],key='portfolio-stack-flair-v2';
  function valid(data){return data&&fields.every(function(k){return Number.isSafeInteger(data[k])&&data[k]>=0})&&data.reputation>0}
  function show(data){
    if(!valid(data))return false;
    flairs.forEach(function(flair){
      fields.forEach(function(k){var node=flair.querySelector('[data-stack-'+k+']');node.textContent=data[k].toLocaleString('en-US');if(k!=='reputation')node.setAttribute('aria-label',data[k]+' '+k+' badges')});
      if(typeof data.display_name==='string'&&data.display_name.trim())flair.querySelector('[data-stack-name]').textContent=data.display_name;
      if(typeof data.profile_image==='string'&&/^https:\/\//i.test(data.profile_image)){
        var avatar=flair.querySelector('[data-stack-avatar]'),fallback=avatar.getAttribute('src');
        if(fallback!==data.profile_image){avatar.addEventListener('error',function(){avatar.src=fallback},{once:true});avatar.src=data.profile_image}
      }
      flair.setAttribute('aria-label','Stack Exchange network profile: '+data.reputation+' reputation, '+data.gold+' gold, '+data.silver+' silver, '+data.bronze+' bronze badges');
      flair.querySelector('.stack-flair-custom').hidden=false;
      flair.querySelector('.stack-flair-image').hidden=true;
    });return true;
  }
  try{var cached=JSON.parse(localStorage.getItem(key));if(cached&&show(cached.data)&&Date.now()-cached.time<86400000)return}catch(e){}
  fetch('https://raw.githubusercontent.com/HadiFadl/hadifadl.github.io/master/assets/data/stackexchange-flair.json',{credentials:'omit'}).then(function(response){if(!response.ok)throw Error('Snapshot unavailable');return response.json()}).then(function(data){if(show(data)){try{localStorage.setItem(key,JSON.stringify({time:Date.now(),data:data}))}catch(e){}}}).catch(function(){/* Keep last valid snapshot or official image. */});
})();

/* Workshop category filters share the certification card design without affecting course providers. */
(function(){
  document.querySelectorAll('.workshop-overview').forEach(function(overview){
    var results=document.getElementById('workshop-results');
    if(!results)return;
    var entries=Array.from(results.querySelectorAll('[data-workshop-type]'));
    var buttons=Array.from(overview.querySelectorAll('[data-workshop-filter]'));
    var empty=overview.parentElement.querySelector('[data-workshop-empty]');
    function select(type){
      var count=0;
      entries.forEach(function(entry){
        var matches=!type||entry.dataset.workshopType===type;
        entry.hidden=!matches;
        if(matches)count++;
      });
      buttons.forEach(function(button){button.setAttribute('aria-pressed',String(button.dataset.workshopFilter===type));});
      if(empty)empty.hidden=count!==0;
    }
    buttons.forEach(function(button){button.addEventListener('click',function(){select(button.dataset.workshopFilter);});});
    select('');
    overview.hidden=false;
  });
})();
