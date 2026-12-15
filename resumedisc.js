/* ========= EDIT YOUR CONTENT HERE ========= */
const NAME = "Akira Evanson";

/* track = [title, detail, date] */
const ALBUMS = [
 {tab:"Education", color:"#0b74c9,#5ce0e6", title:"Education, The Album!", by:"Elizabeth City State University", years:"2023–2027", tracks:[
  ["Bachelor of Science in Computer Science","Information Technology","2023–2027"],["Relevant coursework","Software Design and Methodology, Operating Systems, Computer Architecture",""],["Activities","ECSU Esports, True Colors",""]]},
 {tab:"Experience", color:"#1d8f4e,#c4ee4a", title:"Experience, Greatest Hits", by:"Employment Inc", years:"2023-2027", tracks:[
  ["Store Associate, ECSU Campus Bookstore","Frequently conversed with customers to help and cater to their needs","Dec 2023-Jan 2024"],["Team Member, Pizza Hut","Collaborated with 10 team members to maintain smooth kitchen operations","Jun 2025-Apr 2026"],["Deli Associate, Food Lion","Demonstrated strong time management by handling multiple meal preparation processessimultaneously","Jun 2026-Current"]]},
 {tab:"Projects", color:"#6a3fc4,#4fc3f7", title:"Projects, The Remixes", by:"Akira Evanson", years:"2026-2027", tracks:[
  ["QuizGarden","Collection of simple studying tools in a fun, engaging format, Contributions: Website Development, Design and Quiz Generation, Languages: HTML, CSS, Javascript and Gemini API",""],["Resume","How do you make a resume interesting?, Contributions: Website Development and Design, Languages: HTML, CSS and JavaScript",""]]},
 {tab:"Portfolio", color:"#e0662b,#ffd34d", title:"Portfolio, Live Sessions", by:"Akira Evanson", years:"2026-2027", tracks:[
  ["Featured piece","QuizGarden is an All-In-One study companion that groups all your favourite apps and necessities into one, simple to use website with a gardening theme",""],["Design work","Figma Design of a trading app for ECSU students",""],["Writing or demo","Research Paper on How AI can be used within Finance, Accounting and Data Science",""]]}
];

const SKILLS = [
 {name:"Languages", art:"code", tracks:["Python","JavaScript","HTML and CSS"]},
 {name:"Tools", art:"tools", tracks:["Git and GitHub","VS Code","Add your tools"]},
 {name:"Design", art:"design", tracks:["UI and UX design","Figma","Accessibility"]},
 {name:"Teamwork", art:"team", tracks:["Communication","Leadership","Problem solving"]}
];

/* image: optional data: URI or relative file path */
const REPOS = [
 {name:"QuizGarden", about:"Short description of this project.", url:"https://github.com/akiraevanson/quizgarden", image:"Assets/quizgarden.png"},
 {name:"Resume", about:"Short description of this project.", url:"https://github.com/akiraevanson/akiraevanson.github.io", image:"Assets/resume.png"},
 {name:"Personal Projects", about:"Short description of this project.", url:"https://github.com/akiraevanson/Personal-Projects", image:""}
];

const LINKS = [
 {label:"GitHub", glyph:"&lt;/&gt;", c:"#2b3a48", url:"https://github.com/akiraevanson"},
 {label:"LinkedIn", glyph:"in", c:"#0a73b7", url:"https://linkedin.com/in/akira-e-6605a2248/"},
 {label:"Email", glyph:"✉", c:"#e08a1e", url:"mailto:akiraevanson@gmail.com"},
 {label:"Resume", glyph:"◎", c:"#35a04a", url:"https://github.com/akiraevanson/akiraevanson.github.io/blob/main/Akira-Evanson-Resume3.pdf"}
];
/* ========================================== */

const $=id=>document.getElementById(id);
document.title="Resume - "+NAME;
$("h1name").textContent="Resume of "+NAME;
$("marquee").innerHTML=`<span>♫ Resume - ${NAME}</span>`.repeat(8);

let toastT;
function toast(m){$("toast").textContent=m;clearTimeout(toastT);toastT=setTimeout(()=>$("toast").textContent="",2600)}

const covers=[
 '<path d="M50 24 92 41 50 58 8 41Z M26 51v15c12 11 36 11 48 0V51L50 61Z" fill="#fff" opacity=".85"/>',
 '<path d="M18 38h64v38H18Z M38 38V27h24v11h-6v-5H44v5Z" fill="#fff" opacity=".85"/>',
 '<g fill="#fff" opacity=".85"><path d="M50 18 78 33 50 48 22 33Z"/><path d="M20 39 47 54v27L20 66Z" opacity=".7"/><path d="M80 39 53 54v27l27-15Z" opacity=".45"/></g>',
 '<g fill="#fff" opacity=".85"><rect x="18" y="24" width="64" height="48" rx="5" opacity=".45"/><path d="M22 68 42 44l13 15 9-9 14 18Z"/><circle cx="66" cy="38" r="7"/></g>'];

function tabs(box,list,render){
 const btns=[...box.children];
 const pick=i=>{btns.forEach((b,j)=>{b.setAttribute("aria-selected",i===j);b.tabIndex=i===j?0:-1});render(list[i])};
 btns.forEach((b,i)=>{b.onclick=()=>pick(i);b.onkeydown=e=>{const d={ArrowRight:1,ArrowLeft:-1}[e.key];if(d){e.preventDefault();const n=(i+d+btns.length)%btns.length;pick(n);btns[n].focus()}}});
 pick(0);
}

$("rack").innerHTML=ALBUMS.map((a,i)=>`<button class="case" role="tab"><div class="disc"></div><div class="cover" style="background:linear-gradient(160deg,${a.color})"><svg viewBox="0 0 100 100" aria-hidden="true">${covers[i%4]}</svg><span>${a.tab}</span></div></button>`).join("");
tabs($("rack"),ALBUMS,a=>{$("liner").innerHTML=`<h3>${a.title}</h3><p class="by">Written by: ${a.by}. Copyright ${a.years}</p><ol class="tracks">${a.tracks.map(([t,d,w])=>`<li><div><strong>${t}</strong><small>${d}</small></div><time>${w}</time></li>`).join("")}</ol>`});

const art={
 code:['#10243a','#1f5f86','<g font-family="monospace" font-size="7" fill="#7dffb0"><text x="24" y="20">def play():</text><text x="12" y="34">&lt;div&gt;</text><text x="62" y="38">{ js }</text><text x="10" y="70">git push</text><text x="62" y="68">&lt;/&gt;</text><text x="28" y="88">print("hi")</text></g>'],
 tools:['#8a9aa8','#e8f0f5','<g fill="none" stroke="#23445c" stroke-width="5"><circle cx="50" cy="22" r="9" stroke-dasharray="5 2.1"/><circle cx="22" cy="60" r="11" stroke-dasharray="6 2.6"/><circle cx="76" cy="66" r="9" stroke-dasharray="5 2.1"/><path d="M36 82h28"/></g>'],
 design:['#ff5f9e','#ffd34d','<g opacity=".9"><circle cx="50" cy="20" r="12" fill="#2bb8ee"/><circle cx="80" cy="48" r="11" fill="#5bc24a"/><circle cx="22" cy="44" r="10" fill="#7a4fd0"/><path d="M26 76c14-12 30 14 50-4" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round"/></g>'],
 team:['#0e8f8a','#a6f0c6','<g fill="none" stroke="#fff" stroke-width="4"><circle cx="50" cy="23" r="13"/><circle cx="25" cy="66" r="13"/><circle cx="75" cy="66" r="13"/><path d="M38 80q12 8 24 0M22 46q2-14 13-20M78 46q-2-14-13-20"/></g>']};

 const discSVG=(k,i)=>{const[a,b,g]=art[k];return `<svg class="art" viewBox="0 0 100 100" aria-hidden="true"><defs><linearGradient id="g${i}" x2="1" y2="1"><stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><circle cx="50" cy="50" r="49" fill="url(#g${i})"/>${g}<path d="M50 50 8 25A49 49 0 0 1 40 2Z" fill="#fff" opacity=".22"/><circle cx="50" cy="50" r="15" fill="#e8f4fc" opacity=".92"/><circle cx="50" cy="50" r="6" fill="#2a7fbd"/></svg>`};
$("skills").innerHTML=SKILLS.map((s,i)=>`<button class="skill" role="tab">${discSVG(s.art,i)}<span>${s.name}</span></button>`).join("");
tabs($("skills"),SKILLS,s=>{$("skillList").innerHTML=`<ol class="tracks">${s.tracks.map(t=>`<li><strong>${t}</strong></li>`).join("")}</ol>`});

let r=0;
const hues=["#0b74c9,#8fe6f7","#2f9e44,#d8f56a","#6a3fc4,#ff9ad5"];

function repo(){
 const x=REPOS[r];
 const pic=x.image?`<img class="shot" src="${x.image}" alt="">`:`<svg class="shot" viewBox="0 0 200 112" style="background:linear-gradient(135deg,${hues[r%3]})" aria-hidden="true"><circle cx="100" cy="56" r="34" fill="#fff" opacity=".3"/><text x="100" y="66" text-anchor="middle" font-size="30" font-weight="700" fill="#fff">&lt;/&gt;</text></svg>`;
 $("screen").innerHTML=`${pic}<h3>${x.name}</h3><p>${x.about}</p><p class="count">${r+1} of ${REPOS.length}</p>`;
 x.url?$("open").href=x.url:$("open").removeAttribute("href");
 $("open").tabIndex=0;
}

const step=d=>{r=(r+d+REPOS.length)%REPOS.length;repo()};
$("back").onclick=()=>step(-1);$("next").onclick=()=>step(1);
$("open").onclick=()=>{if(!REPOS[r].url)toast("Add this repo's link in the REPOS list.")};
repo();

$("dock").innerHTML=LINKS.map(l=>`<a href="${l.url||'#'}" ${l.url?'target="_blank" rel="noopener"':''} data-empty="${l.url?'':1}"><b style="--c:${l.c}" aria-hidden="true">${l.glyph}</b>${l.label}</a>`).join("");
$("dock").onclick=e=>{const a=e.target.closest("a");if(a&&a.dataset.empty){e.preventDefault();toast("Add your "+a.textContent.replace(a.firstChild.textContent,"")+" link in the LINKS list.")}};

$("pause").onclick=()=>{const p=document.body.classList.toggle("paused");$("pause").textContent=p?"▶":"❚❚";$("pause").setAttribute("aria-label",p?"Resume scrolling":"Pause scrolling")};

/* dropdown: swaps what the shelf shows */
const titles={albums:"Pick an album",skills:"Pick a skill disc",repos:"Your repos"};
$("view").onchange=()=>{const v=$("view").value;$("shelfh").textContent=titles[v];$("vAlbums").hidden=v!=="albums";$("vSkills").hidden=v!=="skills";document.querySelector("main").classList.toggle("repos",v==="repos")};
matchMedia("(min-width:761px)").addEventListener("change",e=>{if(e.matches&&$("view").value==="repos"){$("view").value="albums";$("view").onchange()}});
$("view").onchange();

/* intro: disc in the middle, then it slides left into the banner */
let timers=[];
const intro=$("intro"),disc=$("introDisc");
const head=document.querySelector("header");

function end() {
    timers.forEach(clearTimeout);
    timers = [];

    intro.hidden = true;

    $("bannerDisc").style.visibility = "";

    void head.offsetWidth;

    head.classList.remove("rolled");

    // Start dashboard animations
    document.body.classList.remove("intro-playing");
    document.body.classList.add("intro-finished");
}

function play() {

    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
        end();
        return;
    }

    timers.forEach(clearTimeout);

    // Reset dashboard animations
    document.body.classList.remove("intro-finished");
    document.body.classList.add("intro-playing");

    scrollTo(0, 0);


 intro.hidden=false;intro.classList.remove("go");disc.style.transform="";$("skip").hidden=false;
 $("bannerDisc").style.visibility="hidden";head.classList.add("rolled");
 timers=[setTimeout(()=>{
  
    const a=disc.getBoundingClientRect(),b=$("replay").getBoundingClientRect();
  intro.classList.add("go");$("skip").hidden=true;
  disc.style.transform=`translate(${b.left+b.width/2-a.left-a.width/2}px,${b.top+b.height/2-a.top-a.height/2}px) scale(${b.width/a.width})`;
 },500),setTimeout(end,1200)];
}

$("skip").onclick=end;$("replay").onclick=play;
addEventListener("keydown",e=>{if(e.key==="Escape")end()});
play();