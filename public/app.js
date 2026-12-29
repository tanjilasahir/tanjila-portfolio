/* The site draws itself from the JSON in index.html (#data). Admin edits that JSON and saves a new index.html. */
/*SHELL*/
const shell=(d,o={})=>{const h=v=>String(v||'').replace(/[&<>"]/g,c=>`&#${c.charCodeAt(0)};`),t=h(d.profile.name)+', '+h(d.profile.title),about=h(d.profile.meaning+'. '+d.profile.about1);return `<!DOCTYPE html>
<html lang="en"${o.origin?' data-live':''}>
<head>
<meta charset="utf-8">
<title>${t}</title>
${o.origin?`<meta name="description" content="${about}">
<link rel="canonical" href="${o.origin}/">${o.admin?'<meta name="robots" content="noindex">':''}
<meta property="og:type" content="website"><meta property="og:title" content="${t}"><meta property="og:description" content="${about}"><meta property="og:url" content="${o.origin}/"><meta property="og:image" content="${o.origin}/img/share.jpg"><meta name="twitter:card" content="summary_large_image">`
:`<meta name="claude:search" content="Personal 3D portfolio website of Tanjila Akther, Strategos, on a moving galaxy background in blue. Posters slide forward one by one, events circle a person in a VR headset, and there are organizations, a skill constellation, videos and contact details. The owner edits everything from an admin view.">`}
<meta name="theme-color" content="#0418b4">
<link rel="icon" href="img/icon.png">
<meta name="viewport" content="width=device-width,initial-scale=1">
<link rel="stylesheet" href="style.css">
</head>
<body>
<div id="sky"><img class="still" src="video/universe.jpg" alt=""><video src="video/universe.mp4" muted loop playsinline preload="auto" aria-hidden="true"></video><img id="girl" src="img/girl.webp" alt=""></div>
<nav><div class="wrap"><a href="#top"><b data-t="name"></b></a><button id="menu" aria-label="Menu" aria-expanded="false"><i></i><i></i></button><div class="links"><a href="#events">Events</a><a href="#orgs">Organizations</a><a href="#about">About</a><a href="#skills">Skills</a><a href="#videos">Videos</a><a class="cta" href="#contact">Contact me</a></div></div></nav>
<main>
<section id="top">
<div class="wrap head"><h1 data-t="title"></h1><p><b data-t="meaning"></b><span data-t="line"></span></p></div>
<div id="stage" role="group" aria-label="Achievement posters"></div>
<div class="wrap bar"><p id="now"></p><div class="ctl"><button id="prev" aria-label="Previous poster"><svg viewBox="0 0 20 20"><path d="M14 2v16L3 10z"/></svg></button><button id="play" aria-label="Pause"></button><button id="next" aria-label="Next poster"><svg viewBox="0 0 20 20"><path d="M6 2v16l11-8z"/></svg></button></div></div>
</section>
<section id="events"><div class="wrap grid">
<div><h2>Events I organized</h2><div id="evname" aria-hidden="true"></div><p id="evtag" class="soft"></p><button class="btn" id="evopen">See this event</button></div>
<div id="scene"><div id="world"><div id="orbit"><div id="spin"></div></div><img id="me" src="img/me-vr.webp" alt="Tanjila wearing a VR headset"></div></div>
</div><div class="wrap"><div id="names"></div></div></section>
<section id="orgs" class="band"><h2>Organizations</h2><div id="wall"></div></section>
<section id="about" class="band"><div class="wrap">
<div class="grid"><div class="txt"><h2>I lead with vision and execution</h2><p data-t="about1"></p><p data-t="about2"></p></div><div id="photos"></div></div>
<div id="nums"></div><div id="more"></div></div></section>
<section id="skills" class="band"><div class="wrap"><h2>Skills</h2><div id="map"></div></div></section>
<section id="videos" class="band"><div class="wrap"><h2>Ads and learning videos</h2><div id="vids"></div></div></section>
<section id="contact" class="band"><div class="wrap"><div><h2>Let us work together</h2><p class="soft" data-t="contact"></p></div><div id="links"></div></div></section>
</main>
<footer><div class="wrap"><p><b data-t="name"></b><span data-t="title"></span></p><a href="#top">Back to top</a></div></footer>
<div id="admin"></div>
<dialog id="dlg" aria-label="Details"><button id="x" aria-label="Close">×</button><div><img id="big" alt=""><div id="cap"></div></div></dialog>
<script type="application/json" id="data">${JSON.stringify(d).replace(/</g,'\\u003c')}</script>
<script src="app.js"></script>
</body>
</html>
`};
/*END*/
{
const $=i=>document.getElementById(i),data=JSON.parse($('data').textContent);
const el=(t,p={},...k)=>{const e=document.createElement(t);for(const a in p)a in e?e[a]=p[a]:e.setAttribute(a,p[a]);e.append(...k.filter(v=>v||v===0));return e};
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,mod=(a,n)=>((a%n)+n)%n;
const web=u=>/^https:\/\//.test(u||'');
const P=data.profile;
document.querySelectorAll('[data-t]').forEach(e=>e.textContent=P[e.dataset.t]||'');
document.title=P.name+', '+P.title;

const live='live'in document.documentElement.dataset;
const menu=$('menu'),links=document.querySelector('nav .links'),fold=v=>{links.classList.toggle('open',v);menu.setAttribute('aria-expanded',v)};
menu.onclick=()=>fold(!links.classList.contains('open'));links.onclick=()=>fold(false);
menu.parentNode.onkeydown=e=>{if(e.key==='Escape'){fold(false);menu.focus()}};

/* ---------- background ---------- */
const sky=document.querySelector('#sky video'),girl=$('girl');sky.muted=true;
if(calm)sky.remove();else{const go=()=>sky.play().catch(()=>{});go();addEventListener('pointerdown',go,{once:true})}

/* ---------- details window: the picture grows out of the place it was clicked ---------- */
const dlg=$('dlg'),big=$('big');let from=null,count=0;
const fly=()=>{const a=from.getBoundingClientRect(),b=big.getBoundingClientRect();
  return `translate(${a.x+a.width/2-b.x-b.width/2}px,${a.y+a.height/2-b.y-b.height/2}px) scale(${Math.max(.05,a.width/b.width)})`};
const open=async(src,alt,node,cap,ev)=>{if(dlg.open)return;from=node;big.src=src;big.alt=alt;$('cap').replaceChildren(...cap);dlg.classList.toggle('ev',!!ev);
  try{await big.decode()}catch{}
  if(dlg.open)return;dlg.showModal();dlg.scrollTop=0;
  if(!calm){big.animate([{transform:fly()},{transform:'none'}],{duration:620,easing:'cubic-bezier(.7,0,.15,1)'});
    $('cap').animate([{opacity:0,transform:'translateY(20px)'},{opacity:1,transform:'none'}],{duration:400,delay:380,fill:'backwards',easing:'ease-out'});
    const n=$('cap').querySelector('.n b'),v=n&&/^(\d+)(.*)$/.exec(n.textContent);
    if(v){const id=++count,t=performance.now()+380,f=q=>{if(id!==count)return;const k=Math.min(1,Math.max(0,(q-t)/1100));n.textContent=Math.round(v[1]*(1-(1-k)**3))+v[2];if(k<1)requestAnimationFrame(f)};requestAnimationFrame(f)}}};
const shut=()=>{if(calm||!from)return dlg.close();
  big.animate([{transform:'none',opacity:1},{transform:fly(),opacity:.4}],{duration:360,easing:'cubic-bezier(.6,0,.3,1)'}).onfinish=()=>dlg.close()};
$('x').onclick=shut;dlg.oncancel=e=>{e.preventDefault();shut()};
dlg.onclick=e=>{if(e.target===dlg||e.target===dlg.children[1])shut()};
const simple=(it,node)=>open(it.full||it.img,it.name,node,[el('h3',{textContent:it.name}),el('p',{className:'soft',textContent:it.result||''})]);

const seen={},eye=new IntersectionObserver(es=>es.forEach(e=>seen[e.target.id]=e.isIntersecting));
for(const i of['stage','scene'])eye.observe($(i));
const snap=t=>t<=0?0:t>=1?1:t<.56?.5*(t/.56)**7:1-.5*((1-t)/.44)**4;

/* ---------- 1. opening slide, shape and timing measured from the 12 second clip ---------- */
const A=data.achievements,stage=$('stage'),n=A.length;
const keys=[[-2,-2.2,1.5,66],[-1,-.93,1.12,65],[0,0,1,0],[1,.72,.93,57],[2,1.2,.84,56],[3,1.64,.77,55],[4,2.04,.7,55],[5,2.4,.64,55],[6,2.73,.585,55],[7,3.03,.535,55],[8,3.3,.49,55]];
const pose=o=>{let i=0;while(i<keys.length-2&&o>keys[i+1][0])i++;const a=keys[i],b=keys[i+1],t=o-a[0];return[1,2,3].map(k=>a[k]+(b[k]-a[k])*t)};
let a=0,b=0,t0=performance.now(),steps=0,playing=!calm,pos=0,w=0,cx=0,shown=-1,moved=false,sx=null;
const last=Math.min(8,n-3.5),near=i=>mod(i-pos+2.5,n)-2.5;
const cards=A.map((it,i)=>{const m=el('img',{alt:'',src:it.img}),f=el('canvas',{width:20,height:14}),c=el('button',{className:'card','aria-label':it.name+', '+it.result},m,f);
  m.decode().then(()=>{const g=f.getContext('2d');g.scale(1,-1);g.drawImage(m,0,m.naturalHeight*.42,m.naturalWidth,m.naturalHeight*.58,0,-14,20,14);
    g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='destination-in';const l=g.createLinearGradient(0,0,0,13);l.addColorStop(0,'#000b');l.addColorStop(.5,'#0004');l.addColorStop(1,'#0000');g.fillStyle=l;g.fillRect(0,0,20,14)}).catch(()=>{});
  c.onclick=()=>{if(moved)return;const o=near(i);if(Math.abs(o)<.5)simple(it,m);else{playing=false;icon();go(Math.round(o))}};
  stage.append(c);return c});
const paint=()=>{cards.forEach((c,i)=>{const o=near(i),v=n>3&&(o<-2.1||o>last+1);c.style.visibility=v?'hidden':'';if(v)return;
    const [x,s,r]=pose(Math.max(-2,Math.min(8,o)));
    c.style.transform=`translateX(${cx+x*w-w/2}px) scale(${s}) perspective(${w*5.5}px) rotateY(${-r}deg)`;
    c.style.zIndex=50-Math.round(o*4);c.style.opacity=o>last?Math.max(0,1+last-o):1;c.tabIndex=Math.abs(o)<.5?0:-1});
  const k=mod(Math.round(pos),n);if(k!==shown){shown=k;$('now').replaceChildren(A[k].name,el('small',{textContent:A[k].result}))}};
const size=()=>{const W=stage.clientWidth,H=stage.clientHeight;w=Math.min(H*.68,W*.6,470);cx=W*(W<700?.45:.36);
  cards.forEach(c=>{c.style.width=c.style.height=w+'px';c.style.top=Math.max(w*.08,(H*.84-w)/2+H*.03)+'px'});paint()};
const go=d=>{a=pos;b=Math.round(pos)+d;t0=performance.now()-(calm?1000:280)};
const icon=()=>{$('play').innerHTML=`<svg viewBox="0 0 20 20"><path d="${playing?'M4 2h4v16H4zM12 2h4v16h-4z':'M5 2v16l13-8z'}"/></svg>`;$('play').setAttribute('aria-label',playing?'Pause':'Play')};
const step=d=>{playing=false;icon();go(d)};
$('play').onclick=()=>{playing=!playing;icon();if(playing)go(1)};
$('prev').onclick=()=>step(-1);$('next').onclick=()=>step(1);
stage.onkeydown=e=>{if(e.key==='ArrowRight')step(1);if(e.key==='ArrowLeft')step(-1)};
stage.onpointerdown=e=>{sx=e.clientX;moved=false};
addEventListener('pointerup',e=>{if(sx===null)return;const d=e.clientX-sx;sx=null;if(Math.abs(d)>36){moved=true;step(d<0?1:-1);setTimeout(()=>moved=false,60)}});
addEventListener('pointercancel',()=>sx=null);
icon();if(n){const rs=new ResizeObserver(size);rs.observe(stage)}

/* ---------- 2. events flow around the VR portrait on one curved ribbon ---------- */
const E=data.events,scene=$('scene'),spin=$('spin'),N=E.length,slot=360/N,K=Math.max(1,Math.round(40/N)),sweep=slot/K;
let ang=0,ga=0,gb=0,gt=performance.now(),wait=1700,gx=null,gm=0,lit=-1,R=300;
const slices=[];
E.forEach((it,i)=>{for(let j=0;j<K;j++){const f=el('u'),r=el('u'),s=el('div',{className:'sl'+(j===0?' a':'')+(j===K-1?' z':'')},f,r);
  for(const u of[f,r])u.style.backgroundImage=`url("${it.img}")`;
  s.onclick=()=>{if(gm<8)pick(i,s)};spin.append(s);slices.push([s,f,r,i,j])}});
const fit=()=>{const W=scene.clientWidth,H=scene.clientHeight;R=Math.min(W*.42,H*.58,410);
  const sw=2*R*Math.tan(sweep*Math.PI/360),bw=sw*K,h=bw*.72;
  for(const [s,f,r,i,j] of slices){const d=i*slot+(j-(K-1)/2)*sweep;
    s.style.cssText=`width:${sw+.8}px;height:${h}px;left:${-sw/2}px;top:${-h/2}px;transform:rotateY(${d}deg) translateZ(${R}px)`;
    f.style.backgroundSize=r.style.backgroundSize=`${bw}px 100%`;f.style.backgroundPosition=`${-j*sw}px 0`;r.style.backgroundPosition=`${-(K-1-j)*sw}px 0`}
  const pw=R*1.24,ph=pw*1850/900;$('me').style.cssText=`width:${pw}px;height:${ph}px;max-width:none;left:${-pw*.5}px;top:${-ph*.36}px`};
const evcap=it=>[el('div',{className:'n'},el('b',{textContent:it.audience}),'audience'),el('h3',{textContent:it.name}),el('p',{textContent:it.tag}),it.when&&el('p',{className:'soft',textContent:it.when}),el('p',{className:'soft',textContent:it.text})].filter(Boolean);
const show=(i,node)=>open(E[i].full||E[i].img,E[i].name,node,evcap(E[i]),true);
const toward=i=>{const to=-i*slot;ga=ang;gb=ang+mod(to-ang+180,360)-180;gt=performance.now()-(calm?1000:300)};
const pick=(i,node)=>{toward(i);wait=6000;setTimeout(()=>show(i,node||slices[i*K+(K>>1)][0]),calm?0:720)};
const tabs=E.map((it,i)=>{const t=el('button',{textContent:it.name,onclick:()=>{toward(i);wait=6000}});$('names').append(t);return t});
$('evopen').onclick=()=>show(lit,slices[lit*K+(K>>1)][0]);
const label=i=>{lit=i;let c=0;$('evname').replaceChildren(...[el('div',{},...E[i].name.split(' ').flatMap((q,k)=>[k?' ':'',el('span',{},...[...q].map(ch=>el('i',{textContent:ch,style:`animation-delay:${c++*28}ms`})))]))]);
  $('evtag').textContent=E[i].tag;tabs.forEach((t,k)=>t.classList.toggle('on',k===i))};
const turn=now=>{const rock=calm?-7:-7+Math.sin(now/2800)*3;
  $('orbit').style.transform=`rotateZ(${rock}deg) rotateX(-19deg)`;spin.style.transform=`rotateY(${ang}deg)`;
  const f=mod(Math.round(-ang/slot),N);if(f!==lit)label(f)};
scene.onpointerdown=e=>{gx=e.clientX;gm=0};
addEventListener('pointermove',e=>{if(gx===null)return;const d=e.clientX-gx;gx=e.clientX;gm+=Math.abs(d);if(gm>8){ang+=d*.3;ga=gb=ang}});
for(const t of['pointerup','pointercancel'])addEventListener(t,()=>{if(gx===null)return;gx=null;if(gm>8){ga=ang;gb=Math.round(ang/slot)*slot;gt=performance.now()-300;wait=3000}});
if(N){const rr=new ResizeObserver(fit);rr.observe(scene);turn(0)}

/* ---------- 3. organizations ---------- */
data.organizations.forEach((o,i,l)=>$('wall').append(el('figure',{style:`--c:${i-(l.length-1)/2}`},el('img',{src:o.img,alt:o.name+' logo',loading:'lazy'}),el('figcaption',{},el('b',{textContent:o.name}),o.role,o.when&&el('br'),o.when))));

/* ---------- 4. about ---------- */
data.photos.forEach(p=>{const m=el('img',{src:p.img,alt:p.name,loading:'lazy'});$('photos').append(el('button',{'aria-label':p.name,onclick:()=>simple(p,m)},m))});
data.numbers.forEach(v=>$('nums').append(el('div',{},el('b',{textContent:v.value}),el('p',{className:'soft',textContent:v.text}))));
data.journey.forEach(j=>$('more').append(el('div',{},el('p',{},el('b',{textContent:j.name}),el('span',{textContent:j.role})),el('span',{textContent:j.when}))));

/* ---------- 5. skills as constellations ---------- */
const X=[16,44,24,52,14,38,26,48];
data.skills.forEach((g,q)=>{const s=g.list.split(',').map(v=>v.trim()).filter(Boolean),H=s.length*66,at=s.map((_,i)=>[X[(i+q*3)%8],(i+.5)/s.length*100]);
  const box=el('div',{className:'sky',style:`height:${H}px`});
  box.innerHTML=`<svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="M${at.map(p=>p.join(' ')).join('L')}"/></svg>`;
  s.forEach((t,i)=>box.append(el('p',{textContent:t,style:`left:${at[i][0]}%;top:${at[i][1]}%;--s:${[30,22,26][i%3]}px;--d:${-(i*7+q*5)%3}s`})));
  $('map').append(el('article',{},el('h3',{textContent:g.name}),box))});

/* ---------- 6. videos ---------- */
data.videos.forEach(v=>{let body;
  if(web(v.src)&&!/\.(mp4|webm)(\?|$)/.test(v.src))body=el('a',{href:v.src,target:'_blank',rel:'noopener','aria-label':'Watch '+v.name},v.img?el('img',{className:'ext',src:v.img,alt:''}):el('span',{className:'btn',textContent:'Watch the video'}));
  else{const m=el('video',{src:v.src,poster:v.img||'',preload:'none',playsInline:true}),p=el('button',{'aria-label':'Play '+v.name});
    p.onclick=()=>{document.querySelectorAll('#vids video').forEach(o=>o.pause());p.remove();m.controls=true;m.play().catch(()=>{})};body=el('div',{className:'v'},m,p)}
  $('vids').append(el('figure',{},body,el('figcaption',{},el('small',{textContent:v.kind}),el('h3',{textContent:v.name}),el('p',{className:'soft',textContent:v.text}))))});

/* ---------- 7. contact ---------- */
if(P.phone)$('links').append(el('a',{href:'tel:'+P.phone.replace(/[^\d+]/g,'')},el('span',{textContent:'Phone'}),P.phone));
if(P.email)$('links').append(el('a',{href:'mailto:'+P.email},el('span',{textContent:'Email'}),P.email));
if(web(P.linkedin))$('links').append(el('a',{href:P.linkedin,target:'_blank',rel:'noopener'},el('span',{textContent:'LinkedIn'}),P.linkedin.replace(/^https:\/\/(www\.)?linkedin\.com\/in\//,'').replace(/\/$/,'')));

/* ---------- frame loop ---------- */
let gp=-1;
const fly2=now=>{const max=document.documentElement.scrollHeight-innerHeight,p=max>0?scrollY/max:0;
  // hidden while the poster slide or the event ribbon is the show
  const mid=innerHeight/2,busy=['top','events'].some(i=>{const r=$(i).getBoundingClientRect();return r.top<mid&&r.bottom>mid});
  if(busy!==gp){gp=busy;girl.style.opacity=busy?0:.62}
  if(!busy){const k=Math.min(1,Math.max(0,(p-.25)/.75)),t=calm?0:now/1000;
    girl.style.transform=`translate(-50%,-50%) translate(${(1-k)*30+Math.sin(t*.4)*1.2}vw,${(1-k)*24+Math.sin(t*.6)*1.6}vh) rotate(${8-k*6}deg) scale(${1.35-k*.85})`}};
const frame=now=>{
  if(!admin&&!dlg.open){fly2(now);
    if(seen.stage&&n){const e=(now-t0)/1000;pos=a+(b-a)*snap(e);
      // the first twelve steps run at the clip's pace, then each poster rests so it can be read
      if(e>=1&&playing&&sx===null&&e>=1+(steps<12?0:1.8)){a=b;pos=b;b++;t0=now;steps++}
      paint()}
    if(seen.scene&&N){if(gx===null){const e=(now-gt)/1000;ang=ga+(gb-ga)*snap(e);
        if(!calm&&now-gt>1000+wait){ga=ang=gb;gb-=slot;gt=now;wait=1700}}
      turn(now)}}
  requestAnimationFrame(frame)};

/* ================= admin ================= */
let admin=false,draft=null,built=false,dirty=false;
const base=$('data').textContent.length+':'+$('data').textContent.slice(-60);
const S={
 achievements:['Achievement posters',{name:'Title',result:'Result',img:'Poster'}],
 events:['Events',{name:'Event name',tag:'Tagline',when:'Date and place',audience:'Audience',text:'Description',img:'Logo for the ribbon',full:'Banner shown when opened'}],
 organizations:['Organizations',{name:'Name',role:'Your role',when:'Dates',img:'Logo'}],
 photos:['About photos (the first three show)',{name:'Description',img:'Photo'}],
 numbers:['Big numbers',{value:'Number',text:'What it means'}],
 journey:['More roles and results',{name:'Name',role:'Role or result',when:'Dates'}],
 skills:['Skills',{name:'Group',list:'Skills, separated by commas'}],
 videos:['Videos',{name:'Title',kind:'Type',text:'Description',img:'Cover picture',src:'Video link (https) or file'}]};
const prof={name:'Name',title:'Title',meaning:'Meaning of the title',line:'Short line',about1:'About, first paragraph',about2:'About, second paragraph',contact:'Contact message',phone:'Phone',email:'Email',linkedin:'LinkedIn link'};
const say=t=>{const m=$('msg');if(m)m.textContent=t};
const touch=()=>{dirty=true;say('You have unsaved changes.');try{sessionStorage.setItem('draft',JSON.stringify({base,draft}))}catch{}};
const shrink=async f=>{const u=URL.createObjectURL(f);try{const m=new Image();m.src=u;await m.decode();const k=Math.min(1,1300/Math.max(m.naturalWidth,m.naturalHeight)),c=el('canvas',{width:Math.round(m.naturalWidth*k),height:Math.round(m.naturalHeight*k)}),g=c.getContext('2d');
  g.fillStyle='#fff';g.fillRect(0,0,c.width,c.height);g.drawImage(m,0,0,c.width,c.height);if(!live)return c.toDataURL('image/jpeg',.84);
  const r=await fetch('/api/upload',{method:'POST',headers:{'content-type':'image/jpeg'},body:await new Promise(q=>c.toBlob(q,'image/jpeg',.86))}),j=await r.json().catch(()=>({}));if(!r.ok)throw{say:j.error};return j.url}finally{URL.revokeObjectURL(u)}};
const field=(o,k,lab,id)=>{
  if(k==='img'||k==='full'){const pic=el('img',{src:o[k]||'',alt:''}),f=el('input',{type:'file',accept:'image/*',id});pic.hidden=!o[k];
    f.onchange=async()=>{if(!f.files[0])return;say('Adding the picture…');try{o[k]=pic.src=await shrink(f.files[0]);pic.hidden=false;if(k==='img'&&'full'in o&&!id.startsWith('events'))o.full=o.img;touch()}catch(e){say(e.say||'That picture could not be added. Please use a JPG or PNG.')}};
    return el('label',{},lab,pic,f)}
  if(k==='src'&&!live){const t=el('input',{type:'text',value:o[k]||'',id}),f=el('input',{type:'file',accept:'video/mp4,video/webm',id:id+'-file'});t.oninput=()=>{o[k]=t.value.trim();touch()};
    f.onchange=async()=>{const v=f.files[0];if(!v)return;if(v.size>32e6)return say('That video is over 32 MB. Paste a YouTube link instead.');
      say('Uploading the video…');try{const s=await claude.use('assets');if(!s)throw 0;const r=await s.upload(v);o[k]=t.value='/_blob/'+r.id;touch();say('Video uploaded. Press Save to show it on the site.')}catch(e){say('The video could not be uploaded. Paste a YouTube link instead.')}};
    return el('label',{className:'wide'},lab,t,f)}
  const long=['text','list','about1','about2','contact'].includes(k),i=el(long?'textarea':'input',{value:o[k]||'',id});i.oninput=()=>{o[k]=i.value;touch()};
  return el('label',{className:long?'wide':''},lab,i)};
const small=(t,f)=>el('button',{className:'btn ghost',type:'button',textContent:t,onclick:f});
const group=(key,openIt)=>{const [title,f]=S[key],list=draft[key],d=el('details',{open:!!openIt},el('summary',{textContent:`${title} (${list.length})`}));
  const redo=()=>{touch();d.replaceWith(group(key,true))};
  list.forEach((o,i)=>{const del=small('Delete',()=>{if(del.dataset.sure){list.splice(i,1);redo()}else{del.dataset.sure=1;del.textContent='Press again to delete'}});
    d.append(el('div',{className:'item'},el('div',{className:'row'},el('b',{textContent:o.name||o.value||'New'}),i>0&&small('Move up',()=>{list.splice(i-1,0,list.splice(i,1)[0]);redo()}),i<list.length-1&&small('Move down',()=>{list.splice(i+1,0,list.splice(i,1)[0]);redo()}),del),...Object.keys(f).map(k=>field(o,k,f[k],`${key}-${i}-${k}`))))});
  const add=el('button',{className:'btn',type:'button',textContent:'Add new',onclick:()=>{list.push(Object.fromEntries([...Object.keys(f),...(key==='achievements'?['full']:[])].map(k=>[k,''])));redo()}});
  d.append(add);return d};
const post=async(url,body)=>{const r=await fetch(url,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(body)}),j=await r.json().catch(()=>({}));if(!r.ok)throw{say:j.error||'Something went wrong. Please try again.'};return j};
const done=()=>{dirty=false;try{sessionStorage.removeItem('draft')}catch{}};
const save=async()=>{
  const bad=['achievements','events','organizations','photos'].find(k=>draft[k].some(o=>!o.img));if(bad)return say(`Please add a picture to every item in “${S[bad][0]}” first.`);
  for(const k of['achievements','events'])if(draft[k].length<4)return say(`Please keep at least four items in “${S[k][0]}”, so the animation can go round.`);
  draft.events.forEach(o=>o.full=o.full||o.img);
  if(live){$('save').disabled=true;say('Saving…');try{await post('/api/save',draft);done();say('Saved. Your website is updated.');$('view').href='/?v='+Date.now()}catch(e){say(e.say||'No connection. Your changes are still here; please try again.')}$('save').disabled=false;return}
  const html=shell(draft);if(html.length>15e6)return say('There are too many large pictures. Please remove one or two and save again.');
  $('save').disabled=true;say('Saving…');
  try{const s=await claude.use('artifact');if(!s)throw{code:'not_granted'};
    try{await s.publish({'index.html':html})}catch(e){if(e.code!=='capability_disabled')throw e;await s.publish(html)}
    done();
    say('Saved. Reload the site to see it.')}
  catch(e){say({conflict:'The site was changed somewhere else. Reload this page, then save again.',not_writer:'Only the owner can save changes.',not_granted:'Only the owner can save changes. Open this page from your own Claude account.',rate_limited:'Too many saves in a short time. Wait a minute and try again.'}[e&&e.code]||'It could not be saved. Your changes are still here; please try again.')}
  $('save').disabled=false};
const editor=()=>{draft=structuredClone(data);let back=false;try{const s=JSON.parse(sessionStorage.getItem('draft'));if(s&&s.base===base){draft=s.draft;back=dirty=true}}catch{}
  const p=el('details',{open:true},el('summary',{textContent:'Name, introduction and contact'}),el('div',{className:'item'},...Object.keys(prof).map(k=>field(draft.profile,k,prof[k],'profile-'+k))));
  $('admin').replaceChildren(el('header',{},el('div',{className:'wrap'},el('b',{textContent:'Edit my website'}),el('a',{className:'btn ghost',id:'view',href:live?'/':'#top',textContent:'View site'}),el('button',{className:'btn',id:'save',textContent:'Save',onclick:save}),el('p',{id:'msg',role:'status'}))),el('div',{className:'wrap'},p,...Object.keys(S).map(k=>group(k))));
  if(back)say('Your unsaved changes are back.')};
const gate=async()=>{const h=el('h2',{textContent:'Admin'}),t=el('p',{className:'soft',textContent:'Checking that you are the owner…'}),box=el('div',{id:'gate',className:'wrap'},h,t);$('admin').replaceChildren(box);
  if(live)return signin(h,t,box);
  const wait=ms=>new Promise(r=>setTimeout(()=>r(null),ms));let ok=null;
  try{ok=window.claude&&await Promise.race([claude.use('assets'),wait(12000)])}catch{}
  if(ok)return editor();
  t.textContent='This page is for the owner of the website. If that is you, sign in to Claude, then open the editor. Only the owner can save changes.';
  box.append(el('a',{className:'btn',href:'#top',textContent:'Go to the website'}),' ',el('button',{className:'btn ghost',id:'force',textContent:'I am the owner',onclick:editor}))};
const signin=async(h,t,box)=>{const s=await fetch('/api/login').then(r=>r.json()).catch(()=>({}));if(s.ok)return editor();
  t.textContent=s.setup?'The website has no admin password yet. Add ADMIN_PASSWORD in the Vercel settings, then redeploy.':'Enter your password to edit the website.';
  const i=el('input',{type:'password',autocomplete:'current-password',id:'pw',required:true}),b=el('button',{className:'btn',textContent:'Sign in'}),m=el('p',{role:'alert'});
  box.append(el('form',{onsubmit:async e=>{e.preventDefault();b.disabled=true;m.textContent='';try{await post('/api/login',{password:i.value});editor()}catch(x){m.textContent=x.say||'No connection. Please try again.'}b.disabled=false}},el('label',{},'Password',i),b,m));i.focus()};
const route=()=>{admin=live?location.pathname==='/admin':location.hash==='#admin';document.body.classList.toggle('adm',admin);if(admin){scrollTo(0,0);if(!built){built=true;gate()}}
  else if(location.hash.length>1)document.getElementById(location.hash.slice(1))?.scrollIntoView()};
addEventListener('hashchange',route);route();
addEventListener('beforeunload',e=>{if(dirty)e.preventDefault()});
requestAnimationFrame(frame);
}
