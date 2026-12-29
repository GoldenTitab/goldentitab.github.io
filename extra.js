const ss={get(k){try{return sessionStorage.getItem(k)}catch{return null}},set(k,v){try{sessionStorage.setItem(k,v)}catch{}}},mq=q=>matchMedia(q).matches;
let wanted=ss.get("aliMW")!=="0",si=0,heroOff,gateDone=false,swiped=false,sx=null;
const slowNet=()=>{const c=navigator.connection;return!!(c&&(c.saveData||/2g/.test(c.effectiveType||"")))};
let heroImgs,psstImgs; // caches survive re-init so frames are never re-requested
const frameCache=(store,N)=>store||new Map();
function makeLoader(cache,dir,onLoad){const pending=new Set(),queue=[];let active=0;
const pump=()=>{while(active<6&&queue.length){const i=queue.shift();if(cache.has(i)){pending.delete(i);continue}active++;const im=new Image;im.decoding="async";im.fetchPriority="low";im.onload=()=>{cache.set(i,im);pending.delete(i);active--;onLoad(i);pump()};im.onerror=()=>{pending.delete(i);active--;pump()};im.src=dir+"/f"+String(i+1).padStart(3,"0")+".webp"}};
return i=>{if(cache.has(i)||pending.has(i))return;pending.add(i);queue.push(i);pump()}}
// ---- music: starts on entering the site (gate click), resumes across pages
const sync=()=>{ss.set("aliMW",wanted?"1":"0");if(au.currentTime>0)ss.set("aliMT",au.currentTime)};
function wire(){if(ac||!location.protocol.startsWith("http")||!navigator.userActivation?.hasBeenActive)return;ac=new AudioContext;an=ac.createAnalyser();an.fftSize=64;ac.createMediaElementSource(au).connect(an).connect(ac.destination);ac.resume()}
function play(){au.preload="auto";const t=+ss.get("aliMT")||0;if(t&&!au.dataset.s){au.dataset.s=1;au.addEventListener("loadedmetadata",()=>{if(t<au.duration-1)au.currentTime=t},{once:true})}
wire();return au.play().catch(()=>{const r=()=>{if(wanted){wire();au.play().catch(()=>{})}};["pointerup","keydown","touchend","click"].forEach(v=>addEventListener(v,r,{once:true,capture:true}))})}
function toggleM(){wanted=!wanted;wanted?play():au.pause();sync()}
music=toggleM;$("#play").onclick=toggleM;
au.addEventListener("timeupdate",()=>{if(Date.now()-(au.ls||0)>3000){au.ls=Date.now();sync()}});addEventListener("pagehide",sync);
au.addEventListener("play",()=>{const p=$("#play");p.setAttribute("aria-pressed","true");p.setAttribute("aria-label",x.musicPause)});au.addEventListener("pause",()=>{const p=$("#play");p.setAttribute("aria-pressed","false");p.setAttribute("aria-label",x.music)});
au.addEventListener("error",()=>{wanted=false;sync()});
// ---- gate
function initGate(){if(!ss.get("aliGate")&&(PAGE!="index"||location.hash)){wanted=false;ss.set("aliGate","1");sync();return}if(ss.get("aliGate")){if(wanted)play();return}
const g=document.createElement("div");g.id="gate";g.setAttribute("role","dialog");g.setAttribute("aria-modal","true");g.setAttribute("aria-labelledby","gt");
g.innerHTML=`<div class="gstage" aria-hidden="true"><div class="cube"><span title="figma"><svg viewBox="0 0 24 24" aria-hidden="true" data-logo="figma"><path fill="#F24E1E" d="M15.852 8.981h-4.588V0h4.588c2.476 0 4.49 2.014 4.49 4.49s-2.014 4.491-4.49 4.491zM12.735 7.51h3.117c1.665 0 3.019-1.355 3.019-3.019s-1.355-3.019-3.019-3.019h-3.117V7.51zm0 1.471H8.148c-2.476 0-4.49-2.014-4.49-4.49S5.672 0 8.148 0h4.588v8.981zm-4.587-7.51c-1.665 0-3.019 1.355-3.019 3.019s1.354 3.02 3.019 3.02h3.117V1.471H8.148zm4.587 15.019H8.148c-2.476 0-4.49-2.014-4.49-4.49s2.014-4.49 4.49-4.49h4.588v8.98zM8.148 8.981c-1.665 0-3.019 1.355-3.019 3.019s1.355 3.019 3.019 3.019h3.117V8.981H8.148zM8.172 24c-2.489 0-4.515-2.014-4.515-4.49s2.014-4.49 4.49-4.49h4.588v4.441c0 2.503-2.047 4.539-4.563 4.539zm-.024-7.51a3.023 3.023 0 0 0-3.019 3.019c0 1.665 1.365 3.019 3.044 3.019 1.705 0 3.093-1.376 3.093-3.068v-2.97H8.148zm7.704 0h-.098c-2.476 0-4.49-2.014-4.49-4.49s2.014-4.49 4.49-4.49h.098c2.476 0 4.49 2.014 4.49 4.49s-2.014 4.49-4.49 4.49zm-.097-7.509c-1.665 0-3.019 1.355-3.019 3.019s1.355 3.019 3.019 3.019h.098c1.665 0 3.019-1.355 3.019-3.019s-1.355-3.019-3.019-3.019h-.098z"/></svg></span><span title="wordpress"><svg viewBox="0 0 24 24" aria-hidden="true" data-logo="wordpress"><path fill="#21759B" d="M21.469 6.825c.84 1.537 1.318 3.3 1.318 5.175 0 3.979-2.156 7.456-5.363 9.325l3.295-9.527c.615-1.54.82-2.771.82-3.864 0-.405-.026-.78-.07-1.11m-7.981.105c.647-.03 1.232-.105 1.232-.105.582-.075.514-.93-.067-.899 0 0-1.755.135-2.88.135-1.064 0-2.85-.15-2.85-.15-.585-.03-.661.855-.075.885 0 0 .54.061 1.125.09l1.68 4.605-2.37 7.08L5.354 6.9c.649-.03 1.234-.1 1.234-.1.585-.075.516-.93-.065-.896 0 0-1.746.138-2.874.138-.2 0-.438-.008-.69-.015C4.911 3.15 8.235 1.215 12 1.215c2.809 0 5.365 1.072 7.286 2.833-.046-.003-.091-.009-.141-.009-1.06 0-1.812.923-1.812 1.914 0 .89.513 1.643 1.06 2.531.411.72.89 1.643.89 2.977 0 .915-.354 1.994-.821 3.479l-1.075 3.585-3.9-11.61.001.014zM12 22.784c-1.059 0-2.081-.153-3.048-.437l3.237-9.406 3.315 9.087c.024.053.05.101.078.149-1.12.393-2.325.609-3.582.609M1.211 12c0-1.564.336-3.05.935-4.39L7.29 21.709C3.694 19.96 1.212 16.271 1.211 12M12 0C5.385 0 0 5.385 0 12s5.385 12 12 12 12-5.385 12-12S18.615 0 12 0"/></svg></span><span title="git"><svg viewBox="0 0 24 24" aria-hidden="true" data-logo="git"><path fill="#F05032" d="M13.09 23.549a1.54 1.54 0 0 1-2.18 0L.451 13.089a1.54 1.54 0 0 1 0-2.179l7.191-7.19 2.733 2.733a1.85 1.85 0 0 0 .964 2.326v6.66a1.849 1.849 0 1 0 1.54 0V8.957l2.508 2.508a1.85 1.85 0 1 0 1.09-1.09l-2.634-2.634a1.85 1.85 0 0 0-2.378-2.377L8.73 2.63 10.91.451a1.54 1.54 0 0 1 2.179 0l10.459 10.46a1.54 1.54 0 0 1 0 2.179z"/></svg></span><span title="javascript"><svg viewBox="0 0 24 24" aria-hidden="true" data-logo="javascript"><path fill="#F7DF1E" d="m22.034 18.276c-.175-1.095-.888-2.015-3.003-2.873-.736-.345-1.554-.585-1.797-1.14-.091-.33-.105-.51-.046-.705.15-.646.915-.84 1.515-.66.39.12.75.42.976.9 1.034-.676 1.034-.676 1.755-1.125-.27-.42-.404-.601-.586-.78-.63-.705-1.469-1.065-2.834-1.034l-.705.089c-.676.165-1.32.525-1.71 1.005-1.14 1.291-.811 3.541.569 4.471 1.365 1.02 3.361 1.244 3.616 2.205.24 1.17-.87 1.545-1.966 1.41-.811-.18-1.26-.586-1.755-1.336l-1.83 1.051c.21.48.45.689.81 1.109 1.74 1.756 6.09 1.666 6.871-1.004.029-.09.24-.705.074-1.65l.046.067zm-8.983-7.245h-2.248c0 1.938-.009 3.864-.009 5.805 0 1.232.063 2.363-.138 2.711-.33.689-1.18.601-1.566.48-.396-.196-.597-.466-.83-.855-.063-.105-.11-.196-.127-.196l-1.825 1.125c.305.63.75 1.172 1.324 1.517.855.51 2.004.675 3.207.405.783-.226 1.458-.691 1.811-1.411.51-.93.402-2.07.397-3.346.012-2.054 0-4.109 0-6.179l.004-.056z"/></svg></span><span title="flutter"><svg viewBox="0 0 24 24" aria-hidden="true" data-logo="flutter"><path fill="#02569B" d="M14.314 0L2.3 12 6 15.7 21.684.013h-7.357zm.014 11.072L7.857 17.53l6.47 6.47H21.7l-6.46-6.468 6.46-6.46h-7.37z"/></svg></span><span title="dart"><svg viewBox="0 0 24 24" aria-hidden="true" data-logo="dart"><path fill="#0175C2" d="M4.105 4.105S9.158 1.58 11.684.316a3.079 3.079 0 0 1 1.481-.315c.766.047 1.677.788 1.677.788L24 9.948v9.789h-4.263V24H9.789l-9-9C.303 14.5 0 13.795 0 13.105c0-.319.18-.818.316-1.105l3.789-7.895zm.679.679v11.787c.002.543.021 1.024.498 1.508L10.204 23h8.533v-4.263L4.784 4.784zm12.055-.678c-.899-.896-1.809-1.78-2.74-2.643-.302-.267-.567-.468-1.07-.462-.37.014-.87.195-.87.195L6.341 4.105l10.498.001z"/></svg></span></div></div><h1 id="gt">${T.heroTitle}</h1><p>${T.heroSub}</p><div class="row" style="justify-content:center"><button type="button" class="primary" id="gIn">${T.gateEnter}</button><button type="button" id="gOff">${T.gateEnterSilent}</button></div>`;
document.body.prepend(g);const shell=$$("header,main,footer,#skip,#backToTop");shell.forEach(e=>e.inert=true);document.body.style.overflow="hidden";
// ---- cube: free drag rotate any direction/amount (mouse + touch), inertia, auto-rotate resumes from current angle after idle
const cube=g.querySelector(".cube"),stage=g.querySelector(".gstage"),rmq=matchMedia("(prefers-reduced-motion:reduce)");
let rx=-22,ry=0,vx=0,vy=rmq.matches?0:36,idle=0,drag=null,last=performance.now(),cubeRaf=0;
const paintCube=()=>cube.style.transform=`rotateX(${rx}deg) rotateY(${ry}deg)`;paintCube();
function cubeLoop(now){cubeRaf=0;if(rmq.matches)return;const dt=Math.min((now-last)/1000,.05);last=now;
if(!drag){if(idle>0){idle-=dt;const decay=Math.exp(-2.2*dt);vx*=decay;vy*=decay;rx+=vx*dt;ry+=vy*dt}
else{vy+=(36-vy)*Math.min(1,dt*1.5);ry+=vy*dt}}
paintCube();cubeRaf=requestAnimationFrame(cubeLoop)}
const startCube=()=>{if(!rmq.matches&&!cubeRaf){last=performance.now();cubeRaf=requestAnimationFrame(cubeLoop)}};
const onRM=()=>{vx=vy=idle=0;if(rmq.matches){cancelAnimationFrame(cubeRaf);cubeRaf=0;rmq.removeEventListener?rmq.removeEventListener("change",onRM):rmq.removeListener(onRM);stage.onpointerdown=stage.onpointermove=stage.onpointerup=stage.onpointercancel=null;cubeRaf=0;paintCube()}else startCube()};
rmq.addEventListener?rmq.addEventListener("change",onRM):rmq.addListener(onRM);startCube();
stage.onpointerdown=e=>{drag={x:e.clientX,y:e.clientY,t:performance.now()};vx=vy=0;idle=0;stage.setPointerCapture(e.pointerId);stage.classList.add("dragging");e.preventDefault()};
stage.onpointermove=e=>{if(!drag)return;const now=performance.now(),dt=Math.max((now-drag.t)/1000,.001),dx=e.clientX-drag.x,dy=e.clientY-drag.y;
ry-=dx*.45;rx-=dy*.45;paintCube();
vy=vy*.7-dx*.45/dt*.3;vx=vx*.7-dy*.45/dt*.3;
drag={x:e.clientX,y:e.clientY,t:now}};
stage.onpointerup=stage.onpointercancel=()=>{if(!drag)return;drag=null;stage.classList.remove("dragging");if(rmq.matches){vx=vy=idle=0;paintCube()}else idle=2.5};
const enter=a=>{if(g.dataset.d)return;g.dataset.d=1;cancelAnimationFrame(cubeRaf);wanted=a;ss.set("aliGate","1");sync();g.classList.add("out");document.body.style.overflow="";shell.forEach(e=>e.inert=false);if(a)play();setTimeout(()=>g.remove(),650)};
$("#gIn").onclick=()=>enter(true);$("#gOff").onclick=()=>enter(false);g.addEventListener("keydown",e=>{if(e.key=="Escape")enter(false)});$("#gIn").focus({preventScroll:true})}
// ---- hero frames (scroll driven, as the original)
function initHero(){heroOff?.();const hero=$(".hero"),cv=$("#heroCanvas"),cnt=$("#frameCount");if(!hero||!cv||!mq("(min-width:721px) and (pointer:fine) and (prefers-reduced-motion:no-preference)"))return;
const N=180,cache=heroImgs=frameCache(heroImgs,N),ctx=cv.getContext("2d",{alpha:false});let cur=0,tgt=0,shown=-1,raf=0,dead=false,visible=false,lastValid=cache.get(0)||null;if(lastValid)cv.classList.add("on");
const load=makeLoader(cache,"images/hero-seq",()=>draw(true));
const step=slowNet()?24:12,near=slowNet()?0:10;
const want=ix=>{for(let i=0;i<N;i+=step)load(i);load(N-1);for(let i=Math.max(0,ix-near);i<=Math.min(N-1,ix+near);i++)load(i);
for(const k of cache.keys())if(k%step&&k!==N-1&&Math.abs(k-ix)>Math.max(near*3,step*2))cache.delete(k)};
const nearest=i=>{for(let d=0;d<N;d++){if(cache.has(i-d))return cache.get(i-d);if(cache.has(i+d))return cache.get(i+d)}return lastValid};
function draw(force){const e=cur*cur*(3-2*cur),ix=Math.round(e*(N-1));if(!force&&ix==shown)return;const im=nearest(ix);if(!im)return;lastValid=im;shown=ix;cv.classList.add("on");
const r=cv.getBoundingClientRect(),dpr=Math.min(devicePixelRatio||1,1.5),W=Math.round(r.width*dpr),H=Math.round(r.height*dpr);if(!W||!H)return;
if(cv.width!=W||cv.height!=H){cv.width=W;cv.height=H}
const sc=Math.max(W/im.width,H/im.height),w=im.width*sc,h=im.height*sc;ctx.imageSmoothingQuality="high";ctx.drawImage(im,(W-w)/2,(H-h)/2,w,h)}
const upd=()=>{const b=hero.getBoundingClientRect(),tot=hero.offsetHeight-innerHeight;tgt=tot>0?Math.min(Math.max(-b.top/tot,0),1):0;
cnt.textContent=String(Math.min(Math.floor(tgt*180),179)+1).padStart(3,"0");if(visible)want(Math.round(tgt*(N-1)));if(visible&&!raf)raf=requestAnimationFrame(loop)};
let lt=0;const loop=now=>{raf=0;if(dead||!visible)return;const dt=Math.min(now-(lt||now),50);lt=now;cur+=(tgt-cur)*(1-Math.exp(-dt/120));if(Math.abs(tgt-cur)<.0004)cur=tgt;draw();const hin=hero.querySelector(".hero-in");if(hin){const f=Math.min(Math.max((cur-.55)/.35,0),1);hin.style.opacity=1-f;hin.style.transform=`translateY(${-40*f}px)`;hin.inert=f>=1;hin.style.visibility=f>=1?"hidden":""}if(cur!=tgt)raf=requestAnimationFrame(loop)};
let io=null;if(window.IntersectionObserver){io=new IntersectionObserver(es=>{visible=es.some(e=>e.isIntersecting);if(visible)upd()},{rootMargin:"50% 0px"});io.observe(hero)}else{visible=true}
addEventListener("scroll",upd,{passive:true});addEventListener("resize",upd);
heroOff=()=>{dead=true;io?.disconnect();cancelAnimationFrame(raf);removeEventListener("scroll",upd);removeEventListener("resize",upd)};upd()}
// ---- project stack
let prevActive=null;function stackRender(){const st=$("#projectStack");if(!st)return;const hadFocus=st.contains(document.activeElement)||$("#projectIndexStrip")?.contains(document.activeElement);const ids=$$("#grid .card").map(c=>+c.dataset.p);if(si>=ids.length)si=0;const activeId=ids[si]??null;if(prevActive!==null&&activeId!==null&&activeId!==prevActive){const a=$("#projAnn");if(a)a.textContent=name(P.find(q=>q.n==activeId))}if(activeId!==null)prevActive=activeId;const pad=n=>String(n).padStart(2,"0");
st.innerHTML=ids.map((n,i)=>{const p=P.find(q=>q.n==n);return `<a class="stack-card${i==si?" is-active":""}" href="case-${p.img}.html" aria-hidden="${i!=si}" tabindex="${i==si?0:-1}"><div class="pimg"><img src="images/project-${p.img}.webp" alt="${T["project"+n+"Alt"]}" width="1200" height="600" loading="lazy" decoding="async">${["vault","cipher","stimme"].includes(p.img)?`<img class="proj-logo" src="images/logo-${p.img}.webp" alt="" width="56" height="56" loading="lazy" decoding="async">`:""}</div><div class="pbody"><div><p class="tags" dir="ltr">${pad(n)} / ${D.meta[n-1]}</p><h3>${name(p)}</h3><p>${desc(p)}</p></div><div class="pfoot"><span class="tags" dir="ltr">${p.tags}</span><b>${T.caseCta}</b></div></div></a>`}).join("")||`<p>${x.none}</p>`;
$("#stackCurrent").textContent=ids.length?si+1:0;$("#stackTotal").textContent=ids.length;
$("#projectIndexStrip").innerHTML=ids.map((n,i)=>`<button type="button" data-si="${i}" aria-pressed="${i==si}"><span dir="ltr">${pad(n)}</span> ${name(P.find(q=>q.n==n))}</button>`).join("");if(hadFocus)$(".stack-card.is-active")?.focus({preventScroll:true})}
const _cards=cards;cards=function(){_cards();si=0;stackRender()};
document.addEventListener("click",e=>{if(swiped&&e.target.closest("#projectStack")){e.preventDefault();swiped=false;return}const b=e.target.closest("[data-st],[data-si],[data-v]");if(!b)return;const n=$$("#grid .card").length;
if(b.dataset.v){view=b.dataset.v;try{localStorage.setItem("aliView",view)}catch{}$("#work").dataset.view=view;$$("[data-v]").forEach(v=>v.setAttribute("aria-pressed",v==b));return}
if(!n)return;if(b.dataset.st)si=(si+ +b.dataset.st+n)%n;else si=+b.dataset.si;stackRender()},true);
document.addEventListener("keydown",e=>{const w=$(".stack-wrap");if(!w||!/^Arrow(Left|Right)$/.test(e.key)||/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)||!(w.contains(document.activeElement)||w.matches(":hover")))return;const n=$$("#grid .card").length;if(!n)return;si=(si+((e.key=="ArrowRight")!=(lang=="fa")?1:-1)+n)%n;stackRender()});
document.addEventListener("pointerdown",e=>{swiped=false;sx=e.target.closest("#projectStack")?e.clientX:null});
document.addEventListener("pointerup",e=>{if(sx==null)return;const dx=e.clientX-sx,n=$$("#grid .card").length;sx=null;if(n&&Math.abs(dx)>50){si=(si+((dx<0)!=(lang=="fa")?1:-1)+n)%n;swiped=true;setTimeout(()=>swiped=false,400);stackRender()}});
// ---- back to top + header hides while scrolling down
const btt=$("#backToTop");let ly=0;addEventListener("scroll",()=>{const y=scrollY;$("header").classList.toggle("nav-hidden",y>ly&&y>200);btt.classList.toggle("show",y>600);ly=y},{passive:true});
btt.onclick=()=>{scrollTo({top:0,behavior:mq("(prefers-reduced-motion:reduce)")?"auto":"smooth"});$("#main").focus({preventScroll:true})};
function initPage(){initHero();stackRender();if(!gateDone){gateDone=true;initGate()}}
new MutationObserver(()=>initPage()).observe($("#main"),{childList:true});

// ---- scroll-driven intro: Ali looks up from laptop (frame sequence)
let introOff;
function initIntro(){introOff?.();const sec=$("#intro");if(!sec)return;const calm=mq("(prefers-reduced-motion:reduce)"),q=s=>sec.querySelector(s),cv=q("#introCanvas"),T0=q("#iT"),H0=q("#iH"),S0=q("#iS"),C0=q("#iC"),y=X2[lang];
const N=96,cache=psstImgs=frameCache(psstImgs,N),ctx=cv.getContext("2d",{alpha:false});let cur=calm?1:0,tgt=cur,shown=-1,stage=-1,raf=0,dead=false,visible=false,lastValid=cache.get(calm?N-1:0)||null;if(lastValid)cv.classList.add("on");
const load=makeLoader(cache,"images/psst-seq",()=>draw(true));
const step=slowNet()?16:8,near=slowNet()?0:8;
const want=ix=>{if(calm){load(N-1);return}for(let i=0;i<N;i+=step)load(i);load(N-1);for(let i=Math.max(0,ix-near);i<=Math.min(N-1,ix+near);i++)load(i);
for(const k of cache.keys())if(k%step&&k!==N-1&&Math.abs(k-ix)>Math.max(near*3,step*2))cache.delete(k)};
const nearest=i=>{for(let d=0;d<N;d++){if(cache.has(i-d))return cache.get(i-d);if(cache.has(i+d))return cache.get(i+d)}return lastValid};
function draw(force){const ix=Math.round(cur*(N-1));if(!force&&ix==shown)return;const im=nearest(ix);if(!im)return;lastValid=im;shown=ix;cv.classList.add("on");const r=cv.getBoundingClientRect(),dpr=Math.min(devicePixelRatio||1,1.5),W=Math.round(r.width*dpr),H=Math.round(r.height*dpr);if(!W||!H)return;if(cv.width!=W||cv.height!=H){cv.width=W;cv.height=H}const sc=Math.max(W/im.width,H/im.height),w=im.width*sc,h=im.height*sc;ctx.imageSmoothingQuality="high";ctx.drawImage(im,(W-w)/2,(H-h)/2,w,h)}
const upd=()=>{const b=sec.getBoundingClientRect(),tot=sec.offsetHeight-innerHeight;tgt=calm?1:(tot>0?Math.min(Math.max(-b.top/tot,0),1):0);
const st=tgt<.3?0:tgt<.75?1:2;if(st!=stage){stage=st;T0.textContent=y["s"+st];S0.style.opacity=C0.style.opacity=st==2?1:0;C0.style.pointerEvents=st==2?"auto":"none";C0.tabIndex=st==2?0:-1;if(st==2)C0.removeAttribute("aria-hidden");else C0.setAttribute("aria-hidden","true");H0.style.opacity=st==0?1:0}
if(visible)want(Math.round(tgt*(N-1)));if(visible&&!raf)raf=requestAnimationFrame(loop)};
let lt=0;const loop=now=>{raf=0;if(dead||!visible)return;const dt=Math.min(now-(lt||now),50);lt=now;cur+=calm?(tgt-cur):(tgt-cur)*(1-Math.exp(-dt/120));if(Math.abs(tgt-cur)<.0004)cur=tgt;draw();const win=(a,b)=>Math.min(Math.max((cur-a)/(b-a),0),1);H0.style.opacity=1-win(.18,.3);const fin=win(.72,.88);S0.style.opacity=C0.style.opacity=fin;S0.style.transform=C0.style.transform=`translateY(${24*(1-fin)}px)`;T0.style.transform=`translateY(${-18*win(.3,.75)}px)`;if(cur!=tgt)raf=requestAnimationFrame(loop)};
let io=null;if(window.IntersectionObserver){io=new IntersectionObserver(es=>{visible=es.some(e=>e.isIntersecting);if(visible)upd()},{rootMargin:"50% 0px"});io.observe(sec)}else{visible=true}
addEventListener("scroll",upd,{passive:true});addEventListener("resize",upd);
introOff=()=>{dead=true;io?.disconnect();cancelAnimationFrame(raf);removeEventListener("scroll",upd);removeEventListener("resize",upd)};upd()}
const _ip=initPage;initPage=function(){_ip();initIntro()};initPage();
