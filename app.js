const $=s=>document.querySelector(s),L=['Viernes en Titán','Diverplaza','Universidad','Trabajos juntos','Llamadas y videollamadas','Iglesia de Lourdes','Polo','Escuela Militar','Paseos, risas y aventuras'];
let D={ed:{},notas:[],songs:[]};Object.assign(D,window.DATOS);
try{Object.assign(D,JSON.parse(localStorage.polita||'{}'))}catch(e){}
const save=()=>{try{localStorage.polita=JSON.stringify(D)}catch(e){alert('No se pudo guardar en este navegador.')}};
const R=RECUERDOS.map(r=>({...r,...D.ed[r.id]}));
const el=(t,p,txt)=>{const e=document.createElement(t);if(txt!=null)e.textContent=txt;p&&p.append(e);return e};
let list=[],i=0;
function card(r,g,l){const b=el('button',g);b.className='pol'+(r.t=='v'?' v':'');const im=el('img',b);im.loading='lazy';im.src=r.mini;im.alt=r.texto;el('span',b,r.texto);b.onclick=()=>{list=l;i=l.indexOf(r);show();$('#dg').showModal()}}
const fill=(g,l)=>{g.innerHTML='';l.forEach(r=>card(r,g,l))};
function albums(bar,g,t){const all=R.filter(r=>r.t==t),names=['Todo',...new Set(all.map(r=>r.album))];bar.innerHTML='';let pag=0;
 const draw=n=>{[...bar.children].forEach(b=>b.className=b.textContent==n?'on':'');fill(g,n=='Todo'?all:all.filter(r=>r.album==n))};
 names.forEach(n=>el('button',bar,n).onclick=()=>draw(n));draw('Todo')}
function show(){const r=list[i],m=$('#med');$('#au').pause();m.innerHTML='';$('#err').textContent='';const e=el(r.t=='v'?'video':'img',m);
 if(r.t=='v'){e.controls=true;e.preload='metadata';e.playsInline=true;e.poster=r.mini}
 e.onerror=()=>$('#err').textContent='Este navegador no pudo abrir "'+r.nombre+'". El archivo está en '+r.src+'; ábrelo con VLC u otro reproductor.';
 e.src=r.src;$('#tx').value=r.texto;$('#lg').value=r.lugar}
const move=d=>{i=(i+d+list.length)%list.length;show()};
$('#pv').onclick=()=>move(-1);$('#nx').onclick=()=>move(1);$('#cl').onclick=()=>$('#dg').close();
$('#dg').onclose=()=>{$('#med').innerHTML='';draw()};
$('#dg').onkeydown=e=>{if(['INPUT','SELECT','VIDEO'].includes(e.target.tagName))return;if(e.key=='ArrowLeft')move(-1);if(e.key=='ArrowRight')move(1)};
$('#fs').onclick=()=>{const e=$('#med').firstChild;(e.requestFullscreen||e.webkitEnterFullscreen||(()=>{})).call(e)};
const edit=()=>{const r=list[i];r.texto=$('#tx').value;r.lugar=$('#lg').value;D.ed[r.id]={texto:r.texto,lugar:r.lugar};save()};
$('#tx').oninput=edit;$('#lg').onchange=edit;
el('option',$('#lg'),'Sin lugar asignado').value='';L.forEach(n=>{el('option',$('#lg'),n);el('option',$('#ml'),n)});
function draw(){const T=$('#linea');T.innerHTML='';
 [...L,''].forEach(n=>{const d=el('div',T);d.className='cap';el('h3',d,n||'Álbum general');const l=R.filter(r=>r.lugar==n),notes=D.notas.filter(x=>x.l==n);
 notes.forEach((x,k)=>{const p=el('p',d,x.t+' ');el('button',p,'Borrar').onclick=()=>{D.notas.splice(D.notas.indexOf(x),1);save();draw()}});
 if(l.length){const g=el('div',d);g.className='grid';fill(g,l)}else if(!notes.length)el('p',d,'Este capítulo espera sus fotos.')});
 albums($('#alb'),$('#fotos'),'f');albums($('#albv'),$('#videos'),'v')}
draw();
$('#add').onclick=()=>{const t=$('#mt').value.trim();if(!t)return;D.notas.push({l:$('#ml').value,t});save();$('#mt').value='';draw()};
$('#save').onclick=()=>{const a=el('a');a.href=URL.createObjectURL(new Blob(['window.DATOS='+JSON.stringify(D)+';'],{type:'text/javascript'}));a.download='datos.js';a.click()};
['nuestros viernes en Titán','Diverplaza','nuestros trabajos juntos','nuestras llamadas y videollamadas','Escuela Militar','nuestros momentos en Lourdes'].forEach((q,k)=>{const n=L[[0,1,3,4,7,5][k]];
 el('button',$('#preg'),'¿Te acuerdas de '+q+'?').onclick=()=>{const l=R.filter(r=>r.lugar==n);$('#resp').textContent=l.length?'':'Todavía no hay fotos marcadas como «'+n+'». Se pueden asignar abriendo cualquier recuerdo.';fill($('#rg'),l)}});
function songs(){const u=$('#pl');u.innerHTML='';D.songs.forEach((s,k)=>{const li=el('li',u);li.className='row';el('button',li,'▶ '+s.n).onclick=()=>{if(/youtu|spotify\.com|soundcloud/.test(s.u))open(s.u,'_blank','noopener');else{$('#au').src=s.u;$('#au').play().catch(()=>alert('No se pudo reproducir ese enlace.'))}};el('button',li,'Quitar').onclick=()=>{D.songs.splice(k,1);save();songs()}})}
songs();
$('#sa').onclick=()=>{const u=$('#su').value.trim();if(!u||/^javascript:/i.test(u))return;D.songs.push({n:$('#sn').value||'Canción',u});save();songs();$('#su').value=$('#sn').value=''};
$('#sf').onchange=e=>{const f=e.target.files[0];if(f){$('#au').src=URL.createObjectURL(f);$('#au').play()}};
document.addEventListener('play',e=>document.querySelectorAll('video,audio').forEach(m=>m!=e.target&&m.pause()),true);
const carta=`Polita:

No sé exactamente por dónde empezar, porque hay tantas cosas que quisiera decirte que probablemente no me alcanzarían las palabras.

Quiero darte las gracias.

Gracias por cada viernes, cada salida, cada aventura, cada llamada, cada videollamada, cada trabajo juntos y cada momento que compartimos.

Gracias por acompañarme en tantos lugares y por convertir situaciones que parecían normales en recuerdos que voy a llevar conmigo durante muchísimo tiempo.

Quiero que sepas algo: no me arrepiento de absolutamente nada. Ni de una sola aventura, ni de una salida, ni de haberte conocido.

Conocerte ha sido lo mejor que me ha pasado en la vida.

Eres una de esas personas que llegan y cambian la manera en que uno ve el mundo. Estuviste presente en muchísimos momentos de mi vida, me hiciste sentir libre y me diste razones para sonreír incluso en días complicados.

Me sentí como Ícaro, viviendo cada aventura como si pudiera volar infinitamente. Y si pudiera volver atrás y repetir cada uno de esos momentos, lo haría una y mil veces.

Sé que probablemente no nos veremos durante mucho tiempo. Las circunstancias están un poco complicadas y quizás ahora nuestros caminos tengan que separarse por un rato.

Pero quiero que entiendas algo: esto no es un adiós.

Yo sé que más adelante volveremos a encontrarnos, tendremos nuevas aventuras y nos reiremos recordando todas estas historias.

También quiero pedirte perdón por las veces que te hice enojar, por las peleas y por aquellos momentos en los que quizás no supe actuar de la mejor manera. De corazón, lo siento. Nunca quise que nuestros momentos se vieran opacados por esas situaciones.

Quiero que sepas que, aunque esté lejos, siempre voy a estar apoyándote.

Y quiero decirte algo más: siempre te voy a querer, Polita. No importa cuánto tiempo pase ni cuánta distancia haya. Eres una persona que marcó mi vida y que siempre tendrá un lugar muy especial en mi corazón.

También quiero que nunca olvides lo hermosa que eres. Siempre vas a estar hermosa, por fuera y por dentro. Ojalá nunca dejes de sonreír ni pierdas esa esencia tan bonita que te hace ser tú.

Sé que ahora las circunstancias no son las mejores, pero quiero que tengas mucha fe. Confío en Dios y sé que todo va a salir bien. Vamos a salir adelante, porque con Dios y esperanza siempre habrá una manera de continuar.

No pierdas la fe en ti misma. Sigue luchando por tus sueños. Quiero verte feliz, quiero verte cumplir cada una de tus metas y quiero que la vida te regale muchísimas cosas bonitas.

Eres una de las personas que me inspiran a seguir luchando cada día.

Gracias por el tiempo que me dedicaste, por tu compañía y por haberme permitido compartir tantos capítulos de mi vida contigo.

No sé cuándo será nuestra próxima aventura, pero espero que cuando llegue podamos mirarnos, sonreír y decir:

"¿Te acuerdas de todo lo que vivimos?"

Porque yo jamás lo voy a olvidar.

Esto no es un adiós, Polita. Es un hasta pronto.

Con muchísimo cariño,

Danycc ❤️`;
$('#env').onclick=()=>{$('#env').className='open';setTimeout(()=>{$('#env').hidden=true;$('#carta').style.display='block';$('#all').hidden=false;let k=0;const t=setInterval(()=>{$('#carta').textContent=carta.slice(0,k+=2);if(k>=carta.length){clearInterval(t);$('#all').hidden=true}},55);$('#all').onclick=()=>k=carta.length},600)};
const io=new IntersectionObserver(es=>{let d=0;es.forEach(e=>{if(e.isIntersecting){setTimeout(()=>e.target.classList.add('see'),d+=900);io.unobserve(e.target)}})},{threshold:.6});
document.querySelectorAll('.rev p').forEach(p=>io.observe(p));
$('#go').onclick=()=>{$('#app').style.display='block';$('#historia').scrollIntoView()};
const c=$('#cv'),x=c.getContext('2d');let S=[];
const size=()=>{c.width=innerWidth;c.height=innerHeight;S=Array.from({length:170},()=>[Math.random()*c.width,Math.random()*c.height,Math.random()*1.6+.3,Math.random()*6])};
addEventListener('resize',size);size();
(function f(t){x.clearRect(0,0,c.width,c.height);S.forEach(([a,b,r,p],k)=>{x.globalAlpha=.55+.45*Math.sin(t/900+p);x.fillStyle=k%9?'#fff':'#f2cd7c';x.beginPath();x.arc(a,((b-scrollY*r*.08)%c.height+c.height)%c.height,r,0,7);x.fill()});requestAnimationFrame(f)})(0);
