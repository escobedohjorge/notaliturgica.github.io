'use strict';
const API = 'https://uoaxkkzizphjhvrfunhz.supabase.co/functions/v1/audio-canto-web';
const $ = id => document.getElementById(id);
const audio = $('audio');
const ids = new URL(location.href).searchParams.getAll('id');
const id = ids[0] || '';
const validId = value => /^[1-9]\d*$/.test(value) && Number.isSafeInteger(Number(value));
const idValido = ids.length === 1 && validId(id);
let solicitud = 0;
const say = (msg, retry = false) => { $('estado').textContent = msg; $('estado').hidden = !msg; $('reintentar').hidden = !retry; };
const format = s => Number.isFinite(s) && s >= 0 ? `${Math.floor(s/60)}:${String(Math.floor(s%60)).padStart(2,'0')}` : '--:--';
const updateTime = () => {
  const seekable = Number.isFinite(audio.duration) && audio.duration > 0;
  $('progreso').disabled = !seekable;
  $('progreso').value = seekable ? Math.round(audio.currentTime/audio.duration*1000) : 0;
  $('actual').textContent = format(audio.currentTime);
  $('duracion').textContent = format(audio.duration);
};
const updatePlaying = () => {
  const playing = !audio.paused && !audio.ended;
  $('toggle').setAttribute('aria-label', playing ? 'Pausar' : 'Reproducir');
  $('play-icon').setAttribute('d', playing ? 'M7 5h4v14H7zm6 0h4v14h-4z' : 'M8 5v14l11-7z');
  $('cover').classList.toggle('playing',playing);
};
const move = seconds => { if(Number.isFinite(audio.duration)) audio.currentTime = Math.max(0,Math.min(audio.duration,audio.currentTime + seconds)); };
$('toggle').addEventListener('click',async () => { if(!audio.paused){audio.pause();return;} try{await audio.play();}catch(e){if(e.name !== 'AbortError') say('No se pudo iniciar la reproducción. Intenta de nuevo.',true);} });
$('retroceder').addEventListener('click',()=>move(-10));
$('avanzar').addEventListener('click',()=>move(10));
$('progreso').addEventListener('input',()=>{if(Number.isFinite(audio.duration))audio.currentTime=Number($('progreso').value)/1000*audio.duration;});
const rates = [1,1.25,1.5,.75];
$('velocidad').addEventListener('click',()=>{audio.playbackRate=rates[(rates.indexOf(audio.playbackRate)+1)%rates.length];});
$('silencio').addEventListener('click',()=>{audio.muted=!audio.muted;});
audio.addEventListener('ratechange',()=>{$('velocidad').textContent=audio.playbackRate+'×';});
audio.addEventListener('volumechange',()=>{$('silencio').textContent=audio.muted?'Silenciado':'Sonido';$('silencio').setAttribute('aria-pressed',String(audio.muted));});
['timeupdate','loadedmetadata','durationchange','emptied'].forEach(name=>audio.addEventListener(name,updateTime));
['play','pause','ended','emptied'].forEach(name=>audio.addEventListener(name,updatePlaying));
audio.addEventListener('playing',()=>{if(!$('estado').hidden)say('');});
audio.addEventListener('error',()=>{if(audio.getAttribute('src'))say('No se pudo reproducir el archivo. Intenta recargar el audio.',true);});
$('custom-player').hidden=false;audio.controls=false;audio.hidden=true;
if (idValido && /Android/i.test(navigator.userAgent)) {
  const fallback = 'https://escobedohjorge.github.io/notaliturgica.github.io/canto/?id=' + encodeURIComponent(id);
  $('abrirApp').href = 'intent://escobedohjorge.github.io/notaliturgica.github.io/canto/?id=' + encodeURIComponent(id) + '#Intent;scheme=https;package=com.notaliturgica.dev;S.browser_fallback_url=' + encodeURIComponent(fallback) + ';end';
  $('abrirApp').hidden=false;
}
$('buscar').addEventListener('submit', e=>{
  e.preventDefault();let value=$('enlace').value.trim();
  if(!validId(value)){try{const url=new URL(value);const list=url.searchParams.getAll('id');value=list.length===1?list[0]:'';}catch{value='';}}
  if(!validId(value)){$('form-error').hidden=false;return;}
  location.href='./?id='+encodeURIComponent(value);
});
$('compartir').addEventListener('click',async()=>{
  const url=new URL('./',location.href);url.searchParams.set('id',id);
  try{
    if(navigator.share){await navigator.share({title:$('titulo').textContent,text:'Escucha este canto en Nota Litúrgica',url:url.href});return;}
    if(navigator.clipboard?.writeText){await navigator.clipboard.writeText(url.href);$('share-status').textContent='Enlace copiado.';return;}
    throw Error('clipboard');
  }catch(e){if(e.name==='AbortError')return;const field=document.createElement('input');field.value=url.href;field.readOnly=true;field.setAttribute('aria-label','Enlace del canto');field.style.cssText='width:100%;padding:8px;margin-top:8px';$('share-status').replaceChildren(document.createTextNode('Copia este enlace:'),field);field.focus();field.select();}
});
async function cargar(){
  const actual=++solicitud;
  audio.pause();audio.removeAttribute('src');audio.load();$('reproductor').hidden=true;
  $('compartir').hidden=true;$('titulo').textContent='Escuchar canto';$('autor').hidden=true;
  if(!idValido){$('buscar').hidden=false;say(ids.length?'El enlace no contiene un ID de canto válido.':'Pega el enlace que recibiste o escribe el ID de tu canto.');return;}
  $('buscar').hidden=true;say('Buscando el audio principal…');
  const abort=new AbortController();const timer=setTimeout(()=>abort.abort(),12000);
  try{
    const url=new URL(API);url.searchParams.set('id',id);
    const res=await fetch(url,{signal:abort.signal,cache:'no-store'});const data=await res.json().catch(()=>({}));
    if(actual!==solicitud)return;
    if(!res.ok){const mensaje=res.status===401||res.status===403?'El acceso público al reproductor no está habilitado.':res.status===404&&!data.error?'El servicio de audio web no está disponible.':typeof data.error==='string'?data.error:'No se pudo cargar el canto.';say(mensaje,res.status>=500);return;}
    if(typeof data.audio!=='string'||!data.audio.trim()){say('Este canto no tiene un audio principal disponible.');return;}
    const audioUrl=new URL(data.audio);if(audioUrl.protocol!=='https:')throw Error('URL inválida');
    $('titulo').textContent=typeof data.nombre==='string'&&data.nombre?data.nombre:'Canto litúrgico';
    $('autor').textContent=typeof data.autor==='string'?data.autor:'';$('autor').hidden=!$('autor').textContent;
    audio.src=audioUrl.href;$('reproductor').hidden=false;$('compartir').hidden=false;say('');
  }catch(e){if(actual===solicitud)say('No se pudo conectar con la biblioteca. Revisa tu conexión.',true);}
  finally{clearTimeout(timer);}
}
$('reintentar').addEventListener('click',cargar);cargar();
