/* Only requested media and player libraries are loaded. */
(function(){
  'use strict';
  if(!window.HTMLDialogElement || typeof HTMLDialogElement.prototype.showModal!=='function')return;
  var dialog,stage,title,subtitle,download,status,previous,player,pdfTask,pdfRender,videoLib,pdfLib,session=0;
  var videoBase='https://vjs.zencdn.net/8.24.2/';
  var pdfBase='https://cdnjs.cloudflare.com/ajax/libs/pdf.js/4.10.38/';
  function loadVideo(){
    if(window.videojs)return Promise.resolve(window.videojs);
    if(!videoLib)videoLib=new Promise(function(resolve,reject){
      var css=document.createElement('link');css.rel='stylesheet';css.href=videoBase+'video-js.css';document.head.appendChild(css);
      var script=document.createElement('script');script.src=videoBase+'video.min.js';script.onload=function(){if(window.videojs)resolve(window.videojs);else reject(new Error('Player unavailable'));};script.onerror=reject;document.head.appendChild(script);
    }).catch(function(error){videoLib=null;throw error;});
    return videoLib;
  }
  function loadPDF(){
    if(!pdfLib)pdfLib=import(pdfBase+'pdf.min.mjs').then(function(lib){lib.GlobalWorkerOptions.workerSrc=pdfBase+'pdf.worker.min.mjs';return lib;}).catch(function(error){pdfLib=null;throw error;});
    return pdfLib;
  }
  function cleanup(){
    session++;
    if(player){player.dispose();player=null;}
    if(pdfRender){pdfRender.cancel();pdfRender=null;}
    if(pdfTask){pdfTask.destroy().catch(function(){});pdfTask=null;}
    stage.querySelectorAll('video').forEach(function(v){v.pause();v.removeAttribute('src');v.load();});
    stage.textContent='';
  }
  function setup(){
    dialog=document.createElement('dialog');
    dialog.className='certificate-dialog conference-media-dialog';
    dialog.setAttribute('aria-labelledby','conference-media-title');
    dialog.innerHTML='<div class="certificate-toolbar"><div class="media-heading"><strong id="conference-media-title"></strong><small></small></div><a class="button" download>Download</a><button class="button" type="button" aria-label="Close media viewer">Close ×</button></div><div class="conference-media-stage"></div><p class="conference-media-status" role="status" hidden></p>';
    document.body.appendChild(dialog);
    stage=dialog.querySelector('.conference-media-stage');title=dialog.querySelector('strong');subtitle=dialog.querySelector('small');download=dialog.querySelector('a');status=dialog.querySelector('[role=status]');
    dialog.querySelector('button').addEventListener('click',function(){dialog.close();});
    dialog.addEventListener('click',function(e){if(e.target===dialog)dialog.close();});
    dialog.addEventListener('close',function(){cleanup();if(previous)previous.focus();});
  }
  function message(s){status.textContent=s||'';status.hidden=!s;}
  function video(url,id){
    var el=document.createElement('video');el.controls=true;el.playsInline=true;el.preload='none';el.src=url;el.setAttribute('aria-label',title.textContent);stage.appendChild(el);
    message('Loading video player…');
    loadVideo().then(function(lib){
      if(id!==session)return;
      el.className='video-js vjs-big-play-centered';player=lib(el,{controls:true,autoplay:false,preload:'none',fluid:true,playbackRates:[0.5,0.75,1,1.25,1.5,2]});
      player.on('error',function(){if(id===session)message('The recording could not be played. Try the download link.');});message('');
    }).catch(function(){if(id===session){el.className='';message('Enhanced player unavailable; browser playback is available.');}});
    el.addEventListener('error',function(){if(id===session)message('The recording could not be played. Try the download link.');});
  }
  async function slides(url,id){
    message('Loading slides…');
    try{
      var lib=await loadPDF();if(id!==session)return;
      pdfTask=lib.getDocument({url:url,isEvalSupported:false});var doc=await pdfTask.promise;if(id!==session)return;
      stage.innerHTML='<div class="conference-pdf-controls"><button class="button" type="button" data-prev aria-label="Previous slide">←</button><span class="conference-pdf-page" aria-live="polite"></span><button class="button" type="button" data-next aria-label="Next slide">→</button><button class="button" type="button" data-minus aria-label="Zoom out">−</button><button class="button" type="button" data-plus aria-label="Zoom in">+</button><button class="button" type="button" data-fit>Fit</button></div><div class="conference-pdf-viewport"><canvas role="img" aria-label="Presentation slide"></canvas></div>';
      var viewport=stage.querySelector('.conference-pdf-viewport'),canvas=stage.querySelector('canvas'),counter=stage.querySelector('.conference-pdf-page'),prev=stage.querySelector('[data-prev]'),next=stage.querySelector('[data-next]'),n=1,zoom=1,busy=false;
      async function render(){
        if(busy||id!==session)return;busy=true;prev.disabled=next.disabled=true;message('');
        try{
          var page=await doc.getPage(n);if(id!==session)return;
          var original=page.getViewport({scale:1}),fit=Math.min(Math.max(100,viewport.clientWidth-16)/original.width,Math.max(100,window.innerHeight*.60)/original.height),view=page.getViewport({scale:fit*zoom}),ratio=Math.min(window.devicePixelRatio||1,2);
          canvas.width=Math.ceil(view.width*ratio);canvas.height=Math.ceil(view.height*ratio);canvas.style.width=view.width+'px';canvas.style.height=view.height+'px';
          canvas.setAttribute('aria-label','Slide '+n+' of '+doc.numPages);counter.textContent=n+' / '+doc.numPages;
          pdfRender=page.render({canvasContext:canvas.getContext('2d'),viewport:view,transform:ratio===1?null:[ratio,0,0,ratio,0,0]});await pdfRender.promise;
        }catch(e){if(id===session)message('Unable to render this slide. You can download the PDF.');}
        finally{if(id===session){pdfRender=null;busy=false;prev.disabled=n===1;next.disabled=n===doc.numPages;}}
      }
      prev.onclick=function(){if(!busy&&n>1){n--;render();}};next.onclick=function(){if(!busy&&n<doc.numPages){n++;render();}};
      stage.querySelector('[data-minus]').onclick=function(){if(!busy){zoom=Math.max(.5,zoom-.25);render();}};
      stage.querySelector('[data-plus]').onclick=function(){if(!busy){zoom=Math.min(3,zoom+.25);render();}};
      stage.querySelector('[data-fit]').onclick=function(){if(!busy){zoom=1;render();}};
      await render();
    }catch(e){if(id===session)message('The slide viewer is unavailable. Use Download to open the PDF.');}
  }
  document.addEventListener('click',function(e){
    var a=e.target.closest('[data-conference-media]');if(!a||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||e.button!==0)return;
    if(!dialog)setup();if(dialog.open)return;
    e.preventDefault();previous=a;title.textContent=a.dataset.mediaTitle;subtitle.textContent=a.dataset.mediaConference;download.href=a.href;download.textContent=a.dataset.conferenceMedia==='video'?'Download video':'Download PDF';
    message('');dialog.showModal();var id=++session;
    if(a.dataset.conferenceMedia==='video')video(a.href,id);else slides(a.href,id);
  });
})();