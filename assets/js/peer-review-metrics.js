(function(){
  'use strict';
  document.querySelectorAll('[data-peer-review-metrics]').forEach(function(section){
    var count=section.querySelector('[data-orcid-count]'),status=section.querySelector('[data-orcid-status]');
    var id=section.dataset.orcidId,key='portfolio-orcid-peer-reviews-'+id+'-v1',latest=Date.parse(section.dataset.orcidInitialUpdated)||0;
    function accept(data){
      if(!data||data.orcid_id!==id||data.source!=='orcid-api'||!Number.isSafeInteger(data.count)||data.count<0||typeof data.updated_at!=='string')return;
      var timestamp=Date.parse(data.updated_at);
      if(!Number.isFinite(timestamp)||timestamp<=latest)return;
      latest=timestamp;
      count.textContent=data.count.toLocaleString('en-US');
      status.textContent='API updated '+new Date(timestamp).toISOString().slice(0,16).replace('T',' ')+' (UTC)';
      try{localStorage.setItem(key,JSON.stringify(data));}catch(e){}
    }
    try{accept(JSON.parse(localStorage.getItem(key)));}catch(e){}
    function load(url){
      return fetch(url,{credentials:'omit',cache:'no-cache'}).then(function(response){
        if(!response.ok)throw Error('Snapshot unavailable');
        return response.json();
      }).then(accept).catch(function(){});
    }
    // Raw snapshot also works when a bot commit does not trigger a Pages rebuild.
    load(section.dataset.snapshot);
    load('https://raw.githubusercontent.com/HadiFadl/hadifadl.github.io/master/assets/data/orcid-peer-reviews.json');
  });
}());
