import {pages} from './pages.js';
import {Paper,ease} from './paper.js';

const $ = id => document.getElementById(id);
const stage=$('stage'), book=$('book'), reader=$('reader'), page=$('page');
const wings=[$('before'),$('after')];
const strip=$('strip'), thumbs=$('thumbs');
const count=pages.length;
const coversOnly=count===2;
const turnButtons=[$('prev'),$('next')];
const canStep=(i,dir)=>!coversOnly || (i+dir>=0 && i+dir<count);
const loop=i=>(i+count)%count;
const clamp=(v,min,max)=>Math.min(max,Math.max(min,v));
const motion=window.matchMedia('(prefers-reduced-motion: reduce)');
const fold=new Paper($('curl'));
const travelTime=740, maxZoom=5;
const zoomLevels=[1,1.25,1.5,2,2.5,3,4,5];
const zoom={z:1,x:0,y:0};
const pointers=new Map();
const requested=new URLSearchParams(location.search).get('nota');
let index=Math.max(0,pages.findIndex(p=>p.slug===requested));
let art=$('art'), geom, turn=null, turnFrame=0, zoomFrame=0, painted=1;
let zoomTimer=0, noticeTimer=0;
let lastTap=null, tapTimer=0, drag=null, pinch=null, viewToken=0;

// Cada película conserva su propio búfer. Precargar la hoja vecina no
// interrumpe la que el lector está viendo ni inicia la reproducción.
let sheet=pages[0], film=null;
function prepareFilm(item){
  const clip=item.film;
  if(!clip || clip.video)return;
  const video=clip.video=$('film-template').content.firstElementChild.cloneNode();
  const {x,y,w,h}=clip.area;
  Object.assign(video.style,{left:x*100+'%',top:y*100+'%',width:w*100+'%',height:h*100+'%'});
  video.muted=true;
  video.defaultMuted=true;
  video.playsInline=true;
  book.insertBefore(video,$('curl'));
  // La reproducción no espera al dibujo vectorial. Mientras este llega
  // la vista previa contiene el mismo logo, texto y primer fotograma.
  function reveal(){
    if(video===film && !video.hidden && !video.paused && video.readyState>=2 &&
        (!clip.ink || clip.ink.naturalWidth))video.classList.add('playing');
  }
  video.addEventListener('playing',reveal);
  video.addEventListener('error',()=>video.classList.remove('playing'));
  video.src=clip.src;
  if(clip.overlay){
    const ink=clip.ink=new Image();
    ink.className='film-overlay';
    ink.alt='';ink.draggable=false;
    ink.onload=reveal;
    ink.src=clip.overlay;
    video.after(ink);
  }
}
// Reproductores externos. La portada de cada clip y el crédito forman parte
// del propio papel. El iframe sólo se carga al llegar a la nota.
const remoteBox=$('remoteBox'), sourceLink=$('sourceLink'), filmStage=$('filmStage');
let activeStream=null, youtubeApi=null;
function getPlayer(){
  if(window.YT?.Player)return Promise.resolve(window.YT);
  if(youtubeApi)return youtubeApi;
  youtubeApi=new Promise((ok,fail)=>{
    const tag=document.createElement('script');
    const timeout=setTimeout(()=>{tag.remove();fail(new Error('Tiempo de espera agotado'))},14000);
    window.onYouTubeIframeAPIReady=()=>{clearTimeout(timeout);ok(window.YT)};
    tag.onerror=()=>{clearTimeout(timeout);tag.remove();fail(new Error('Reproductor no disponible'))};
    tag.src='https://www.youtube.com/iframe_api';
    tag.async=true;
    document.head.appendChild(tag);
  }).catch(err=>{youtubeApi=null;throw err});
  return youtubeApi;
}
function positionRemote(){
  if(!geom||!activeStream)return;
  // Mantener 16:9 tanto en la hoja cerrada como al ampliar.
  const ratio=geom.w*painted*activeStream.clip.area.w/640;
  filmStage.style.transform='scale('+ratio+')';
}
function closePlayer(s){
  clearInterval(s.tick);
  clearTimeout(s.timer);
  if(s.player){
    try{s.player.destroy()}catch{}
    s.player=null;
  }
  filmStage.replaceChildren();
  remoteBox.classList.remove('playing');
}
function clearStream(){
  const previous=activeStream;
  activeStream=null;
  if(previous)closePlayer(previous);
  remoteBox.hidden=sourceLink.hidden=true;
  sourceLink.removeAttribute('href');
}
function startRemote(clip){
  const {area,title,id,credit,year}=clip;
  const s=activeStream={clip,player:null,tick:0,timer:0};
  Object.assign(remoteBox.style,{left:area.x*100+'%',top:area.y*100+'%',width:area.w*100+'%',height:area.h*100+'%'});
  Object.assign(sourceLink.style,{left:area.x*100+'%',top:area.y*100+'%',width:area.w*100+'%',height:(area.h+clip.linkHeight)*100+'%'});
  sourceLink.href='https://www.youtube.com/watch?v='+id+'&t='+clip.start+'s';
  sourceLink.title='Ver en YouTube · '+title+' · '+credit+' ('+year+')';
  sourceLink.setAttribute('aria-label',sourceLink.title);
  sourceLink.hidden=false;
  positionRemote();
  // El reproductor de YouTube requiere una página web con un origen válido.
  if(!/^https?:$/.test(location.protocol)||navigator.onLine===false)return;
  let disposed=false;
  const live=()=>activeStream===s&&!disposed;
  function fallback(){
    if(!live())return;
    disposed=true;closePlayer(s);remoteBox.hidden=true;
    sourceLink.style.top=area.y*100+'%';
    sourceLink.style.height=(area.h+clip.linkHeight)*100+'%';
  }
  getPlayer().then(YT=>{
    if(!live())return;
    const host=document.createElement('div');
    filmStage.replaceChildren(host);
    remoteBox.hidden=false;
    s.timer=setTimeout(fallback,18000);
    const from=clip.start,to=from+clip.duration;
    function silence(p){p.mute();p.setVolume(0)}
    function restart(p){silence(p);p.seekTo(from,true);p.playVideo()}
    // Silenciar antes de solicitar reproducción, también al repetir el tramo.
    s.player=new YT.Player(host,{
      width:640,height:360,videoId:id,host:'https://www.youtube-nocookie.com',
      playerVars:{origin:location.origin,controls:0,disablekb:1,fs:0,playsinline:1,rel:0,
        autoplay:0,mute:1,start:from,loop:1,playlist:id},
      events:{
        onReady({target:p}){
          if(!live())return;
          silence(p);
          // Un anuncio previo puede informar su propia duración.
          // Se mantiene el punto de entrada editorial del video seleccionado.
          remoteBox.classList.add('playing');
          sourceLink.style.top=(area.y+area.h)*100+'%';
          sourceLink.style.height=clip.linkHeight*100+'%';
          p.playVideo();
        },
        onStateChange({target:p,data}){
          if(!live())return;
          if(data===YT.PlayerState.ENDED)return restart(p);
          if(data!==YT.PlayerState.PLAYING)return;
          clearTimeout(s.timer);
          silence(p);
          if(s.tick)return;
          s.tick=setInterval(()=>{
            if(!live()||p.getPlayerState()!==YT.PlayerState.PLAYING)return;
            if(!p.isMuted())silence(p);
            const time=p.getCurrentTime();
            if(time>=to)p.seekTo(from,true);
          },220);
        },
        onError:fallback,onAutoplayBlocked:fallback
      }
    });
    const frame=s.player.getIframe();
    frame.title=title+' · '+credit;
    frame.setAttribute('referrerpolicy','strict-origin-when-cross-origin');
  }).catch(fallback);
}
function syncRemote(){
  const clip=(!turn&&!document.hidden&&!$('gallery').open&&!document.documentElement.classList.contains('intro'))?sheet.remote:null;
  if(clip&&activeStream?.clip===clip)return;
  if(activeStream)clearStream();
  if(clip)startRemote(clip);
}
window.addEventListener('online',()=>{clearStream();syncRemote()});
window.addEventListener('offline',()=>{clearStream();syncRemote()});
window.addEventListener('pagehide',clearStream);

function syncFilm(){
  syncRemote();
  const next=!document.hidden && !$("gallery").open && !document.documentElement.classList.contains('intro') ?
    sheet.film?.video : null;
  if(film && film!==next){
    film.pause();
    film.hidden=true;
    film.classList.remove('playing');
  }
  film=next;
  if(!film)return;
  film.hidden=false;
  if(film.paused && !film.error)film.play().catch(()=>{ /* Queda la lámina si el navegador bloquea el inicio automático. */ });
}
document.addEventListener('visibilitychange',syncFilm);

stage.addEventListener('pointerup',()=>{if(film?.paused)syncFilm()});
prepareFilm(pages[index]);

function tell(message){
  clearTimeout(noticeTimer);
  $('notice').textContent=message;
  $('notice').hidden=false;
  noticeTimer=setTimeout(()=>$('notice').hidden=true,3500);
}
function prepare(i){
  const p=pages[i];
  prepareFilm(p);
  if(p.bitmap)return p.bitmap;
  const img=new Image();
  img.decoding='async';img.draggable=false;
  img.src=p.preview;
  img.onerror=()=>{if(img.getAttribute('src')!==p.small)img.src=p.small};
  p.bitmap=img;
  return img;
}
function warm(i) {
  prepare(loop(i-1));prepare(loop(i+1));
  prepare(i);
}
// La lámina se muestra como una imagen. Para los lectores de pantalla se
// ofrece la misma entrevista en párrafos, siguiendo el orden de las columnas.
async function transcriptFor(item,token){
  const slot=$('transcript');
  slot.hidden=true;
  slot.replaceChildren();
  if(!item.transcript)return;
  try {
    if(!item.content){
      const response=await fetch(item.transcript);
      if(!response.ok)return;
      item.content=await response.json();
    }
    if(token!==viewToken)return;
    const {title,by,body}=item.content;
    function add(tag,content){
      const el=document.createElement(tag);
      el.textContent=content;
      slot.append(el);
    }
    add('h1',title);
    if(by)add('p',by);
    for(const {heading,text} of body) add(heading?'h2':'p',heading||text);
    slot.hidden=false;
  } catch { /* Si la versión de texto falla, la lámina sigue disponible. */ }
}
function setPage(i){
  const item=pages[i],token=++viewToken;
  let fullDetail=false;
  // El pliegue ya capturó el fotograma saliente. Iniciar el siguiente
  // ahora, mientras se levanta el papel, incluso si la imagen sigue cargando.
  prepareFilm(item);
  sheet=item;
  syncFilm();
  transcriptFor(item,token);
  const next=prepare(i);
  function show(img){
    if(fullDetail || token!==viewToken || (zoom.z>1 && item.sharp && art===item.sharp))return;
    if(img.getAttribute('src')===item.src)fullDetail=true;
    img.id='art';img.draggable=false;img.alt=item.alt+(item.footer?' · '+item.footer.alt:'');
    if(img!==art) {
      art.removeAttribute('id');
      page.replaceChildren(img);
      art=img;
    }
  }
  const small=thumbs.children[i].firstChild;
  if(next.complete && next.naturalWidth)show(next);
  else {
    if((small.complete&&small.naturalWidth)||token===1)show(small.cloneNode());
    next.decode().then(()=>{if(art.getAttribute('src')!==item.src)show(next)}).catch(()=>{});
  }
  if(item.src!==item.preview) {
    const detail=new Image();
    detail.decoding='async';detail.src=item.src;
    detail.decode().then(()=>show(detail)).catch(()=>{
      if(token===viewToken && !next.naturalWidth)tell('No se pudo cargar la página. Volvé a intentarlo.');
    });
  }
  warm(i);
}
// En la portada, la versión sin pérdida se descarga únicamente al ampliar.
function zoomSource(){
  const item=pages[index];
  if(!item.zoomSrc||turn||item.pending||art===item.sharp)return;
  if(item.sharp){
    art.removeAttribute('id');
    item.sharp.id='art';
    page.replaceChildren(item.sharp);
    art=item.sharp;
    return;
  }
  const img=new Image();
  item.pending=true;
  img.draggable=false;img.alt=item.alt;img.src=item.zoomSrc;
  img.decode().then(()=>{
    item.sharp=img;item.pending=false;
    if(zoom.z>1 && item===pages[index])zoomSource();
  }).catch(()=>{item.pending=false});
}
function changeSides(i){
  // Cuando solo quedan las dos tapas, mostrar la otra una sola vez.
  wings.forEach((slot,k)=>{
    const dir=k===0?-1:1;
    const n=coversOnly?k:loop(i+dir);
    const control=turnButtons[k];
    slot.hidden=control.hidden=!canStep(i,dir);
    slot.querySelector('.out').src=pages[n].preview;
    slot.querySelector('.in').style.opacity='';
    slot.style.opacity='';
    slot.style.translate='';
    slot.title=pages[n].title;
    control.title=(k===0?'Anterior · ':'Siguiente · ')+pages[n].title;
  });
}
function selectThumb(i,instant=false) {
  const active=thumbs.children[i];
  for(const btn of thumbs.children) {
    if(btn===active)btn.setAttribute('aria-current','page');
    else btn.removeAttribute('aria-current');
  }
  const focus=active.getBoundingClientRect(), container=strip.getBoundingClientRect();
  const left=strip.scrollLeft+focus.left-container.left+(focus.width-container.width)/2;
  strip.scrollTo({left,behavior:instant||motion.matches?'instant':'smooth'});
}
for(const [i,p] of pages.entries()){
  const b=document.createElement('button');
  b.className='thumb';b.type='button';
  b.setAttribute('aria-label',p.title);
  const img=new Image();
  img.src=p.small;img.alt='';img.draggable=false;
  if(i>7)img.loading='lazy';
  b.appendChild(img);thumbs.appendChild(b);
  if(p.film){
    for(const event of ['pointerenter','focus','pointerdown'])
      b.addEventListener(event,()=>prepareFilm(p),{once:true});
  }
  b.addEventListener('click',()=>navigate(i));
}
$('dock').classList.toggle('many',count>2);
// En pantallas táctiles la tira usa el desplazamiento horizontal nativo.
strip.addEventListener('wheel',e=>{
  if(e.ctrlKey || !e.deltaY || Math.abs(e.deltaX)>=Math.abs(e.deltaY) || strip.scrollWidth<=strip.clientWidth)return;
  e.preventDefault();
  strip.scrollLeft+=e.deltaY*(e.deltaMode===1?16:e.deltaMode===2?strip.clientWidth:1);
},{passive:false});

// Si falta espacio, centramos la hoja entre el logo y el menú. Durante
// la ampliación recuperamos el alto total, sin desplazar el punto de lectura.
function pageOffset(z){
  return Math.min(geom.drop,Math.max(0,(geom.H-geom.h*z)/2));
}
function anchoredY(z,focus,newFocus,origin=zoom){
  return newFocus-(focus-origin.y-pageOffset(origin.z))*z/origin.z-pageOffset(z);
}
function bound(z,x,y) {
  const {w,h,W,H}=geom;
  const mx=Math.max(0,(w*z-W)*.5+12),my=Math.max(0,(h*z-H)*.5+12);
  return {z,x:z===1?0:clamp(x,-mx,mx),y:z===1?0:clamp(y,-my,my)};
}
// Se amplía la superficie del SVG al terminar el gesto. La escala temporal
// mantiene el movimiento fluido durante la pinza sin rasterizar cada paso.
function paintZoom(state,final=false){
  Object.assign(zoom,state);
  const {x,y,z}=zoom;
  const active=z>1.002;
  if(active)zoomSource();
  for(const el of [stage,reader])el.classList.toggle('enlarged',active);
  $('prev').disabled=active;$('next').disabled=active;
  if(final){
    painted=z;
    book.style.width=geom.w*z+'px';book.style.height=geom.h*z+'px';
    positionRemote();
  }
  book.style.transform='translate(calc(-50% + '+x+'px), calc(-50% + '+(y+pageOffset(z))+'px))'+(z===painted?'':' scale('+z/painted+')');
  $('amount').textContent=Math.round(100*z)+'%';
  $('minus').disabled=z<1.005;
  $('plus').disabled=z>=maxZoom-.005;
}
function stopZoom(){
  cancelAnimationFrame(zoomFrame);zoomFrame=0;
  clearTimeout(zoomTimer);
}
function zoomTo(dest,animate=true) {
  stopZoom();
  const start={...zoom}, t0=performance.now();
  if(!animate||motion.matches)return paintZoom(dest,true);
  function frame(now){
    const u=clamp((now-t0)/255,0,1);
    const e=1-Math.pow(1-u,3);
    if(u>=1){paintZoom(dest,true);zoomFrame=0;return}
    paintZoom({z:start.z+(dest.z-start.z)*e,x:start.x+(dest.x-start.x)*e,y:start.y+(dest.y-start.y)*e});
    zoomFrame=requestAnimationFrame(frame);
  }
  zoomFrame=requestAnimationFrame(frame);
}
function focal(z,x=0,y=0,center=false,animate=true) {
  if(turn)return;
  z=clamp(z,1,maxZoom);
  const ratio=z/zoom.z;
  const target=bound(z,(center?0:x)-(x-zoom.x)*ratio,anchoredY(z,y,center?0:y));
  zoomTo(target,animate);
}
function stepZoom(dir){
  const levels=dir>0?zoomLevels:[...zoomLevels].reverse();
  const next=levels.find(z=>dir>0?z>zoom.z+.02:z<zoom.z-.02);
  focal(next??(dir>0?maxZoom:1));
}
$('plus').onclick=()=>stepZoom(1);
$('minus').onclick=()=>stepZoom(-1);
$('amount').onclick=()=>focal(1);
stage.addEventListener('wheel',e=>{
  e.preventDefault();
  if(turn||pointers.size||!e.deltaY)return;
  stopZoom();
  const {x,y}=point(e);
  const change=e.deltaY*(e.deltaMode===1?16:e.deltaMode===2?geom.H:1);
  const z=clamp(zoom.z*Math.exp(-change*(e.ctrlKey ? .009:.0025)),1,maxZoom);
  const ratio=z/zoom.z;
  paintZoom(bound(z,x-(x-zoom.x)*ratio,anchoredY(z,y,y)));
  zoomTimer=setTimeout(()=>paintZoom(zoom,true),100);
},{passive:false});

function renderTurn(p){
  if(!turn)return;
  turn.p=clamp(p,0,1);
  fold.draw(turn.p);
  wings.forEach((wing,k)=>{
    const outgoing=(k===0)===(turn.dir>0);
    const mix=ease((turn.p-(outgoing ? .6:.12))/(outgoing ? .32:.57));
    if(coversOnly)wing.style.opacity=outgoing?mix:1-mix;
    else wing.querySelector('.in').style.opacity=mix;
    wing.style.translate=(-turn.dir*Math.sin(turn.p*Math.PI)*geom.sw*.044)+'px 0';
  });
}
function begin(i,dir,corner=1){
  if(turn||i===index)return false;
  const img=prepare(index);
  // El plano en movimiento se prepara antes de levantar la hoja.
  const face=img.complete&&img.naturalWidth?img:art;
  if(!face.complete||!face.naturalWidth)return false;
  stopZoom();paintZoom({z:1,x:0,y:0},true);
  turn={i,dir,p:0};
  const frame=film?.classList.contains('playing') && film.readyState>=2 ? sheet.film?.area : null;
  fold.start(face,geom,dir,corner,frame && {video:film,area:frame,overlay:sheet.film.ink});
  fold.draw(0);
  stage.classList.add('turning');
  wings.forEach((wing,k)=>{
    if(coversOnly){
      wing.style.opacity=wing.hidden?'0':'1';
      wing.hidden=false;
    }else{
      wing.querySelector('.in').src=pages[loop(i+(k===0?-1:1))].preview;
    }
  });
  setPage(i);
  return true;
}
function finish(commit){
  if(!turn)return;
  cancelAnimationFrame(turnFrame);turnFrame=0;
  if(commit) index=turn.i;
  else setPage(index);
  changeSides(index);selectThumb(index);
  stage.classList.remove('turning');
  fold.end();turn=null;
  syncFilm();
}
function settle(commit=true){
  if(!turn)return;
  cancelAnimationFrame(turnFrame);
  if(motion.matches){finish(commit);return}
  const from=turn.p, to=commit?1:0,start=performance.now();
  const duration=commit?Math.max(170,travelTime*(to-from)):Math.max(140,Math.min(370,540*from));
  turn.commit=commit;
  function tick(now) {
    if(!turn)return;
    const u=clamp((now-start)/duration,0,1);
    const mix=from<.015?ease(u):1-Math.pow(1-u,2);
    renderTurn(from+(to-from)*mix);
    if(u>=1)finish(commit);
    else turnFrame=requestAnimationFrame(tick);
  }
  turnFrame=requestAnimationFrame(tick);
}
function navigate(i,dir){
  if(gallery.open)gallery.close();
  clearTimeout(tapTimer);lastTap=null;
  if(pointers.size)return;
  if(turn){
    if(!turnFrame)return;
    finish(turn.commit);
  }
  const target=loop(i);
  if(target===index){zoomTo({x:0,y:0,z:1});return}
  if(!dir)dir=target>index?1:-1;
  if(motion.matches||!begin(target,dir)){
    zoomTo({x:0,y:0,z:1},false);
    index=target;setPage(index);changeSides(index);selectThumb(index);return;
  }
  settle();
}
function advance(dir){
  const start=turn?.commit?turn.i:index;
  if(canStep(start,dir))navigate(start+dir,dir);
}
$('prev').onclick=()=>advance(-1);
$('next').onclick=()=>advance(1);

function point(e){
  const r=stage.getBoundingClientRect();
  return {x:e.clientX-r.left-r.width/2,y:e.clientY-r.top-r.height/2};
}
function pinchData(){
  const [a,b]=pointers.values();
  return {x:(a.x+b.x)/2,y:(a.y+b.y)/2,d:Math.max(1,Math.hypot(a.x-b.x,a.y-b.y))};
}
// Las fotos no se descargan hasta abrirlas. Cada galería se limita a la nota actual.
const gallery=$('gallery'), photoArea=$('photoArea'), originalPhoto=$('originalPhoto');
let photos=[], photoIndex=0, gesture=null, ignoreClick=false;
function showPhoto(i) {
  photoIndex=(i+photos.length)%photos.length;
  const item=photos[photoIndex];
  originalPhoto.alt=item.alt || sheet.title+' · Foto '+(photoIndex+1);
  originalPhoto.style.maxWidth=Math.round(item.iw)+'px';
  originalPhoto.style.maxHeight=Math.round(item.ih)+'px';
  originalPhoto.src=item.src;
  $('photoNav').hidden=photos.length<2;
  $('photoPosition').textContent=(photoIndex+1)+' / '+photos.length;
}
function openPhoto(target) {
  if(!target?.src || turn || typeof gallery.showModal!=='function')return false;
  photos=target===sheet.footer?[target]:(sheet.reading?.photos||[]).filter(pic=>pic.src);
  const n=photos.indexOf(target);
  if(n<0)return false;
  clearTimeout(tapTimer);
  lastTap=gesture=null;
  ignoreClick=false;
  showPhoto(n);
  gallery.setAttribute('aria-label',target===sheet.footer?target.alt:'Fotos de la nota');
  gallery.showModal();
  syncFilm();
  return true;
}
originalPhoto.addEventListener('error',()=>{
  if(gallery.open){gallery.close();tell('No se pudo abrir la imagen.');}
});
gallery.addEventListener('close',()=>{
  originalPhoto.removeAttribute('src');
  photos=[];gesture=null;syncFilm();
});
$('closePhoto').onclick=()=>gallery.close();
$('prevPhoto').onclick=()=>showPhoto(photoIndex-1);
$('nextPhoto').onclick=()=>showPhoto(photoIndex+1);
photoArea.addEventListener('pointerdown',e=>{
  ignoreClick=!e.isPrimary;
  gesture=e.isPrimary?{x:e.clientX,y:e.clientY}:null;
});
photoArea.addEventListener('pointercancel',()=>{gesture=null;ignoreClick=true;});
photoArea.addEventListener('pointerup',e=>{
  if(!gesture)return;
  const dx=e.clientX-gesture.x,dy=e.clientY-gesture.y;
  gesture=null;
  ignoreClick=Math.hypot(dx,dy)>10;
  if(Math.abs(dx)>42 && Math.abs(dx)>1.4*Math.abs(dy) && photos.length>1)showPhoto(photoIndex-Math.sign(dx));
});
photoArea.addEventListener('click',()=>{if(!ignoreClick)gallery.close();});

function pictureAt(p){
  const u=p.x/geom.w+.5, v=(p.y-geom.drop)/geom.h+.5;
  const banner=pages[index].footer;
  if(banner&&v>=banner.y&&v<=1&&u>=banner.x&&u<=1)return banner;
  return pages[index].reading?.photos?.find(({x,y,w,h})=>u>=x && u<=x+w && v>=y && v<=y+h);
}
function focusAt(p){
  if(zoom.z>1.01)return focal(1);
  const r=pages[index].reading;
  const u=p.x/geom.w+.5;
  const v=(p.y-geom.drop)/geom.h+.5;
  // Una foto o un video pueden abarcar dos columnas.
  const photo=pictureAt(p);
  if(photo){
    const x=(photo.x+photo.w/2-.5)*geom.w;
    const y=(photo.y+photo.h/2-.5)*geom.h+geom.drop;
    const z=Math.min((geom.W-20)/(geom.w*photo.w),(geom.H-20)/(geom.h*photo.h));
    return focal(z,x,y,true);
  }
  if(!r || v<r.top || v>r.bottom) return focal(2.5,p.x,p.y,true);
  // Una columna de fotos puede ocupar el margen derecho de la lectura.
  const pitch=(1-r.margin-(r.rightMargin??r.margin)+r.gap)/r.columns;
  const first=r.margin-r.gap*.5;
  const column=clamp(Math.floor((u-first)/pitch),0,r.columns-1);
  const x=(first+(column+.5)*pitch-.5)*geom.w;
  // En el celular queda una columna, con medio medianil a cada lado.
  const z=clamp(Math.min(geom.W,526)/(geom.w*pitch),1.6,maxZoom);
  focal(z,x,p.y,true);
}
function tap(p,type){
  if(zoom.z===1 && openPhoto(pictureAt(p)))return;
  const time=performance.now();
  if(zoom.z===1&&Math.abs(p.x)>geom.w/2){
    if(Math.abs(p.y-geom.drop)<geom.sh*.53)advance(Math.sign(p.x));
    return;
  }
  if(zoom.z===1&&Math.abs(p.y-geom.drop)>geom.h/2)return;
  const twice=lastTap&&time-lastTap.time<315&&Math.hypot(lastTap.x-p.x,lastTap.y-p.y)<36;
  if(twice||type==='mouse'){
    clearTimeout(tapTimer);
    if(!twice||type!=='mouse')focusAt(p);
    lastTap=twice?null:{...p,time};
  }else{
    clearTimeout(tapTimer);lastTap={...p,time};
    const clip=pages[index].film;
    if(zoom.z===1&&Math.abs(p.x)>geom.w*.27&&!(clip && pictureAt(p)===clip.area)){
      tapTimer=setTimeout(()=>{if(!pointers.size&&!turn)advance(Math.sign(p.x))},320);
    }
  }
}
stage.addEventListener('pointerdown',e=>{
  if(e.target.closest('button,a')||e.button!==0||turnFrame||pointers.size>=2)return;
  const p=point(e);
  if(e.pointerType==='mouse' && lastTap && performance.now()-lastTap.time<315 &&
      Math.hypot(lastTap.x-p.x,lastTap.y-p.y)<36 && zoomFrame)return;
  clearTimeout(tapTimer);stopZoom();
  pointers.set(e.pointerId,p);
  stage.setPointerCapture(e.pointerId);
  if(pointers.size===2){
    if(turn)finish(false);
    drag=null;lastTap=null;
    pinch={...pinchData(),start:{...zoom}};
    return;
  }
  drag={...p,prev:p.x,time:performance.now(),x0:zoom.x,y0:zoom.y,speed:0,moved:false};
  stage.classList.add('dragging');
});
stage.addEventListener('pointermove',e=>{
  if(!pointers.has(e.pointerId))return;
  const p=point(e);
  pointers.set(e.pointerId,p);
  if(pinch&&pointers.size===2){
    const v=pinchData(),s=pinch.start;
    const z=clamp(s.z*v.d/pinch.d,1,maxZoom),ratio=z/s.z;
    paintZoom(bound(z,v.x-(pinch.x-s.x)*ratio,anchoredY(z,pinch.y,v.y,s)));
    return;
  }
  if(!drag)return;
  const dx=p.x-drag.x,dy=p.y-drag.y;
  if(!drag.moved&&Math.hypot(dx,dy)<6)return;
  drag.moved=true;lastTap=null;
  if(zoom.z>1.002){
    if(pages[index].reading && e.pointerType==='touch' && drag.vertical==null){
      drag.vertical=Math.abs(dy)>1.65*Math.abs(dx);
    }
    paintZoom(bound(zoom.z,drag.x0+(drag.vertical?0:dx),drag.y0+dy));return;
  }
  if(drag.fromPinch)return;
  if(!turn&&!drag.dir){
    if(Math.abs(dx)<8||Math.abs(dy)>.95*Math.abs(dx))return;
    const dir=dx<0?1:-1;
    if(!canStep(index,dir))return;
    drag.dir=dir;
    const corner=clamp((drag.y-geom.drop)/(geom.h*.44),-1,1);
    if(!motion.matches)begin(loop(index+drag.dir),drag.dir,Math.abs(corner)<.16 ? .38:corner);
  }
  const now=performance.now();
  drag.speed=(p.x-drag.prev)/Math.max(1,now-drag.time);drag.prev=p.x;drag.time=now;
  if(turn)renderTurn(-turn.dir*dx/(geom.w*1.08));
});
function release(e){
  if(!pointers.has(e.pointerId))return;
  const cancelled=e.type!=='pointerup',p=cancelled?pointers.get(e.pointerId):point(e);
  pointers.delete(e.pointerId);
  if(pinch){
    pinch=null;
    paintZoom(zoom.z<1.045?{z:1,x:0,y:0}:zoom,true);
    if(pointers.size){
      const left=[...pointers.values()][0];
      drag={...left,prev:left.x,x0:zoom.x,y0:zoom.y,moved:true,fromPinch:true,time:performance.now()};
      return;
    }
  }
  if(pointers.size)return;
  stage.classList.remove('dragging');
  const action=drag;
  drag=null;
  if(action?.dir){
    const distance=action.dir*(action.x-p.x);
    const quick=performance.now()-action.time<95 && -action.dir*action.speed>.36;
    const commit=!cancelled&&(distance>.17*geom.w||(distance>22&&quick));
    if(turn)settle(commit);
    else if(commit)advance(action.dir);
  }else if(action&&!cancelled&&!action.moved&&!action.fromPinch){
    tap(p,e.pointerType);
  }else paintZoom(zoom,true);
}
for(const type of ['pointerup','pointercancel','lostpointercapture'])stage.addEventListener(type,release);
for(const name of ['gesturestart','gesturechange'])stage.addEventListener(name,e=>e.preventDefault(),{passive:false});
stage.addEventListener('dragstart',e=>e.preventDefault());

function refreshFull(){
  const active=!!(document.fullscreenElement||document.webkitFullscreenElement||reader.classList.contains('mobile-focus'));
  $('full').setAttribute('aria-pressed',String(active));
  $('full').title=active?'Salir de pantalla completa':'Pantalla completa';
  $('full').setAttribute('aria-label',$('full').title);
}
function focusMode(){
  const enabled=reader.classList.toggle('mobile-focus');
  if(enabled){
    const exit=document.createElement('button');
    exit.id='exit-focus';exit.type='button';exit.title='Salir de pantalla completa';
    exit.setAttribute('aria-label',exit.title);
    exit.append($('full').querySelector('.on').cloneNode(true));
    exit.onclick=focusMode;
    reader.appendChild(exit);
  }else $('exit-focus')?.remove();
  refreshFull();
}
async function fullscreen(){
  if(reader.classList.contains('mobile-focus'))return focusMode();
  try{
    if(document.fullscreenElement)await document.exitFullscreen();
    else if(document.webkitFullscreenElement)await document.webkitExitFullscreen();
    else if(reader.requestFullscreen)await reader.requestFullscreen();
    else if(reader.webkitRequestFullscreen)await reader.webkitRequestFullscreen();
    else focusMode();
  } catch {focusMode()}
}
$('full').onclick=fullscreen;
for(const n of ['fullscreenchange','webkitfullscreenchange'])document.addEventListener(n,refreshFull);
document.addEventListener('keydown',e=>{
  if(e.ctrlKey||e.altKey||e.metaKey)return;
  if(gallery.open){
    if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
      e.preventDefault();showPhoto(photoIndex+(e.key==='ArrowLeft'?-1:1));
    } else if(e.key==='Escape'){e.preventDefault();gallery.close();}
    return;
  }
  if(e.key==='a'||e.key==='A'){
    if(openPhoto(sheet.footer))e.preventDefault();
    return;
  }
  if(e.key==='g'||e.key==='G'){
    if(openPhoto(sheet.reading?.photos?.find(pic=>pic.src)))e.preventDefault();
    return;
  }
  switch(e.key){
    case 'ArrowLeft':case 'PageUp':advance(-1);break;
    case 'ArrowRight':case 'PageDown':advance(1);break;
    case 'Home':navigate(0);break;
    case 'End':navigate(count-1);break;
    case '0':focal(1);break;
    case '+':case '=':stepZoom(1);break;
    case '-':stepZoom(-1);break;
    case 'f':case 'F':fullscreen();break;
    case 'Escape':
      if(zoom.z>1)focal(1);
      else if(reader.classList.contains('mobile-focus'))focusMode();
      break;
    default:return;
  }
  e.preventDefault();
});

function layout(force=false){
  const W=stage.clientWidth,H=stage.clientHeight;
  if(!W||!H||(force!==true && geom && geom.W===W && geom.H===H))return;
  if(turn)finish(turn.commit??turn.p>.5);
  stopZoom();drag=pinch=null;pointers.clear();
  const narrow=W<741;
  const margin=Math.min(H*.038,W*.045,46);
  const fit=(H-margin*2)*24/33.5;
  // Dejamos margen para las dos páginas laterales cuando caben enteras.
  const limit=W>=940?Math.max(.364*W,.865*H*24/33.5):W*(narrow ? .923:.86);
  const markHeight=Math.round(clamp(Math.min(W*.14,H*.074),24,56));
  const markSpace=markHeight+2*clamp(H*.014,5,14);
  const baseGap=clamp(H*.02,5,22);
  const width=Math.max(1,Math.min(fit,limit,(H-markSpace-baseGap)*24/33.5));
  const w=Math.round(width),h=Math.round(w*33.5/24);
  const gap=Math.round(narrow?clamp(W*.027,9,20):clamp(w*.085,21,58));
  const sf=clamp((W*.456-w*.5-gap)/w,.745,.806);
  const sw=Math.round(w*sf),sh=Math.round(h*sf);
  const drop=Math.max(0,Math.round(markSpace-(H-h)/2));
  const markCenter=Math.round(((H-h)/2+drop)/2);
  const old=geom;geom={W,H,w,h,sw,sh,gap,drop};
  stage.style.setProperty('--drop',drop+'px');
  stage.style.setProperty('--brand-h',markHeight+'px');
  stage.style.setProperty('--brand-y',markCenter+'px');
  if(document.documentElement.classList.contains('intro')){
    const center=reader.clientHeight/2-stage.getBoundingClientRect().top;
    const introWidth=Math.min(W*.69,H*1.12,462);
    const logoHeight=introWidth*581/1431;
    const fontSize=clamp(introWidth*.087,18,40);
    const gap=Math.round(introWidth*.022);
    const logoY=center-(fontSize*1.2+gap)/2;
    stage.style.setProperty('--start-y',Math.round(logoY-markCenter)+'px');
    stage.style.setProperty('--logo-scale',logoHeight/markHeight);
    stage.style.setProperty('--title-top',Math.round(logoY+logoHeight/2+gap)+'px');
    stage.style.setProperty('--title-size',fontSize+'px');
  }
  for(const [key,v] of Object.entries({pw:w,ph:h,sw,sh,between:gap,perspective:sw*3.8}))stage.style.setProperty('--'+key,v+'px');
  const ratio=old?w/old.w:1;
  paintZoom(bound(zoom.z,zoom.x*ratio,zoom.y*ratio),true);
  selectThumb(index,true);
}
if(index) setPage(index);
else warm(index);
changeSides(index);layout();
// También preparar las páginas con video accesibles por miniatura desde
// la portada una vez descargado el contenido inicial.
window.addEventListener('load',()=>{
  if(!navigator.connection?.saveData)pages.filter(p=>p.film?.prewarm).forEach(prepareFilm);
},{once:true});
new ResizeObserver(layout).observe(stage);
window.addEventListener('resize',layout);

// Una vez por entrada, también al volver por el historial del navegador.
// Navegar, hacer zoom o cambiar de pestaña no reinicia la presentación.
const root=document.documentElement;
let stopIntro;
function startIntro(restored=false){
  stopIntro?.();
  root.classList.add('intro');
  root.classList.toggle('still',motion.matches);
  if(restored){
    if(turn)finish(turn.commit??false);
    stopZoom();
    drag=pinch=lastTap=null;
    pointers.clear();
    clearTimeout(tapTimer);
    Object.assign(zoom,{z:1,x:0,y:0});
    layout(true);
  }
  syncFilm();
  const listeners=new AbortController();
  const opts={signal:listeners.signal,capture:true};
  let timer;
  function release(){
    listeners.abort();
    clearTimeout(timer);
    root.classList.remove('run','intro','still');
    stopIntro=null;
  }
  stopIntro=release;
  function dismiss(event){
    if(listeners.signal.aborted)return;
    if(event?.type==='keydown'){
      if(event.ctrlKey||event.metaKey||event.altKey)return;
      if(event.key!=='Tab'){
        event.stopPropagation();
        event.preventDefault();
      }
    }
    release();
    syncFilm();
  }
  for(const name of ['pointerdown','keydown','wheel'])window.addEventListener(name,dismiss,opts);
  $('dock').addEventListener('animationend',e=>{
    if(e.animationName==='qe-dock')dismiss();
  },opts);
  const logo=document.querySelector('.brand img');
  const ready=Promise.allSettled([logo.decode?.(),document.fonts?.load('italic 700 32px IntroQE')]);
  const deadline=new Promise(res=>setTimeout(res,650));
  function play(){
    if(document.hidden||listeners.signal.aborted||root.classList.contains('run'))return;
    root.classList.add('run');
    const duration=parseFloat(getComputedStyle(reader).getPropertyValue('--time'))||4500;
    timer=setTimeout(dismiss,duration+(root.classList.contains('still')?0:800));
  }
  Promise.race([ready,deadline]).then(()=>{
    if(document.hidden)document.addEventListener('visibilitychange',play,opts);
    else play();
  });
}
root.setAttribute('data-ready','');
startIntro();
window.addEventListener('pagehide',e=>{
  if(e.persisted){
    stopIntro?.();
    root.classList.add('intro');
    syncFilm();
  }
});
window.addEventListener('pageshow',e=>{
  if(e.persisted)startIntro(true);
  else syncFilm();
});
