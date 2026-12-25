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
g.innerHTML=`<div class="gstage" aria-hidden="true"><div class="cube"><span title="figma"><svg viewBox="0 0 24 24" role="img" aria-label="figma"><path fill="#F24E1E" d="M15.852 8.981h-4.588V0h4.588c2.476 0 4.49 2.014 4.49 4.49s-2.014 4.491-4.49 4.491zM12.735 7.51h3.117c1.665 0 3.019-1.355 3.019-3.019s-1.355-3.019-3.019-3.019h-3.117V7.51zm0 1.471H8.148c-2.476 0-4.49-2.014-4.49-4.49S5.672 0 8.148 0h4.588v8.981zm-4.587-7.51c-1.665 0-3.019 1.355-3.019 3.019s1.354 3.02 3.019 3.02h3.117V1.471H8.148zm4.587 15.019H8.148c-2.476 0-4.49-2.014-4.49-4.49s2.014-4.49 4.49-4.49h4.588v8.98zM8.148 8.981c-1.665 0-3.019 1.355-3.019 3.019s1.355 3.019 3.019 3.019h3.117V8.981H8.148zM8.172 24c-2.489 0-4.515-2.014-4.515-4.49s2.014-4.49 4.49-4.49h4.588v4.441c0 2.503-2.047 4.539-4.563 4.539zm-.024-7.51a3.023 3.023 0 0 0-3.019 3.019c0 1.665 1.365 3.019 3.044 3.019 1.705 0 3.093-1.376 3.093-3.068v-2.97H8.148zm7.704 0h-.098c-2.476 0-4.49-2.014-4.49-4.49s2.014-4.49 4.49-4.49h.098c2.476 0 4.49 2.014 4.49 4.49s-2.014 4.49-4.49 4.49zm-.097-7.509c-1.665 0-3.019 1.355-3.019 3.019s1.355 3.019 3.019 3.019h.098c1.665 0 3.019-1.355 3.019-3.019s-1.355-3.019-3.019-3.019h-.098z"/></svg></span><span title="wordpress"><svg viewBox="0 0 24 24" role="img" aria-label="wordpress"><path fill="#21759B" d="M21.469 6.825c.84 1.537 1.318 3.3 1.318 5.175 0 3.979-2.156 7.456-5.363 9.325l3.295-9.527c.615-1.54.82-2.771.82-3.864 0-.405-.026-.78-.07-1.11m-7.981.105c.647-.03 1.232-.105 1.232-.105.582-.075.514-.93-.067-.899 0 0-1.755.135-2.88.135-1.064 0-2.85-.15-2.85-.15-.585-.03-.661.855-.075.885 0 0 .54.061 1.125.09l1.68 4.605-2.37 7.08L5.354 6.9c.649-.03 1.234-.1 1.234-.1.585-.075.516-.93-.065-.896 0 0-1.746.138-2.874.138-.2 0-.438-.008-.69-.015C4.911 3.15 8.235 1.215 12 1.215c2.809 0 5.365 1.072 7.286 2.833-.046-.003-.091-.009-.141-.009-1.06 0-1.812.923-1.812 1.914 0 .89.513 1.643 1.06 2.531.411.72.89 1.643.89 2.977 0 .915-.354 1.994-.821 3.479l-1.075 3.585-3.9-11.61.001.014zM12 22.784c-1.059 0-2.081-.153-3.048-.437l3.237-9.406 3.315 9.087c.024.053.05.101.078.149-1.12.393-2.325.609-3.582.609M1.211 12c0-1.564.336-3.05.935-4.39L7.29 21.709C3.694 19.96 1.212 16.271 1.211 12M12 0C5.385 0 0 5.385 0 12s5.385 12 12 12 12-5.385 12-12S18.615 0 12 0"/></svg></span><span title="git"><svg viewBox="0 0 24 24" role="img" aria-label="git"><path fill="#F05032" d="M13.09 23.549a1.54 1.54 0 0 1-2.18 0L.451 13.089a1.54 1.54 0 0 1 0-2.179l7.191-7.19 2.733 2.733a1.85 1.85 0 0 0 .964 2.326v6.66a1.849 1.849 0 1 0 1.54 0V8.957l2.508 2.508a1.85 1.85 0 1 0 1.09-1.09l-2.634-2.634a1.85 1.85 0 0 0-2.378-2.377L8.73 2.63 10.91.451a1.54 1.54 0 0 1 2.179 0l10.459 10.46a1.54 1.54 0 0 1 0 2.179z"/></svg></span><span title="javascript"><svg viewBox="0 0 24 24" role="img" aria-label="javascript"><path fill="#F7DF1E" d="m22.034 18.276c-.175-1.095-.888-2.015-3.003-2.873-.736-.345-1.554-.585-1.797-1.14-.091-.33-.105-.51-.046-.705.15-.646.915-.84 1.515-.66.39.12.75.42.976.9 1.034-.676 1.034-.676 1.755-1.125-.27-.42-.404-.601-.586-.78-.63-.705-1.469-1.065-2.834-1.034l-.705.089c-.676.165-1.32.525-1.71 1.005-1.14 1.291-.811 3.541.569 4.471 1.365 1.02 3.361 1.244 3.616 2.205.24 1.17-.87 1.545-1.966 1.41-.811-.18-1.26-.586-1.755-1.336l-1.83 1.051c.21.48.45.689.81 1.109 1.74 1.756 6.09 1.666 6.871-1.004.029-.09.24-.705.074-1.65l.046.067zm-8.983-7.245h-2.248c0 1.938-.009 3.864-.009 5.805 0 1.232.063 2.363-.138 2.711-.33.689-1.18.601-1.566.48-.396-.196-.597-.466-.83-.855-.063-.105-.11-.196-.127-.196l-1.825 1.125c.305.63.75 1.172 1.324 1.517.855.51 2.004.675 3.207.405.783-.226 1.458-.691 1.811-1.411.51-.93.402-2.07.397-3.346.012-2.054 0-4.109 0-6.179l.004-.056z"/></svg></span><span title="flutter"><svg viewBox="0 0 24 24" role="img" aria-label="flutter"><path fill="#02569B" d="M14.314 0L2.3 12 6 15.7 21.684.013h-7.357zm.014 11.072L7.857 17.53l6.47 6.47H21.7l-6.46-6.468 6.46-6.46h-7.37z"/></svg></span><span title="dart"><svg viewBox="0 0 24 24" role="img" aria-label="dart"><path fill="#0175C2" d="M4.105 4.105S9.158 1.58 11.684.316a3.079 3.079 0 0 1 1.481-.315c.766.047 1.677.788 1.677.788L24 9.948v9.789h-4.263V24H9.789l-9-9C.303 14.5 0 13.795 0 13.105c0-.319.18-.818.316-1.105l3.789-7.895zm.679.679v11.787c.002.543.021 1.024.498 1.508L10.204 23h8.533v-4.263L4.784 4.784zm12.055-.678c-.899-.896-1.809-1.78-2.74-2.643-.302-.267-.567-.468-1.07-.462-.37.014-.87.195-.87.195L6.341 4.105l10.498.001z"/></svg></span></div></div><h1 id="gt">${T.heroTitle}</h1><p>${T.heroSub}</p><div class="row" style="justify-content:center"><button class="primary" id="gIn">${T.gateEnter}</button><button id="gOff">${T.gateEnterSilent}</button></div>`;
document.body.prepend(g);const shell=$$("header,main,footer,#player");shell.forEach(e=>e.inert=true);document.body.style.overflow="hidden";
// ---- cube: free drag rotate any direction/amount (mouse + touch), inertia, auto-rotate resumes from current angle after idle
const cube=g.querySelector(".cube"),stage=g.querySelector(".gstage"),still=mq("(prefers-reduced-motion:reduce)");
let rx=-22,ry=0,vx=0,vy=still?0:36,idle=0,drag=null,last=performance.now(),cubeRaf;
(function cubeLoop(now){const dt=Math.min((now-last)/1000,.05);last=now;
if(!drag){if(idle>0){idle-=dt;const decay=Math.exp(-2.2*dt);vx*=decay;vy*=decay;rx+=vx*dt;ry+=vy*dt}
else if(!still){vy+=(36-vy)*Math.min(1,dt*1.5);ry+=vy*dt}}
cube.style.transform=`rotateX(${rx}deg) rotateY(${ry}deg)`;cubeRaf=requestAnimationFrame(cubeLoop)})(last);
stage.onpointerdown=e=>{drag={x:e.clientX,y:e.clientY,t:performance.now()};vx=vy=0;idle=0;stage.setPointerCapture(e.pointerId);stage.classList.add("dragging");e.preventDefault()};
stage.onpointermove=e=>{if(!drag)return;const now=performance.now(),dt=Math.max((now-drag.t)/1000,.001),dx=e.clientX-drag.x,dy=e.clientY-drag.y;
ry+=dx*.45;rx-=dy*.45;
vy=vy*.7+dx*.45/dt*.3;vx=vx*.7-dy*.45/dt*.3;
drag={x:e.clientX,y:e.clientY,t:now}};
stage.onpointerup=stage.onpointercancel=()=>{if(!drag)return;drag=null;stage.classList.remove("dragging");idle=2.5;if(still)vx=vy=idle=0};
const enter=a=>{if(g.dataset.d)return;g.dataset.d=1;cancelAnimationFrame(cubeRaf);wanted=a;ss.set("aliGate","1");sync();g.classList.add("out");document.body.style.overflow="";shell.forEach(e=>e.inert=false);if(a)play();setTimeout(()=>g.remove(),650)};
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
function initHero(){heroOff?.();const hero=$(".hero"),cv=$("#heroCanvas"),cnt=$("#frameCount");if(!hero||!cv||!mq("(min-width:721px) and (pointer:fine) and (prefers-reduced-motion:no-preference)"))return;
const N=132,imgs=new Array(N),ctx=cv.getContext("2d",{alpha:false});let cur=0,tgt=0,shown=-1,raf=0,dead=false;
const src=i=>"images/hero-seq/f"+String(i+1).padStart(3,"0")+".webp";
const load=i=>{if(imgs[i])return;const im=new Image;im.decoding="async";im.onload=()=>{imgs[i]=im;if(i==0)cv.classList.add("on");draw(true)};im.src=src(i)};
// progressive: every 8th first, then fill
for(let i=0;i<N;i+=8)load(i);load(N-1);setTimeout(()=>{for(let i=0;i<N;i++)load(i)},600);
const nearest=i=>{for(let d=0;d<N;d++){if(imgs[i-d])return imgs[i-d];if(imgs[i+d])return imgs[i+d]}return null};
function draw(force){const ix=Math.round(cur*(N-1));if(!force&&ix==shown)return;const im=nearest(ix);if(!im)return;shown=ix;
const r=cv.getBoundingClientRect(),dpr=Math.min(devicePixelRatio||1,1.5),W=Math.round(r.width*dpr),H=Math.round(r.height*dpr);
if(cv.width!=W||cv.height!=H){cv.width=W;cv.height=H}
const sc=Math.max(W/im.width,H/im.height),w=im.width*sc,h=im.height*sc;ctx.imageSmoothingQuality="high";ctx.drawImage(im,(W-w)/2,(H-h)/2,w,h)}
const upd=()=>{const b=hero.getBoundingClientRect(),tot=hero.offsetHeight-innerHeight;tgt=tot>0?Math.min(Math.max(-b.top/tot,0),1):0;
cnt.textContent=String(Math.min(Math.floor(tgt*30),29)+1).padStart(2,"0");if(!raf)raf=requestAnimationFrame(loop)};
const loop=()=>{raf=0;if(dead)return;cur+=(tgt-cur)*.18;if(Math.abs(tgt-cur)<.0004)cur=tgt;draw();if(cur!=tgt)raf=requestAnimationFrame(loop)};
addEventListener("scroll",upd,{passive:true});addEventListener("resize",upd);
heroOff=()=>{dead=true;removeEventListener("scroll",upd);removeEventListener("resize",upd)};upd()}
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
