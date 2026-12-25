const ss={get(k){try{return sessionStorage.getItem(k)}catch{return null}},set(k,v){try{sessionStorage.setItem(k,v)}catch{}}},mq=q=>matchMedia(q).matches;
let wanted=ss.get("aliMW")!=="0",si=0,heroOff,globeId,menuWired=false,gateDone=false,swiped=false,sx=null;
// ---- music: starts on entering the site (gate click), resumes across pages
const sync=()=>{ss.set("aliMW",wanted?"1":"0");if(au.currentTime>0)ss.set("aliMT",au.currentTime)};
function wire(){if(ac||!location.protocol.startsWith("http")||!navigator.userActivation?.hasBeenActive)return;ac=new AudioContext;an=ac.createAnalyser();an.fftSize=64;ac.createMediaElementSource(au).connect(an).connect(ac.destination);ac.resume()}
function play(){au.preload="auto";const t=+ss.get("aliMT")||0;if(t&&!au.dataset.s){au.dataset.s=1;au.addEventListener("loadedmetadata",()=>{if(t<au.duration-1)au.currentTime=t},{once:true})}
wire();return au.play().catch(()=>{const r=()=>{if(wanted){wire();au.play().catch(()=>{})}};["pointerup","keydown","touchend","click"].forEach(v=>addEventListener(v,r,{once:true,capture:true}))})}
function toggleM(){wanted=!wanted;wanted?play():au.pause();sync()}
music=toggleM;$("#play").onclick=toggleM;
au.addEventListener("timeupdate",()=>{if(Date.now()-(au.ls||0)>3000){au.ls=Date.now();sync()}});addEventListener("pagehide",sync);
au.addEventListener("play",()=>$("#play").setAttribute("aria-pressed","true"));au.addEventListener("pause",()=>$("#play").setAttribute("aria-pressed","false"));
au.addEventListener("error",()=>{wanted=false;sync()});
// ---- gate
function initGate(){if(ss.get("aliGate")){if(wanted)play();return}
const g=document.createElement("div");g.id="gate";g.setAttribute("role","dialog");g.setAttribute("aria-modal","true");g.setAttribute("aria-labelledby","gt");
g.innerHTML=`<div class="gstage" aria-hidden="true"><div class="cube"><span>A</span><span>L</span><span>I</span><span>S</span><span>H</span><span>✦</span></div></div><p class="pill" dir="ltr">ALI D. SHAH®</p><p class="mute">${T.gateEyebrow}</p><h1 id="gt">${T.heroTitle}</h1><p>${T.heroSub}</p><div class="row" style="justify-content:center"><button class="primary" id="gIn">${T.gateEnter}</button><button id="gOff">${T.gateEnterSilent}</button></div>`;
document.body.prepend(g);const shell=$$("header,main,footer,#player");shell.forEach(e=>e.inert=true);document.body.style.overflow="hidden";
const enter=a=>{if(g.dataset.d)return;g.dataset.d=1;wanted=a;ss.set("aliGate","1");sync();g.classList.add("out");document.body.style.overflow="";shell.forEach(e=>e.inert=false);if(a)play();setTimeout(()=>g.remove(),650)};
$("#gIn").onclick=()=>enter(true);$("#gOff").onclick=()=>enter(false);g.addEventListener("keydown",e=>{if(e.key=="Escape")enter(false)});$("#gIn").focus({preventScroll:true})}
// ---- fullscreen menu
function initMenu(){const m=$("#menu"),it=[["top",T.navIndex],["about",T.aboutLabel],["skills",T.skillsLabel],["work",T.navProjects],["play-zone",X2[lang].play],["",T.navJourney,"experience.html"],["",T.navWorld,"world.html"],["contact",T.navContact]];
m.innerHTML=`<button id="mClose" aria-label="${T.menuCloseLabel}">✕</button><div class="mgrid"><ol>${it.map((v,i)=>`<li><a href="${v[2]||A("#"+v[0])}"><span class="pill">0${i+1}</span>${v[1]}</a></li>`).join("")}</ol><div><p class="pill" dir="ltr">Ali D. Shah</p><p>${T.heroSub}</p><p class="mute">${T.contactLocationValue}</p></div></div><div class="row"><a href="mailto:${MAIL}" dir="ltr">${MAIL}</a>${links()}</div>`;
$("#menuBtn").setAttribute("aria-label",T.menuOpenLabel);$("#skip").textContent=T.skipLink;$("#backToTop").setAttribute("aria-label",T.backToTopLabel);
if(menuWired)return;menuWired=true;const shell=()=>$$("header,main,footer,#player"),
open_=()=>{m.hidden=false;$("#menuBtn").setAttribute("aria-expanded","true");document.body.style.overflow="hidden";shell().forEach(e=>e.inert=true);$("#mClose").focus()},
close_=()=>{m.hidden=true;$("#menuBtn").setAttribute("aria-expanded","false");document.body.style.overflow="";shell().forEach(e=>e.inert=false);$("#menuBtn").focus({preventScroll:true})};
document.addEventListener("click",e=>{if(e.target.closest("#menuBtn"))open_();else if(e.target.closest("#mClose")||e.target.closest("#menu a"))close_()});
document.addEventListener("keydown",e=>{if(m.hidden)return;if(e.key=="Escape")close_();if(e.key=="Tab"){const f=$$("#menu a,#menu button"),a=f[0],z=f[f.length-1];if(e.shiftKey&&document.activeElement==a){e.preventDefault();z.focus()}else if(!e.shiftKey&&document.activeElement==z){e.preventDefault();a.focus()}}})}
// ---- hero frames (scroll driven, as the original)
function initHero(){heroOff?.();const hero=$(".hero"),fr=$$(".hero-frame"),cnt=$("#frameCount");if(!hero||!fr.length||!mq("(min-width:721px) and (pointer:fine) and (prefers-reduced-motion:no-preference)"))return;
let mx=0,my=0,tick=0;const upd=()=>{tick=0;const b=hero.getBoundingClientRect(),tot=hero.offsetHeight-innerHeight;if(b.bottom<0||b.top>innerHeight)return;const p=tot>0?Math.min(Math.max(-b.top/tot,0),1):0,ix=Math.min(Math.floor(p*fr.length),fr.length-1);
fr.forEach((f,i)=>{f.classList.toggle("is-active",i==ix);if(i==ix)f.style.transform=`scale(${1.03+p*.14}) translate3d(${-mx}px,${-p*24-my}px,0)`});cnt.textContent=String(Math.min(Math.floor(p*30),29)+1).padStart(2,"0")};
const sch=()=>{if(!tick){tick=1;requestAnimationFrame(upd)}};addEventListener("scroll",sch,{passive:true});hero.addEventListener("pointermove",e=>{mx=(e.clientX/innerWidth-.5)*14;my=(e.clientY/innerHeight-.5)*10;sch()});heroOff=()=>removeEventListener("scroll",sch);upd()}
// ---- project stack
function stackRender(){const st=$("#projectStack");if(!st)return;const ids=$$("#grid .card").map(c=>+c.dataset.p);if(si>=ids.length)si=0;const pad=n=>String(n).padStart(2,"0");
st.innerHTML=ids.map((n,i)=>{const p=P.find(q=>q.n==n);return `<a class="stack-card${i==si?" is-active":""}" href="${GH}/${p.repo}" target="_blank" rel="noopener noreferrer" aria-hidden="${i!=si}" tabindex="${i==si?0:-1}"><div class="pimg"><img src="images/project-${p.img}.webp" alt="${T["project"+n+"Alt"]}"></div><div class="pbody"><div><p class="tags" dir="ltr">${pad(n)} / ${D.meta[n-1]}</p><h3>${name(p)}</h3><p>${desc(p)}</p></div><div class="pfoot"><span class="tags" dir="ltr">${p.tags}</span><b>${T.projectOpenCta}</b></div></div></a>`}).join("")||`<p>${x.none}</p>`;
$("#stackCurrent").textContent=ids.length?si+1:0;$("#stackTotal").textContent=ids.length;
$("#projectIndexStrip").innerHTML=ids.map((n,i)=>`<button data-si="${i}" aria-pressed="${i==si}"><span dir="ltr">${pad(n)}</span> ${name(P.find(q=>q.n==n))}</button>`).join("")}
const _cards=cards;cards=function(){_cards();si=0;stackRender()};
document.addEventListener("click",e=>{if(swiped&&e.target.closest("#projectStack")){e.preventDefault();swiped=false;return}const b=e.target.closest("[data-st],[data-si],[data-v]");if(!b)return;const n=$$("#grid .card").length;
if(b.dataset.v){view=b.dataset.v;try{localStorage.setItem("aliView",view)}catch{}$("#work").dataset.view=view;$$("[data-v]").forEach(v=>v.setAttribute("aria-pressed",v==b));return}
if(!n)return;if(b.dataset.st)si=(si+ +b.dataset.st+n)%n;else si=+b.dataset.si;stackRender()},true);
document.addEventListener("keydown",e=>{const w=$(".stack-wrap");if(!w||!/^Arrow(Left|Right)$/.test(e.key)||/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)||!(w.contains(document.activeElement)||w.matches(":hover")))return;const n=$$("#grid .card").length;if(!n)return;si=(si+((e.key=="ArrowRight")!=(lang=="fa")?1:-1)+n)%n;stackRender()});
document.addEventListener("pointerdown",e=>{sx=e.target.closest("#projectStack")?e.clientX:null});
document.addEventListener("pointerup",e=>{if(sx==null)return;const dx=e.clientX-sx,n=$$("#grid .card").length;sx=null;if(n&&Math.abs(dx)>50){si=(si+((dx<0)!=(lang=="fa")?1:-1)+n)%n;swiped=true;stackRender()}});
// ---- globe (ported from the original world page)
function initGlobe(){cancelAnimationFrame(globeId);const c=$("#globeCanvas");if(!c)return;const g=c.getContext("2d"),still=mq("(prefers-reduced-motion:reduce)");let rot=0,drag=false,lx=0,size=560;const DPR=Math.min(devicePixelRatio||1,mq("(pointer:coarse)")?1.5:2);
const resize=()=>{const w=c.clientWidth||560;c.width=c.height=w*DPR;g.setTransform(DPR,0,0,DPR,0,0);size=w};
function line(f,n,cx,cy,r){g.beginPath();let pen=false;for(let j=0;j<=64;j++){const [x,y,z]=f(j/64),xr=x*Math.cos(rot)+z*Math.sin(rot),zr=-x*Math.sin(rot)+z*Math.cos(rot);if(zr<-.15){pen=false;continue}g.globalAlpha=.25+.6*Math.max(zr,0);const px=cx+xr*r,py=cy+y*r;pen?g.lineTo(px,py):g.moveTo(px,py);pen=true}g.stroke()}
function draw(){const cx=size/2,cy=size/2,r=size*.36,col=getComputedStyle(document.documentElement).getPropertyValue("--ink");g.clearRect(0,0,size,size);g.strokeStyle=col;g.fillStyle=getComputedStyle(document.documentElement).getPropertyValue("--pop");g.lineWidth=1.6;g.globalAlpha=.9;g.beginPath();g.arc(cx,cy,r,0,7);g.stroke();
for(let i=-3;i<=3;i++){const lat=i/4*Math.PI/2;line(t=>{const a=t*Math.PI*2;return[Math.cos(a)*Math.cos(lat),Math.sin(lat),Math.sin(a)*Math.cos(lat)]},0,cx,cy,r)}
for(let i=0;i<12;i++)line(t=>{const b=t*Math.PI,a=i/12*Math.PI*2;return[Math.sin(b)*Math.cos(a),Math.cos(b),Math.sin(b)*Math.sin(a)]},0,cx,cy,r);
g.globalAlpha=1;const mx=Math.cos(.9)*Math.cos(.35),my=Math.sin(.35),mz=Math.sin(.9)*Math.cos(.35),zr=-mx*Math.sin(rot)+mz*Math.cos(rot);if(zr>0){g.beginPath();g.arc(cx+(mx*Math.cos(rot)+mz*Math.sin(rot))*r,cy-my*r,8,0,7);g.fill()}}
const loop=()=>{if(!drag&&!still)rot+=.0018;draw();globeId=requestAnimationFrame(loop)};
c.onpointerdown=e=>{drag=true;lx=e.clientX;c.setPointerCapture(e.pointerId)};c.onpointermove=e=>{if(!drag)return;rot+=(e.clientX-lx)*.008;lx=e.clientX;draw()};c.onpointerup=c.onpointercancel=()=>drag=false;
addEventListener("resize",()=>{resize();draw()});resize();draw();if(!still)loop()}
// ---- back to top + header hides while scrolling down
const btt=$("#backToTop");let ly=0;addEventListener("scroll",()=>{const y=scrollY;$("header").classList.toggle("nav-hidden",y>ly&&y>200);btt.classList.toggle("show",y>600);ly=y},{passive:true});
btt.onclick=()=>scrollTo({top:0,behavior:mq("(prefers-reduced-motion:reduce)")?"auto":"smooth"});
function initPage(){initMenu();initHero();stackRender();initGlobe();if(!gateDone){gateDone=true;initGate()}}
new MutationObserver(()=>initPage()).observe($("#main"),{childList:true});initPage();

// ---- scroll-driven intro: Ali takes off his hat
let introOff;
function initIntro(){introOff?.();const sec=$("#intro");if(!sec)return;const calm=mq("(prefers-reduced-motion:reduce)"),q=s=>sec.querySelector(s),hat=q("#hat"),arm=q("#arm"),pups=q("#pups"),brows=q("#brows"),lash=q("#lash"),mouth=q("#mouth"),stars=q("#stars"),lids=sec.querySelectorAll(".lid"),T0=q("#iT"),H0=q("#iH"),S0=q("#iS"),C0=q("#iC"),svg=q("#ali");
const cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),ease=t=>t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2,y=X2[lang];let p=calm?1:0,stage=-1,px=0,py=0,blinkT=0,vis=true,raf,off;
const move=ev=>{px=(ev.clientX/innerWidth-.5)*2;py=(ev.clientY/innerHeight-.5)*2};addEventListener("pointermove",move);
const poke=ev=>{blinkT=performance.now()+260;burst(ev,"🎩")};svg.addEventListener("click",poke);
const io=new IntersectionObserver(es=>{vis=es[0].isIntersecting});io.observe(sec);
function paint(now){const t=now/220,e=ease(cl((p-.25)/.5)),open=ease(cl((p-.12)/.2)),sm=ease(cl((p-.6)/.3)),blink=now<blinkT||(now%4200<130)?.92:0,eo=cl(open*(1-blink));
hat.setAttribute("transform",`translate(${130*e} ${-170*ease(cl(e*1.3))+(e>.99?Math.sin(t)*8:0)}) rotate(${26*e+(e>.99?Math.sin(t*.8)*5:0)} 200 110)`);
lids.forEach(l=>l.style.transform=`scaleY(${1-eo})`);lash.style.opacity=eo<.5?1:0;brows.setAttribute("transform",`translate(0 ${-16*open})`);
pups.setAttribute("transform",`translate(${px*5} ${py*4})`);mouth.setAttribute("d",`M172 256Q200 ${256+38*sm} 228 256`);
stars.style.opacity=cl((e-.85)*7);const a=cl((p-.78)*6);arm.style.opacity=a;arm.setAttribute("transform",`rotate(${(1-a)*50+Math.sin(t*1.3)*9*a} 310 420)`);
const st=p<.25?0:p<.7?1:2;if(st!=stage){stage=st;T0.textContent=y["s"+st];S0.style.opacity=C0.style.opacity=st==2?1:0;C0.style.pointerEvents=st==2?"auto":"none";H0.style.opacity=st==0?1:0}}
function loop(now){if(vis){const b=sec.getBoundingClientRect(),tot=sec.offsetHeight-innerHeight;p=calm?1:cl(tot>0?-b.top/tot:1);paint(now)}raf=requestAnimationFrame(loop)}
if(calm){paint(0)}else raf=requestAnimationFrame(loop);
introOff=()=>{cancelAnimationFrame(raf);removeEventListener("pointermove",move);io.disconnect()}}
const _ip=initPage;initPage=function(){_ip();initIntro()};initPage();
