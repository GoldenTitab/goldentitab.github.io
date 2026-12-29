const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const store={get(k){try{return localStorage.getItem(k)}catch{return null}},set(k,v){try{localStorage.setItem(k,v)}catch{}}};
const MAIL="suicidewithmeagain@gmail.com",GH="https://github.com/GoldenTitab";
const SOC=[["GitHub",GH],["X","https://x.com/GoldenTitabExe"],["Instagram","https://www.instagram.com/GoldenTitab.exe"],["Telegram","https://t.me/AuroraUXUI_Studio"],["LinkedIn","https://www.linkedin.com/in/ali-d-shah/"]];
const P=[["stimme","Aurora-Stimme","Web Design","HTML, CSS, JavaScript"],["vault","Aurora-Vault","Flutter Dart Design","Flutter, Dart, Hive"],["music","First-App","Flutter Dart","Flutter, Dart, Firebase"],["luffy","Monkey-D.-Luffy","Web Design","HTML, CSS, JavaScript"],["cipher","Aurora-Cipher","Web Design","JavaScript, Chrome Extension"]].map((a,i)=>({n:i+1,img:a[0],repo:a[1],cat:a[2],tags:a[3]}));
// Vault first: the two featured cards
[P[0],P[1]]=[P[1],P[0]];
const X={en:{work:"Work",about:"About",journey:"Journey",contact:"Contact",lab:"Try the design live",hue:"Accent color",rad:"Corner radius",font:"Font",blur:"Glass blur",alpha:"Glass transparency",reset:"Reset",search:"Search projects",none:"No project matches. Try another word or filter.",copy:"Copy email",copied:"Email copied",sending:"Sending…",sent:"Message sent. Thank you!",fail:"Could not send. Your text stays in the form; you can email me instead.",mail:"Send by email",close:"Close",goal:"Goal",cmd:"Type a command or project name",th:"Change theme",skip:"Skip to main content",nav:"Main navigation",music:"Play music",musicPause:"Pause music",formNotice:"Submitting sends your name, email and message to Formspree so it can be delivered to Ali. Please don't include sensitive information.",invalid:"Please check the highlighted fields.",top:"Back to top",langLabel:"Switch to Persian",ln:"فارسی",lv:["Strongest","Confident","Working knowledge","Learning"]},
fa:{work:"کارها",about:"درباره من",journey:"مسیر",contact:"تماس",lab:"طراحی رو زنده تغییر بده",hue:"رنگ اصلی",rad:"گردی گوشه‌ها",font:"فونت",blur:"محو شیشه‌ای",alpha:"شفافیت شیشه",reset:"بازنشانی",search:"جستجوی پروژه",none:"پروژه‌ای پیدا نشد. عبارت یا فیلتر دیگه‌ای رو امتحان کن.",copy:"کپی ایمیل",copied:"ایمیل کپی شد",sending:"در حال ارسال…",sent:"پیام ارسال شد. ممنون!",fail:"ارسال نشد. متنت توی فرم می‌مونه؛ می‌تونی ایمیل بزنی.",mail:"ارسال با ایمیل",close:"بستن",goal:"هدف",cmd:"دستور یا اسم پروژه رو بنویس",th:"تغییر پوسته",skip:"رفتن به محتوای اصلی",nav:"ناوبری اصلی",music:"پخش موزیک",musicPause:"توقف موزیک",formNotice:"با ارسال فرم، اسم و ایمیل و پیامت برای رسوندن به علی به Formspree فرستاده می‌شه. لطفاً اطلاعات حساس ننویس.",invalid:"لطفاً فیلدهای مشخص‌شده رو بررسی کن.",top:"برگشت به بالا",langLabel:"Switch to English",ln:"English",lv:["قوی‌ترین","مسلط","آشنایی کاربردی","در حال یادگیری"]}};
let lang=new URLSearchParams(location.search).get("lang")||store.get("aliLang");lang=lang=="fa"||lang=="en"?lang:"en";let filter="all",term="",T,x;
const setTheme=t=>{document.documentElement.dataset.theme=t;store.set("aliTheme",t);$("#theme")?.setAttribute("aria-pressed",t==="dark");document.querySelector('meta[name="theme-color"]')?.setAttribute("content",t==="dark"?"#070816":"#f4f2fb")};
const savedTheme=store.get("aliTheme");setTheme(savedTheme=="dark"||savedTheme=="light"?savedTheme:(matchMedia("(prefers-color-scheme:dark)").matches?"dark":"light"));
const css=(k,v)=>{document.documentElement.style.setProperty(k,v)};
const num=(v,d,min,max)=>{v=parseFloat(v);return Number.isFinite(v)?Math.min(max,Math.max(min,v)):d};
let h=num(store.get("aliHue2"),160,0,360),r=num(store.get("aliRad"),18,0,32),ft=["vazir","system","tahoma"].includes(store.get("aliFont"))?store.get("aliFont"):"vazir",bl=num(store.get("aliBlur"),14,0,30),al=num(store.get("aliAlpha"),88,20,100);
const toast=m=>{$("#toast").textContent=m;clearTimeout(toast.t);toast.t=setTimeout(()=>$("#toast").textContent="",3000)};
const copy=()=>{try{navigator.clipboard.writeText(MAIL).then(()=>toast(x.copied),()=>toast(MAIL))}catch{toast(MAIL)}};
const name=p=>T[`project${p.n}Name`],desc=p=>T[`project${p.n}Desc`];
const links=()=>SOC.map(([n,u])=>`<a class="btn" href="${u}" target="_blank" rel="noopener noreferrer">${n}</a>`).join("");
function cards(){if(!$("#grid"))return;const hay=p=>Object.values(window.T).map(d=>d[`project${p.n}Name`]+" "+d[`project${p.n}Desc`]).join(" ")+" "+p.tags+" "+p.repo;const list=P.filter(p=>(filter=="all"||p.cat.includes(filter))&&hay(p).toLowerCase().includes(term.toLowerCase()));
$("#grid").innerHTML=list.map(p=>`<button type="button" class="card" data-p="${p.n}"><img src="images/project-${p.img}.webp" alt="" width="1200" height="600" loading="lazy" decoding="async">${["vault","cipher","stimme"].includes(p.img)?`<img class="proj-logo" src="images/logo-${p.img}.webp" alt="" width="56" height="56" loading="lazy" decoding="async">`:""}<div><span class="card-title">${name(p)}</span><p class="tags" dir="ltr">${p.tags}</p></div></button>`).join("")||`<p style="grid-column:1/-1">${x.none}</p>`;if(window.__announceResults){clearTimeout(cards.t);cards.t=setTimeout(()=>{const a=$("#filterAnn");if(a)a.textContent=list.length?(lang=="fa"?`${list.length} پروژه`:`${list.length} project${list.length==1?"":"s"}`):x.none},400)}}
function open(n){const p=P.find(p=>p.n==n),d=$("#detail");if(!p)return;d.setAttribute("aria-labelledby","detailTitle");d.innerHTML=`<img src="images/project-${p.img}.webp" alt="${T[`project${p.n}Alt`]}" width="1200" height="600" decoding="async">${["vault","cipher","stimme"].includes(p.img)?`<img class="proj-logo" src="images/logo-${p.img}.webp" alt="" width="56" height="56" loading="lazy" decoding="async">`:""}<h3 id="detailTitle">${name(p)}</h3><p>${desc(p)}</p><p class="tags" dir="ltr">${p.tags}</p><div class="row" style="margin-top:16px"><a class="btn primary" href="case-${p.img}.html">${T.caseCta}</a><a class="btn" target="_blank" rel="noopener noreferrer" href="${GH}/${p.repo}">${T.projectOpenCta}</a><button type="button" data-close>${x.close}</button></div>`;if(!d.open)d.showModal()}
function render(){T=window.T[lang];x=X[lang];const d=document.documentElement;d.lang=lang;d.dir=lang=="fa"?"rtl":"ltr";store.set("aliLang",lang);
$("#lang").textContent=lang=="fa"?"EN":"فا";
$("#skip").textContent=x.skip;if(PAGE=="404")$("#skip").href=location.href.split("#")[0]+"#main";
$("#nav").setAttribute("aria-label",x.nav);
$("#theme").setAttribute("aria-label",x.th);
$("#lang").setAttribute("aria-label",x.langLabel);
$("#play").setAttribute("aria-label",$("#play").getAttribute("aria-pressed")=="true"?x.musicPause:x.music);
$("#backToTop").setAttribute("aria-label",x.top);
$("#q").setAttribute("aria-label",x.cmd);$("#pal").setAttribute("aria-label",x.cmd);$("#palClose")?.setAttribute("aria-label",x.close);
$("#detail").setAttribute("aria-label",T.projectsTitle);
$("#nav").innerHTML=buildNav();document.title=PAGE=="case"?name(CASEP())+" — "+T.caseLabel+" — Ali D. Shah":T["pageTitle"+PTITLE[PAGE]];
const md=PAGE=="case"?desc(CASEP()):{index:T.heroSub,experience:T.journeySubtitle,"404":T.error404Desc}[PAGE];
const setMeta=(sel,v)=>document.querySelector(sel)?.setAttribute("content",v);
setMeta('meta[name="description"]',md);setMeta('meta[property="og:title"]',document.title);
setMeta('meta[property="og:description"]',md);setMeta('meta[name="twitter:title"]',document.title);
setMeta('meta[name="twitter:description"]',md);
setMeta('meta[property="og:locale"]',lang=="fa"?"fa_IR":"en_US");
setMeta('meta[property="og:locale:alternate"]',lang=="fa"?"en_US":"fa_IR");
$("#main").innerHTML=buildMain();
$("#foot").innerHTML=buildFoot();cards();
const f=$("#form")||document.createElement("form");try{localStorage.removeItem("aliDraft");sessionStorage.removeItem("aliDraft")}catch{}
f.oninput=e=>{e.target.removeAttribute("aria-invalid")};f.addEventListener("invalid",e=>e.target.setAttribute("aria-invalid","true"),true);
f.onsubmit=async e=>{e.preventDefault();const s=$("#status"),b=f.querySelector(".primary");if(b.disabled)return;const data=new FormData(f);let valid=true;for(const [k,max] of [["name",80],["email",254],["message",3000]]){let v=String(data.get(k)||"").normalize("NFC").trim();if(k=="email")v=v.toLowerCase();data.set(k,v);const el=f.elements[k];const bad=!v||v.length>max||(k=="message"&&v.length<10)||(k=="email"&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v));bad?el.setAttribute("aria-invalid","true"):el.removeAttribute("aria-invalid");if(bad)valid=false}if(!valid){s.className="err";s.setAttribute("role","alert");s.textContent=x.invalid;f.querySelector("[aria-invalid]")?.focus();return}b.disabled=true;f.setAttribute("aria-busy","true");s.className="";s.setAttribute("role","status");s.textContent=x.sending;
const ctl=new AbortController(),tm=setTimeout(()=>ctl.abort(),15000);
try{const res=await fetch("https://formspree.io/f/xkjrprpb",{method:"POST",body:data,headers:{Accept:"application/json"},signal:ctl.signal});if(!res.ok)throw 0;f.reset();s.className="ok";s.textContent=x.sent}
catch{s.className="err";s.setAttribute("role","alert");s.textContent=x.fail+" ";const a=document.createElement("a");a.href=`mailto:${MAIL}?body=${encodeURIComponent(data.get("message")||"")}`;a.textContent=x.mail;s.append(a)}finally{clearTimeout(tm);b.disabled=false;f.removeAttribute("aria-busy")}};
const seen=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&$$("#nav a").forEach(a=>a.classList.toggle("on",a.hash=="#"+e.target.id))),{rootMargin:"-40% 0px -55%"});$$("section").forEach(s=>seen.observe(s));render.seen?.disconnect();render.seen=seen}
const toggleLang=()=>{lang=lang=="fa"?"en":"fa";render();$("#ann").textContent=T.langAnnounce},toggleTheme=()=>setTheme(document.documentElement.dataset.theme=="dark"?"light":"dark");
let cmds=[];
function palette(q=""){cmds=[...["work","about","journey","contact"].map(k=>[x[k],()=>go(k)]),[x.th,toggleTheme],[x.ln,toggleLang],[x.copy,copy],...P.map(p=>[name(p),()=>location.href=`case-${p.img}.html`,Object.values(window.T).map(d=>d[`project${p.n}Name`]).join(" ")])].filter(c=>(c[0]+" "+(c[2]||"")).toLowerCase().includes(q.toLowerCase())).slice(0,7);
$("#res").innerHTML=cmds.map((c,i)=>`<li><button type="button" data-c="${i}">${c[0]}</button></li>`).join("")}
let palOpener=null;function openPal(){if($("dialog[open]"))return;palOpener=document.activeElement;$("#q").value="";$("#q").className="field";$("#q").placeholder=x.cmd;$("#q").setAttribute("aria-label",x.cmd);palette();$("#pal").showModal();$("#q").focus()}
const run=i=>{const c=cmds[i];if(c){$("#pal").close();c[1]()}};
document.addEventListener("click",e=>{const t=e.target.closest("button");if(e.target.tagName=="DIALOG")return e.target.close();if(!t)return;const d=t.dataset;
if(t.id=="lang")toggleLang();else if(t.id=="theme")toggleTheme();
else if(t.id=="reset"){h=160;r=18;ft="vazir";bl=14;al=88;apply();$("#hue").value=h;$("#rad").value=r;$("#font").value=ft;$("#blur").value=bl;$("#alpha").value=100-al}
else if(d.f){window.__announceResults=true;filter=d.f;$$("[data-f]").forEach(b=>b.setAttribute("aria-pressed",b==t));cards()}
else if(d.p)open(d.p);else if("close" in d)$("#detail").close();else if("copy" in d)copy();else if(d.c)run(d.c)});
const FONTS={vazir:"V,Tahoma,sans-serif",system:"system-ui,-apple-system,'Segoe UI',Roboto,V,Tahoma,sans-serif",tahoma:"Tahoma,V,sans-serif"};
function apply(){css("--h",h);css("--r",r+"px");css("--font",FONTS[ft]||FONTS.vazir);css("--glass-blur",bl+"px");css("--glass-alpha",al+"%");store.set("aliHue2",h);store.set("aliRad",r);store.set("aliFont",ft);store.set("aliBlur",bl);store.set("aliAlpha",al)}apply();
document.addEventListener("input",e=>{const t=e.target;if(t.id=="hue"){h=t.value;apply()}if(t.id=="rad"){r=t.value;apply()}if(t.id=="font"){ft=t.value;apply()}if(t.id=="blur"){bl=t.value;apply()}if(t.id=="alpha"){al=100-t.value;apply()}if(t.id=="s"){window.__announceResults=true;term=t.value;cards()}if(t.id=="q")palette(t.value)});
document.addEventListener("click",e=>{if(e.target.closest("#palClose")){$("#pal").close();return}if(e.target.closest("[data-pal]"))openPal()});$("#pal").addEventListener("close",()=>{if(palOpener&&document.contains(palOpener))palOpener.focus({preventScroll:true});palOpener=null});
document.addEventListener("keydown",e=>{if((e.ctrlKey||e.metaKey)&&e.code=="KeyK"){e.preventDefault();openPal()}if(e.key=="Escape"&&$("#pal").open){e.preventDefault();$("#pal").close()}if(e.key=="Enter"&&e.target.id=="q"){e.preventDefault();run(0)}});
term="";render();if(location.hash)try{document.getElementById(decodeURIComponent(location.hash.slice(1)))?.scrollIntoView()}catch{}
