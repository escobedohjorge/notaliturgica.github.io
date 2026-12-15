'use strict';
const API = 'https://uoaxkkzizphjhvrfunhz.supabase.co/functions/v1/audio-canto-web';
// La ruta del QR abre la app; los enlaces compartidos se quedan en la web.
const BASE_PUBLICA = 'https://escobedohjorge.github.io/notaliturgica.github.io/';
function enlaceWeb(cantoId, archivo = null) {
  const pagina = archivo && Object.hasOwn(PAGINAS_PORTADA, archivo)
    ? 'escuchar/portada-' + PAGINAS_PORTADA[archivo] + '.html'
    : 'escuchar/';
  const url = new URL(pagina, BASE_PUBLICA);
  url.searchParams.set('id', cantoId);
  return url;
}
// ============================================================
// PORTADAS LITÚRGICAS — misma prioridad que HomeController de Flutter
// GitHub Pages sirve las imágenes Flutter en assets/assets/images/.
// ============================================================
const PORTADA_DEFAULT = new URL('../design/player-cover.webp', location.href).href;
const RUTA_IMAGENES = new URL('../assets/assets/images/', location.href);
const PAGINAS_PORTADA = Object.freeze({
  "aclamacion.jpeg": "aclamacion",
  "agua.jpg": "agua",
  "aleluya.jpg": "aleluya",
  "ambon.jpg": "ambon",
  "animacion.jpg": "animacion",
  "antifona.jpeg": "antifona",
  "ascension.jpg": "ascension",
  "asuncion.jpg": "asuncion",
  "bautizo.jpg": "bautizo",
  "boda.jpg": "boda",
  "ceniza.jpg": "ceniza",
  "comunion.jpg": "comunion",
  "confirmacion.jpg": "confirmacion",
  "corazon.jpg": "corazon",
  "cordero.jpg": "cordero",
  "corpus.jpg": "corpus",
  "cristorey.jpg": "cristorey",
  "entrada.jpg": "entrada",
  "funeral.jpg": "funeral",
  "gaude.png": "gaude",
  "gloria.jpg": "gloria",
  "gregoriano.jpg": "gregoriano",
  "guadalupe.jpg": "guadalupe",
  "himno.jpg": "himno",
  "honor.jpg": "honor",
  "jueves.jpg": "jueves",
  "latin.jpg": "latin",
  "levantamiento.jpg": "levantamiento",
  "noCantar.jpg": "no-cantar",
  "nocantar.jpg": "no-catolicos",
  "ofrenda.jpg": "ofrenda",
  "ordenacion.jpg": "ordenacion",
  "padre.jpg": "padre",
  "palmas.jpg": "palmas",
  "pascua.jpg": "pascua",
  "pentecos.jpg": "pentecos",
  "permitir.png": "permitir",
  "piedad.png": "piedad",
  "posada.jpg": "posada",
  "pueblo.jpg": "pueblo",
  "refle.jpg": "refle",
  "reyes.jpg": "reyes",
  "rosario.jpg": "rosario",
  "salida.jpg": "salida",
  "santa.jpg": "santa",
  "santisimo.jpg": "santisimo",
  "santo.jpg": "santo",
  "santos.jpg": "santos",
  "secuencia.jpg": "secuencia",
  "serenata.jpg": "serenata",
  "trans.jpg": "trans",
  "trinidad.jpg": "trinidad",
  "vierness.jpg": "vierness"
});
const IMAGEN_SUBESTRUCTURA = new Map(Object.entries({
  "levantamiento de cruz": "levantamiento.jpg",
  "villancicos": "posada.jpg",
  "reyes magos": "reyes.jpg",
  "ceniza": "ceniza.jpg",
  "palmas": "palmas.jpg",
  "jueves santo": "jueves.jpg",
  "viernes santo": "vierness.jpg",
  "sabado santo": "trans.jpg",
  "santa cruz": "santa.jpg",
  "8va pascua": "pascua.jpg",
  "octava de pascua": "pascua.jpg",
  "ascension": "ascension.jpg",
  "pentecostes": "pentecos.jpg",
  "trinidad": "trinidad.jpg",
  "santisimo": "santisimo.jpg",
  "reflexivos": "refle.jpg",
  "himnos": "himno.jpg",
  "aspersion": "agua.jpg",
  "animacion": "animacion.jpg",
  "bautizo": "bautizo.jpg",
  "confirmacion": "confirmacion.jpg",
  "exequias": "funeral.jpg",
  "boda": "boda.jpg",
  "vocacionales": "ordenacion.jpg",
  "salmos": "ambon.jpg",
  "aclamaciones": "aclamacion.jpeg",
  "asuncion de maria": "asuncion.jpg",
  "corpus christi": "corpus.jpg",
  "guadalupanos": "guadalupe.jpg",
  "mañanitas y serenata": "serenata.jpg",
  "latin": "latin.jpg",
  "mananitas y serenata": "serenata.jpg",
  "sagrado corazon": "corazon.jpg",
  "todos los santos": "santos.jpg",
  "cristo rey": "cristorey.jpg",
  "rosario": "rosario.jpg",
  "gaudete": "gaude.png",
  "cantos del pueblo, no liturgicos": "pueblo.jpg",
  "transfiguracion": "trans.jpg",
  "gregorianos": "gregoriano.jpg",
  "cantos no catolicos": "nocantar.jpg"
}));
const IMAGEN_ESTRUCTURA = new Map(Object.entries({
  "antifona entrada": "antifona.jpeg",
  "antifona comunion": "antifona.jpeg",
  "entrada": "entrada.jpg",
  "entrad": "entrada.jpg",
  "senor": "piedad.png",
  "señor": "piedad.png",
  "gloria": "gloria.jpg",
  "honor y gloria": "honor.jpg",
  "honor": "honor.jpg",
  "aleluya": "aleluya.jpg",
  "salmos": "ambon.jpg",
  "salmo": "ambon.jpg",
  "ofertorio": "ofrenda.jpg",
  "ofrendas": "ofrenda.jpg",
  "santo": "santo.jpg",
  "padre nuestro": "padre.jpg",
  "cordero": "cordero.jpg",
  "cordero de dios": "cordero.jpg",
  "comunion": "comunion.jpg",
  "salida": "salida.jpg",
  "final": "salida.jpg",
  "no cantar": "noCantar.jpg",
  "nocantar": "noCantar.jpg",
  "secuencia": "secuencia.jpg",
  "aclamacion": "aclamacion.jpeg"
}));

function normalizarEstructura(texto) {
  return (typeof texto === 'string' ? texto : '')
    .trim().toLowerCase().replace(/[áéíóúü]/g, letra => ({
      'á':'a', 'é':'e', 'í':'i', 'ó':'o', 'ú':'u', 'ü':'u'
    })[letra]);
}

function obtenerImagenEstructura(estructura, subestructura) {
  const e = normalizarEstructura(estructura);
  const s = normalizarEstructura(subestructura);
  if (e && IMAGEN_SUBESTRUCTURA.has(s)) {
    return IMAGEN_SUBESTRUCTURA.get(s);
  }
  return IMAGEN_ESTRUCTURA.get(e) || 'permitir.png';
}

function actualizarMediaSession(imagen) {
  if (!('mediaSession' in navigator) || !('MediaMetadata' in window)) return;
  try {
    navigator.mediaSession.metadata = new MediaMetadata({
      title: $('titulo').textContent,
      artist: $('autor').textContent || 'Nota Litúrgica',
      artwork: [{src: imagen}]
    });
  } catch (_) { /* El navegador puede no admitir Media Session. */ }
}

function cargarPortada(data, version) {
  const portada = $('portada-canto');
  const archivo = obtenerImagenEstructura(data.estructura, data.subestructura);
  // No bloquear el audio mientras se carga la portada; si falta, conservar
  // la imagen general existente. Si la API antigua no devuelve categorías,
  // mostrar la portada general hasta que se publique la Edge Function.
  if (!Object.hasOwn(data, 'estructura') &&
      !Object.hasOwn(data, 'subestructura')) return;
  const url = new URL(archivo, RUTA_IMAGENES).href;
  const imagen = new Image();
  imagen.onload = () => {
    if (version !== solicitud) return;
    portada.src = url;
    portada.alt = 'Imagen litúrgica de ' +
      (normalizarEstructura(data.subestructura) && archivo === IMAGEN_SUBESTRUCTURA.get(normalizarEstructura(data.subestructura))
        ? data.subestructura : data.estructura || 'Nota Litúrgica');
    actualizarMediaSession(url);
  };
  imagen.onerror = () => {
    if (version === solicitud) console.warn('Portada no disponible:', archivo);
  };
  imagen.src = url;
}

const $ = id => document.getElementById(id);
const audio = $('audio');
const card = document.querySelector('.player-card');
const ids = new URL(location.href).searchParams.getAll('id');
const id = ids[0] || '';
const validId = value => /^[1-9]\d*$/.test(value) && Number.isSafeInteger(Number(value));
const idValido = ids.length === 1 && validId(id);
let solicitud = 0;
let portadaCompartida = null;
const heights = [12,18,25,33,22,38,49,30,44,65,48,72,95,76,52,67,89,100,72,50,64,39,52,28,40,25,32,18,24,14,10];
heights.forEach((h,i)=>{const bar=document.createElement('i');bar.style.setProperty('--h',h);bar.style.setProperty('--i',i);document.querySelector('.cover-wave').append(bar);});
function say(msg,retry=false){$('estado').textContent=msg;$('estado').hidden=!msg;$('reintentar').hidden=!retry;}
function showSearch(open,focus=false){$('buscar').hidden=!open;$('buscar-toggle').setAttribute('aria-expanded',String(open));if(open&&focus){$('enlace').focus();}}
$('buscar-toggle').addEventListener('click',()=>showSearch($('buscar').hidden,true));
$('enlace').addEventListener('input',()=>$('form-error').hidden=true);
$('buscar').addEventListener('keydown',e=>{if(e.key==='Escape'&&idValido){showSearch(false);$('buscar-toggle').focus();}});
const format=s=>Number.isFinite(s)&&s>=0?`${Math.floor(s/60)}:${String(Math.floor(s%60)).padStart(2,'0')}`:'--:--';
function updateTime(){
  const seekable=Number.isFinite(audio.duration)&&audio.duration>0;
  $('progreso').disabled=!seekable;
  $('progreso').value=seekable?Math.round(audio.currentTime/audio.duration*1000):0;
  $('progreso').style.setProperty('--fill',Number($('progreso').value)/10+'%');
  $('progreso').setAttribute('aria-valuetext',format(audio.currentTime)+' de '+format(audio.duration));
  $('actual').textContent=format(audio.currentTime);$('duracion').textContent=format(audio.duration);
}
function updatePlaying(){
  const playing=!audio.paused&&!audio.ended;
  $('toggle').setAttribute('aria-label',playing?'Pausar':'Reproducir');
  $('play-icon').setAttribute('d',playing?'M7 5h4v14H7zm6 0h4v14h-4z':'M8 5v14l11-7z');
  $('cover').classList.toggle('playing',playing);card.classList.toggle('is-playing',playing);
  $('play-state-label').textContent=playing?'Reproduciendo':audio.ended?'Finalizado':audio.currentTime>0?'En pausa':'Listo para escuchar';
}
function move(seconds){if(Number.isFinite(audio.duration)){audio.currentTime=Math.max(0,Math.min(audio.duration,audio.currentTime+seconds));}}
$('toggle').addEventListener('click',async()=>{if(!audio.paused){audio.pause();return;}try{await audio.play();}catch(e){if(e.name!=='AbortError'){say('No se pudo iniciar la reproducción.',true);}}});
$('retroceder').addEventListener('click',()=>move(-10));$('avanzar').addEventListener('click',()=>move(10));
$('progreso').addEventListener('input',()=>{if(Number.isFinite(audio.duration)){audio.currentTime=Number($('progreso').value)/1000*audio.duration;updateTime();}});
$('velocidad').addEventListener('change',()=>{audio.playbackRate=Number($('velocidad').value);});
$('volumen').addEventListener('input',()=>{audio.volume=Number($('volumen').value);audio.muted=false;updateVolume();});
$('silencio').addEventListener('click',()=>{if(audio.volume===0){audio.volume=1;audio.muted=false;}else{audio.muted=!audio.muted;}updateVolume();});
function updateVolume(){const muted=audio.muted||audio.volume===0;$('silencio').setAttribute('aria-pressed',String(muted));$('silencio').setAttribute('aria-label',muted?'Activar sonido':'Silenciar audio');$('volume-icon').setAttribute('href',muted?'#i-mute':'#i-volume');$('volumen').value=audio.muted?0:audio.volume;$('volumen').style.setProperty('--fill',(audio.muted?0:audio.volume*100)+'%');}
audio.addEventListener('ratechange',()=>{$('velocidad').value=String(audio.playbackRate);});audio.addEventListener('volumechange',updateVolume);updateVolume();
['timeupdate','loadedmetadata','durationchange','emptied'].forEach(name=>audio.addEventListener(name,updateTime));
['play','pause','ended','emptied'].forEach(name=>audio.addEventListener(name,updatePlaying));
audio.addEventListener('playing',()=>say(''));
audio.addEventListener('error',()=>{if(audio.getAttribute('src')){say('No se pudo reproducir el audio.',true);}});
$('custom-player').hidden=false;audio.controls=false;audio.hidden=true;
if(idValido&&/Android/i.test(navigator.userAgent)){
  const fallback=enlaceWeb(id).href;
  $('abrirApp').href='intent://escobedohjorge.github.io/notaliturgica.github.io/canto/?id='+encodeURIComponent(id)+'#Intent;scheme=https;package=com.notaliturgica.dev;S.browser_fallback_url='+encodeURIComponent(fallback)+';end';$('abrirApp').hidden=false;
}
$('buscar').addEventListener('submit',e=>{e.preventDefault();let value=$('enlace').value.trim();if(!validId(value)){try{const list=new URL(value).searchParams.getAll('id');value=list.length===1?list[0]:'';}catch{value='';}}if(!validId(value)){$('form-error').hidden=false;return;}location.href=enlaceWeb(value).href;});
$('compartir').addEventListener('click',async()=>{
  $('share-status').hidden=true;const url=enlaceWeb(id, portadaCompartida);
  try{if(navigator.share){await navigator.share({title:$('titulo').textContent,text:'Escucha este canto en Nota Litúrgica',url:url.href});return;}if(navigator.clipboard?.writeText){await navigator.clipboard.writeText(url.href);$('share-status').textContent='Enlace copiado.';$('share-status').hidden=false;return;}throw Error('clipboard');}
  catch(e){if(e.name==='AbortError'){return;}$('share-status').hidden=false;const field=document.createElement('input');field.value=url.href;field.readOnly=true;field.setAttribute('aria-label','Enlace del canto');field.style.cssText='width:100%;padding:8px;margin-top:8px';$('share-status').replaceChildren(document.createTextNode('Copia este enlace:'),field);field.focus();field.select();}
});
async function cargar(){
  const actual=++solicitud;portadaCompartida=null;audio.pause();audio.removeAttribute('src');audio.load();$('reproductor').hidden=true;$('compartir').hidden=true;$('play-state').hidden=true;$('share-status').hidden=true;$('titulo').textContent='Escuchar canto';$('autor').hidden=true;
  $('portada-canto').src=PORTADA_DEFAULT;$('portada-canto').alt='Imagen ilustrativa de Nota Litúrgica';
  if('mediaSession' in navigator){try{navigator.mediaSession.metadata=null;}catch{}}
  if(!idValido){showSearch(true);say(ids.length?'El enlace no contiene un ID válido.':'Introduce el enlace o ID del canto.');return;}
  showSearch(false);say('Buscando audio…');const abort=new AbortController();const timer=setTimeout(()=>abort.abort(),12000);
  try{
    const url=new URL(API);url.searchParams.set('id',id);const res=await fetch(url,{signal:abort.signal,cache:'no-store'});const data=await res.json().catch(()=>({}));if(actual!==solicitud){return;}
    if(!res.ok){const mensaje=res.status===401||res.status===403?'El acceso público al reproductor no está habilitado.':res.status===404&&!data.error?'El servicio de audio web no está disponible.':typeof data.error==='string'?data.error:'No se pudo cargar el canto.';say(mensaje,res.status>=500);return;}
    $('titulo').textContent=typeof data.nombre==='string'&&data.nombre?data.nombre:'Canto litúrgico';$('autor').textContent=typeof data.autor==='string'?data.autor:'';$('autor').hidden=!$('autor').textContent;document.title=$('titulo').textContent+' | Nota Litúrgica';
    if(typeof data.audio!=='string'||!data.audio.trim()){say('Este canto no tiene audio disponible.');return;}
    const audioUrl=new URL(data.audio);if(audioUrl.protocol!=='https:'){throw Error('URL inválida');}
    audio.src=audioUrl.href;$('reproductor').hidden=false;$('compartir').hidden=false;$('play-state').hidden=false;updatePlaying();say('');
    if (Object.hasOwn(data, 'estructura') || Object.hasOwn(data, 'subestructura')) {
      portadaCompartida = obtenerImagenEstructura(data.estructura, data.subestructura);
    }
    actualizarMediaSession(PORTADA_DEFAULT);
    cargarPortada(data, actual);
  }catch(e){if(actual===solicitud){say('No se pudo conectar con la biblioteca. Revisa tu conexión.',true);}}
  finally{clearTimeout(timer);}
}
$('reintentar').addEventListener('click',cargar);cargar();
