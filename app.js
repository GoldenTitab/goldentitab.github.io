const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const store={get(k){try{return localStorage.getItem(k)}catch{return null}},set(k,v){try{localStorage.setItem(k,v)}catch{}}};
const MAIL="suicidewithmeagain@gmail.com",GH="https://github.com/GoldenTitab";
const SOC=[["GitHub",GH],["X","https://x.com/GoldenTitabExe"],["Instagram","https://www.instagram.com/GoldenTitab.exe"],["Telegram","https://t.me/AuroraUXUI_Studio"]];
const P=[["deutsch","Deutsch-Pronunciation","Web Design","HTML, CSS, JavaScript"],["aurora","Aurora","Flutter Dart Design","Flutter, Dart, Hive"],["music","First-App","Flutter Dart","Flutter, Dart, Firebase"],["luffy","Monkey-D.-Luffy","Web Design","HTML, CSS, JavaScript"],["gibberish","gibberish-decoder","Web Design","JavaScript, Chrome Extension"]].map((a,i)=>({n:i+1,img:a[0],repo:a[1],cat:a[2],tags:a[3]}));
// Aurora first: the two featured cards
[P[0],P[1]]=[P[1],P[0]];
const X={en:{work:"Work",about:"About",journey:"Journey",contact:"Contact",lab:"Try the design live",hue:"Accent color",rad:"Corner radius",font:"Font",blur:"Glass blur",alpha:"Glass transparency",reset:"Reset",search:"Search projects",none:"No project matches. Try another word or filter.",copy:"Copy email",copied:"Email copied",sending:"Sending…",sent:"Message sent. Thank you!",fail:"Could not send. Your text is saved; email me instead.",mail:"Send by email",close:"Close",goal:"Goal",cmd:"Type a command or project name",th:"Change theme",ln:"فارسی",lv:["Strongest","Confident","Working knowledge","Learning"]},
fa:{work:"کارها",about:"درباره من",journey:"مسیر",contact:"تماس",lab:"طراحی رو زنده تغییر بده",hue:"رنگ اصلی",rad:"گردی گوشه‌ها",font:"فونت",blur:"محو شیشه‌ای",alpha:"شفافیت شیشه",reset:"بازنشانی",search:"جستجوی پروژه",none:"پروژه‌ای پیدا نشد. عبارت یا فیلتر دیگه‌ای رو امتحان کن.",copy:"کپی ایمیل",copied:"ایمیل کپی شد",sending:"در حال ارسال…",sent:"پیام ارسال شد. ممنون!",fail:"ارسال نشد. متنت ذخیره شده؛ می‌تونی ایمیل بزنی.",mail:"ارسال با ایمیل",close:"بستن",goal:"هدف",cmd:"دستور یا اسم پروژه رو بنویس",th:"تغییر پوسته",ln:"English",lv:["قوی‌ترین","مسلط","آشنایی کاربردی","در حال یادگیری"]}};
let lang=store.get("aliLang")||((navigator.language||"").startsWith("fa")?"fa":"en"),filter="all",term="",T,x;
const setTheme=t=>{document.documentElement.dataset.theme=t;store.set("aliTheme",t)};
setTheme(store.get("aliTheme")||(matchMedia("(prefers-color-scheme:dark)").matches?"dark":"light"));
const css=(k,v)=>{document.documentElement.style.setProperty(k,v)};
let h=store.get("aliHue2")||160,r=store.get("aliRad")||18,ft=store.get("aliFont")||"vazir",bl=store.get("aliBlur")??14,al=store.get("aliAlpha")??88;
const toast=m=>{$("#toast").textContent=m;clearTimeout(toast.t);toast.t=setTimeout(()=>$("#toast").textContent="",3000)};
const copy=()=>navigator.clipboard.writeText(MAIL).then(()=>toast(x.copied),()=>toast(MAIL));
const name=p=>T[`project${p.n}Name`],desc=p=>T[`project${p.n}Desc`];
const links=()=>SOC.map(([n,u])=>`<a class="btn" href="${u}" target="_blank" rel="noopener">${n}</a>`).join("");
function cards(){if(!$("#grid"))return;const list=P.filter(p=>(filter=="all"||p.cat.includes(filter))&&(name(p)+desc(p)+p.tags).toLowerCase().includes(term.toLowerCase()));
$("#grid").innerHTML=list.map(p=>`<button class="card" data-p="${p.n}"><img src="images/project-${p.img}.webp" alt="" loading="lazy"><div><h3>${name(p)}</h3><p class="tags" dir="ltr">${p.tags}</p></div></button>`).join("")||`<p style="grid-column:1/-1">${x.none}</p>`}
function open(n){const p=P.find(p=>p.n==n),d=$("#detail");d.innerHTML=`<img src="images/project-${p.img}.webp" alt="${T[`project${p.n}Alt`]}"><h3>${name(p)}</h3><p>${desc(p)}</p><p class="tags" dir="ltr">${p.tags}</p><div class="row" style="margin-top:16px"><a class="btn primary" target="_blank" rel="noopener" href="${GH}/${p.repo}">${T.projectOpenCta}</a><button data-close>${x.close}</button></div>`;d.showModal()}
function render(){T=window.T[lang];x=X[lang];const d=document.documentElement;d.lang=lang;d.dir=lang=="fa"?"rtl":"ltr";store.set("aliLang",lang);
$("#lang").textContent=lang=="fa"?"EN":"فا";
$("#nav").innerHTML=["work","about","journey","contact"].map(k=>`<a href="#${k}">${x[k]}</a>`).join("");
$("#nav").innerHTML=buildNav();document.title=T["pageTitle"+PTITLE[PAGE]];
$("#main").innerHTML=buildMain();
$("#foot").innerHTML=buildFoot();cards();
const f=$("#form")||document.createElement("form");let draft={};try{draft=JSON.parse(store.get("aliDraft"))||{}}catch{}
for(const [k,v] of Object.entries(draft))if(f.elements[k])f.elements[k].value=v;
f.oninput=()=>store.set("aliDraft",JSON.stringify(Object.fromEntries(new FormData(f))));
f.onsubmit=async e=>{e.preventDefault();const s=$("#status"),b=f.querySelector(".primary"),data=new FormData(f);b.disabled=true;s.textContent=x.sending;
try{const res=await fetch("https://formspree.io/f/xkjrprpb",{method:"POST",body:data,headers:{Accept:"application/json"}});if(!res.ok)throw 0;f.reset();store.set("aliDraft","{}");s.textContent=x.sent}
catch{s.innerHTML=`${x.fail} <a href="mailto:${MAIL}?body=${encodeURIComponent(data.get("message"))}">${x.mail}</a>`}b.disabled=false};
const seen=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&$$("#nav a").forEach(a=>a.classList.toggle("on",a.hash=="#"+e.target.id))),{rootMargin:"-40% 0px -55%"});$$("section").forEach(s=>seen.observe(s));render.seen?.disconnect();render.seen=seen}
const toggleLang=()=>{lang=lang=="fa"?"en":"fa";render();$("#ann").textContent=T.langAnnounce},toggleTheme=()=>setTheme(document.documentElement.dataset.theme=="dark"?"light":"dark");
let cmds=[];
function palette(q=""){cmds=[...["work","about","journey","contact"].map(k=>[x[k],()=>go(k)]),[T.navJourney,()=>location.href="experience.html"],[T.navWorld,()=>location.href="world.html"],[x.th,toggleTheme],[x.ln,toggleLang],[x.copy,copy],...P.map(p=>[name(p),()=>open(p.n)])].filter(c=>c[0].toLowerCase().includes(q.toLowerCase())).slice(0,7);
$("#res").innerHTML=cmds.map((c,i)=>`<li><button data-c="${i}">${c[0]}</button></li>`).join("")}
function openPal(){if($("dialog[open]"))return;$("#q").value="";$("#q").className="field";$("#q").placeholder=x.cmd;palette();$("#pal").showModal()}
const run=i=>{const c=cmds[i];if(c){$("#pal").close();c[1]()}};
document.addEventListener("click",e=>{const t=e.target.closest("button");if(e.target.tagName=="DIALOG")return e.target.close();if(!t)return;const d=t.dataset;
if(t.id=="lang")toggleLang();else if(t.id=="theme")toggleTheme();else if(t.id=="cmd")openPal();
else if(t.id=="reset"){h=160;r=18;ft="vazir";bl=14;al=88;apply();$("#hue").value=h;$("#rad").value=r;$("#font").value=ft;$("#blur").value=bl;$("#alpha").value=100-al}
else if(d.f){filter=d.f;$$("[data-f]").forEach(b=>b.setAttribute("aria-pressed",b==t));cards()}
else if(d.p)open(d.p);else if("close" in d)$("#detail").close();else if("copy" in d)copy();else if(d.c)run(d.c)});
const FONTS={vazir:"V,Tahoma,sans-serif",system:"system-ui,-apple-system,Segoe UI,Roboto,Tahoma,sans-serif",serif:"Georgia,Times New Roman,serif",mono:"ui-monospace,SFMono-Regular,Consolas,monospace"};
function apply(){css("--h",h);css("--r",r+"px");css("--font",FONTS[ft]||FONTS.vazir);css("--glass-blur",bl+"px");css("--glass-alpha",al+"%");store.set("aliHue2",h);store.set("aliRad",r);store.set("aliFont",ft);store.set("aliBlur",bl);store.set("aliAlpha",al)}apply();
document.addEventListener("input",e=>{const t=e.target;if(t.id=="hue"){h=t.value;apply()}if(t.id=="rad"){r=t.value;apply()}if(t.id=="font"){ft=t.value;apply()}if(t.id=="blur"){bl=t.value;apply()}if(t.id=="alpha"){al=100-t.value;apply()}if(t.id=="s"){term=t.value;cards()}if(t.id=="q")palette(t.value)});
document.addEventListener("keydown",e=>{if((e.ctrlKey||e.metaKey)&&e.code=="KeyK"){e.preventDefault();openPal()}if(e.key=="Enter"&&e.target.id=="q"){e.preventDefault();run(0)}});
term="";render();if(location.hash)$(location.hash)?.scrollIntoView();
