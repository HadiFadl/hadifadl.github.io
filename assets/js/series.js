(function(){
  'use strict';
  const root=document.querySelector('.series-library');
  if(!root)return;
  const catalog=root.querySelector('#series-catalog');
  const reader=root.querySelector('#series-reader');
  const results=root.querySelector('#series-results');
  const search=root.querySelector('#series-search');
  const controls=root.querySelector('[data-series-controls]');
  const clear=root.querySelector('[data-series-clear]');
  const status=root.querySelector('[data-series-status]');
  const empty=root.querySelector('[data-series-empty]');
  const topicButtons=Array.from(root.querySelectorAll('[data-series-topic]'));
  const viewButtons=Array.from(root.querySelectorAll('[data-series-view]'));
  const details=new Map(Array.from(reader.querySelectorAll('[data-series-reading]')).map(panel=>[panel.dataset.seriesReading,panel]));
  const normalize=value=>String(value||'').normalize('NFKC').toLowerCase();
  const topicLabels=new Map(topicButtons.map(button=>[button.dataset.seriesTopic,button.textContent.trim()]));
  const entries=Array.from(results.querySelectorAll('[data-series-card]')).map(card=>{
    const id=card.dataset.seriesCard;
    const panel=details.get(id);
    if(!panel)return null;
    const topics=(card.dataset.topics||'').split(/\s+/).filter(Boolean);
    const tags=Array.from(card.querySelectorAll('.series-tags span')).map(tag=>tag.textContent).join(' ');
    const articles=Array.from(panel.querySelectorAll('[data-series-article]')).map(row=>{
      const title=row.querySelector('[data-article-title]');
      return {row,title,text:title.textContent.trim(),key:normalize(title.textContent),url:row.querySelector('a').getAttribute('href')};
    });
    return {id,card,panel,topics,articles,preview:card.querySelector('[data-series-matches]'),
      base:normalize([card.dataset.searchText,tags,...topics.map(topic=>topicLabels.get(topic)||topic)].join(' ')),matches:[]};
  }).filter(Boolean);
  if(!entries.length)return;
  let topic='all',view='grid',active=null,lastOpened=null;
  try{if(localStorage.getItem('portfolio-series-view')==='list')view='list';}catch(e){}
  const terms=()=>normalize(search.value).trim().split(/\s+/).filter(Boolean);
  const plural=(number,singular,pluralForm)=>number===1?singular:(pluralForm||singular+'s');

  function highlight(element,text,words){
    element.textContent='';
    if(!words.length){element.textContent=text;return;}
    const pattern=Array.from(new Set(words)).sort((a,b)=>b.length-a.length)
      .map(word=>word.replace(/[.*+?^$\x7b\x7d()|[\]\\]/g,'\\$&')).join('|');
    const regex=new RegExp(pattern,'gi');
    let position=0;
    for(const match of text.matchAll(regex)){
      element.append(document.createTextNode(text.slice(position,match.index)));
      const mark=document.createElement('mark');
      mark.textContent=match[0];
      element.append(mark);
      position=match.index+match[0].length;
    }
    element.append(document.createTextNode(text.slice(position)));
  }

  function renderPreview(entry,words){
    const preview=entry.preview;
    preview.replaceChildren();
    preview.hidden=entry.matches.length===0;
    if(preview.hidden)return;
    const count=document.createElement('strong');
    count.textContent=entry.matches.length+' matching '+plural(entry.matches.length,'article title');
    const list=document.createElement('ul');
    entry.matches.slice(0,2).forEach(article=>{
      const item=document.createElement('li');
      const link=document.createElement('a');
      link.href=article.url;
      highlight(link,article.text,words);
      item.append(link);
      list.append(item);
    });
    preview.append(count,list);
  }

  function filter(){
    const words=terms();
    let shown=0,matches=0;
    entries.forEach(entry=>{
      const metadataMatch=words.every(word=>entry.base.includes(word));
      entry.matches=words.length?entry.articles.filter(article=>
        words.every(word=>entry.base.includes(word)||article.key.includes(word)) &&
        words.some(word=>article.key.includes(word))):[];
      const visible=(topic==='all'||entry.topics.includes(topic))&&(metadataMatch||entry.matches.length>0);
      entry.card.hidden=!visible;
      if(visible){
        shown++;
        matches+=entry.matches.length;
        renderPreview(entry,words);
      }else{
        entry.preview.hidden=true;
        entry.preview.replaceChildren();
      }
    });
    clear.hidden=!search.value;
    empty.hidden=shown!==0;
    status.textContent='Showing '+shown+' of '+entries.length+' series'+
      (words.length&&matches?' · '+matches+' matching '+plural(matches,'article title'):'');
  }

  function setTopic(value){
    topic=value;
    topicButtons.forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.seriesTopic===value)));
    filter();
  }

  function setView(value){
    view=value==='list'?'list':'grid';
    results.classList.toggle('is-grid',view==='grid');
    results.classList.toggle('is-list',view==='list');
    viewButtons.forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.seriesView===view)));
    try{localStorage.setItem('portfolio-series-view',view);}catch(e){}
  }

  function paintReader(entry){
    const words=terms();
    const matched=new Set(entry.matches);
    const note=entry.panel.querySelector('[data-reading-match]');
    note.hidden=matched.size===0;
    note.textContent=matched.size?matched.size+' '+plural(matched.size,'article matches','articles match')+' your search.':'';
    entry.articles.forEach(article=>{
      article.row.classList.toggle('is-match',matched.has(article));
      highlight(article.title,article.text,matched.has(article)?words:[]);
    });
  }

  function route(focus,force){
    const hash=location.hash.slice(1);
    const next=entries.find(entry=>'series-'+entry.id===hash)||null;
    if(!force&&active===next)return;
    const previous=active;
    active=next;
    catalog.hidden=!!next;
    reader.hidden=!next;
    entries.forEach(entry=>{entry.panel.hidden=entry!==next;});
    if(next)paintReader(next);
    if(next||hash==='published-series'||(previous&&!hash)){
      requestAnimationFrame(()=>{
        const target=next?next.panel:root;
        if(next!==active)return;
        if(focus){
          const focusTarget=next?next.panel.querySelector('h2'):
            (lastOpened&&!lastOpened.card.hidden?lastOpened.card.querySelector('[data-series-open]'):search);
          if(focusTarget)focusTarget.focus({preventScroll:true});
        }
        try{target.scrollIntoView({block:'start',behavior:'instant'});}catch(e){target.scrollIntoView({block:'start'});}
      });
    }
  }

  topicButtons.forEach(button=>button.addEventListener('click',()=>setTopic(button.dataset.seriesTopic)));
  viewButtons.forEach(button=>button.addEventListener('click',()=>setView(button.dataset.seriesView)));
  search.addEventListener('input',filter);
  clear.addEventListener('click',()=>{search.value='';filter();search.focus();});
  root.querySelector('[data-series-reset]').addEventListener('click',()=>{search.value='';setTopic('all');search.focus();});
  root.addEventListener('click',event=>{
    const link=event.target.closest('a[data-series-open],a[data-series-back]');
    if(!link||event.button!==0||event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return;
    if(link.hasAttribute('data-series-open')&&!active)lastOpened=entries.find(entry=>entry.id===link.dataset.seriesOpen)||null;
    // Native anchors maintain history and work without JavaScript as well.
    if(link.hash===location.hash){event.preventDefault();route(true,true);}
  });
  window.addEventListener('hashchange',()=>route(true,false));
  setView(view);
  setTopic(topic);
  controls.hidden=false;
  route(false,true);
})();
