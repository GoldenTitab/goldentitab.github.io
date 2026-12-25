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
const L=()=>lang=="fa"?{nav:"زمین بازی",title:"با مهارت‌هام بازی کن",fix:"تعمیر کیبورد اشتباه",ph:"مثلا sghl رو تایپ کن",de:"کارت آلمانی: برای معنی بزن",term:"ترمینال (help رو بنویس)",chat:"از من بپرس",hi:"سلام! یه سؤال انتخاب کن 👋",qa:[["چی کار می‌کنی؟","طراحی UI/UX و ساخت اپ با فلاتر."],["می‌تونیم همکاری کنیم؟","آره! برای پروژه فریلنس، همکاری و کارآموزی آماده‌ام."],["الان چی یاد می‌گیری؟","فلاتر، دارت و آلمانی."]],send:"پیام بفرست",like:"تشویق"}:{nav:"Playground",title:"Play with my skills",fix:"Wrong keyboard fixer",ph:"Try typing sghl",de:"German card: tap for meaning",term:"Terminal (type help)",chat:"Ask me",hi:"Hi! Pick a question 👋",qa:[["What do you do?","UI/UX design and Flutter apps."],["Can we work together?","Yes! Open to freelance, collaboration and internships."],["What are you learning?","Flutter, Dart and German."]],send:"Send a message",like:"Cheer"};
const EN="qwertyuiop[]asdfghjkl;'zxcvbnm,",FA="ضصثقفغعهخحجچشسیبلاتنمکگظطزرذدپو";
const DE=[["der Entwurf","design, draft","طرح"],["die Oberfläche","interface","رابط"],["lernen","to learn","یاد گرفتن"],["das Werkzeug","tool","ابزار"]];
let card=0,flip=false;
const bubble=(t,me)=>{const p=document.createElement("p");p.textContent=t;if(me)p.className="me";$("#chat").append(p);$("#chat").scrollTop=1e5};
const print=t=>{const o=$("#out");if(o){o.textContent+=t+"\n";o.scrollTop=1e5}};
const FS={"home":{"ali":{"about.txt":"Ali D. Shah — UI/UX Designer & Flutter Developer\nComputer Engineering student, Vali-e-Asr University of Rafsanjan\nBased in Kerman, Iran","skills.txt":"Figma 80%\nHTML 100%\nCSS 60%\nFlutter 80%\nDart 80%\nWordPress 60%\nGit/GitHub 70%\nFirebase 50%\nJavaScript 20%","contact.txt":"Email: suicidewithmeagain@gmail.com\nGitHub: github.com/GoldenTitab\nInstagram: @GoldenTitab.exe\nTelegram: @AuroraUXUI_Studio","projects":{},"Documents":{"journey.txt":"2022 Started programming (C, Java)\n2023 Web development\n2024 UI/UX with Figma\n2025 WordPress\n2026 Flutter & Dart\n2027 Goal: Product Designer"},"Pictures":{".secret":"You found it. Aurora is watching. 🌌"}}},"etc":{"hostname":"aurora-pc","os-release":'PRETTY_NAME="Aurora OS 26.04 LTS"\nNAME="Aurora"\nID=aurora'},"usr":{"bin":{}}};
P.forEach(p=>FS.home.ali.projects[p.repo+".md"]="# "+p.repo+"\nCategory: "+p.cat+"\nTags: "+p.tags+"\nhttps://github.com/GoldenTitab/"+p.repo);
let cwd=["home","ali"],hist=[],hi=0;
const nodeAt=path=>path.reduce((n,k)=>n&&typeof n=="object"?n[k]:undefined,FS);
const resolve=p=>{if(!p||p=="~")return["home","ali"];let base=p.startsWith("/")?[]:p.startsWith("~/")?["home","ali"]: [...cwd];p.replace(/^~\//,"").split("/").filter(Boolean).forEach(k=>{if(k=="..")base.pop();else if(k!=".")base.push(k)});return base};
const promptStr=()=>"ali@aurora-pc:~"+(cwd.length>2?"/"+cwd.slice(2).join("/"):"")+"$";
function command(raw){const v=raw.trim();print(promptStr()+" "+v);if(!v)return;hist.push(v);hi=hist.length;
const parts=v.match(/"([^"]*)"|'([^']*)'|\S+/g)?.map(s=>s.replace(/^["']|["']$/g,""))||[];const c=parts[0].toLowerCase(),args=parts.slice(1),a=args.join(" ");
const dir=nodeAt(cwd);
const C={
help:()=>print("Available commands:\n  ls [-la] [dir]   cd <dir>   pwd   cat <file>   tree   find <name>\n  touch <file>   mkdir <dir>   rm <name>   echo <text> [> file]\n  whoami   hostname   uname [-a]   date   history   clear   exit\n  about   skills   projects   open <1-5>   contact   socials   journey\n  neofetch   banner   music   theme   lang   party   hire   sudo   man <cmd>\n  grep <text> <file>   wc <file>   head <file>   env   id   uptime   version"),
ls:()=>{const t=args.find(x=>!x.startsWith("-"));const n=t?nodeAt(resolve(t)):dir;if(!n||typeof n!="object")return print("ls: cannot access '"+(t||"")+"': No such directory");const ks=Object.keys(n).filter(k=>args.some(x=>x.includes("a"))||!k.startsWith("."));print(args.some(x=>x.includes("l"))?ks.map(k=>(typeof n[k]=="object"?"drwxr-xr-x":"-rw-r--r--")+"  ali ali  "+k+(typeof n[k]=="object"?"/":"")).join("\n")||"(empty)":ks.map(k=>k+(typeof n[k]=="object"?"/":"")).join("  ")||"(empty)")},
cd:()=>{const p=resolve(a||"~");const n=nodeAt(p);if(n&&typeof n=="object")cwd=p;else print("cd: no such directory: "+a)},
pwd:()=>print("/"+cwd.join("/")),
cat:()=>{const n=nodeAt(resolve(a));print(typeof n=="string"?n:"cat: "+a+": No such file")},
tree:()=>{const walk=(n,pre)=>Object.keys(n).forEach((k,i,arr)=>{print(pre+(i==arr.length-1?"└── ":"├── ")+k+(typeof n[k]=="object"?"/":""));if(typeof n[k]=="object")walk(n[k],pre+(i==arr.length-1?"    ":"│   "))});print("."),walk(dir,"")},
find:()=>{const hits=[];const walk=(n,p)=>Object.keys(n).forEach(k=>{if(k.toLowerCase().includes(a.toLowerCase()))hits.push(p+"/"+k);if(typeof n[k]=="object")walk(n[k],p+"/"+k)});walk(FS,"");print(hits.join("\n")||"no matches")},
touch:()=>{if(!a)return print("touch: missing file name");dir[a.split("/").pop()]=""},
mkdir:()=>{if(!a)return print("mkdir: missing name");dir[a.split("/").pop()]={}},
rm:()=>{const k=a.replace(/^-rf?\s*/,"").split("/").pop();if(k in dir){delete dir[k];print("removed "+k)}else print("rm: cannot remove '"+a+"': No such file")},
echo:()=>{const m=v.match(/^echo\s+(.*?)\s*>\s*(\S+)$/);if(m){dir[m[2].split("/").pop()]=m[1].replace(/^["']|["']$/g,"")}else print(a.replace(/\$USER/g,"ali").replace(/\$HOME/g,"/home/ali"))},
grep:()=>{const n=nodeAt(resolve(args[1]||""));if(typeof n!="string")return print("grep: file not found");print(n.split("\n").filter(l=>l.toLowerCase().includes((args[0]||"").toLowerCase())).join("\n")||"(no matches)")},
wc:()=>{const n=nodeAt(resolve(a));print(typeof n=="string"?n.split("\n").length+" lines  "+n.split(/\s+/).length+" words  "+n.length+" chars":"wc: file not found")},
head:()=>{const n=nodeAt(resolve(a));print(typeof n=="string"?n.split("\n").slice(0,5).join("\n"):"head: file not found")},
whoami:()=>print("ali"),hostname:()=>print("aurora-pc"),id:()=>print("uid=1000(ali) gid=1000(ali) groups=1000(ali),27(sudo),100(users)"),
uname:()=>print(args.includes("-a")?"Aurora aurora-pc 6.8.0-aurora x86_64 GNU/Linux":"Aurora"),
date:()=>print(new Date().toString()),uptime:()=>print("up "+Math.floor(performance.now()/60000)+" min, load average: 0.42, 0.31, 0.27"),
env:()=>print("USER=ali\nHOME=/home/ali\nSHELL=/bin/bash\nLANG="+(lang=="fa"?"fa_IR.UTF-8":"en_US.UTF-8")+"\nEDITOR=code"),
history:()=>print(hist.map((h,i)=>"  "+(i+1)+"  "+h).join("\n")),
clear:()=>$("#out").textContent="",
exit:()=>print("logout\nThere is no escape. This is a portfolio. 😄"),
about:()=>print(FS.home.ali["about.txt"]),skills:()=>print(FS.home.ali["skills.txt"]),
contact:()=>print(FS.home.ali["contact.txt"]),socials:()=>print(FS.home.ali["contact.txt"]),
journey:()=>print(FS.home.ali.Documents["journey.txt"]),
projects:()=>P.forEach(p=>print(p.n+". "+name(p)+"  ["+p.tags+"]")),
open:()=>P.some(p=>p.n==a)?open(a):print("open: usage open <1-5>"),
neofetch:()=>print("        ▄▄▄▄▄▄        ali@aurora-pc\n      ▄████████▄      ─────────────\n     ███  ▄▄  ███     OS: Aurora OS 26.04 LTS\n     ███ ████ ███     Host: Portfolio\n      ▀████████▀      Shell: bash (simulated)\n        ▀▀▀▀▀▀        Theme: "+document.documentElement.dataset.theme+"\n                      Skills: Figma, Flutter, Dart"),
banner:()=>print("  █████╗ ██╗     ██╗\n ██╔══██╗██║     ██║\n ███████║██║     ██║\n ██╔══██║██║     ██║\n ██║  ██║███████╗██║\n ╚═╝  ╚═╝╚══════╝╚═╝"),
music,theme:toggleTheme,lang:toggleLang,
party:()=>burst({clientX:innerWidth/2,clientY:innerHeight/2},"🎉"),
hire:()=>go("contact"),
sudo:()=>print(a?"[sudo] password for ali: \nNice try. Permission denied in the simulation. 🔒":"usage: sudo <command>"),
man:()=>print(a?"No manual entry for "+a+" — try 'help'":"What manual page do you want?"),
version:()=>print("Aurora Terminal 2.0 (simulated, no real shell)"),
apt:()=>print("E: Could not open lock file — this is a simulated terminal."),
vim:()=>print("vim: not installed. (You would never exit anyway.)"),
nano:()=>print("nano: not installed in simulation."),
ping:()=>print("PING "+(a||"localhost")+": 64 bytes, time=0.42 ms (simulated)"),
curl:()=>print("curl: simulated terminal has no network access."),
};
if(c=="!!"&&hist.length>1)return command(hist[hist.length-2]);
Object.hasOwn(C,c)?C[c]():print(c+": command not found. Type 'help'")}
const reveal=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");reveal.unobserve(e.target)}}),{threshold:.05});
function revealAll(){$$("section:not(.hero),.card,.arow,.tl,.tile,.gbox").forEach(el=>{el.classList.add("rv");reveal.observe(el)})}
function enhance(){if(!$("#work")||$("#play-zone"))return revealAll();const t=L();flip=false;
$("#work").insertAdjacentHTML("afterend",`<section id="play-zone"><h2>${t.title}</h2><div class="play">
${labHTML()}<div class="box"><h3>${t.term}</h3><pre id="out"></pre><input class="field ltr" id="cli" autocomplete="off" aria-label="Terminal"></div>
<div class="box"><h3>${t.fix}</h3><input class="field ltr" id="bad" placeholder="${t.ph}" aria-label="${t.fix}"><h2 id="good" dir="rtl" style="margin-top:14px;overflow-wrap:anywhere">…</h2><h3>${t.de}</h3><button data-a="card" id="de" lang="de">${DE[card][0]}</button></div>
<div class="box"><h3>${t.chat}</h3><div id="chat" aria-live="polite"></div><div class="row">${t.qa.map((q,i)=>`<button data-a="ask" data-i="${i}">${q[0]}</button>`).join("")}<a class="btn primary" href="#contact">${t.send}</a><button data-a="like">👏 ${t.like}</button></div></div></div></section>`);
bubble(t.hi);print("Welcome to Aurora OS 26.04 LTS (simulated terminal)");print("Type 'help' to see commands.");
revealAll()}
new MutationObserver(enhance).observe($("#main"),{childList:true});
new MutationObserver(()=>$$("#grid .card").forEach(c=>c.classList.add("rv","in"))).observe($("#main"),{childList:true,subtree:true});
enhance();
document.addEventListener("click",e=>{const b=e.target.closest("[data-a]");if(!b)return;const a=b.dataset.a;
if(a=="card"){if(flip)card=(card+1)%DE.length;flip=!flip;b.textContent=flip?DE[card][lang=="fa"?2:1]:DE[card][0]}
if(a=="ask"){const q=L().qa[b.dataset.i];bubble(q[0],true);setTimeout(()=>bubble(q[1]),450)}
if(a=="like")burst(e,"👏")});
document.addEventListener("input",e=>{if(e.target.id=="bad")$("#good").textContent=[...e.target.value.toLowerCase()].map(c=>FA[EN.indexOf(c)]||c).join("")||"…"});
document.addEventListener("keydown",e=>{if(e.target.id!="cli")return;const el=e.target;
if(e.key=="Enter"){command(el.value);el.value=""}
else if(e.key=="ArrowUp"){e.preventDefault();if(hi>0)el.value=hist[--hi]||""}
else if(e.key=="ArrowDown"){e.preventDefault();el.value=hi<hist.length-1?hist[++hi]:""}
else if(e.key=="Tab"){e.preventDefault();const w=el.value.split(" ").pop();const opts=[...Object.keys(nodeAt(cwd)||{}),"help","ls","cd","cat","projects","skills","neofetch","clear"].filter(k=>k.startsWith(w));if(opts.length==1)el.value=el.value.slice(0,el.value.length-w.length)+opts[0];else if(opts.length>1)print(opts.join("  "))}});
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
