const calm=matchMedia("(prefers-reduced-motion:reduce)").matches;
// music + equalizer
const au=new Audio("audio/theme.mp3");au.loop=true;au.preload="none";au.volume=.5;
let an,ac,bins=new Uint8Array(32),level=0;
async function music(){if(!au.paused)return au.pause();
if(!ac&&location.protocol.startsWith("http")){ac=new AudioContext;an=ac.createAnalyser();an.fftSize=64;ac.createMediaElementSource(au).connect(an).connect(ac.destination)}
try{await ac?.resume();await au.play()}catch{toast(lang=="fa"?"پخش موزیک ممکن نشد":"Could not play music")}}
au.onplay=()=>$("#play").textContent="❚❚";au.onpause=()=>$("#play").textContent="▶";
$("#play").onclick=music;$("#vol").oninput=e=>au.volume=e.target.value;
// aurora sky follows pointer and music
const sky=$("#sky"),g=sky.getContext("2d"),eq=$("#eq").getContext("2d");let mx=.5,my=.3;
const size=()=>{sky.width=innerWidth/3;sky.height=innerHeight/3};size();addEventListener("resize",size);
addEventListener("pointermove",e=>{mx=e.clientX/innerWidth;my=e.clientY/innerHeight});
function frame(t){const W=sky.width,H=sky.height;if(an)an.getByteFrequencyData(bins);level=au.paused?0:bins.reduce((a,b)=>a+b,0)/8160;
g.clearRect(0,0,W,H);for(let i=0;i<3;i++){const X0=W*(.2+.3*i+.12*Math.sin(t/3000+i*2))+(mx-.5)*40*(i+1),Y=H*(.25+.2*Math.cos(t/4000+i))+(my-.5)*30,R=Math.max(W,H)*(.3+level*.25),c=g.createRadialGradient(X0,Y,0,X0,Y,R);
c.addColorStop(0,`hsla(${+h-40+i*55},85%,60%,.45)`);c.addColorStop(1,"transparent");g.fillStyle=c;g.fillRect(0,0,W,H)}
eq.clearRect(0,0,80,32);eq.fillStyle=getComputedStyle(document.body).color;for(let i=0;i<10;i++){const v=au.paused?2:Math.max(2,bins[i*2]/8);eq.fillRect(i*8,32-v,5,v)}
if(!calm)requestAnimationFrame(frame)}requestAnimationFrame(frame);
function burst(e,ch){if(calm)return;for(let i=0;i<14;i++){const s=document.createElement("span");s.className="bit";s.textContent=ch;s.style.left=e.clientX+"px";s.style.top=e.clientY+"px";document.body.append(s);
s.animate([{},{transform:`translate(${Math.random()*240-120}px,${-Math.random()*220}px) rotate(${Math.random()*360}deg)`,opacity:0}],{duration:900}).onfinish=()=>s.remove()}}
// playground
const L=()=>lang=="fa"?{nav:"زمین بازی",title:"با مهارت‌هام بازی کن",fl:"فلاتر و دارت: دکمه رو بزن",fix:"تعمیر کیبورد اشتباه",ph:"مثلا sghl رو تایپ کن",de:"کارت آلمانی: برای معنی بزن",term:"ترمینال (help رو بنویس)",chat:"از من بپرس",hi:"سلام! یه سؤال انتخاب کن 👋",qa:[["چی کار می‌کنی؟","طراحی UI/UX و ساخت اپ با فلاتر."],["می‌تونیم همکاری کنیم؟","آره! برای پروژه فریلنس، همکاری و کارآموزی آماده‌ام."],["الان چی یاد می‌گیری؟","فلاتر، دارت و آلمانی."]],send:"پیام بفرست",like:"تشویق"}:{nav:"Playground",title:"Play with my skills",fl:"Flutter & Dart: tap the button",fix:"Wrong keyboard fixer",ph:"Try typing sghl",de:"German card: tap for meaning",term:"Terminal (type help)",chat:"Ask me",hi:"Hi! Pick a question 👋",qa:[["What do you do?","UI/UX design and Flutter apps."],["Can we work together?","Yes! Open to freelance, collaboration and internships."],["What are you learning?","Flutter, Dart and German."]],send:"Send a message",like:"Cheer"};
const EN="qwertyuiop[]asdfghjkl;'zxcvbnm,",FA="ضصثقفغعهخحجچشسیبلاتنمکگظطزرذدپو";
const DE=[["der Entwurf","design, draft","طرح"],["die Oberfläche","interface","رابط"],["lernen","to learn","یاد گرفتن"],["das Werkzeug","tool","ابزار"]];
let taps=0,card=0,flip=false;
const bubble=(t,me)=>{const p=document.createElement("p");p.textContent=t;if(me)p.className="me";$("#chat").append(p);$("#chat").scrollTop=1e5};
const print=t=>{const o=$("#out");o.textContent+=t+"\n";o.scrollTop=1e5};
function command(v){const [c,a]=v.trim().toLowerCase().split(" ");print("> "+v);
const C={help:()=>print("skills, projects, open <1-8>, music, theme, party, hire, clear"),skills:()=>print("HTML, Figma, Flutter, Dart, Git, CSS, WordPress, Firebase, JavaScript"),projects:()=>P.forEach(p=>print(p.n+". "+name(p))),open:()=>P.some(p=>p.n==a)?open(a):print("open 1-8"),music,theme:toggleTheme,party:()=>burst({clientX:innerWidth/2,clientY:innerHeight/2},"🎉"),hire:()=>go("contact"),clear:()=>$("#out").textContent=""};
Object.hasOwn(C,c)?C[c]():print("unknown command. try help")}
const reveal=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");reveal.unobserve(e.target)}}),{threshold:.05});
function revealAll(){$$("section:not(.hero),.card,.arow,.tl,.tile,.gbox").forEach(el=>{el.classList.add("rv");reveal.observe(el)})}
function enhance(){if(!$("#work")||$("#play-zone"))return revealAll();const t=L();taps=0;flip=false;
$("#work").insertAdjacentHTML("afterend",`<section id="play-zone"><h2>${t.title}</h2><div class="play">
${labHTML()}<div class="box"><h3>${t.fl}</h3><div class="phone"><b id="count" style="font-size:3rem">0</b><button class="fab" data-a="tap" aria-label="+1">+</button></div><pre id="code">setState(() => count = 0);</pre></div>
<div class="box"><h3>${t.term}</h3><pre id="out"></pre><input class="field ltr" id="cli" autocomplete="off" aria-label="Terminal"></div>
<div class="box"><h3>${t.fix}</h3><input class="field ltr" id="bad" placeholder="${t.ph}" aria-label="${t.fix}"><h2 id="good" dir="rtl" style="margin-top:14px;overflow-wrap:anywhere">…</h2><h3>${t.de}</h3><button data-a="card" id="de" lang="de">${DE[card][0]}</button></div>
<div class="box"><h3>${t.chat}</h3><div id="chat" aria-live="polite"></div><div class="row">${t.qa.map((q,i)=>`<button data-a="ask" data-i="${i}">${q[0]}</button>`).join("")}<a class="btn primary" href="#contact">${t.send}</a><button data-a="like">👏 ${t.like}</button></div></div></div></section>`);
bubble(t.hi);
revealAll()}
new MutationObserver(enhance).observe($("#main"),{childList:true});
new MutationObserver(()=>$$("#grid .card").forEach(c=>c.classList.add("rv","in"))).observe($("#main"),{childList:true,subtree:true});
enhance();
document.addEventListener("click",e=>{const b=e.target.closest("[data-a]");if(!b)return;const a=b.dataset.a;
if(a=="tap"){$("#count").textContent=++taps;$("#code").textContent=`setState(() => count = ${taps});`;if(taps%10==0)burst(e,"💙")}
if(a=="card"){if(flip)card=(card+1)%DE.length;flip=!flip;b.textContent=flip?DE[card][lang=="fa"?2:1]:DE[card][0]}
if(a=="ask"){const q=L().qa[b.dataset.i];bubble(q[0],true);setTimeout(()=>bubble(q[1]),450)}
if(a=="like")burst(e,"👏")});
document.addEventListener("input",e=>{if(e.target.id=="bad")$("#good").textContent=[...e.target.value.toLowerCase()].map(c=>FA[EN.indexOf(c)]||c).join("")||"…"});
document.addEventListener("keydown",e=>{if(e.target.id=="cli"&&e.key=="Enter"){command(e.target.value);e.target.value=""}});
if(!calm&&matchMedia("(pointer:fine)").matches){document.addEventListener("pointermove",e=>{const c=e.target.closest(".card");if(!c)return;const b=c.getBoundingClientRect();c.style.transform=`perspective(700px) rotateY(${((e.clientX-b.left)/b.width-.5)*8}deg) rotateX(${(.5-(e.clientY-b.top)/b.height)*8}deg)`});
document.addEventListener("pointerout",e=>{const c=e.target.closest(".card");if(c&&!c.contains(e.relatedTarget))c.style.transform=""})}
// keyboard play: shortcuts, grid arrows, skills explorer, progress, easter egg
const KEYS=l=>l=="fa"?[["1","درباره من"],["2","مهارت‌ها"],["3","کارها"],["4","زمین بازی"],["5","مسیر"],["6","تماس"],["/","جستجوی پروژه"],["M","موزیک"],["T","پوسته"],["L","زبان"],["← ↑ → ↓","حرکت بین پروژه‌ها"],["Enter","باز کردن"],["Ctrl+K","پالت دستورها"],["?","همین راهنما"]]:[["1","About"],["2","Skills"],["3","Projects"],["4","Playground"],["5","Journey"],["6","Contact"],["/","Search projects"],["M","Music"],["T","Theme"],["L","Language"],["← ↑ → ↓","Move between projects"],["Enter","Open"],["Ctrl+K","Command palette"],["?","This help"]];
function help(){const d=$("#detail");d.innerHTML=`<h3>${lang=="fa"?"کلیدهای میانبر":"Keyboard shortcuts"}</h3><dl>${KEYS(lang).map(k=>`<dt><span class="kbd">${k[0]}</span></dt><dd>${k[1]}</dd>`).join("")}</dl><button data-close>${x.close}</button>`;d.showModal()}
const SEC=["about","skills","work","play-zone","journey","contact"];let seq=[];
document.addEventListener("keydown",e=>{const t=e.target,typing=/INPUT|TEXTAREA|SELECT/.test(t.tagName);
if(e.key.startsWith("Arrow")&&t.closest?.(".card")){const v={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key],c=t.closest(".card"),m=c.getBoundingClientRect(),cx=m.x+m.width/2,cy=m.y+m.height/2;let best,bd=1e9;
$$("#grid .card").forEach(o=>{if(o==c)return;const b=o.getBoundingClientRect(),dx=b.x+b.width/2-cx,dy=b.y+b.height/2-cy;if(dx*v[0]+dy*v[1]>10){const d=v[0]?dx*dx+4*dy*dy:4*dx*dx+dy*dy;if(d<bd){bd=d;best=o}}});if(best){e.preventDefault();best.focus()}return}
if(typing||e.ctrlKey||e.metaKey||e.altKey||$("dialog[open]")||$("#gate")||!$("#menu").hidden)return;
seq=[...seq,e.key].slice(-8);if(seq.join()=="ArrowUp,ArrowUp,ArrowDown,ArrowDown,ArrowLeft,ArrowRight,ArrowLeft,ArrowRight"){burst({clientX:innerWidth/2,clientY:innerHeight/2},"🦄");toast(lang=="fa"?"کد مخفی پیدا شد! 🎉":"Secret code found! 🎉")}
const k=e.key.toLowerCase();
if(k>="1"&&k<="6")go(SEC[k-1]);
else if(k=="/"&&$("#s")){e.preventDefault();$("#work").scrollIntoView();$("#s").focus()}
else if(k=="m")music();else if(k=="t")toggleTheme();else if(k=="l")toggleLang();else if(k=="?"||k=="؟")help()});
document.addEventListener("click",e=>{const s=e.target.closest("[data-s]");if(!s)return;term=s.dataset.s;$("#s").value=term;filter="all";$$("[data-f]").forEach(b=>b.setAttribute("aria-pressed",b.dataset.f=="all"));cards();
const n=$$("#grid .card").length;toast(n?`${term}: ${n}`:(lang=="fa"?`${term}: هنوز پروژه عمومی نداره`:`${term}: no public project yet`));$("#work").scrollIntoView({behavior:calm?"auto":"smooth"})});
addEventListener("scroll",()=>{$("#bar").style.width=scrollY/(document.documentElement.scrollHeight-innerHeight)*100+"%"},{passive:true});
