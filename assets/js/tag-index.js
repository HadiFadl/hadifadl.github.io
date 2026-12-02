(function(){
'use strict';
var root=document.querySelector('[data-tag-index]');
if(!root)return;
var links=Array.from(root.querySelectorAll('[data-tag-link]'));
var groups=Array.from(root.querySelectorAll('[data-tag-group]'));
var search=root.querySelector('#tag-search'),clear=root.querySelector('[data-tag-clear]');
var count=root.querySelector('[data-tag-count]'),empty=root.querySelector('[data-tag-empty]');
var summary=root.querySelector('[data-tag-summary]'),more=root.querySelector('[data-tag-more]');
var controls=root.querySelector('[data-tag-controls]'),limit=6,selected='';
var aliases={};
try{aliases=JSON.parse(root.parentNode.querySelector('[data-tag-aliases]').textContent)}catch(e){}
var aliasKeys=new Map(Object.entries(aliases).map(function(pair){return [pair[0].trim().toLowerCase(),pair[1]]}));
function normalized(value){return (value||'').trim().toLowerCase()}
function currentTag(){
  var hash=location.hash.slice(1);
  try{hash=decodeURIComponent(hash)}catch(e){}
  var canonical=Object.prototype.hasOwnProperty.call(aliases,hash)?aliases[hash]:(aliasKeys.get(normalized(hash))||hash);
  var match=groups.find(function(group){return normalized(group.dataset.tagName)===normalized(canonical)});
  return match?match.dataset.tagName:'';
}
function matches(name){return normalized(search.value).split(/\s+/).filter(Boolean).every(function(word){return normalized(name).indexOf(word)!==-1||Array.from(aliasKeys).some(function(pair){return pair[1]===name&&pair[0].indexOf(word)!==-1})})}
function render(){
  var matching=groups.filter(function(group){return matches(group.dataset.tagName)});
  links.forEach(function(link){
    var name=link.dataset.tagName,active=name===selected;
    link.hidden=!matches(name);
    if(active)link.setAttribute('aria-current','true');else link.removeAttribute('aria-current');
  });
  var visible=selected?groups.filter(function(group){return group.dataset.tagName===selected}):matching.slice(0,limit);
  groups.forEach(function(group){group.hidden=visible.indexOf(group)===-1});
  count.textContent=matching.length+' of '+groups.length+' tags';
  empty.hidden=matching.length!==0;
  more.hidden=!!selected||matching.length<=limit;
  if(selected){
    var group=visible[0],n=group?group.querySelectorAll('[data-entry]').length:0;
    summary.textContent=n+' '+(n===1?'entry':'entries')+' tagged “'+selected+'”.';
  }else{
    summary.textContent=matching.length?'Showing '+visible.length+' of '+matching.length+' tag groups. Select a tag to view its entries.':'No matching tag groups.';
  }
}
function removeTagHash(){
  if(currentTag()&&window.history&&history.replaceState)history.replaceState(null,'',location.pathname+location.search);
}
function reset(){
  selected='';search.value='';limit=6;removeTagHash();render();
}
function syncHash(scroll){
  selected=currentTag();
  if(selected){search.value='';limit=6;}
  else if(location.hash==='#tag-directory'){search.value='';limit=6;}
  render();
  if(scroll&&selected){var group=document.getElementById(selected);if(group)group.scrollIntoView();}
}
links.forEach(function(link){link.addEventListener('click',function(event){
  if(event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return;
  selected=link.dataset.tagName;search.value='';limit=6;render();
})});
search.addEventListener('input',function(){selected='';limit=6;removeTagHash();render()});
clear.addEventListener('click',function(){reset();search.focus()});
more.addEventListener('click',function(){limit+=6;render()});
root.querySelector('[data-tag-all]').addEventListener('click',function(event){
  if(event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return;
  reset();
});
window.addEventListener('hashchange',function(){syncHash(true)});
controls.hidden=false;syncHash(true);
})();
