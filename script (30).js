/* ===== Game audio: generated sound effects + one music track per game, with mute toggles ===== */
const GA=(()=>{
const ld=k=>{try{return localStorage.getItem(k)}catch(e){return null}},sv=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}};
let ac,mg,sg,nb,bus,cur="",timer=0,step=0,next=0,mOn=ld("ga_m")!=="0",sOn=ld("ga_s")!=="0";
const P=s=>s.split(" ").map(x=>x==="."?null:+x),B=a=>a.flatMap(n=>[n,null,null,null,n,null,null,null]),BP=a=>a.flatMap(n=>Array(8).fill(n));
const TR={
quest:{bpm:96,r:57,lw:"triangle",lv:.1,bw:"sine",bv:.18,d:0,g:.45,l:P("0 . 3 . 7 . 10 . 12 . 10 . 7 . 3 . 5 . 8 . 12 . 8 . 7 . 3 . 2 ."),b:B([-12,-16,-14,-17])},
qboss:{bpm:152,r:52,lw:"sawtooth",lv:.045,bw:"triangle",bv:.22,d:1,g:.5,p:1,l:P("0 . 0 . 3 . 0 . 6 . 5 . 3 . 0 . 0 . 0 . 7 . 8 . 7 . 6 . 3 . 1 ."),b:BP([-12,-12,-11,-14])},
goal:{bpm:138,r:60,lw:"square",lv:.07,bw:"triangle",bv:.2,d:1,g:.5,l:P("0 . 4 . 7 . 4 . 9 . 7 . 4 . 2 . 5 . 9 . 12 . 9 . 7 . 4 . 7 . 2 ."),b:B([-12,-15,-7,-5])},
mem:{bpm:84,r:67,lw:"sine",lv:.12,bw:"sine",bv:.16,d:0,g:.5,l:P("0 . 4 . 7 . 12 . 9 . 7 . 4 . 2 . 4 . 7 . 9 . 7 . 4 . 2 . 0 . . ."),b:B([-12,-15,-19,-12])},
word:{bpm:112,r:62,lw:"triangle",lv:.13,bw:"sine",bv:.16,d:0,g:.5,l:P("0 . 2 . 4 . 7 . 4 . 2 . 0 . -3 . 2 . 4 . 7 . 9 . 7 . 4 . 2 . 0 ."),b:B([-12,-15,-17,-12])},
seq:{bpm:72,r:57,lw:"sine",lv:.1,bw:"sine",bv:.14,d:0,g:.3,l:P("0 . . . 7 . . . 4 . . . 12 . . . 9 . . . 7 . . . 4 . . . 2 . . ."),b:B([-12,-9,-5,-7])},
pk:{bpm:126,r:55,lw:"sawtooth",lv:.05,bw:"triangle",bv:.22,d:1,g:.5,l:P("7 . 7 . 10 . 7 . 5 . 5 . 8 . 5 . 7 . 7 . 10 . 12 . 11 . 14 . 11 . 7 ."),b:B([-12,-16,-9,-17])},
ludo:{bpm:118,r:60,lw:"triangle",lv:.12,bw:"triangle",bv:.2,d:0,g:.5,l:P("0 . 4 . 7 . 4 . 5 . 9 . 12 . 9 . 7 . 11 . 14 . 11 . 12 . 7 . 4 . 0 ."),b:B([-12,-7,-5,-12])},
ship:{bpm:148,r:57,lw:"sawtooth",lv:.045,bw:"square",bv:.07,d:1,g:.5,p:1,l:P("0 . 3 . 7 . 3 . 0 . 3 . 8 . 7 . 12 . 10 . 7 . 3 . 5 . 7 . 8 . 7 ."),b:BP([-12,-12,-9,-7])},
gmenu:{bpm:74,r:62,lw:"sine",lv:0.1,bw:"sine",bv:0.14,d:0,g:0.5,l:P("0 . 7 . 12 . 7 . 3 . 7 . 10 . 7 . 5 . 8 . 12 . 8 . 7 . 3 . 0 . . ."),b:B([-12,-9,-7,-14])},
gch1:{bpm:82,r:57,lw:"triangle",lv:0.1,bw:"sine",bv:0.17,d:0,g:0.45,l:P("0 . . 3 . . 7 . 5 . . 3 . . 2 . 0 . . 3 . . 8 . 7 . . 5 . . 3 ."),b:B([-12,-14,-17,-19])},
gch2:{bpm:90,r:55,lw:"sine",lv:0.13,bw:"triangle",bv:0.12,d:0,g:0.45,l:P("0 . 3 . 7 . . 5 . 8 . 12 . . 10 . 7 . 3 . 0 . . 2 . 5 . 7 . . . ."),b:B([-12,-12,-9,-10])},
gch3:{bpm:102,r:52,lw:"triangle",lv:0.1,bw:"triangle",bv:0.2,d:1,g:0.4,l:P("0 . 3 . 0 . 7 . 6 . 3 . 0 . -2 . 3 . 7 . 10 . 7 . 3 . 2 . 0 . . ."),b:BP([-12,-12,-10,-14])},
gboss:{bpm:148,r:50,lw:"sawtooth",lv:0.045,bw:"triangle",bv:0.22,d:1,g:0.5,p:1,l:P("0 . 0 . 3 . 0 . 6 . 5 . 3 . 0 . 7 . 7 . 10 . 8 . 7 . 6 . 3 . 1 ."),b:BP([-12,-12,-11,-14])}};
const FX={
qswing:[[0,1800,0,.09,"n",.14],[0,520,200,.09,"triangle",.07]],qjump:[[0,260,480,.1,"triangle",.14]],qhit:[[0,220,90,.1,"square",.14],[0,900,0,.07,"n",.18]],
qhurt:[[0,330,110,.25,"sawtooth",.16]],qkill:[[0,500,120,.2,"square",.1],[0,700,0,.16,"n",.14]],qgrowl:[[0,130,75,.3,"sawtooth",.13]],qarrow:[[0,1400,500,.12,"triangle",.1]],
qfire:[[0,400,0,.25,"n",.13],[0,300,90,.25,"sawtooth",.06]],qrock:[[0,120,50,.22,"sine",.4],[0,300,0,.18,"n",.2]],qclang:[[0,1900,1700,.12,"square",.07],[0,2600,2500,.18,"triangle",.1]],
qroar:[[0,190,55,.7,"sawtooth",.2],[0,200,0,.5,"n",.14]],qboom:[[0,100,35,.5,"sine",.6],[0,150,0,.45,"n",.26]],qwarp:[[0,900,200,.3,"sine",.14]],qheart:[[0,660,660,.09,"triangle",.22],[.09,880,880,.09,"triangle",.22],[.18,1320,1320,.2,"triangle",.2]],
tap:[[0,650,900,.07,"triangle",.22]],click:[[0,420,300,.05,"square",.07]],tick:[[0,1000,1000,.05,"square",.09]],
start:[[0,392,392,.1,"triangle",.2],[.1,523,523,.1,"triangle",.2],[.2,784,784,.2,"triangle",.2]],
flip:[[0,300,700,.07,"triangle",.2]],match:[[0,660,660,.1,"triangle",.25],[.09,990,990,.18,"triangle",.25]],
nomatch:[[0,250,150,.22,"sawtooth",.1]],good:[[0,523,523,.09,"triangle",.25],[.09,659,659,.09,"triangle",.25],[.18,784,784,.2,"triangle",.25]],
bad:[[0,220,110,.3,"sawtooth",.12]],win:[[0,523,523,.12,"triangle",.28],[.12,659,659,.12,"triangle",.28],[.24,784,784,.12,"triangle",.28],[.36,1047,1047,.45,"triangle",.28]],
lose:[[0,392,392,.2,"triangle",.25],[.2,330,330,.2,"triangle",.25],[.4,262,262,.45,"triangle",.25]],
dice:[0,.07,.14,.21,.3].map(d=>[d,2500,0,.04,"n",.3]),move:[[0,440,520,.07,"triangle",.2]],
capture:[[0,600,90,.3,"sawtooth",.15],[0,1500,0,.15,"n",.2]],six:[[0,660,660,.08,"square",.1],[.08,880,880,.08,"square",.1],[.16,1320,1320,.15,"square",.1]],
home:[[0,523,523,.1,"triangle",.25],[.1,784,784,.1,"triangle",.25],[.2,1047,1047,.25,"triangle",.25]],
kick:[[0,180,60,.12,"sine",.5],[0,600,0,.1,"n",.25]],goal:[[0,900,0,.9,"n",.2],[0,523,523,.15,"square",.1],[.15,659,659,.15,"square",.1],[.3,784,784,.35,"square",.1]],
save:[[0,300,120,.15,"square",.15],[0,1200,0,.12,"n",.25]],miss:[[0,400,200,.35,"sine",.25]],
level:[[0,600,600,.1,"square",.1],[.1,800,800,.1,"square",.1],[.2,1000,1000,.2,"square",.1]],
gjump:[[0,300,560,.12,"triangle",.1]],gstep:[[0,3000,0,.025,"n",.03]],gspark:[[0,900,1500,.1,"triangle",.09],[0,5000,0,.06,"n",.05]],ghit:[[0,260,100,.09,"square",.1],[0,1500,0,.06,"n",.1]],ghurt:[[0,360,110,.25,"sawtooth",.14]],gkill:[[0,520,130,.18,"square",.09],[0,800,0,.14,"n",.12]],
gslam:[[0,110,45,.25,"sine",.4],[0,400,0,.15,"n",.15]],ggrowl:[[0,140,80,.3,"sawtooth",.1]],gbolt:[[0,700,300,.15,"sine",.1]],gflake:[[0,1500,2000,.07,"triangle",.07]],gbig:[[0,1200,1800,.08,"triangle",.1],[.07,1800,2400,.12,"triangle",.1]],gsplash:[[0,900,0,.3,"n",.2],[0,300,80,.25,"sine",.2]],
glose:[[0,440,110,.7,"sawtooth",.14],[.1,330,80,.7,"triangle",.12]],gpush:[[0,1200,0,.08,"n",.05],[0,90,70,.1,"sine",.12]],gsolve:[[0,523,523,.1,"triangle",.2],[.1,659,659,.1,"triangle",.2],[.2,784,784,.1,"triangle",.2],[.3,1047,1047,.3,"triangle",.2]],gwrong:[[0,200,120,.3,"sawtooth",.15]],
gdoor:[[0,90,40,.6,"sine",.5],[0,500,0,.6,"n",.12]],gclick:[[0,500,300,.06,"square",.09]],gcheck:[[0,659,659,.1,"triangle",.18],[.1,988,988,.25,"triangle",.18]],gcrack:[[0,2500,0,.12,"n",.15],[0,1200,600,.1,"square",.05]],gshatter:[[0,3500,0,.2,"n",.2]],gfire:[[0,500,0,.3,"n",.12],[0,300,200,.2,"sawtooth",.05]],
gchest:[[0,523,523,.08,"triangle",.2],[.08,659,659,.08,"triangle",.2],[.16,784,784,.08,"triangle",.2],[.24,1047,1047,.08,"triangle",.2],[.32,1319,1319,.3,"triangle",.2]],gwin:[[0,392,392,.12,"triangle",.2],[.12,494,494,.12,"triangle",.2],[.24,587,587,.12,"triangle",.2],[.36,784,784,.4,"triangle",.22]],
gshard:[[0,1500,600,.15,"sawtooth",.07]],groar:[[0,180,50,.8,"sawtooth",.22],[0,220,0,.5,"n",.14]],gboom:[[0,100,35,.5,"sine",.6],[0,150,0,.45,"n",.26]],gbuy:[[0,880,880,.07,"triangle",.2],[.07,1320,1320,.2,"triangle",.2]],gdeny:[[0,220,160,.18,"square",.1]],gclink:[[0,1900,1700,.12,"square",.07]],gwarn:[[0,500,500,.1,"square",.07]],gthunder:[[0,70,30,1,"sine",.3],[0,250,0,.9,"n",.14]]};
function ctx(){if(!ac){try{ac=new(window.AudioContext||window.webkitAudioContext)();mg=ac.createGain();mg.gain.value=.6;mg.connect(ac.destination);sg=ac.createGain();sg.connect(ac.destination);
  nb=ac.createBuffer(1,ac.sampleRate,ac.sampleRate);const d=nb.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1}catch(e){return null}}
  if(ac.state==="suspended")ac.resume();return ac}
function env(g,t,d,v){g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+.01);g.gain.exponentialRampToValueAtTime(.001,t+d)}
function tone(f,f2,d,type,v,dest,t){t=t||ac.currentTime;const o=ac.createOscillator(),g=ac.createGain();o.type=type;o.frequency.setValueAtTime(f,t);
  if(f2&&f2!==f)o.frequency.exponentialRampToValueAtTime(Math.max(20,f2),t+d);env(g,t,d,v);o.connect(g);g.connect(dest);o.start(t);o.stop(t+d+.05)}
function noise(d,v,hp,dest,t){t=t||ac.currentTime;const s=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();s.buffer=nb;f.type="highpass";f.frequency.value=hp;
  env(g,t,d,v);s.connect(f);f.connect(g);g.connect(dest);s.start(t,Math.random()*.5);s.stop(t+d+.05)}
const hz=m=>440*Math.pow(2,(m-69)/12);
function sched(){const T=TR[cur];if(!T||!bus)return;if(next<ac.currentTime)next=ac.currentTime+.05;const sd=30/T.bpm;
  while(next<ac.currentTime+.25){const i=step%32,t=next,l=T.l[i],b=T.b[i],q=i%8;
    if(l!=null)tone(hz(T.r+l),0,sd*1.7,T.lw,T.lv,bus,t);
    if(b!=null)tone(hz(T.r+b),0,sd*(T.p?1.1:3.4),T.bw,T.bv,bus,t);
    if(T.d){if(q===0||q===4)tone(150,45,.15,"sine",.45,bus,t);if(q===2||q===6)noise(.1,.16,1500,bus,t);noise(.03,.04,7000,bus,t)}
    next+=sd;step++}}
function go(){if(!cur||!mOn||timer||!ctx())return;bus=ac.createGain();bus.gain.value=TR[cur].g;bus.connect(mg);step=0;next=ac.currentTime+.1;timer=setInterval(sched,80)}
function halt(){clearInterval(timer);timer=0;if(bus){const b=bus;bus=null;b.gain.setTargetAtTime(0,ac.currentTime,.04);setTimeout(()=>b.disconnect(),400)}}
function play(n){if(n===cur&&timer)return;halt();cur=n;go()}
function stop(){cur="";halt()}
function sfx(n){const a=FX[n];if(!sOn||!a||!ctx())return;const t=ac.currentTime;a.forEach(([d,f,f2,du,ty,v])=>ty==="n"?noise(du,v,f,sg,t+d):tone(f,f2,du,ty,v,sg,t+d))}
function blip(f,to,d,ty,v){if(sOn&&ctx())tone(f,to,d,ty,v,sg)}
const note=(f,d,ty,v)=>blip(f,f,d,ty,v);
/* mute buttons */
const nm=()=>document.documentElement.lang==="fa"?["موسیقی","جلوه‌های صوتی"]:["Music","Sound effects"];
const ic=(m,off)=>'<svg class="gi" viewBox="0 0 24 24" aria-hidden="true"><path d="'+(m?"M9 18V6l11-2v12M9 18a3 3 0 1 1-6 0 3 3 0 0 1 6 0zM20 16a3 3 0 1 1-6 0 3 3 0 0 1 6 0z":"M4 9v6h4l5 4V5L8 9zM16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12")+(off?"M3 3l18 18":"")+'"/></svg>';
function paint(){const n=nm();document.querySelectorAll(".gaud [data-a]").forEach(b=>{const m=b.dataset.a==="m",on=m?mOn:sOn;b.innerHTML=ic(m,!on);b.classList.toggle("off",!on);b.setAttribute("aria-pressed",on);b.title=n[m?0:1];b.setAttribute("aria-label",n[m?0:1])})}
function setM(v){mOn=v;sv("ga_m",v?"1":"0");if(v)go();else halt();paint()}
function setS(v){sOn=v;sv("ga_s",v?"1":"0");paint();if(v)sfx("tap")}
function ui(p,before){if(!p)return;const d=document.createElement("div");d.className="gaud";d.innerHTML='<button class="btn" data-a="m"></button><button class="btn" data-a="s"></button>';
  d.querySelector('[data-a="m"]').onclick=()=>setM(!mOn);d.querySelector('[data-a="s"]').onclick=()=>setS(!sOn);p.insertBefore(d,before||null);paint()}
document.addEventListener("click",e=>{if(e.target.closest&&e.target.closest(".gpanel .btn,.hubb,#gm2 .btn"))sfx("click")},true);
document.addEventListener("visibilitychange",()=>{if(!ac)return;if(document.hidden)ac.suspend();else if(cur)ac.resume()});
addEventListener("pointerdown",()=>{if(ac&&ac.state==="suspended"&&!document.hidden)ac.resume()},{passive:true});
ui(document.querySelector("#ludopage .gtop"),document.getElementById("lrestart"));
ui(document.querySelector("#shippage .gtop"),document.getElementById("srestart"));
ui(document.querySelector("#game .gcard"));ui(document.querySelector("#gm2 .gcard"));
return{play,stop,sfx,note,blip,ui,paint}})();
const T={
en:{
ex_t:"Explore",ex_s:"Choose a category to get started.",cat_tools:"Tools",cat_tools_d:"Date & time, a calculator and notes.",cat_games:"Games",cat_games_d:"Quick games to play and enjoy.",cat_market:"Market",cat_market_d:"Subscriptions and services you can buy.",nav_home:"Home",d_bio:"Teaching English, exploring tech, cheering for football and always up for a good movie.",d_mail:"Email me",g_menu:"Games",g_t:"Goal Rush",g_s:"Tap the ball as many times as you can in 20 seconds!",g_hi:"Ready?",g_score:"Score",g_time:"Time",g_best:"Best",g_play:"Play",g_again:"Play again",g_over:"Time’s up! You scored {n}",hint:"Tap to open the menu",nav_test:"English Test",h_t:"Choose a game",gm1:"Goal Rush",gm2:"Memory Match",gm3:"Word Scramble",gm4:"Pattern Memory",
m_s:"Find all the pairs with the fewest moves.",m_moves:"Moves",m_win:"You did it in {n} moves!",
w_s:"Unscramble the word. Tap the letters in order.",w_clear:"Clear",w_skip:"Skip",w_win:"Done! You solved {n} of {t}.",
p_s:"Watch the pattern, then repeat it.",p_round:"Round",p_watch:"Watch…",p_go:"Your turn!",p_over:"Game over! You cleared {n} rounds.",
t_title:"English Level Test",t_back:"Back",t_intro:"40 questions from beginner to advanced. It takes about 15 minutes.",
t_rules:"How levels work: the questions get harder as you go. You pass a level by answering 60% or more of its questions correctly. Your result is the highest level you pass in a row.",
t_start:"Start test",t_q:"Question {a} of {b}",t_best:"Your best result:",t_res:"Your level",t_score:"Score: {n} / 40",t_again:"Retake test",t_home:"Back to site",t_break:"Breakdown by level",
lv:[["Starter","You’re just beginning. Start with everyday words, greetings and simple sentences, and you’ll improve fast."],["Beginner","You understand basic phrases and can introduce yourself. Keep building everyday vocabulary and simple grammar."],["Elementary","You can handle simple everyday conversations. Work on past tenses and describing things in more detail."],["Intermediate","You can deal with most daily situations and share opinions. Practise longer conversations and varied tenses."],["Upper-Intermediate","You speak fairly fluently and understand complex texts. Polish idioms, conditionals and precise vocabulary."],["Advanced","You use English flexibly and naturally. Fine-tune nuance, style and less common vocabulary."],["Proficient","You’re close to native-level mastery. Keep it sharp with books, films and debate."]],
nav_coffee:"Support",cf_t:"Buy me a coffee",cf_s:"If you enjoy my site or my lessons, you can support me with a coffee. Thank you!",cf_btn:"Buy me a coffee",cf_note:"You’ll be taken to a secure payment page.",cf_soon:"Payment link coming soon. Thanks for the thought!",
nav_sub:"Subscribe",sb_t:"Stay in the loop",sb_s:"Subscribe to get new English tips, tech finds and updates from me.",sb_ph:"Your email",sb_btn:"Subscribe",sb_sending:"Subscribing…",sb_ok:"You’re in! Thanks for subscribing",sb_err:"Something went wrong. Please try again.",
info_btn:"Updates",info_t:"Updates & information",r1:"24 hours",r7:"7 days",r30:"30 days",info_v:"visits",info_err:"Couldn’t load the numbers. Please try again in a moment.",
nav_vpn:"Buy VPN subscription",v_t:"Buy a VPN subscription",v_d:"Powerful, uninterrupted VPN that works on all mobile operators",v_c1:"3 months",v_c2:"250 GB",v_price:"600,000 Toman",v_cl:"Card number",v_nl:"Card holder",v_name:"Seyed Hadi Hosseini",v_copy:"Copy card number",v_ok:"Copied",v_note:"After paying, send the receipt on Telegram to this ID:",
gm5:"Penalty Shootout",pk_s:"Tap the goal to aim. Score as many goals as you can. Three misses and it’s over!",pk_kick:"Kick",pk_goals:"Goals",pk_goal:"GOAL!",pk_save:"Saved!",pk_miss:"Missed!",pk_over:"Game over!",pk_lvl:"Level",pk_up:"Level {n}!",pk_res:"Goals {n} · Level {l}",pk_bestl:"Best: {n}",pk_nb:"New best!",
nav_courses:"My Courses",c_title:"Learn English for free",c_sub:"Pick a topic and start improving your English.",cr_g:"Grammar",cr_gd:"Tenses, structures and the rules that make your sentences sound right.",cr_v:"Vocabulary",cr_vd:"Useful words and phrases for everyday life and beyond.",cr_r:"Reading",cr_rd:"Read short texts, understand the ideas and grow your fluency.",cr_soon:"Coming soon",cr_toast:"Lessons are coming soon. Stay tuned!",ai_title:"English AI",ai_status:"Online",ai_ph:"Type a message…",ai_c1:"Word of the day",ai_c2:"Grammar tip",ai_c3:"Quiz me",ai_c4:"Check my sentence",
nav_about:"About",nav_interests:"Interests",nav_contact:"Contact",
tag:"WELCOME",h1a:"Here’s where you can find",h1b:"anything",
lead:"Lessons, English practice, games, handy tools and more — everything lives in one place. Open the menu and start exploring whatever interests you.",
cta1:"Explore",cta2:"About me",card_name:"Hadi",card_role:"English Teacher · Tech Lover",
about_t:"About me",about_s:"A little more about who I am.",
about_p1:"I’m Hadi, an English teacher who believes language learning should feel natural, confident and fun.",
about_p3:"Away from work, you’ll find me coding, gaming or getting lost in a good movie.",
f1:"Passionate about teaching English",f2:"Always curious about new technology",f3:"Bridging cultures through language",f4:"Football fan & movie lover",
int_t:"What I love",int_s:"The things that keep me inspired.",
c1t:"Teaching English",c1p:"Speaking, listening and real-life communication, with lessons built around each learner.",
c2t:"Technology",c2p:"Exploring apps, AI tools and gadgets that make learning and life easier.",
c3t:"Football",c3p:"Match days, tactics and the drama that only the beautiful game can deliver.",
c4t:"Movies",c4p:"From thrillers to feel-good classics. Great for stories, and great for learning English too.",
chips:["Podcasts","Reading","Conversation","AI tools","Apps","Languages","Movie nights","Match analysis"],
con_t:"Let’s talk",con_s:"Send me a message.",
ph_name:"Your name",ph_email:"Your email",ph_msg:"Your message",send:"Send message",sending:"Sending…",ok:"Thank you! Your message was sent.",err:"Something went wrong. Please email me directly.",
foot:"Built with care and effort · 2026"
},
fa:{
ex_t:"کشف کن",ex_s:"یه دسته‌بندی انتخاب کن تا شروع کنیم.",cat_tools:"ابزارها",cat_tools_d:"تاریخ و زمان، ماشین حساب و یادداشت.",cat_games:"بازی‌ها",cat_games_d:"بازی‌های سریع برای سرگرمی.",cat_market:"فروشگاه",cat_market_d:"اشتراک‌ها و خدماتی که می‌تونی بخری.",nav_home:"خانه",d_bio:"درس می‌دم، با تکنولوژی ور می‌رم، فوتبال می‌بینم و همیشه آماده‌ی یه فیلم خوبم.",d_mail:"بهم ایمیل بزن",g_menu:"بازی‌ها",g_t:"توپ رو بزن!",g_s:"تو ۲۰ ثانیه تا می‌تونی روی توپ بزن!",g_hi:"آماده‌ای؟",g_score:"امتیاز",g_time:"زمان",g_best:"رکورد",g_play:"شروع",g_again:"دوباره",g_over:"وقت تموم شد! امتیازت: {n}",hint:"بزن منو باز شه",nav_test:"آزمون انگلیسی",h_t:"یه بازی انتخاب کن",gm1:"توپ رو بزن",gm2:"جور کردن کارت‌ها",gm3:"کلمه‌های درهم",gm4:"حافظه الگو",
m_s:"همه جفتا رو با کمترین حرکت پیدا کن.",m_moves:"حرکت",m_win:"تو {n} حرکت تموم شد!",
w_s:"کلمه رو مرتب کن. حروف رو به ترتیب بزن.",w_clear:"پاک کن",w_skip:"رد شو",w_win:"تموم شد! {n} تا از {t} تا رو حل کردی.",
p_s:"الگو رو ببین، بعد تکرارش کن.",p_round:"مرحله",p_watch:"ببین…",p_go:"نوبت توئه!",p_over:"باختی! {n} مرحله رو رد کردی.",
t_title:"آزمون سطح انگلیسی",t_back:"بازگشت",t_intro:"۴۰ تا سؤال از مبتدی تا پیشرفته. حدود ۱۵ دقیقه طول می‌کشه.",
t_rules:"سطح‌ها این‌جوری حساب می‌شن: سؤالا هی سخت‌تر می‌شن. اگه ۶۰٪ یا بیشتر از سؤالای یه سطح رو درست جواب بدی، اون سطح رو پاس کردی. نتیجه‌ت بالاترین سطحیه که پشت سر هم پاس می‌کنی.",
t_start:"شروع آزمون",t_q:"سؤال {a} از {b}",t_best:"بهترین نتیجه‌ت:",t_res:"سطح تو",t_score:"امتیاز: {n} از ۴۰",t_again:"دوباره آزمون بده",t_home:"برگشت به سایت",t_break:"جزئیات هر سطح",
lv:[["تازه‌کار","تازه شروع کردی. از کلمه‌های روزمره، احوال‌پرسی و جمله‌های ساده شروع کن، سریع پیشرفت می‌کنی."],["مبتدی","عبارت‌های پایه رو می‌فهمی و می‌تونی خودتو معرفی کنی. دایره لغات روزمره و گرامر ساده رو قوی‌تر کن."],["پایه","تو گفت‌وگوهای ساده روزمره از پسش برمیای. روی زمان‌های گذشته و توضیح دادن دقیق‌تر کار کن."],["متوسط","تو بیشتر موقعیتای روزمره راحتی و می‌تونی نظرتو بگی. گفت‌وگوهای طولانی‌تر و زمان‌های متنوع رو تمرین کن."],["متوسط رو به بالا","نسبتاً روون صحبت می‌کنی و متن‌های پیچیده رو می‌فهمی. اصطلاحات، جمله‌های شرطی و لغات دقیق رو صیقل بده."],["پیشرفته","انگلیسی رو انعطاف‌پذیر و طبیعی به کار می‌بری. روی ظرافت‌ها، سبک و لغات کمتر رایج کار کن."],["مسلط","نزدیک سطح زبان‌مادری‌ای. با کتاب، فیلم و بحث کردن تیزش نگه دار."]],
nav_coffee:"حمایت",cf_t:"یه قهوه مهمونم کن",cf_s:"اگه از سایتم یا درس‌هام خوشت اومده، می‌تونی با یه قهوه حمایتم کنی. مرسی!",cf_btn:"یه قهوه بخر برام",cf_note:"به یه صفحه پرداخت امن می‌ری.",cf_soon:"لینک پرداخت به‌زودی میاد. مرسی که به فکرم بودی!",
nav_sub:"عضویت",sb_t:"با من در ارتباط بمون",sb_s:"عضو شو تا نکته‌های انگلیسی، چیزای جدید تکنولوژی و خبرای تازه رو برات بفرستم.",sb_ph:"ایمیلت",sb_btn:"عضو شو",sb_sending:"دارم عضوت می‌کنم…",sb_ok:"عضو شدی! مرسی که دنبالم می‌کنی",sb_err:"یه مشکلی پیش اومد. دوباره امتحان کن.",
info_btn:"آپدیت‌ها",info_t:"آپدیت‌ها و اطلاعات",r1:"۲۴ ساعت",r7:"۷ روز",r30:"۳۰ روز",info_v:"بازدید",info_err:"نشد اعداد رو بگیرم. یه کم بعد دوباره امتحان کن.",
nav_vpn:"خرید اشتراک وی‌پی‌ان",v_t:"خرید اشتراک وی‌پی‌ان",v_d:"وی‌پی‌ان پرقدرت و بدون قطعی، مخصوص همه‌ی اپراتورها",v_c1:"سه‌ماهه",v_c2:"۲۵۰ گیگ",v_price:"۶۰۰ هزار تومان",v_cl:"شماره کارت",v_nl:"به نام",v_name:"سید هادی حسینی",v_copy:"کپی شماره کارت",v_ok:"کپی شد",v_note:"پس از پرداخت فیش را به آیدی در تلگرام ارسال کنید:",
gm5:"ضربه پنالتی",pk_s:"روی دروازه بزن تا شوت کنی. تا می‌تونی گل بزن. با سه تا خطا بازی تموم می‌شه!",pk_kick:"ضربه",pk_goals:"گل",pk_goal:"گل!",pk_save:"مهار شد!",pk_miss:"بیرون رفت!",pk_over:"بازی تموم شد!",pk_lvl:"مرحله",pk_up:"مرحله {n}!",pk_res:"{n} گل · مرحله {l}",pk_bestl:"رکورد: {n}",pk_nb:"رکورد جدید!",
nav_courses:"دوره‌های من",c_title:"آموزش رایگان انگلیسی",c_sub:"یه موضوع انتخاب کن و انگلیسیت رو قوی‌تر کن.",cr_g:"گرامر",cr_gd:"زمان‌ها، ساختارها و قانون‌هایی که جمله‌هات رو درست و طبیعی می‌کنن.",cr_v:"لغات",cr_vd:"لغت‌ها و عبارت‌های به‌دردبخور برای زندگی روزمره و فراتر از اون.",cr_r:"خوندن",cr_rd:"متن‌های کوتاه بخون، ایده‌ها رو بفهم و روون‌تر شو.",cr_soon:"به‌زودی",cr_toast:"درس‌ها به‌زودی میان. منتظر باش!",ai_title:"English AI",ai_status:"آنلاین",ai_ph:"پیامت رو بنویس…",ai_c1:"لغت امروز",ai_c2:"نکته گرامری",ai_c3:"ازم امتحان بگیر",ai_c4:"جمله‌م رو چک کن",
nav_about:"درباره من",nav_interests:"علاقه‌هام",nav_contact:"تماس",
tag:"خوش اومدی",h1a:"اینجا می‌تونی",h1b:"هر چیزی رو پیدا کنی",
lead:"درس‌ها، تمرین انگلیسی، بازی، ابزارهای کاربردی و خیلی چیزای دیگه — همه‌چیز یه‌جاست. منو رو باز کن و شروع کن به گشتن.",
cta1:"کشف کن",cta2:"درباره من",card_name:"هادی",card_role:"عاشق زبان انگلیسی · عاشق تکنولوژی",
about_t:"درباره من",about_s:"یه کم بیشتر بگم من کیم.",
about_p1:"من هادی‌ام، عاشق زبان انگلیسی. اعتقاد دارم یادگیری زبان باید طبیعی، با اعتمادبه‌نفس و حسابی باحال باشه.",
about_p3:"بیرون از کار هم یا پای کدنویسی و گیم هستم یا غرق یه فیلم خوب.",
f1:"عاشق درس دادن انگلیسی",f2:"همیشه کنجکاو تکنولوژی‌های جدید",f3:"وصل کردن فرهنگ‌ها با زبان",f4:"طرفدار فوتبال و عاشق فیلم",
int_t:"چیزایی که دوست دارم",int_s:"چیزایی که بهم انگیزه می‌دن.",
c1t:"درس دادن انگلیسی",c1p:"مکالمه، شنیداری و ارتباط تو دنیای واقعی، با درس‌هایی که مخصوص هر زبان‌آموزه.",
c2t:"تکنولوژی",c2p:"امتحان کردن اپ‌ها، ابزارای هوش مصنوعی و گجت‌هایی که یادگیری و زندگی رو راحت‌تر می‌کنن.",
c3t:"فوتبال",c3p:"روزای بازی، تاکتیک‌ها و هیجانی که فقط فوتبال می‌تونه بسازه.",
c4t:"فیلم",c4p:"از فیلم‌های هیجانی تا کلاسیکای دلنشین. هم برای داستانش عالیه، هم برای یاد گرفتن انگلیسی.",
chips:["پادکست","کتاب خوندن","مکالمه","ابزارای هوش مصنوعی","اپ‌ها","زبان‌ها","شب فیلم","تحلیل بازی"],
con_t:"بیا حرف بزنیم",con_s:"برام پیام بفرست",
ph_name:"اسمت",ph_email:"ایمیلت",ph_msg:"پیامت",send:"بفرست",sending:"دارم می‌فرستم…",ok:"مرسی! پیامت رسید.",err:"یه مشکلی پیش اومد. لطفاً مستقیم ایمیل بزن.",
foot:"با دقت و زحمت ساخته شده · ۲۰۲۶"
}};
const root=document.documentElement;
let lang="en";
function store(k,v){try{localStorage.setItem(k,v)}catch(e){}}
function load(k){try{return localStorage.getItem(k)}catch(e){return null}}
const WLFACE="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBAUEBAYFBQUGBgYHCQ4JCQgICRINDQoOFRIWFhUSFBQXGiEcFxgfGRQUHScdHyIjJSUlFhwpLCgkKyEkJST/wAALCAFAAUABAREA/8QAHwAAAQUBAQEBAQEAAAAAAAAAAAECAwQFBgcICQoL/8QAtRAAAgEDAwIEAwUFBAQAAAF9AQIDAAQRBRIhMUEGE1FhByJxFDKBkaEII0KxwRVS0fAkM2JyggkKFhcYGRolJicoKSo0NTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqDhIWGh4iJipKTlJWWl5iZmqKjpKWmp6ipqrKztLW2t7i5usLDxMXGx8jJytLT1NXW19jZ2uHi4+Tl5ufo6erx8vP09fb3+Pn6/9oACAEBAAA/APnzpSgUoo+lIRRilFGBRilHSijNFIeaTHNLjmndqTpSE0nFLSYpMUhoJpKDRnikopDSUlFNNJjNJSGmkUhFXsUo6UClo5opSOKSlpAOaXtQBS0HFJilxSUlBpKWim5ooIzSYoNJSUlGMCm5oozTTzRTTSYptIelaFIBS0opcUmOKWjFFGKMUAUuKTFAFLSUmKXFJilApDTSKUCimmk60YpMYpMUGmkc0lBFGBSU2kNNxTWFaGaWilFLR0pOppc0gpTRmjNFGaO1FJS0hFJS5ppNJmlNJSUuBjNNNJig9KSkIpCKQmkoNNxSHimnpTTmtEUZ5p2KTFLwaQiilFBpM0oHFGKKMUdKXvQTSZpCcVA91ChILjjr7VXk1JASEBYDvVdtUYk8cdqYNSkzxg/WrUWoqxwwJPsKtJMkn3Tk084opKTNIaQ0lFIaaaM0hpp5pDTSOK0QKXFFB5ooxRS0daQijtSiigUGkoJphYAZNY9/fvIxSNsIOMjvVQA9SPfmlO4twPwpu00uMjH9aACM8/lUkNw0ByuM+4rTtrxJ/lLfNVrjFIaO1J2opKSkNJSUhpDTTSdq0s0Cig0CkFFFL0pDSDmloHWnUmaaxqhdapHCNsZ3sc/hWfLfzTE5Ix6VCqjqQWpST2HJ7mkeXPCjA7570qsXJOCR6CnA444HbFB28gEE1E3DU5JGjO5CQfY1rWl4J0CnIYcc96snmjFBpM0lFGKbikIpKSkNMNaWM0vSlptAooHWlpOtBpKUUuKM1HLIsSFmIAFY13qTzErHlUPHuarRws/Iro9F8Hz36rLsYqetdHF8P4VO85Kg/dJ6/wCFOuPAkBy+Np7BeT+tZl14JXgq2OcHArFvvDk9uzYQ7QexrImtJIiVwQPpUJwowAaTcOmAKDgnI5qSGUxsGH5etbcMgljDAEZHen9qQikxSYoo7UmKQim4pKbzTSK1KQ0tGBRik6Ue9IKdSGkpOc8U6m4OazNWuDxCpI7n3qpbWbSnpnHNdj4W0A6hcBkhDRq4xnv6mvVrDRooIVRYgAB90dKtvYpjATj2qrPbKufkxWXNZgscqDj0rNvNMWQMQDXLaroUYRyIge9cxd6R5bMFBx155rKntzEen5VFlRj+dIODWpppbbjB21f6CkI5pDSGkoxikNNzRmmmkJ96ieTHStikxQaSjPagijtSUuaaetKKTijNL2rHELXl0zgZ54rotL0WRl37AW+6AR3/AK16P4S0r7LbDKfMDszjGMV20UIRAMde9EsO0ZA5rPng4JOcVRliXn0qtJbBlyQKzL7T0OcLxiuZ1DSM7io7ciuY1PTNrt6ntXOXVuYXIxUJOQD3rZsAPIUgYzVrPFJmkNNNFFIaQikOBUbOBULMTTDW7jmg8U0g0YpO9LSUY70tIRRnimjmgnmmTttic+1aXhvSC+0sv3wCc+lehafpSxrGqJl+oJ6iul063jtYkhx83Un3rbVlGAx6VYSMSHHFJNYqwJ25/rWHe2JRmbGPas/Z1FVZoS2eOKxb6AqxGOK5zVIBIpOK5PULLDMSO1YMqeW5Wtix/wCPaPvxVikNBpvSjFIaQnFMaTFRM5JpnNBFNK1u7qSg0dqQjikxSEUtJQTxTSaSgGnLbm7kjgUZMjhf1r0jS9KFvHHAVG44HBz9MV1j7LC2B25Kjkgda4LVvHdxbXBEMMq5bAOCv9Kpn4lanBgDYG7ZU8fnViz+Ll3DKBcbHA67eCa7nQfivo2pNHE8pilJ2kSDA/OuwljtruPerA7hn3rPl0lVbIFUJ9OHzgdCKxNR08BDnr71x+rxeUeenSuZv1BBJrlNQTbOT2rTswFt4wOOM1LmjPFJRSMwAqIyYqJmJpPrRnNJRSGtrtS0YoxxSGkpMUGkzSdaQ0madHFLMSI43fHJ2qTitPwzEJdZgBx8uW59hXp2lr5tym4fd544HSt54g4zIuRyKwdXuLeNdggiIX+8BXMS3mmLk3lxYw7zwpVf6mqM9tod6hjVLS4J/uYz+Y6Gqq+CrWWRGsZZbabIOxmyD9K7rQotUslW3aV5WRQqliT79a7mO7aGFPOHzEDNY2t+J9O01B58qofrXIX/AMQtGuHZI7hFPYnvWFqGsWOoJ+7kUmuauiSSOuPSsO+0m/ZVuTayi3ZgBLt+X86mX5QB6U7NGaCwFRtLUTMWpKKQ0lFFNNbhFLikAoxSEZpMUUmOaDg02kNMY4BNe0+FNLOkaZZ28SRnzFUyKUHzMRkknr3xV/UPBWim5/tGO38i5QMGCNgNn1Heo/D1szQfaiuPOJZRjovatqaJhBsUElu4HSuX1/Q3uoWiG4qeu3rXK3fhGOXSJNOhjjiZpBIJHT5lI9D1I56GszQvDdpoepfatcge+iCFVFuQhyeBnpjH863tNmWSYxRwzqgYGN5sbgPqOtegafKkUI3oQQM1i+IvFMUG5emBXn+oMniBiJY5nVf4g20D8axrjwfBIPluHjJ9cOP6Gsm98O6hpwLwkTwDndGeBTNIvjPfRQSk4c7Tmvd9L0Gy1PQ44mjHlsn3ccEV5n4x8B3fh+R7m3QyWfU46x//AFq5AuB3phl9KbuJPWkyaKSnZptJRQaSt0ikoziim0h9qTmlPSkppFJTSM5HrX0H4Q2ahYafcEhgtvHLj6oB/MGn+JryeVLnyIyohiy8hbjJOAAPxqWyjEaxxIvAAXA7CugitUaPaFHTk1FcadG6n5cHFZFzoasCR1+lY9z4NS8J6gd81JaeFItOZSuXbsT2rXFoLeyld8M1eTeN/wB7dt5fTHQVh6ffBtNvbJ7RpLloz5EyyFTE3+7nBqhpo1mfUFsHneIH75u2BVPU5wCB+NWNJ1fy717adlI5WQZyCfUHuKjmtdLl1gXBlSGCAhifVuuK9T+Gfiy01mz/ALPMii5tchQeDKmeCPX0rt7+zt72zZJQuCDy1eGeLPh/NDePLpCGVCeY8gAe4J4/CuOv9MvNLlEV5A8LHpnkH6EcVWBozS0UUlIaKKQ4re7U2ikJpM0lJilpppOaQ0h617F8Jdclm8PXVpGitPZuAMnlozkgD6HNbHi3WLU6PPGhWKZ5IiyEEMPmGc/lWppjK6LKOhwa6K2K7QOMk1K8WSccmoWgZaYybe2DVC9nSHIBy3TArP1CWRLF2PTFeVag/wBsvLhSOQR1p0Hh1LgB1JSTqrCq+paZLtPnQpIwGNxFclPpE/n/ALqBzIx+VUGSfwrZ0H4X+JPELlJIksrYtkvMcn8AK77SfhVonh6WKW51S4kvIiGUo+wg+wXmusaxWdMQQytu5L3BP8qpa14euktWktrgvIq/dKKVP4V5RrVq0ivBPGwGclf7p9R6VxlxA9vKY36jv6j1qMGlpaQ0Zo7UhpDRW6etFNNIRRigikpRSEc0hFMJpK7r4QyP/wAJDPbgrskg3kE9SrDGPzNd78RAht7JjHFG0k/LYAYgAn8q0fDc4ubGFxt6c4rprUdBnocVorGCozTXUbTnoO9Zt3LzsR9m48t6CsGzu9Au9Tmtra/juLuE/vIfMy6/h6Vr6hpsUtt8jKAw+73FeQeJLNrDWVIX5ZDtJFbGnRB4wW4x6VdvbKMwnfjGAaoeHbaI6pcTR2jTtGqxoAMKGJJ6/lXe2WkahdIBNKtvH3SHg/nWrHpOn6dGX2InHJ7mrKQxPGuQAzDOPQVSvIFwQDivPfGPh4TMZ41CuB1Uda8r1nSvNLAAK61zLKY2KsMEHBFApRSmm5ope1JijpW7zSUYpKSig0lITzSGmGkqeyvrnTbqO6tJ3gnjOVdDgiujj8Vap4k1CAapcrIsAJQBAB2z+Nem+Erpba3ELgB2YsoB7ev6121lKroGXkE1pI/y9Kq3Nyi5BbaBXO6tqNvtIWTLKQcqeh9652eLw++pQX81hCl6OFvF+UqfUc1b1zXbrSAY2dNzrhHkb5Rx3rmnj8yxDXl3b3V1PghIs/Kc8nntW3b6cLaMc/eGRVfVJxFCQTzjjNaPw5tzcWT3DH5TcyPn6cD+tafjLx3B4ThSWSNnRjtKp1B7V5frHxmub27h+z2rfZY5VkdXbDSKDnbx0rtfC3xZ03XLoQEPDdzSLHHBJ1fPoRx616E9usq7h3HNZOo6WtxGUOR7jivNPFHhcpKzxqxYc5xwfxrzfXdGkQmRUPmL94Y+8P8AGufBpwNGaQ0Y4ooFIa3zSGkNIOaCBSE0lLimmkBzSGm4pMVt+F41+1+a6hl6YP8An3r0Gzke3ZFG4IQNu35cHqB9MCu88OaitzCwxtCADBrUvNRMcZVBnHJOcVwNzqf9p3sgmu40TJBCnjH1qYLp8SlYrnJZSrFRkN+dc7r2hySqs1pKZ4lYM8e7nj0xXP351SU3L30UmHOImznaO4NS6JdBHMUx5DEKT1Irvba7WS2QnBAGK53xPfBYmweld54H2Wnha2ZEBzEHPuSM1458Ttfl1XUBC6NH5bn5CeSPWuGqeyvJtPvILu3fZNC6yI3oQcivqLwj4ii17R7W/iyqzIGIPY9x+BzW7IiyLkVjajpaXCkMvFef+IPDAYSbE6HsK8o8RaHJYStKqEIT8w/rWGDS5pQc0cUlJSk1umlxSGm5pcetNI5pCKDwKSijGaTFMaulsbaWHQdPmjwouZ50LkdMbf8AA11NtessBjY/NkAY/jGOvtXQ+DrxLYyLuycksd2efQ5rTuba41aWXFwfKHAjX+tYV74EVQGWZ4pupXcdrD0qr/ZXkQsFeUSA9GGfwqhMlymRG7h8c7TiqM+qsmUlLAL1D1n3aRXrC5hwsijaFBwDW/pWo7rZlLEsBmuW8Z6yER1384New+EL2Gfw5ZrAcxvZRsp9SAAf6V5J8S9KLaqs0JJ3D58fw+lcxZ6T9pkEA3Fz0qW88L6hZjLIpXsc4NepfDG4l0WxjsJ92GJfcTwrH+GvVLS4yFJ6GrMyrImV6VlzWCux3KMGuQ8TeB4r+F3jAUnJxjrXhviPw7c6FdsrxMISeG7D2rIpaBRRSGt/GaCMA0lIaSikpKaaMUtJTW5NemHQJb34a2ccEe6aFRcr6nJJYD6g1z2mXsUyQ7JfmUkFvUemO9dXaO8ET29vIuWbaWIOCCOvH5Yro9Ou57BdsbwjzHABfkj147f/AKq3X8y/R3wCR/ED93iuG8Q6teaITJNAJ1YnYqjJPuaxY/F2lT4E8UkEsnU9QKr3yxXowkylW4zjrVfT9PNrLgEsmenY1c1MwadYtOr4X7oA7c815nq122o3TZBwzdPQV658KtSu9T0C5sUlVJNPJMZxkshGSuPbBxTfHQ07RtOZjP5807Ly2Nzc+nbFcx4eezkuluFniBzkKWGfyrsb2GK4WI/Kd+FHtzzW1BYhY12rhcY47V0GjX7SKYpCQ0Zx9R610ELK2D19qkaLecgVBLAGGD0rmvEvg221+3eNlCsQRuxXg3i7wJqXhe4ZmjMtrniRe31rmaTNKDRSGtL+2k7wn86BrMXeJvzoGrwk/cal/tW39GFH9p2xPVvyo/tG3P8AGfypft9sf+WopftcB/5ar+dL9ohPSVPzp3mIejqfxoz6EUZoCGRgo6scCvofSbVbfTbe3HSOJU49hivMfGfhk+GtQOq2if6HK+Sij/VMepPt/jVXTfE0izLIFiY7h8zHhc9T1rrLXVBemGBflQuNrIBzk9fxIFdvbs8Fu0RkDS4ySejdsD/69SyaZb3du3m7WOMEkfyrlbzwDaT3EsssIIblc9u+Kx9S02KDNvDBCEAJjdeoI7muV1HVpW3RqmMHY6jhgcda5vV9XlmhMDyZRRWJCNxMh79PpXXfD/xWnhTU5pZh+5mj2n2YdP5kVneKtf8A+Eg1Dzki8qFMhF7896xsd+9dD4d8VT6fNFDdyNLbBwQSclP/AK1e0aZfw3ESYZSGHBBqe4Y27i4t/mYfeX+8Pb3FaGna7FMoIkFbttdNcKpU/J3qwVzxUYT5qyPEmk2+pWrQyIrbhgZr5v8AGfhaXw5qDKFPkO3yn09q52jNGaDUOaDSGkzQTigtxTc0ZNG7mjcaBIw7n86cLiQfxt+dbHhRJtS8SabaeYxElwm4Z7A5P8q+nbNMoAABgUzVdJh1G2eGVFZJBtZSOorxPxT4Nu9AuGeyQy25O1VAyVHtVPw/rypO0M8hXcw2njII7c9BXoegeIbaM+W0kjtMgX5jn14z2rV0zxhJFcubjDI3JAOcYO1QPrzVu98VwOs4Kv5UjYjJ6788/gK891vWlzNDj5mbd6ZGe1cVq+prG7bHbc+DnPTjpWMxe8kJf7h6+5qcKBwO1IRSEUU0it3QPGN9oiiEkzQDopPK/Q110PxLtJYwsjNGR/eBqB/GunXVwP8ASWt2z99OjfX/ABrvvCviwhokmlWSN/uyA8GvQo5VmUMCDkdaR8kjHSq86buo4rhfG/h2LVbKVJY9wI4I6g+teB6vpc2kXb28o6H5W9RVHNLmgmoiDmkpDSUhopO9FNNFIaK7/wCDmiyXviQaiy/ubRWAJHVyMAD6DNfQlqoUA96ueUCuQM5rH1PS4ruNo5V4J44rz3xD8MLS9kaS2LW0wz86dz9K5ePwf4q0OcyWMaXyJkg7trYPsaoPca/p0plvNNvIdoIGEJA44PH1NVZfFrTW3kSu0RXkHoc1nalr7Xs7OFZmxgEVWt9LuL9/OuQQuc47mq+oy/ZJ1iiIAA6VAuoOPvBTUi36Hqh/A1KLqFu+PrTw6sPlYH8aCKaRTSKbW94Z8SPo8ywzMTasfqYz6j29RXu/g7xKt1EkLuGyMq2cgiuxDb1GMc01h8pJrMvoA4IIxXmXjvwrHqMLFkCSDkMB3rx29sprC4aCZSrL+RHrUFITTttNK+lMK80FaYRRikIpKTFGD2BNPSMA5b8q1PDnhu68R6qluJPJg3ANIRnA9APWvoTw74fs/D1tbWNnCEjQEk9SxPUk9zXTxAZGBV6Nfl61FNEDnnvnNUZbZScH5qrmBUzuHU4wao69b28cEUg6jPCn+lcBrkVrPH/x7xM2PvMoNcmmm/aLnhAFzxgYFXL+FLG2IA5rzzU5PMvZD6YFVaXNKGpwcjkGrtnclzsc5z0NWiKaRTCKQiut8B+JpNNvY7KaTETN+6J/gb0+hr3/AELVVvbZWJ+YdRWwWDrx2qvJFuXBAJzWLqtissbKy57civL/ABn4Tjuo2ZUw4+6wHQ/4V5ZdWstnM0MylXU/nUBp7EetJkeoppNISO5H50wsvr+VMLr70nmj0pQ4POKHY7eOPpTlfcoNLnvWz4Z8QNol8kjAtDuBYDqPcV774U1+119FkhmV2RR0PXNdYoxyOverUDcetOlAAqowVjyAKrzKCDj61z2sRyTKyndgVyGoQFiY1AGeKdBpkVvBuC8471yHiK4yzIK87uH33EjerGmUUmaXNPhkKOrehra4Iz603FNYU3FJkqcg4I5yO1ey/DbxM2oWSBn/AH8R2Sj19D+Nep2s4kUEGrRO5eByDVK5iVxg1zmsWAaMnHHpXmPizwst0rSIpDDkHHIrzi6tpbSZopVww/WqIY+tLknuaTmkyR1pMg+lGAfWgxj1pNpHvSluMHihGCnrwafnuKM5rQ0bX9R0G6W4sLl4XB6DofqK9e8JfHGzlxB4gia3fgCeMZQ/UdRXp+l63p+qxLPYXcNwh7xsDitFn3KcdaqMxDdceopkjoVyPxrG1LEqtg8Cuf8AsRmn3sOFPFUtbnFvER0OK8x1u53tK+egNcYeee5ozRmkozSqea2bZt8CH2qU0mOKY1MNa/hXW30LV4p9xELkJKB/d9fwr6E0O/WaFGDhgemK6OCQMNxNSSIpG4D6isy7tVKtxmuX1nS8Z2pkH9K868TeGI7pWKrhhyD3FeVZxxQCRTw2aQimEZpuSKeHzS0v0pCB3AoAA7kUo56UhyKM+lWLLUbzTJhNZXU1tKOjxOVP6V2OlfGfxfpgVXvYr5Bxi6jDEj/eGDXS2fx73kfb9JKk9WgkyPyNbtr8Y/Dd0oD3E9ufSSI/0q2vjzw3ekFdYtQD/ebb/OnT+KvD8MJYavYkn0mFcL4m8Z6ZNuWK7SU9tmTXAalqwusrGCFPUnvWWTzmjvQ2BSbcjg0hBFKqnqeKtw3bxRhQBgVKup44ZM/Q1YjvIZej4PoeKeTmmmm969X+F/iPz7P7DK+ZYDgZPVe3+Fes2NxuVT1rUDAruqCRM54z6VmXtsJFbjrXI6rYMoYbc+9fOLimA4pc4qRWyKRhTCfWmjinhvWnZoJ5pPejNLnHelyD2ppHpSHIHNJ1paQ5pPyoOaSjGaQfewKcwzSAGncL7mm7smnMcCoxkmpAoFODN6mlWeROjGrMd2pX958prW8N66NI1aC7jf5Qdsi+qnr/AI/hX0Tod+txbxurA5GQR3FdNbvleual+9xVS6g3AnGTWDqVtvVxjGa+VuoqN1pAaVTg1IeajYU3ODS5pwNHWlwaAppTx3puaM0uc0mRRxQQPWkx74pCPejAFNZuwpUXHJpxpM0wnNOAwKc33TTE9akpKB1prt2pV+UZPWvY/hJ4lN3Ymylcma2IXk9U7f4V7DZTFlUZ4rRj54zz60soyMYrMubf5ScZ+tfH6GlPzVEeDTk5IqRjtph5qM8GlHNSAAdaXijcBSF803OaTNLRSEUUtGKCQKYzZ4oVafmkJxTCaVR3p460MPlpkdPpKU/KKYoydxoOWNbvg3WDoWvW1wXKxO3ly/7p/wAK+l9Fu0miUg5rfifgetTH5x1qrcJ8p9favjPoacx4BprgEZpIvvUsrc4pyDIqN+tKgwM0biTipAKY3WkFKBzRjFKBRRijbSnAprNUZNAHNSYAGKQ000gGTT8YFKB3pT0qNODipPSkApsnSjqABSjjil4B5r3j4V+ITqeiRh23SwnynOe46fpivT7ObK4PJ7VeHz9O9ROOu6vjAjIyKQ/c5oHzR0kfU01jlqmHCj1qNiCaaWpyDvTycCo+tKBTsUUUoFLkCmlqazUw80AZqXG0U1jTaSnAYpTT+QKaTUY4apR70DpUchyad0HvSdBk03lvpXa/C7Wjpuu/ZHfEV0MDPTeOn9RX0Rpdz5igmtpX4GKG7nrXxWGwcGhulNjPUU4nANNQZYVI5qInJpyJnk1JgDpSE5pAKXGKUUYowBRmmlqaTTTShSakxtFNLU3qaXHFFLTlHc0E0lRtwakHSlJ4qPq9OYhaaAW5PSlyBUttcSW1xHPESrxsHU+4NfSfgjXE1fS7e6BwJFBxnoe4/Ou1gcFMg81I0qohkdlUAZJJwBXxewyKaDxg0ij58U6SliHBakc0IuTUvSmmkxTulFFJmkLcUmTSUAZpQtPximk0wmnDigmjFKB3pxphPNA5FNcU9DkChulMXuxoxn5mo5fpwKUYHAGaXBNel/CvxRb6Xbz2d/cpBEjeZG0jYGD1H5/zrrdd+Nul6ZF5OkQtqE+OHPyRD+p/CvLvEXj/AF/xMWW+v5BBnIt4jsjH4Dr+Nctkjg0MMjNIDlgaVuTgVITtXb6VHjcalAxR1NGKKKTNFIaQ0YoFOUZFLkCms1MJpRTqCKUL3NKTxTCaSnCmvRGeKGbIowABQFL/ADHgdhTsZ+gpcAU0kngVImdmCc4pTTTTGGaZnHBpOhBpycyCpCMmgAYpetH40ZpM0hJoA9aXpSGkxQKcBS5AppPNNJzSAU7FLiloyMUwmk60op1I1NToaTtTgNxyelPzRSHrzScmnR8Ej1p5pD0qOmsM02nRjnd2p+/mgvTdxNABpaWlA9aCcU0nNFKBmnYFITims1NoApwFOxRSFqaTSdaUCnCikPSo1ODQPSpR0xS5pM56UbaUDFNJw3FSUhNRnijNNI70objFJzSqpY0/AX60mSelKF9aXODSFuabS9aULSnimlqQnNJ1pQuadjtS9KM0hPvTDRilxSgUtJQajPWgHBqXOBzTR81PAxS/Wg00DGT3pUbIPTilLegphxTDRxTRUoUd6UsAMCk60vQUbqbyTS4o207GDSFhTS1JnNAGadilFLikLU0mkNApSKWgGjOeKCabTWFJ6VI54pV6U7tmlzikofpimxdye9ONf//Z";
const WL={en:{g:["Good morning!","Good afternoon!","Good evening!"],m:"Hey, I’m Hadi, welcome to my website!",b:"Let’s explore"},fa:{g:["صبح بخیر!","بعدازظهر بخیر!","عصر بخیر!"],m:"سلام، من هادی‌ام، به وب‌سایتم خوش اومدی!",b:"Thanks"}};
function paintWelcome(){const e=document.getElementById("wlt");if(!e)return;const h=new Date().getHours(),k=h>=5&&h<12?0:h>=12&&h<18?1:2,d=WL[lang];
  e.textContent=d.g[k];document.getElementById("wlm").textContent=d.m;document.getElementById("wlgo").textContent=d.b;document.getElementById("wlpic").innerHTML='<img class="wlface" alt="Hadi" src="'+WLFACE+'">'}
function setLang(l){
  lang=l;const d=T[l];
  root.lang=l;root.dir=l==="fa"?"rtl":"ltr";
  document.querySelectorAll("[data-i18n]").forEach(el=>{el.textContent=d[el.dataset.i18n]});
  document.querySelectorAll("[data-i18n-ph]").forEach(el=>{el.placeholder=d[el.dataset.i18nPh]});
  paintWelcome();
  
  document.getElementById("lang").textContent=l==="fa"?"English":"فارسی";
  document.title=l==="fa"?"هادی – عاشق زبان انگلیسی و تکنولوژی":"Hadi – English Teacher & Tech Enthusiast";
  store("lang",l);
}
function isDark(){
  const t=root.dataset.theme;
  return t?t==="dark":matchMedia("(prefers-color-scheme: dark)").matches;
}
function setTheme(t){root.dataset.theme=t;document.getElementById("theme").innerHTML='<span class="mi">'+(t==="dark"?"light_mode":"dark_mode")+'</span>';store("theme",t)}
document.getElementById("lang").onclick=()=>setLang(lang==="en"?"fa":"en");
document.getElementById("theme").onclick=()=>setTheme(isDark()?"light":"dark");
document.getElementById("form")?.addEventListener("submit",async e=>{
  e.preventDefault();
  const f=e.target,b=f.querySelector("button"),st=document.getElementById("status");
  b.disabled=true;st.textContent=T[lang].sending;
  try{
    const r=await fetch("https://api.web3forms.com/submit",{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},
      body:JSON.stringify({access_key:"9e414999-54b6-40b9-b077-e3d680a8e438",subject:"New message from your portfolio website",from_name:"Portfolio",
        name:document.getElementById("n").value,email:document.getElementById("e").value,message:document.getElementById("m").value})});
    const j=await r.json();
    if(j.success){st.textContent=T[lang].ok;f.reset()}else{st.textContent=T[lang].err}
  }catch(x){st.textContent=T[lang].err}
  b.disabled=false;
});
{const y=document.getElementById("yr");if(y)y.textContent=new Date().getFullYear();}
const st=load("theme");setTheme(st||(isDark()?"dark":"light"));
setLang(load("lang")==="fa"?"fa":"en");
if("IntersectionObserver" in window){
  const sel=[".hero > div","section > h2","section > .sub",".about > div",".facts li",".grid .card",".tgrid",".chips",".contact",".foot"];
  const io=new IntersectionObserver(es=>{es.forEach(en=>{
    if(!en.isIntersecting)return;
    const el=en.target;io.unobserve(el);el.classList.add("in");
    el.addEventListener("transitionend",()=>{el.classList.remove("reveal","in");el.style.removeProperty("--d")},{once:true});
  })},{threshold:.12,rootMargin:"0px 0px -40px 0px"});
  document.querySelectorAll(sel.join(",")).forEach(el=>{
    const sibs=[...el.parentElement.children].filter(c=>c.matches(sel.join(",")));
    el.style.setProperty("--d",(sibs.indexOf(el)*0.09)+"s");
    el.classList.add("reveal");io.observe(el);
  });
}
(function(){
  const dr=document.getElementById("drawer"),ov=document.getElementById("overlay"),bt=document.getElementById("menuBtn");
  document.getElementById("yr2").textContent=new Date().getFullYear();
  function set(o){
    dr.classList.toggle("open",o);ov.classList.toggle("open",o);
    bt.setAttribute("aria-expanded",o);document.body.style.overflow=o?"hidden":"";
    if(o)document.getElementById("dclose").focus();else if(document.activeElement&&dr.contains(document.activeElement))bt.focus();
  }
  bt.onclick=()=>set(true);
  document.getElementById("dclose").onclick=()=>set(false);
  ov.onclick=()=>set(false);
  dr.querySelectorAll(".dlinks a").forEach(a=>a.addEventListener("click",()=>set(false)));
  document.addEventListener("keydown",e=>{if(e.key==="Escape")set(false)});
})();
(function(){
  const $=id=>document.getElementById(id),m=$("game"),ball=$("ball"),arena=$("arena"),over=$("gover"),msg=$("gmsg"),S=$("gs"),Tm=$("gt"),B=$("gb"),gs=$("gstart");
  let score=0,t=20,tick,mv,best=0,run=false;
  try{best=+localStorage.getItem("best")||0}catch(e){}
  B.textContent=best;
  const place=()=>{ball.style.translate=Math.random()*(arena.clientWidth-52)+"px "+Math.random()*(arena.clientHeight-52)+"px"};
  const stop=()=>{run=false;clearInterval(tick);clearTimeout(mv);ball.style.display="none"};
  function end(){stop();GA.sfx(score>best?"win":"lose");if(score>best){best=score;B.textContent=best;try{localStorage.setItem("best",best)}catch(e){}}
    msg.textContent=T[lang].g_over.replace("{n}",score);gs.textContent=T[lang].g_again;over.style.display="grid"}
  function loop(){if(!run)return;place();mv=setTimeout(loop,Math.max(450,950-score*18))}
  function start(){GA.sfx("start");score=0;t=20;S.textContent=0;Tm.textContent=t;over.style.display="none";ball.style.display="block";run=true;loop();
    tick=setInterval(()=>{t--;Tm.textContent=t;if(t>0&&t<=5)GA.sfx("tick");if(t<=0)end()},1000)}
  ball.addEventListener("pointerdown",e=>{e.preventDefault();if(!run)return;score++;GA.note(520+Math.min(score,30)*18,.09,"triangle",.25);S.textContent=score;clearTimeout(mv);loop()});
  gs.onclick=start;
  function openG(){stop();GA.play("goal");msg.textContent=T[lang].g_hi;gs.textContent=T[lang].g_play;over.style.display="grid";m.classList.add("open");document.body.style.overflow="hidden"}
  function closeG(){stop();GA.stop();m.classList.remove("open");document.body.style.overflow="";if(history.state&&history.state.inApp&&/^#game-/.test(location.hash))history.back()}
  window.openGoal=openG;window.__closeGoal=closeG;
  $("gclose").onclick=closeG;
  m.addEventListener("click",e=>{if(e.target===m)closeG()});
  document.addEventListener("keydown",e=>{if(e.key==="Escape"&&m.classList.contains("open"))closeG()});
  const mb=$("menuBtn"),hint=$("hint");
  mb.classList.add("pulse");
  setTimeout(()=>{hint.style.display="none";mb.classList.remove("pulse")},10000);
  mb.addEventListener("click",()=>{mb.classList.remove("pulse");if(hint)hint.remove()});
})();

// ===== player name: asked once on first entry to Hokm, then remembered =====
(function(){
const $=id=>document.getElementById(id),m=$("namem"),inp=$("nmin"),err=$("nmerr");
Object.assign(T.en,{un_t:"Choose your username",un_d:"You only need to do this once. It is your name at the Hokm table.",un_e:"Use 6–16 characters: English letters and numbers, at least one of each.",un_go:"Continue",gm_hk:"Hokm",hc_card:"Card games",hc_story:"Story games",hc_action:"Action games",hc_sport:"Sports games",hc_puzzle:"Puzzle & board games"});
Object.assign(T.fa,{un_t:"نام کاربری‌ت رو انتخاب کن",un_d:"فقط همین یک بار لازمه. سر میز حکم با این اسم دیده می‌شی.",un_e:"۶ تا ۱۶ کاراکتر: حروف انگلیسی و عدد، حداقل یکی از هرکدوم.",un_go:"ادامه",gm_hk:"حکم",hc_card:"بازی‌های کارتی",hc_story:"بازی‌های داستانی",hc_action:"بازی‌های اکشن",hc_sport:"بازی‌های ورزشی",hc_puzzle:"بازی‌های فکری و تخته‌ای"});
// 6-16 English letters and digits, with at least one of each; older names that do not fit are asked again
const OK=/^(?=.*[A-Za-z])(?=.*[0-9])[A-Za-z0-9]{6,16}$/;
let name="",done=null;try{const v=localStorage.getItem("hk_user")||"";if(OK.test(v))name=v}catch(e){}
const close=()=>{m.classList.remove("open");done=null;inp.blur()};
// edit=true opens the box even if a name is already saved
window.Player={get name(){return name},ask(cb,edit){if(name&&!edit)return cb();done=cb;inp.value=name;err.textContent="";m.classList.add("open");setTimeout(()=>inp.focus(),60)}};
$("nmf").addEventListener("submit",e=>{e.preventDefault();const v=inp.value.trim();
 if(!OK.test(v)){err.textContent=T[lang].un_e;return}
 name=v;try{localStorage.setItem("hk_user",v)}catch(x){}const cb=done;close();if(cb)cb()});
$("nmx").onclick=close;m.addEventListener("click",e=>{if(e.target===m)close()});
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&m.classList.contains("open")){e.stopImmediatePropagation();close()}},true);
})();
(function(){
const $=id=>document.getElementById(id),tr=k=>T[lang][k];
const sh=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const st=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}},gt=k=>{try{return localStorage.getItem(k)}catch(e){return null}};
const nf=n=>lang==="fa"?(+n).toLocaleString("fa-IR",{useGrouping:false}):n;
const pg=$("testpage"),hub=$("hub"),gm2=$("gm2");
const Q=`She ___ a teacher.|is|are|am|be
I ___ from Iran.|am|is|are|be
This is ___ apple.|an|a|any|much
What ___ your name?|is|are|do|am
They ___ football every Sunday.|play|plays|playing|to play
Where is the cat? It is ___ the table.|under|for|to|of
I have two ___.|brothers|brother|brothers’s|a brother
I ___ TV when you called me.|was watching|watched|am watching|watch
He is taller ___ his brother.|than|then|that|as
We ___ to the cinema yesterday.|went|go|gone|going
There isn’t ___ milk in the fridge.|any|some|a|many
She has lived here ___ 2015.|since|for|during|from
Could you tell me ___ the station is?|where|where is|what|where are
You ___ smoke here. It’s not allowed.|mustn’t|don’t have to|needn’t|may
If it rains tomorrow, we ___ at home.|will stay|stay|would stay|stayed
I’ve never been ___ Japan.|to|in|at|on
She asked me where ___.|I lived|did I live|do I live|I do live
The book ___ by millions of people.|has been read|has read|have been read|reading
I’m not used to ___ up so early.|getting|get|got|be getting
He’s the man ___ car was stolen.|whose|who|which|whom
I wish I ___ more free time.|had|have|would have|has
By the time we arrived, the film ___.|had already started|already started|has already started|was already start
Had I known about the traffic, I ___ earlier.|would have left|will leave|would leave|had left
She suggested ___ a taxi.|taking|to take|take|for taking
The meeting was ___ because of the strike.|called off|called up|called in|called on
He’s very good ___ solving problems.|at|in|on|with
I’d rather you ___ smoke in here.|didn’t|don’t|won’t|wouldn’t
Despite ___ tired, she kept working.|being|she was|to be|of being
Her lecture was so ___ that nobody could understand it.|abstruse|lucid|concise|candid
Not only ___ late, but he also forgot the documents.|did he arrive|he arrived|he did arrive|arrived he
The company is on the verge ___ collapse.|of|to|at|from
It’s high time we ___ a decision.|made|make|will make|are making
She took the criticism in her ___ and carried on.|stride|step|pace|walk
The government’s plan was widely seen as ___, doomed to fail from the start.|ill-conceived|well-founded|far-reaching|hard-won
The politician’s ___ remarks offended nobody and committed him to nothing.|noncommittal|forthright|incendiary|strident
She is a ___ of tact; she never says the wrong thing.|paragon|pariah|protégé|proponent
The treaty was ___ by both sides, ending decades of hostility.|ratified|rectified|ramified|ruminated
___ it may seem, the evidence supports the defendant’s claim.|Incredible as|As incredible|However incredible as|Incredible although
Her argument was so ___ that even her opponents had to concede.|cogent|cogitated|cognate|congenial
The CEO’s resignation was ___ by the scandal, though she denied it.|precipitated|precluded|procrastinated|prescribed`.split("\n").map(l=>{const a=l.split("|");return{q:a[0],c:a[1],o:a.slice(1)}});
const mkQ=t=>t.split("\n").map(l=>{const a=l.split("|");return{q:a[0],c:a[1],o:a.slice(1)}});
const NEWQ=[`They ___ students.|are|is|am|be
He ___ a car.|has|have|haves|having
My sister ___ in London.|lives|live|living|lived
___ you like pizza?|Do|Does|Are|Is
There ___ three books on the desk.|are|is|am|be
This is my brother. ___ name is Ali.|His|Her|He|Him
How many ___ do you have?|pens|pen|a pen|pen’s
We ___ breakfast at seven o’clock.|have|has|haves|having`,
`I ___ my homework before dinner yesterday.|did|do|done|doing
She is ___ than her sister.|younger|more young|youngest|young
We’re going to the beach ___ Saturday.|on|in|at|to
How ___ water do you drink every day?|much|many|few|lot
I ___ visit my grandparents next weekend.|am going to|going to|will to|do
You ___ wear a seatbelt in the car. It’s the law.|must|can|may|would
She didn’t ___ the answer.|know|knew|known|knows
Look! It ___ outside.|is raining|rains|rained|rain`,
`If you heat ice, it ___.|melts|melt|melted|will melting
I’ve been waiting here ___ two hours.|for|since|during|from
She said she ___ come to the party.|would|will|shall|does
This is the best film I’ve ___ seen.|ever|never|yet|already
He told me ___ late.|not to be|to not being|don’t be|not be
The room ___ every day by the cleaner.|is cleaned|cleans|is cleaning|cleaned
I’m looking forward ___ you next week.|to seeing|to see|for seeing|seeing
If I ___ you, I would apologise.|were|am|will be|have been`,
`By next year, she ___ here for ten years.|will have worked|will work|works|has worked
I’d have helped you if you ___ me.|had asked|asked|would ask|have asked
He denied ___ the window.|breaking|to break|break|for breaking
The project, ___ was due last week, is still unfinished.|which|what|who|whose
She’s getting ___ to living in a big city.|used|use|using|usage
Hardly ___ the house when it started to rain.|had we left|we had left|did we leave|we left
I can’t put ___ with this noise any longer.|up|on|off|in
Unless you ___ harder, you won’t pass the exam.|work|don’t work|will work|worked`,
`The scientist’s findings were ___ with the established theory.|at odds|in odds|on odds|by odds
Had it not been for her help, we ___ the deadline.|would have missed|will miss|would miss|had missed
The new law will ___ in January.|come into effect|come in effect|take into effect|come to effects
Her speech was ___, moving the audience to tears.|poignant|pungent|pedantic|petulant
The committee decided to ___ the proposal until more data was available.|shelve|shed|shove|shear
No sooner ___ the door than the phone rang.|had she opened|she had opened|did she open|she opened
The negotiations reached a ___, with neither side willing to compromise.|stalemate|stalwart|stratagem|stipend
It’s essential that every employee ___ the safety rules.|follow|follows|followed|will follow`,
`The author’s prose is characteristically ___, leaving nothing superfluous.|economical|extravagant|garrulous|verbose
His ___ behaviour at the dinner embarrassed everyone present.|boorish|bookish|boyish|bountiful
Such ___ the force of the storm that entire villages were swept away.|was|were|had|is
The minister’s ___ reply avoided the question entirely.|evasive|elusive|allusive|illusive
Her fortune was ___ away by years of reckless spending.|frittered|fretted|frayed|fettered
The two theories are not mutually exclusive; indeed, they ___ each other.|complement|compliment|supplant|implement
Scarcely ___ the speech when the audience began to applaud.|had he finished|he had finished|did he finish|he finished
The professor’s ___ knowledge of medieval history was legendary.|encyclopaedic|encyclical|enigmatic|ephemeral`].map(mkQ);
const BANK=[[0,7],[7,14],[14,21],[21,28],[28,34],[34,40]].map(([a,b],l)=>[...Q.slice(a,b),...NEWQ[l]]);
let cur=[];
const TOT=[7,7,7,7,6,6],CODES=["<A1","A1","A2","B1","B2","C1","C2"];
let idx=0,ans=[],lock=false,L=0,cor=[],sc=0;
const show=id=>["tintro","tq","tres"].forEach(x=>$(x).hidden=x!==id);
function intro(){const b=gt("lvl");$("tbest").textContent=b?tr("t_best")+" "+CODES[+b.split(",")[0]]+" · "+nf(b.split(",")[1])+"/"+nf(40):""}
const qn=()=>$("tqn").textContent=tr("t_q").replace("{a}",nf(idx+1)).replace("{b}",nf(40));
function rq(){const q=cur[idx];lock=false;pg.scrollTop=0;qn();$("tpg").style.width=idx/40*100+"%";$("tqt").textContent=q.q;
  const box=$("topts");box.innerHTML="";
  sh(q.o).forEach(o=>{const b=document.createElement("button");b.className="opt";b.textContent=o;
    b.onclick=()=>{if(lock)return;lock=true;b.classList.add("sel");ans[idx]=o===q.c;setTimeout(()=>{idx++;idx<40?rq():fin()},300)};box.appendChild(b)})}
function fin(){cor=TOT.map(()=>0);ans.forEach((a,i)=>{if(a)cor[i<7?0:i<14?1:i<21?2:i<28?3:i<34?4:5]++});
  L=0;for(let i=0;i<6;i++){if(cor[i]/TOT[i]>=.6)L=i+1;else break}
  sc=cor.reduce((a,b)=>a+b,0);const b=gt("lvl"),[bl,bs]=b?b.split(",").map(Number):[-1,-1];
  if(L>bl||(L===bl&&sc>bs))st("lvl",L+","+sc);
  $("tpg").style.width="100%";show("tres");pg.scrollTop=0;res()}
function res(){const v=tr("lv")[L];$("tbadge").textContent=CODES[L];$("tlvn").textContent=v[0];$("tlvd").textContent=v[1];$("tsc").textContent=tr("t_score").replace("{n}",nf(sc));
  $("tbars").innerHTML=TOT.map((t,i)=>`<div class="brow"><b>${CODES[i+1]}</b><span class="bar"><i class="${cor[i]/t>=.6?"ok":""}" style="width:${cor[i]/t*100}%"></i></span><span>${cor[i]}/${t}</span></div>`).join("")}
const startT=()=>{idx=0;ans=[];cur=BANK.flatMap((b,l)=>sh(b).slice(0,TOT[l]));show("tq");rq()};
$("tstart").onclick=startT;$("tagain").onclick=startT;
const openP=()=>{intro();show("tintro");pg.classList.add("open");document.body.style.overflow="hidden"};
const closeP=()=>{pg.classList.remove("open");document.body.style.overflow="";if(location.hash==="#english-test"){try{history.replaceState(null,"",location.pathname+location.search)}catch(e){}}};
const route=()=>{if(location.hash==="#english-test")openP();else if(pg.classList.contains("open"))closeP()};
addEventListener("hashchange",route);route();
$("tback").onclick=closeP;$("thome").onclick=closeP;
const old=setLang;setLang=function(l){old(l);intro();if(!$("tq").hidden)qn();if(!$("tres").hidden)res()};

let timers=[];
const clr=()=>{timers.forEach(clearTimeout);timers=[]},tm=(f,ms)=>timers.push(setTimeout(f,ms));
$("gopen").addEventListener("click",e=>{e.preventDefault();hub.classList.add("open");document.body.style.overflow="hidden"});
const closeAll=()=>{clr();GA.stop();if(gm2.classList.contains("open"))setTimeout(()=>{if(!gm2.classList.contains("open"))$("gm2b").innerHTML=""},300);hub.classList.remove("open");gm2.classList.remove("open");document.body.style.overflow="";if(history.state&&history.state.inApp&&/^#game-/.test(location.hash))history.back()};window.__closeAll=closeAll;
$("hubx").onclick=closeAll;$("gm2x").onclick=closeAll;
[hub,gm2].forEach(m=>m.addEventListener("click",e=>{if(e.target===m)closeAll()}));
document.addEventListener("keydown",e=>{if(e.key==="Escape"){if(hub.classList.contains("open")||gm2.classList.contains("open"))closeAll();if(pg.classList.contains("open"))closeP()}});
const TK={gm2:"mem",gm3:"word",gm4:"seq",gm5:"pk"};const setup=(t,s,h)=>{clr();GA.play(TK[t]);$("gm2t").textContent=tr(t);$("gm2s").textContent=tr(s);$("gm2b").innerHTML=h};
document.querySelectorAll(".hubb:not(#hubhk)").forEach(b=>b.onclick=()=>{hub.classList.remove("open");const g=b.dataset.g;if(g!=="ludo"&&g!=="ship"&&g!=="quest"&&g!=="green"){try{history.pushState({inApp:1},"","#game-"+g)}catch(e){}}
  if(g==="ludo"||g==="ship"||g==="quest"||g==="green"){document.body.style.overflow="";location.hash="game-"+g}else if(g==="goal")window.openGoal();else{gm2.classList.add("open");document.body.style.overflow="hidden";({mem,word,seq,pk})[g]()}});

function pk(){
  const best=+gt("pbest2")||0;
  setup("gm5","pk_s",`<div class="gbar"><span id="pk1"></span><span>${tr("pk_goals")} <b id="pk2">${nf(0)}</b></span><span>${tr("pk_lvl")} <b id="pk3">${nf(1)}</b></span></div><div class="pitch" id="pt"><div class="stands"></div><div class="board"></div><div class="gline"></div><div class="ln" style="left:22%;right:22%;top:180px;height:44px"></div><div class="ln" style="left:7%;right:7%;top:180px;height:140px"></div><div class="ln" style="left:50%;margin-left:-44px;top:320px;width:88px;height:34px;border-radius:0 0 88px 88px"></div><div class="spot"></div><div class="pgoal" id="pg"></div><div class="kp" id="kp"><div class="kpi" id="kpi"></div></div><div class="pl" id="pl"></div><div class="pball" id="pb"></div><div class="pmsg" id="pm"></div><div class="ptoast" id="pts"></div></div>`);
  const sh0='<ellipse cx="28" cy="75" rx="19" ry="3.5" fill="rgba(0,0,0,.3)"/>';
  $("kpi").innerHTML=`<svg viewBox="0 0 56 78">${sh0}<rect x="17" y="52" width="8" height="20" rx="3" fill="#e5e7eb"/><rect x="31" y="52" width="8" height="20" rx="3" fill="#e5e7eb"/><rect x="15" y="68" width="11" height="6" rx="3" fill="#111"/><rect x="30" y="68" width="11" height="6" rx="3" fill="#111"/><rect x="15" y="40" width="26" height="16" rx="5" fill="#111827"/><path d="M13 25Q28 18 43 25L44 46H12Z" fill="#f59e0b"/><path d="M15 27L3 19M41 27L53 19" stroke="#f59e0b" stroke-width="8" stroke-linecap="round"/><circle cx="3" cy="18" r="6" fill="#22c55e" stroke="#fff" stroke-width="1.5"/><circle cx="53" cy="18" r="6" fill="#22c55e" stroke="#fff" stroke-width="1.5"/><circle cx="28" cy="14" r="10" fill="#f1c9a5"/><path d="M18 13Q28 0 38 13Q28 7 18 13Z" fill="#3b2a1e"/><circle cx="24.5" cy="15" r="1.4" fill="#222"/><circle cx="31.5" cy="15" r="1.4" fill="#222"/></svg>`;
  $("pl").innerHTML=`<svg viewBox="0 0 56 78">${sh0}<rect x="17" y="52" width="8" height="20" rx="3" fill="#f1c9a5"/><rect x="31" y="52" width="8" height="20" rx="3" fill="#f1c9a5"/><rect x="17" y="60" width="8" height="12" rx="3" fill="#fff"/><rect x="31" y="60" width="8" height="12" rx="3" fill="#fff"/><rect x="15" y="68" width="11" height="6" rx="3" fill="#111"/><rect x="30" y="68" width="11" height="6" rx="3" fill="#111"/><rect x="15" y="42" width="26" height="14" rx="5" fill="#fff"/><path d="M13 25Q28 18 43 25L44 46H12Z" fill="#2563eb"/><text x="28" y="40" font-size="14" font-weight="800" fill="#fff" text-anchor="middle" font-family="sans-serif">10</text><path d="M14 27L9 45M42 27L47 45" stroke="#2563eb" stroke-width="7" stroke-linecap="round"/><circle cx="9" cy="46" r="3.5" fill="#f1c9a5"/><circle cx="47" cy="46" r="3.5" fill="#f1c9a5"/><circle cx="28" cy="14" r="10" fill="#3b2a1e"/></svg>`;
  $("pb").innerHTML='<svg viewBox="0 0 40 40"><defs><radialGradient id="pkbg" cx=".35" cy=".3"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#c9ced6"/></radialGradient></defs><circle cx="20" cy="20" r="18" fill="url(#pkbg)" stroke="#9aa0aa"/><path d="M20 11l7 5-3 8h-8l-3-8z" fill="#222"/><path d="M20 11V3M27 16l8-3M24 24l5 7M16 24l-5 7M13 16l-8-3" stroke="#222" stroke-width="1.6"/></svg>';
  const pt=$("pt"),pg=$("pg"),kp=$("kp"),pl=$("pl"),pb=$("pb"),pm=$("pm"),ts=$("pts");
  const W=pt.clientWidth,gt0=56,gh=124;let gl,gw,L=1,g=0,ms=0,busy=false;
  const lives=()=>$("pk1").innerHTML='<span class="mi" style="color:#ef4444">favorite</span>'.repeat(3-ms)+'<span class="mi" style="opacity:.3">favorite</span>'.repeat(ms);
  const geo=()=>{gw=W*Math.max(.5,.78-.03*(L-1));gl=(W-gw)/2;Object.assign(pg.style,{left:gl+"px",width:gw+"px",height:gh+"px"});kp.style.setProperty("--sw",Math.min(22,6+L*2)+"px");kp.style.setProperty("--st",Math.max(.45,1.1-.07*L)+"s")};
  const kpos=(x,y,t)=>{kp.style.transform="translate("+(x-28)+"px,"+(y-39)+"px) "+(t||"")};
  const reset=()=>{[pb,kp].forEach(e=>e.style.transition="none");pb.style.transform="translate("+(W/2-20)+"px,248px) scale(1)";kp.classList.remove("dive");kpos(W/2,gt0+gh*.55);pm.className="pmsg";pm.innerHTML="";void pb.offsetWidth;[pb,kp].forEach(e=>e.style.transition="")};
  const burst=()=>{const x=gl+gw/2,y=gt0+gh/2,cs=["#facc15","#f87171","#60a5fa","#34d399","#fff"];for(let i=0;i<16;i++){const s=document.createElement("i");s.className="cf";s.style.cssText=`left:${x}px;top:${y}px;background:${cs[i%5]};--dx:${(Math.random()-.5)*200}px;--dy:${(Math.random()-.2)*160}px`;pt.appendChild(s);setTimeout(()=>s.remove(),950)}};
  function fin(){GA.sfx("lose");const nb=g>best;if(nb)st("pbest2",g);pm.className="pmsg show end";pm.innerHTML="<b>"+tr("pk_over")+"</b><span>"+tr("pk_res").replace("{n}",nf(g)).replace("{l}",nf(L))+"</span><span>"+(nb?tr("pk_nb"):tr("pk_bestl").replace("{n}",nf(best)))+'</span><button class="btn primary" id="pre">'+tr("g_again")+"</button>";$("pre").onclick=pk}
  geo();lives();reset();
  pt.onclick=e=>{
    if(busy)return;const r=pt.getBoundingClientRect();let tx=e.clientX-r.left,ty=e.clientY-r.top;
    if(ty>300)return;busy=true;
    const er=(L-1)*3.5;tx+=(Math.random()*2-1)*er;ty+=(Math.random()*2-1)*er;
    const inG=tx>gl+7&&tx<gl+gw-7&&ty>gt0+6&&ty<gt0+gh;
    const c=Math.min(2,Math.max(0,Math.floor((tx-gl)/gw*3))),row=ty<gt0+gh/2?0:1,read=Math.min(.6,.04*(L-1));
    const kc=inG&&Math.random()<read?c:Math.random()*3|0,kr=inG&&Math.random()<read?row:(Math.random()<.5?0:1),reach=Math.min(.8,.3+.06*L);
    GA.sfx("kick");pb.style.transform="translate("+(tx-20)+"px,"+(ty-20)+"px) scale(.5)";pb.classList.add("fly");
    kp.classList.add("dive");kpos(gl+gw*(kc+.5)/3,gt0+gh*(kr?.72:.3),kc===1?"translateY(-16px) scale(1.12)":"rotate("+(kc-1)*68+"deg)");pl.classList.add("run");
    tm(()=>{pl.classList.remove("run");pb.classList.remove("fly");
      const res=!inG?"pk_miss":(kc===c&&(kr===row||Math.random()<reach))?"pk_save":"pk_goal";GA.sfx(res==="pk_goal"?"goal":res==="pk_save"?"save":"miss");
      if(res==="pk_goal"){g++;$("pk2").textContent=nf(g);pg.classList.add("flash");burst();tm(()=>pg.classList.remove("flash"),500);
        const nl=Math.min(12,1+(g>>1));
        if(nl>L){L=nl;tm(()=>GA.sfx("level"),700);$("pk3").textContent=nf(L);tm(()=>{ts.textContent=tr("pk_up").replace("{n}",nf(L));ts.className="ptoast show";geo()},650);tm(()=>{ts.className="ptoast"},1500)}}
      else{ms++;lives();pt.classList.add("shake");tm(()=>pt.classList.remove("shake"),400)}
      pm.innerHTML="<b>"+tr(res)+"</b>";pm.className="pmsg show "+res;
      tm(()=>{if(ms>=3)fin();else{reset();busy=false}},1400)},640)};
}

function mem(){const E=["sports_esports","joystick","videogame_asset","headphones","sports_soccer","movie","computer","menu_book"];let mv=0,op=[],dn=0,busy=false;const best=+gt("mbest")||0;
  setup("gm2","m_s",`<div class="gbar"><span>${tr("m_moves")} <b id="mm">0</b></span><span>${tr("g_best")} <b>${best||"–"}</b></span></div><div class="mgrid" id="mg"></div><p class="gwin" id="mmsg"></p>`);
  sh([...E,...E]).forEach(e=>{const c=document.createElement("button");c.className="mc";c.textContent="?";
    c.onclick=()=>{if(busy||op.includes(c)||c.classList.contains("dn"))return;GA.sfx("flip");c.innerHTML='<span class="mi">'+e+'</span>';c.classList.add("up");op.push(c);if(op.length<2)return;
      mv++;$("mm").textContent=mv;const[a,b]=op;
      if(a.textContent===b.textContent){a.classList.add("dn");b.classList.add("dn");op=[];GA.sfx("match");
        if(++dn===8){GA.sfx("win");if(!best||mv<best)st("mbest",mv);$("mmsg").innerHTML=tr("m_win").replace("{n}",nf(mv))+' <button class="btn primary" id="mre">'+tr("g_again")+'</button>';$("mre").onclick=mem}}
      else{busy=true;GA.sfx("nomatch");tm(()=>{[a,b].forEach(x=>{x.textContent="?";x.classList.remove("up")});op=[];busy=false},700)}};
    $("mg").appendChild(c)})}

const WBANK=[["teacher","school"],["football","sports_soccer"],["movie","movie"],["computer","computer"],["music","headphones"],["book","menu_book"],["trophy","emoji_events"],["joystick","joystick"],
["apple","🍎"],["banana","🍌"],["orange","🍊"],["pizza","🍕"],["bread","🍞"],["cheese","🧀"],["water","💧"],["coffee","☕"],["house","🏠"],["truck","🚚"],["train","🚆"],["plane","✈️"],["bicycle","🚲"],["tiger","🐯"],["horse","🐴"],["rabbit","🐰"],["monkey","🐒"],["turtle","🐢"],["dolphin","🐬"],["elephant","🐘"],["penguin","🐧"],["spider","🕷️"],["flower","🌸"],["moon","🌙"],["rain","🌧️"],["snow","❄️"],["cloud","☁️"],["rainbow","🌈"],["fire","🔥"],["phone","📱"],["camera","📷"],["clock","🕐"],["guitar","🎸"],["piano","🎹"],["glasses","👓"],["umbrella","☂️"],["pencil","✏️"],["heart","❤️"],["robot","🤖"],["rocket","🚀"],["castle","🏰"],["pumpkin","🎃"]];
function word(){const W=sh(WBANK).slice(0,8);let i=0,ok=0;const box=$("gm2b");
  setup("gm3","w_s","");
  function next(){clr();
    if(i>=W.length){GA.sfx("win");box.innerHTML=`<p class="gwin">${tr("w_win").replace("{n}",nf(ok)).replace("{t}",nf(W.length))}</p><button class="btn primary" id="wre">${tr("g_again")}</button>`;$("wre").onclick=word;return}
    const[w,h]=W[i];let s;do{s=sh(w.split(""))}while(s.join("")===w);let p=[];
    box.innerHTML=`<div class="gbar"><span>${i+1}/${W.length}</span><span>${tr("g_score")} <b>${ok}</b></span></div><div class="hint2">${/^[a-z_]+$/.test(h)?`<span class="mi">${h}</span>`:`<span class="emo">${h}</span>`}</div><div class="ans" id="wa">&nbsp;</div><div class="lts" id="wl"></div><div class="wbt"><button class="btn" id="wc">${tr("w_clear")}</button><button class="btn" id="ws">${tr("w_skip")}</button></div>`;
    const wa=$("wa"),bs=[],upd=()=>wa.textContent=p.map(k=>s[k]).join("")||"\u00a0",rst=()=>{p=[];bs.forEach(x=>x.disabled=false);wa.className="ans";upd()};
    s.forEach((ch,k)=>{const b=document.createElement("button");b.className="lt";b.textContent=ch;bs.push(b);
      b.onclick=()=>{p.push(k);b.disabled=true;GA.sfx("tap");upd();if(p.length===s.length){if(p.map(x=>s[x]).join("")===w){ok++;GA.sfx("good");wa.classList.add("good");tm(()=>{i++;next()},650)}else{GA.sfx("bad");wa.classList.add("bad");tm(rst,600)}}};$("wl").appendChild(b)});
    $("wc").onclick=rst;$("ws").onclick=()=>{i++;next()}}
  next()}

function seq(){const C=["#ef4444","#3b82f6","#22c55e","#eab308"];let s=[],k0=0,acc=false;const best=+gt("sbest")||0;
  setup("gm4","p_s",`<div class="gbar"><span>${tr("p_round")} <b id="pr">0</b></span><span>${tr("g_best")} <b>${best||"–"}</b></span></div><div class="sgrid" id="sg"></div><p class="gwin" id="pst"></p><button class="btn primary" id="ps">${tr("g_play")}</button>`);
  const pads=C.map((c,k)=>{const b=document.createElement("button");b.className="sp";b.style.background=c;
    b.onclick=()=>{if(!acc)return;fl(k);
      if(k!==s[k0]){acc=false;GA.sfx("lose");const n=s.length-1;if(n>best)st("sbest",n);$("pst").textContent=tr("p_over").replace("{n}",nf(n));$("ps").style.display="";$("ps").textContent=tr("g_again");return}
      if(++k0===s.length){acc=false;tm(()=>GA.sfx("good"),250);tm(nx,800)}};$("sg").appendChild(b);return b});
  const fl=k=>{GA.note([330,262,392,523][k],.32,"sine",.3);pads[k].classList.add("lit");tm(()=>pads[k].classList.remove("lit"),300)};
  function nx(){s.push(Math.random()*4|0);k0=0;$("pr").textContent=s.length;$("pst").textContent=tr("p_watch");
    s.forEach((k,j)=>tm(()=>fl(k),500+j*650));tm(()=>{acc=true;$("pst").textContent=tr("p_go")},500+s.length*650)}
  $("ps").onclick=()=>{clr();s=[];$("pst").textContent="";$("ps").style.display="none";nx()}}
})();
(function(){
  const COFFEE_URL="";
  const a=document.getElementById("coffee"),n=document.getElementById("cnote");
  if(a&&COFFEE_URL){a.href=COFFEE_URL;a.target="_blank";a.rel="noopener noreferrer"}
  else if(a)a.addEventListener("click",e=>{e.preventDefault();n.removeAttribute("data-i18n");n.textContent=T[lang].cf_soon});
})();
(function(){
  const f=document.getElementById("subform"),st=document.getElementById("sbst");
  if(f)f.addEventListener("submit",async e=>{
    e.preventDefault();
    if(document.getElementById("sbot").checked)return;
    const b=f.querySelector("button"),em=document.getElementById("se").value;
    b.disabled=true;st.textContent=T[lang].sb_sending;
    try{
      const r=await fetch("https://api.web3forms.com/submit",{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},
        body:JSON.stringify({access_key:"9e414999-54b6-40b9-b077-e3d680a8e438",subject:"New subscriber on your portfolio",from_name:"Portfolio subscribe",email:em,message:"New subscriber: "+em})});
      const j=await r.json();
      if(j.success){st.textContent=T[lang].sb_ok;f.reset()}else st.textContent=T[lang].sb_err;
    }catch(x){st.textContent=T[lang].sb_err}
    b.disabled=false;
  });
})();
(function(){
  const $=id=>document.getElementById(id),NS="hadi-portfolio-hadidevmax",API="https://abacus.jasoncameron.dev";
  const nf=n=>(+n).toLocaleString(lang==="fa"?"fa-IR":"en-US"),p2=n=>String(n).padStart(2,"0");
  const ds=d=>d.getUTCFullYear()+p2(d.getUTCMonth()+1)+p2(d.getUTCDate()),hk=d=>"h-"+ds(d)+p2(d.getUTCHours()),dk=d=>"d-"+ds(d);
  const call=(op,k)=>fetch(API+"/"+op+"/"+NS+"/"+k,{cache:"no-store"});
  try{if(!sessionStorage.getItem("hv")){sessionStorage.setItem("hv","1");const n=new Date();call("hit",hk(n)).catch(()=>{});call("hit",dk(n)).catch(()=>{})}}catch(e){}
  const cache={};let rng="24h";
  async function val(k){if(k in cache)return cache[k];const r=await call("get",k);if(r.status===404)return cache[k]=0;if(!r.ok)throw 0;return cache[k]=+(await r.json()).value||0}
  async function many(ks){const o=[];for(let i=0;i<ks.length;i+=10){o.push(...await Promise.all(ks.slice(i,i+10).map(val)));if(i+10<ks.length)await new Promise(r=>setTimeout(r,800))}return o}
  async function load(r){rng=r;
    document.querySelectorAll(".seg button").forEach(b=>b.classList.toggle("on",b.dataset.r===r));
    $("iv").textContent="…";$("ib").innerHTML="";$("ier").textContent="";
    const now=Date.now(),n=r==="24h"?24:r==="7d"?7:30,step=r==="24h"?36e5:864e5;
    const ks=Array.from({length:n},(_,i)=>{const d=new Date(now-(n-1-i)*step);return r==="24h"?hk(d):dk(d)});
    try{const v=await many(ks);if(rng!==r)return;const mx=Math.max(1,...v);
      $("iv").textContent=nf(v.reduce((a,b)=>a+b,0));
      $("ib").innerHTML=v.map(x=>'<i title="'+x+'" style="height:'+Math.max(6,x/mx*100)+'%"></i>').join("")}
    catch(e){if(rng===r){$("iv").textContent="–";$("ier").textContent=T[lang].info_err}}}
  const m=$("infom");
  $("infoBtn").onclick=()=>{Object.keys(cache).forEach(k=>delete cache[k]);m.classList.add("open");document.body.style.overflow="hidden";load("24h")};
  const close=()=>{m.classList.remove("open");document.body.style.overflow=""};
  $("infox").onclick=close;m.addEventListener("click",e=>{if(e.target===m)close()});
  document.addEventListener("keydown",e=>{if(e.key==="Escape"&&m.classList.contains("open"))close()});
  document.querySelectorAll(".seg button").forEach(b=>b.onclick=()=>load(b.dataset.r));
})();
(function(){
  const $=id=>document.getElementById(id),m=$("vpnm");
  const close=()=>{m.classList.remove("open");document.body.style.overflow=""};
  $("vpnopen").addEventListener("click",e=>{e.preventDefault();m.classList.add("open");document.body.style.overflow="hidden"});
  $("vpnx").onclick=close;m.addEventListener("click",e=>{if(e.target===m)close()});
  document.addEventListener("keydown",e=>{if(e.key==="Escape"&&m.classList.contains("open"))close()});
  $("vcopy").onclick=async()=>{
    const t="5892101345088369",b=$("vcopy");let ok=false;
    try{await navigator.clipboard.writeText(t);ok=true}catch(e){
      try{const a=document.createElement("textarea");a.value=t;a.style.position="fixed";a.style.opacity="0";document.body.appendChild(a);a.select();ok=document.execCommand("copy");a.remove()}catch(x){}}
    if(ok){b.textContent=T[lang].v_ok;setTimeout(()=>{b.textContent=T[lang].v_copy},1600)}
  };
})();
(function(){
  const st=document.querySelector(".stage");
  if(st&&"IntersectionObserver" in window)new IntersectionObserver(es=>es.forEach(e=>st.classList.toggle("off",!e.isIntersecting))).observe(st);
})();
(function(){
  const $=id=>document.getElementById(id),pg=$("explorepage");
  if(!pg)return;
  const V={root:$("xroot"),tools:$("xtools"),market:$("xmarket")};
  let cur="root";
  const show=v=>{cur=v;for(const k in V)V[k].hidden=k!==v;pg.scrollTop=0};
  const open=()=>{show("root");pg.classList.add("open");document.body.style.overflow="hidden"};
  const close=()=>{pg.classList.remove("open");document.body.style.overflow=""};
  ["exploreBtn","exploreArrow","exploreLink"].forEach(id=>{const b=$(id);if(b)b.addEventListener("click",e=>{e.preventDefault();open()})});
  pg.querySelectorAll("[data-xgo]").forEach(b=>b.addEventListener("click",()=>show(b.dataset.xgo)));
  $("xback").onclick=()=>cur==="root"?close():show("root");
  document.addEventListener("keydown",e=>{if(e.key==="Escape"&&pg.classList.contains("open")&&!document.querySelector(".page.open:not(#explorepage),.modal.open"))cur==="root"?close():show("root")});
})();
(function(){
  const $=id=>document.getElementById(id),cp=$("coursepage"),H="#my-courses";
  const open=()=>{cp.classList.add("open");document.body.style.overflow="hidden"};
  const close=()=>{cp.classList.remove("open");document.body.style.overflow="";if(location.hash===H){try{history.replaceState(null,"",location.pathname+location.search)}catch(e){}}};
  addEventListener("hashchange",()=>{if(location.hash===H)open();else if(cp.classList.contains("open"))close()});
  if(location.hash===H)open();
  $("cback").onclick=close;
  document.addEventListener("keydown",e=>{if(e.key==="Escape"&&cp.classList.contains("open"))close()});
  let tt;document.querySelectorAll("button.ccard").forEach(b=>b.onclick=()=>{const t=$("ctoast");t.textContent=T[lang].cr_toast;t.classList.add("show");clearTimeout(tt);tt=setTimeout(()=>t.classList.remove("show"),2200)});
})();
// ===== Date & time + calculator =====
(function(){
Object.assign(T.en,{tools_t:"Tools",tools_s:"Handy everyday tools.",dt_t:"Date & Time",dt_d:"Clock, date converter, date difference and prayer times.",calc_t:"Calculator",calc_d:"A simple calculator with history.",calc_copy:"Copy",calc_hist:"History",calc_clear:"Clear",calc_err:"Invalid expression",calc_math:"Math error"});
Object.assign(T.fa,{tools_t:"ابزارها",tools_s:"ابزارهای کاربردی روزمره.",dt_t:"تاریخ و زمان",dt_d:"ساعت، مبدل تاریخ، فاصله بین دو تاریخ و اوقات شرعی.",calc_t:"ماشین حساب",calc_d:"یه ماشین حساب ساده با تاریخچه.",calc_copy:"کپی",calc_hist:"تاریخچه",calc_clear:"پاک کردن",calc_err:"عبارت نامعتبر",calc_math:"خطای محاسبه"});
const D={
en:{now:"Now",conv:"Converter",diff:"Difference",pray:"Prayer times",
tehran:"Tehran time",sh:"Solar Hijri",qm:"Lunar Hijri",mi:"Gregorian",day:"Day",month:"Month",year:"Year",cal:"Calendar",s2q:"Solar → Lunar",q2s:"Lunar → Solar",swap:"Swap",today:"Today",copy:"Copy result",copied:"Copied",bad:"This date doesn’t exist or is out of range (Solar 1300–1500, Lunar 1340–1540, Gregorian 1920–2120).",
adj:"Lunar date adjustment (days)",adjn:"Lunar dates use the Umm al-Qura calendar. Iran’s official calendar follows moon sighting and can differ by a day or two.",
from:"First date",to:"Second date",total:"Total days",ymd:"Exact difference",ymdv:"{y} years, {m} months, {d} days",weeks:"Weeks and days",wv:"{w} weeks, {d} days",hours:"Hours",work:"Days excluding Fridays",workn:"The first date is not counted. Months follow the Solar Hijri calendar. Public holidays are not excluded.",
city:"City",loc:"Use my location",myloc:"My location",locerr:"Couldn’t get your location. Choose a city instead.",locwait:"Finding your location…",devtz:"Times for your location are shown in your device’s time zone.",
fajr:"Fajr",rise:"Sunrise",noon:"Dhuhr",asr:"Asr",set:"Sunset",magh:"Maghrib",isha:"Isha",mid:"Midnight",next:"Next: {p} in {t}",pn:"Calculated with the University of Tehran method. Times can differ by a few minutes from official timetables."},
fa:{now:"اکنون",conv:"مبدل تاریخ",diff:"فاصله تاریخ",pray:"اوقات شرعی",
tehran:"به وقت تهران",sh:"شمسی",qm:"قمری",mi:"میلادی",day:"روز",month:"ماه",year:"سال",cal:"تقویم",s2q:"شمسی به قمری",q2s:"قمری به شمسی",swap:"جابه‌جا کن",today:"امروز",copy:"کپی نتیجه",copied:"کپی شد",bad:"این تاریخ وجود ندارد یا خارج از محدوده است (شمسی ۱۳۰۰ تا ۱۵۰۰، قمری ۱۳۴۰ تا ۱۵۴۰، میلادی ۱۹۲۰ تا ۲۱۲۰).",
adj:"تنظیم تاریخ قمری (روز)",adjn:"تاریخ قمری بر اساس تقویم ام‌القری است. تقویم رسمی ایران بر اساس رؤیت هلال است و ممکن است یکی دو روز فرق داشته باشد.",
from:"تاریخ اول",to:"تاریخ دوم",total:"کل روزها",ymd:"فاصله دقیق",ymdv:"{y} سال، {m} ماه و {d} روز",weeks:"هفته و روز",wv:"{w} هفته و {d} روز",hours:"ساعت",work:"روزها بدون جمعه",workn:"تاریخ اول شمرده نمی‌شود. ماه‌ها بر اساس تقویم شمسی حساب می‌شوند. تعطیلات رسمی کم نمی‌شوند.",
city:"شهر",loc:"موقعیت من",myloc:"موقعیت من",locerr:"موقعیت پیدا نشد. یک شهر انتخاب کن.",locwait:"در حال پیدا کردن موقعیت…",devtz:"اوقات موقعیت شما به ساعت دستگاهتان نمایش داده می‌شود.",
fajr:"اذان صبح",rise:"طلوع آفتاب",noon:"اذان ظهر",asr:"عصر",set:"غروب آفتاب",magh:"اذان مغرب",isha:"عشا",mid:"نیمه‌شب شرعی",next:"{p} تا {t} دیگر",pn:"محاسبه به روش مؤسسه ژئوفیزیک دانشگاه تهران. ممکن است چند دقیقه با تقویم رسمی فرق داشته باشد."}};
const $=id=>document.getElementById(id),tr=k=>D[lang][k];
const num=n=>lang==="fa"?String(n).replace(/\d/g,d=>"۰۱۲۳۴۵۶۷۸۹"[d]):String(n);
const latin=s=>String(s).replace(/[۰-۹]/g,d=>"۰۱۲۳۴۵۶۷۸۹".indexOf(d)).replace(/[٠-٩]/g,d=>"٠١٢٣٤٥٦٧٨٩".indexOf(d));
const fill=(s,o)=>s.replace(/\{(\w)\}/g,(_,k)=>o[k]);
const copyText=async(t,b,done,back)=>{try{await navigator.clipboard.writeText(t);b.textContent=done;setTimeout(()=>b.textContent=back(),1500)}catch(e){}};

/* --- calendars: a "day number" is whole days since 1970-01-01 --- */
const DAY=864e5,CAL={sh:"persian",qm:"islamic-umalqura",mi:"gregory"},LIM={sh:[1300,1500],qm:[1340,1540],mi:[1920,2120]};
const fmts={};
const fmt=(key,loc,o)=>fmts[key]||(fmts[key]=new Intl.DateTimeFormat(loc,Object.assign({timeZone:"UTC"},o)));
let adj=Math.max(-2,Math.min(2,+load("qadj")||0));
function parts(n,c){
  const p=fmt("p"+c,"en-US-u-ca-"+CAL[c]+"-nu-latn",{year:"numeric",month:"numeric",day:"numeric"}).formatToParts(new Date((n+(c==="qm"?adj:0))*DAY));
  const g=t=>parseInt(p.find(x=>x.type===t).value,10);
  return{y:g("year"),m:g("month"),d:g("day")};
}
function toDay(c,y,m,d){
  if(!(y>=LIM[c][0]&&y<=LIM[c][1]&&m>=1&&m<=12&&d>=1&&d<=31))return null;
  if(c==="mi"){const x=Date.UTC(y,m-1,d)/DAY,p=parts(x,c);return p.m===m&&p.d===d?x:null}
  let n=c==="sh"?Date.UTC(y+621,2,21)/DAY+(m-1)*30.5+d-1:Date.UTC(622,6,19)/DAY+(y-1)*354.367+(m-1)*29.53+d-1;
  n=Math.round(n);
  const ord=p=>p.y*372+p.m*31+p.d,want=ord({y,m,d});
  for(let i=0;i<6;i++){const p=parts(n,c),gap=(y-p.y)*(c==="sh"?365:354)+(m-p.m)*29.5+(d-p.d);if(Math.abs(gap)<20)break;n+=Math.round(gap)}
  for(let i=0;i<60;i++){const v=ord(parts(n,c));if(v===want)return n;n+=v<want?1:-1}
  return null;
}
const monthLen=(c,y,m)=>{for(let d=31;d>27;d--)if(toDay(c,y,m,d)!==null)return d;return 29};
const MQ=["محرم","صفر","ربیع‌الاول","ربیع‌الثانی","جمادی‌الاول","جمادی‌الثانی","رجب","شعبان","رمضان","شوال","ذی‌القعده","ذی‌الحجه"];
const MN={
 sh:{fa:["فروردین","اردیبهشت","خرداد","تیر","مرداد","شهریور","مهر","آبان","آذر","دی","بهمن","اسفند"],en:["Farvardin","Ordibehesht","Khordad","Tir","Mordad","Shahrivar","Mehr","Aban","Azar","Dey","Bahman","Esfand"]},
 qm:{fa:MQ,en:["Muharram","Safar","Rabi al-Awwal","Rabi al-Thani","Jumada al-Awwal","Jumada al-Thani","Rajab","Sha’ban","Ramadan","Shawwal","Dhu al-Qadah","Dhu al-Hijjah"]},
 mi:{fa:["ژانویه","فوریه","مارس","آوریل","مه","ژوئن","ژوئیه","اوت","سپتامبر","اکتبر","نوامبر","دسامبر"],en:["January","February","March","April","May","June","July","August","September","October","November","December"]}};
const text=(n,c)=>{const p=parts(n,c);return num(p.d)+" "+MN[c][lang][p.m-1]+" "+num(p.y)};
const weekday=n=>fmt("w"+lang,lang==="fa"?"fa-IR":"en-US",{weekday:"long"}).format(new Date(n*DAY));
const TZ=210; // Iran: UTC+3:30, no daylight saving
const tehranNow=()=>new Date(Date.now()+TZ*6e4);
const todayN=()=>Math.floor(tehranNow().getTime()/DAY);
const p2=n=>String(n).padStart(2,"0");

/* --- date input --- */
function dateField(host,c,n,onChange){
  const p=parts(n,c);
  host.innerHTML='<div class="dtf"><label>'+tr("day")+'<select data-k="d">'+Array.from({length:c==="qm"?30:31},(_,i)=>'<option value="'+(i+1)+'">'+num(i+1)+"</option>").join("")+'</select></label><label>'+tr("month")+'<select data-k="m">'+MN[c][lang].map((x,i)=>'<option value="'+(i+1)+'">'+x+"</option>").join("")+'</select></label><label>'+tr("year")+'<input data-k="y" inputmode="numeric" maxlength="4"></label></div>';
  const el=k=>host.querySelector('[data-k="'+k+'"]');
  el("d").value=p.d;el("m").value=p.m;el("y").value=p.y;
  const read=()=>toDay(c,+latin(el("y").value),+el("m").value,+el("d").value);
  host.querySelectorAll("[data-k]").forEach(x=>x.oninput=()=>onChange(read()));
  return read;
}
const segBtns=(items,cur,attr)=>'<div class="seg">'+items.map(([v,l])=>'<button type="button" '+attr+'="'+v+'" class="'+(v===cur?"on":"")+'">'+l+"</button>").join("")+"</div>";

/* --- views --- */
let timer=0,view="",body=$("dtbody");
const stopTimer=()=>{clearInterval(timer);timer=0};
const tick=f=>{f();timer=setInterval(()=>{if(!document.hidden)f()},1000)};
const conv={dir:"sh",n:null},df={a:null,b:null,ca:"sh",cb:"sh"};
const V={
now(){
  body.innerHTML='<div class="pcard"><div class="dtclock" id="nclock"></div><p class="dtmid">'+tr("tehran")+'</p><p class="dtday" id="nday"></p></div>'+["sh","qm","mi"].map(c=>'<div class="dtrow"><span>'+tr(c)+'</span><b id="n'+c+'"></b></div>').join("");
  let last=null;
  tick(()=>{const t=tehranNow(),n=Math.floor(t.getTime()/DAY);
    $("nclock").textContent=num(p2(t.getUTCHours())+":"+p2(t.getUTCMinutes())+":"+p2(t.getUTCSeconds()));
    if(n!==last){last=n;$("nday").textContent=weekday(n);["sh","qm","mi"].forEach(c=>$("n"+c).textContent=text(n,c))}});
},
conv(){
  const a=conv.dir,b=a==="sh"?"qm":"sh";if(conv.n===null)conv.n=todayN();
  body.innerHTML='<div class="pcard">'+segBtns([["sh",tr("s2q")],["qm",tr("q2s")]],a,"data-dir")+'<p class="dth">'+tr("cal")+": "+tr(a)+'</p><div id="cin"></div><div class="dtbtns"><button class="btn" id="cswap"><span class="mi">swap_vert</span> '+tr("swap")+'</button><button class="btn" id="ctoday">'+tr("today")+'</button></div></div><div class="pcard dtres" id="cres" aria-live="polite"></div><div class="pcard"><label class="dth" for="qadj">'+tr("adj")+'</label><select id="qadj">'+[-2,-1,0,1,2].map(v=>'<option value="'+v+'">'+(v>0?"+":v<0?"−":"")+num(Math.abs(v))+"</option>").join("")+'</select></div>';
  const show=n=>{const r=$("cres");if(n===null){r.innerHTML='<p class="ier">'+tr("bad")+"</p>";return}
    conv.n=n;r.innerHTML="<small>"+tr(b)+"</small><strong>"+text(n,b)+"</strong><small>"+weekday(n)+" · "+tr("mi")+": "+text(n,"mi")+'</small><div class="dtbtns"><button class="btn" id="ccp">'+tr("copy")+"</button></div>";
    $("ccp").onclick=e=>copyText(text(n,b),e.currentTarget,tr("copied"),()=>tr("copy"))};
  dateField($("cin"),a,conv.n,show);show(conv.n);
  body.querySelectorAll("[data-dir]").forEach(x=>x.onclick=()=>{conv.dir=x.dataset.dir;render()});
  $("cswap").onclick=()=>{conv.dir=b;render()};
  $("ctoday").onclick=()=>{conv.n=todayN();render()};
  $("qadj").value=adj;$("qadj").onchange=e=>{
    const p=parts(conv.n,a);adj=+e.target.value;store("qadj",adj);
    // keep the date the person typed; only its conversion changes
    const n=toDay(a,p.y,p.m,p.d);if(n!==null)conv.n=n;render()};
},
diff(){
  if(df.a===null){df.a=todayN();df.b=df.a}
  const box=(k,t)=>'<div class="pcard"><p class="dth">'+tr(t)+"</p>"+segBtns([["sh",tr("sh")],["qm",tr("qm")],["mi",tr("mi")]],df["c"+k],"data-c"+k)+'<div id="d'+k+'"></div><div class="dtbtns"><button class="btn" data-today="'+k+'">'+tr("today")+"</button></div></div>";
  body.innerHTML=box("a","from")+box("b","to")+'<div class="dtbox" id="dres" aria-live="polite"></div>';
  const val={a:df.a,b:df.b};
  const calc=()=>{const r=$("dres");if(val.a===null||val.b===null){r.innerHTML='<p class="ier">'+tr("bad")+"</p>";return}
    const x=Math.min(val.a,val.b),y=Math.max(val.a,val.b),t=y-x,s=parts(x,"sh"),e=parts(y,"sh");
    // whole months from the earlier date (clamped to month end), then the remaining days
    const after=k=>{const i=s.y*12+s.m-1+k,yy=Math.floor(i/12),mm=i%12+1;return toDay("sh",yy,mm,Math.min(s.d,monthLen("sh",yy,mm)))};
    let mo=(e.y-s.y)*12+e.m-s.m,at=after(mo);if(at===null||at>y)at=after(--mo);
    let fri=0;for(let i=x+1+((1-(x+1))%7+7)%7;i<=y;i+=7)fri++;
    const card=(v,l)=>"<div><b>"+v+"</b><span>"+l+"</span></div>";
    r.innerHTML='<div class="pcard dtres"><small>'+tr("ymd")+"</small><strong>"+fill(tr("ymdv"),{y:num(Math.floor(mo/12)),m:num(mo%12),d:num(y-at)})+'</strong></div><div class="dtstats">'+card(num(t),tr("total"))+card(fill(tr("wv"),{w:num(Math.floor(t/7)),d:num(t%7)}),tr("weeks"))+card(num(t*24),tr("hours"))+card(num(t-fri),tr("work"))+'</div>'};
  ["a","b"].forEach(k=>{dateField($("d"+k),df["c"+k],df[k],n=>{val[k]=n;if(n!==null)df[k]=n;calc()});
    body.querySelectorAll("[data-c"+k+"]").forEach(x=>x.onclick=()=>{df["c"+k]=x.getAttribute("data-c"+k);render()})});
  body.querySelectorAll("[data-today]").forEach(x=>x.onclick=()=>{df[x.dataset.today]=todayN();render()});
  calc();
},
pray(){
  body.innerHTML='<div class="pcard"><label class="dth" for="pcity">'+tr("city")+'</label><select id="pcity">'+(geo?'<option value="geo">'+tr("myloc")+"</option>":"")+CITIES.map((c,i)=>'<option value="'+i+'">'+c[lang==="fa"?0:1]+"</option>").join("")+'</select><div class="dtbtns"><button class="btn" id="ploc"><span class="mi">my_location</span> '+tr("loc")+'</button></div><p class="ier" id="perr" role="status"></p></div><div class="pcard dtres"><small id="pdate"></small><strong id="pnext"></strong></div><div class="dtbox" id="plist"></div>';
  const sel=$("pcity");sel.value=city;if(sel.value!==String(city)){city=0;sel.value=0}
  let day=null,rows=[],nextAt=-1;
  const place=()=>city==="geo"?{lat:geo[0],lng:geo[1]}:{lat:CITIES[city][2],lng:CITIES[city][3]};
  const offset=n=>city==="geo"?-new Date(n*DAY+DAY/2).getTimezoneOffset():TZ;
  const forDay=n=>{const o=offset(n),t=prayer(n,place().lat,place().lng,o);return["fajr","rise","noon","asr","set","magh","isha","mid"].map(k=>({k,min:t[k],at:n*DAY+(t[k]-o)*6e4}))};
  const clock=m=>{if(!isFinite(m))return"—";const r=((Math.round(m)%1440)+1440)%1440;return num(p2(Math.floor(r/60))+":"+p2(r%60))};
  const upd=()=>{const now=Date.now(),n=Math.floor((now+offset(Math.floor(now/DAY))*6e4)/DAY);
    if(n!==day){day=n;rows=forDay(n);nextAt=-1;$("pdate").textContent=weekday(n)+" "+text(n,"sh")}
    const major=r=>!["set","mid"].includes(r.k)&&isFinite(r.at);
    const nx=rows.find(r=>major(r)&&r.at>now)||forDay(n+1).find(r=>major(r)&&r.at>now);
    if(!nx)return;
    if(nx.at!==nextAt){nextAt=nx.at;$("plist").innerHTML=rows.map(r=>'<div class="dtrow'+(r.at===nx.at?" next":"")+'"><span>'+tr(r.k)+'</span><b class="t">'+clock(r.min)+"</b></div>").join("")}
    const s=Math.max(0,Math.floor((nx.at-now)/1000));
    $("pnext").textContent=fill(D[lang].next.replace("{p}",tr(nx.k)),{t:num(p2(Math.floor(s/3600))+":"+p2(Math.floor(s/60)%60)+":"+p2(s%60))})};
  sel.onchange=()=>{city=sel.value==="geo"?"geo":+sel.value;if(city!=="geo")store("pcity",city);day=null;upd()};
  $("ploc").onclick=()=>{const er=$("perr");if(!navigator.geolocation){er.textContent=tr("locerr");return}
    er.textContent=tr("locwait");navigator.geolocation.getCurrentPosition(p=>{geo=[p.coords.latitude,p.coords.longitude];city="geo";if(view==="pray")render()},()=>{if(er.isConnected)er.textContent=tr("locerr")},{timeout:10000})};
  tick(upd);
}};

/* --- prayer times (solar position; Tehran Institute of Geophysics angles) --- */
const CITIES=[["تهران","Tehran",35.6892,51.389],["مشهد","Mashhad",36.2972,59.6067],["اصفهان","Isfahan",32.6546,51.668],["کرج","Karaj",35.8327,50.9915],["شیراز","Shiraz",29.5918,52.5837],["تبریز","Tabriz",38.08,46.2919],["قم","Qom",34.6399,50.8759],["اهواز","Ahvaz",31.3183,48.6706],["کرمانشاه","Kermanshah",34.3142,47.065],["ارومیه","Urmia",37.5527,45.076],["رشت","Rasht",37.2808,49.5832],["زاهدان","Zahedan",29.4963,60.8629],["همدان","Hamedan",34.7983,48.5148],["کرمان","Kerman",30.2839,57.0834],["یزد","Yazd",31.8974,54.3569],["اردبیل","Ardabil",38.2498,48.2933],["بندرعباس","Bandar Abbas",27.1832,56.2666],["اراک","Arak",34.0917,49.6892],["زنجان","Zanjan",36.6736,48.4787],["سنندج","Sanandaj",35.3219,46.9862],["قزوین","Qazvin",36.2797,50.0049],["خرم‌آباد","Khorramabad",33.4878,48.3558],["گرگان","Gorgan",36.8427,54.4439],["ساری","Sari",36.5633,53.0601],["بوشهر","Bushehr",28.9234,50.8203],["بیرجند","Birjand",32.8663,59.2211],["ایلام","Ilam",33.6374,46.4227],["شهرکرد","Shahrekord",32.3256,50.8644],["سمنان","Semnan",35.5769,53.3953],["بجنورد","Bojnord",37.4747,57.329],["یاسوج","Yasuj",30.6682,51.588]];
let city=Math.max(0,Math.min(CITIES.length-1,parseInt(load("pcity"),10)||0)),geo=null;
function prayer(n,lat,lng,off){
  const R=Math.PI/180,sin=d=>Math.sin(d*R),cos=d=>Math.cos(d*R),fix=(a,b)=>((a%b)+b)%b;
  const sun=jd=>{const d=jd-2451545,g=fix(357.529+.98560028*d,360),q=fix(280.459+.98564736*d,360),L=fix(q+1.915*sin(g)+.02*sin(2*g),360),e=23.439-3.6e-7*d;
    const ra=fix(Math.atan2(cos(e)*sin(L),cos(L))/R/15,24);let eq=q/15-ra;eq=fix(eq+12,24)-12;return{dec:Math.asin(sin(e)*sin(L))/R,eq}};
  const j0=n+2440587.5-lng/360;
  const noonAt=f=>fix(12-sun(j0+f).eq,24);
  const at=(angle,f,before)=>{const dec=sun(j0+f).dec,h=Math.acos((-sin(angle)-sin(dec)*sin(lat))/(cos(dec)*cos(lat)))/R/15;return noonAt(f)+(before?-h:h)};
  const asrAt=f=>{const dec=sun(j0+f).dec,alt=Math.atan(1/(1+Math.tan(Math.abs(lat-dec)*R)))/R;return at(-alt,f,false)};
  const min=h=>(h-lng/15)*60+off;
  const r={fajr:min(at(17.7,5/24,true)),rise:min(at(.833,6/24,true)),noon:min(noonAt(.5)),asr:min(asrAt(13/24)),set:min(at(.833,.75,false)),magh:min(at(4.5,.75,false)),isha:min(at(14,.75,false))};
  const nextFajr=min(at(17.7,1+5/24,true))+1440;
  r.mid=r.set+(nextFajr-r.set)/2;
  return r;
}

/* --- calculator: own parser, no eval --- */
let deg=load("cdeg")!=="0",ans=0,mem=0,expr="",done=false;
let hist=[];try{hist=JSON.parse(load("chist"))||[]}catch(e){}
function evaluate(src){
  const tk=latin(src).match(/\d+\.?\d*(?:E[+-]?\d+)?|\.\d+|asin|acos|atan|sin|cos|tan|log|ln|Ans|mod|\S/g)||[];
  let i=0;const peek=()=>tk[i],take=()=>tk[i++],bad=()=>{throw"calc_err"},math=()=>{throw"calc_math"};
  const isNum=t=>/^[\d.]/.test(t),starts=t=>t!==undefined&&!isNum(t)&&/^(\(|π|e|Ans|√|asin|acos|atan|sin|cos|tan|log|ln)$/.test(t);
  const rad=x=>deg?x*Math.PI/180:x,back=x=>deg?x*180/Math.PI:x,zero=x=>Math.abs(x)<1e-12?0:x;
  const F={"√":Math.sqrt,sin:x=>zero(Math.sin(rad(x))),cos:x=>zero(Math.cos(rad(x))),tan:x=>{if(Math.abs(Math.cos(rad(x)))<1e-12)math();return zero(Math.tan(rad(x)))},asin:x=>back(Math.asin(x)),acos:x=>back(Math.acos(x)),atan:x=>back(Math.atan(x)),log:Math.log10,ln:Math.log};
  function sum(){let v=term().v;while(peek()==="+"||peek()==="−"||peek()==="-"){const op=take(),r=term(),x=r.pct?v*r.v:r.v;v=op==="+"?v+x:v-x}return v}
  function term(){let a=unary(),v=a.v,pct=a.pct;
    for(;;){const t=peek();
      if(t==="×"||t==="*"){take();v*=unary().v}else if(t==="÷"||t==="/"){take();v/=unary().v}else if(t==="mod"){take();v%=unary().v}else if(starts(t))v*=unary().v;else break;pct=false}
    return{v,pct}}
  function unary(){if(peek()==="−"||peek()==="-"){take();const r=unary();return{v:-r.v,pct:r.pct}}if(peek()==="+"){take();return unary()}return power()}
  function power(){const a=postfix();if(peek()==="^"){take();return{v:Math.pow(a.v,unary().v),pct:false}}return a}
  function postfix(){let v=primary(),pct=false;
    for(;;){if(peek()==="!"){take();if(v<0||v%1||v>170)math();let r=1;for(let k=2;k<=v;k++)r*=k;v=r}else if(peek()==="%"){take();v/=100;pct=true}else break}
    return{v,pct}}
  function group(){const v=sum();if(peek()===")")take();else if(peek()!==undefined)bad();return v}
  function primary(){const t=take();if(t===undefined)bad();
    if(isNum(t))return parseFloat(t);
    if(t==="(")return group();
    if(t==="π")return Math.PI;if(t==="e")return Math.E;if(t==="Ans")return ans;
    if(F[t]){if(take()!=="(")bad();return F[t](group())}
    bad()}
  const v=sum();if(i<tk.length)bad();if(!isFinite(v))math();return v;
}
const show=v=>String(parseFloat(v.toPrecision(12))).replace("e","E");
const PAD=[["AC","AC","op"],["⌫","back","op"],["%","%","op"],["÷","÷","op"],["7"],["8"],["9"],["×","×","op"],["4"],["5"],["6"],["−","−","op"],["1"],["2"],["3"],["+","+","op"],["00"],["0"],["."],["=","=","eq"]];
const keyHtml=a=>a.map(([l,v,c])=>'<button type="button" data-v="'+(v||l)+'" class="'+(c||"")+'">'+l+"</button>").join("");
$("kpad").innerHTML=keyHtml(PAD);
function paint(err){
  const e=$("cexp"),o=$("cout");e.textContent=expr;e.scrollLeft=e.scrollWidth;
  o.className="cout"+(err?" err":done?" done":"");
  if(err)o.textContent=T[lang][err];else if(!done){try{o.textContent=expr?show(evaluate(expr)):"0"}catch(x){o.textContent=""}}
  
}
function paintHist(){const u=$("chist");u.innerHTML="";hist.forEach(h=>{const li=document.createElement("li"),b=document.createElement("button"),r=document.createElement("b");b.type="button";b.textContent=h[0]+" =";r.textContent=h[1];b.appendChild(r);b.onclick=()=>{expr=h[0];done=false;paint()};li.appendChild(b);u.appendChild(li)})}
function current(){return expr?evaluate(expr):0}
function press(v){
  if(v==="AC"){expr="";done=false}
  else if(v==="back"){expr=done?"":expr.replace(/(asin\(|acos\(|atan\(|sin\(|cos\(|tan\(|log\(|ln\(|√\(|Ans|mod|.)$/,"");done=false}
  else if(v==="="){if(!expr)return;try{const r=evaluate(expr),s=show(r);ans=r;$("cout").textContent=s;done=true;
      if(!hist.length||hist[0][0]!==expr){hist.unshift([expr,s]);hist=hist.slice(0,15);store("chist",JSON.stringify(hist));paintHist()}paint();return}catch(x){done=false;paint(typeof x==="string"?x:"calc_err");return}}
  else{
    if(done){expr=/^(\^|!|%|\+|−|×|÷|mod)/.test(v)?"Ans":"";done=false}
    if(/^[\d.]/.test(v)&&/(Ans|π|e|\)|!|%)$/.test(expr))expr+="×";
    if(v==="."){const last=expr.match(/[\d.]*$/)[0];if(last.includes("."))return;if(!last)v="0."}
    if(expr.length+v.length<=200)expr+=v}
  paint();
}
["kpad"].forEach(id=>$(id).addEventListener("click",e=>{const b=e.target.closest("button");if(b)press(b.dataset.v)}));
$("chclear").onclick=()=>{hist=[];store("chist","[]");paintHist()};
$("ccopy").onclick=e=>copyText($("cout").textContent,e.currentTarget,tr("copied"),()=>T[lang].calc_copy);
paintHist();paint();

/* --- routing: one page with four tabs; each tab also has its own address --- */
const dp=$("dtpage"),cp=$("calcpage"),tabs=$("dttabs");
const TABS=[["now","schedule"],["conv","sync_alt"],["diff","date_range"],["pray","mosque"]];
tabs.innerHTML=TABS.map(([k,i])=>'<button type="button" role="tab" data-tab="'+k+'"><span class="mi">'+i+'</span><span></span></button>').join("");
function render(){
  stopTimer();
  tabs.querySelectorAll("button").forEach(b=>{b.setAttribute("aria-selected",b.dataset.tab===view);b.lastChild.textContent=tr(b.dataset.tab)});
  V[view]();
}
// switching tabs replaces the address, so Back leaves the whole page in one tap
tabs.onclick=e=>{const b=e.target.closest("button");if(!b||b.dataset.tab===view)return;
  try{history.replaceState(history.state,"","#datetime/"+b.dataset.tab)}catch(x){location.hash="datetime/"+b.dataset.tab;return}
  route()};
function route(){
  const m=location.hash.match(/^#datetime(?:\/(now|conv|diff|pray))?$/),calc=location.hash==="#calculator",was=dp.classList.contains("open")||cp.classList.contains("open");
  stopTimer();
  dp.classList.toggle("open",!!m);cp.classList.toggle("open",calc);
  if(m){view=m[1]||"now";render();dp.scrollTop=0}else view="";
  if(calc){cp.scrollTop=0;paint()}
  if(m||calc)document.body.style.overflow="hidden";else if(was)document.body.style.overflow="";
}
addEventListener("hashchange",()=>{if(!history.state)try{history.replaceState({inApp:1},"")}catch(e){}route()});
function goBack(){
  if(history.state&&history.state.inApp)return history.back();
  try{history.replaceState(null,"",location.pathname+location.search)}catch(e){}
  route();
}
$("dtback").onclick=goBack;$("calcback").onclick=goBack;
document.addEventListener("keydown",e=>{
  if(e.key==="Escape"&&(dp.classList.contains("open")||cp.classList.contains("open")))return goBack();
  if(!cp.classList.contains("open")||e.ctrlKey||e.metaKey||e.altKey)return;
  if(e.key==="Enter"&&e.target.closest("button")&&!e.target.closest(".keys"))return;
  const k=latin(e.key),map={"*":"×","/":"÷","-":"−",Enter:"=","=":"=",Backspace:"back",Delete:"AC"};
  const v=map[k]||(/^[\d.+%]$/.test(k)?k:null);
  if(v){e.preventDefault();press(v)}
});
const prev=setLang;setLang=function(l){prev(l);if(view)render();paint()};
setLang(lang);
route();
window.__tools={toDay,parts,prayer,evaluate,show,setDeg:v=>deg=v};
})();
// ===== Notes (saved in this browser) =====
(function(){
const $=id=>document.getElementById(id),KEY="notes_v1",L=()=>T[lang];
Object.assign(T.en,{n_t:"Notes",n_d:"Write quick notes. They save automatically.",n_s:"Saved automatically on this device.",n_new:"New note",n_search:"Search notes",n_title:"Title",n_body:"Start writing…",n_empty:"No notes yet. Tap “New note” to write your first one.",n_none:"No notes match your search.",n_untitled:"Untitled",n_saved:"Saved ✓",n_fail:"Couldn’t save on this device",n_copy:"Copy note",n_copied:"Copied ✓",n_nocopy:"Couldn’t copy",n_del:"Delete note",n_deleted:"Note deleted",n_undo:"Undo"});
Object.assign(T.fa,{n_t:"یادداشت‌ها",n_d:"یادداشت بنویس؛ خودش ذخیره می‌شه.",n_s:"خودکار روی همین دستگاه ذخیره می‌شه.",n_new:"یادداشت جدید",n_search:"جستجو در یادداشت‌ها",n_title:"عنوان",n_body:"شروع به نوشتن کن…",n_empty:"هنوز یادداشتی نداری. «یادداشت جدید» رو بزن و اولی رو بنویس.",n_none:"یادداشتی با این جستجو پیدا نشد.",n_untitled:"بدون عنوان",n_saved:"ذخیره شد ✓",n_fail:"روی این دستگاه ذخیره نشد",n_copy:"کپی یادداشت",n_copied:"کپی شد ✓",n_nocopy:"کپی نشد",n_del:"حذف یادداشت",n_deleted:"یادداشت حذف شد",n_undo:"برگردون"});
const pg=$("notespage"),title=$("ntitle"),text=$("ntext"),q=$("nq"),stat=$("nstat");
const valid=a=>Array.isArray(a)?a.filter(n=>n&&typeof n.id==="string"&&typeof n.t==="string"&&typeof n.b==="string"):[];
let notes=[],cur=null,fresh="",gone=null,timer=0,failed=false;
// always start from what is stored, so a second open tab doesn't get overwritten
const load=()=>{if(failed)return;try{notes=valid(JSON.parse(localStorage.getItem(KEY)||"[]"))}catch(e){}};
const store=()=>{try{localStorage.setItem(KEY,JSON.stringify(notes));failed=false}catch(e){failed=true}return !failed};
const blank=n=>!n.t.trim()&&!n.b.trim();
const when=u=>{const d=new Date(u),today=d.toDateString()===new Date().toDateString();return d.toLocaleString(lang==="fa"?"fa-IR":"en-GB",today?{hour:"2-digit",minute:"2-digit"}:{day:"numeric",month:"short",year:"numeric"})};
function say(k){stat.textContent=k?L()[k]:"";stat.classList.toggle("bad",k==="n_fail"||k==="n_nocopy")}
function list(){load();const s=q.value.trim().toLowerCase(),grid=$("ngrid"),empty=$("nempty");
  const found=notes.filter(n=>!s||(n.t+"\n"+n.b).toLowerCase().includes(s)).sort((a,b)=>b.u-a.u);
  grid.textContent="";
  found.forEach(n=>{const c=document.createElement("button");c.type="button";c.className="ncard";
    const lines=n.b.trim().split("\n"),head=n.t.trim()||lines[0]||L().n_untitled,rest=(n.t.trim()?lines:lines.slice(1)).join("\n").trim();
    [["b",head],["p",rest.slice(0,240)],["small",when(n.u)]].forEach(([tag,v])=>{if(!v)return;const e=document.createElement(tag);e.textContent=v;if(tag!=="small")e.dir="auto";c.append(e)});
    c.onclick=()=>{location.hash="notes/"+n.id};grid.append(c)});
  $("nsearch").hidden=!notes.length;empty.hidden=!!found.length;empty.textContent=notes.length?L().n_none:L().n_empty}
function save(){if(!cur)return;cur.t=title.value;cur.b=text.value;cur.u=Date.now();load();
  notes=notes.filter(n=>n.id!==cur.id);if(!blank(cur))notes.push({...cur});
  say(store()?(blank(cur)?"":"n_saved"):"n_fail");$("ndate").textContent=when(cur.u);$("nacts").hidden=blank(cur)}
title.oninput=text.oninput=save;
title.onkeydown=e=>{if(e.key==="Enter"){e.preventDefault();text.focus()}};
function view(edit){$("nlistview").hidden=edit;$("neditview").hidden=!edit;pg.classList.toggle("editing",edit);if(!edit)$("nacts").hidden=true;say("")}
function route(){
  const m=location.hash.match(/^#notes(?:\/([\w-]+))?$/),was=pg.classList.contains("open");
  pg.classList.toggle("open",!!m);cur=null;
  if(!m){if(was&&!document.querySelector(".page.open:not(#explorepage)"))document.body.style.overflow=$("explorepage").classList.contains("open")?"hidden":"";return}
  document.body.style.overflow="hidden";load();
  const id=m[1],n=id&&notes.find(x=>x.id===id);
  if(id&&(n||id===fresh)){cur=n?{...n}:{id,t:"",b:"",u:Date.now()};view(true);title.value=cur.t;text.value=cur.b;$("ndate").textContent=when(cur.u);$("nacts").hidden=blank(cur);
    pg.scrollTop=0;text.scrollTop=0;if(!n)text.focus({preventScroll:true})}
  else{if(id)try{history.replaceState(history.state,"","#notes")}catch(e){}view(false);list()}
}
function goBack(){
  if(history.state&&history.state.inApp)return history.back();
  // opened from a direct link: step up one level
  try{history.replaceState(null,"",location.pathname+location.search+(cur?"#notes":""))}catch(e){}
  route();
}
$("nback").onclick=goBack;
$("nadd").onclick=()=>{fresh=Date.now().toString(36)+Math.random().toString(36).slice(2,6);q.value="";location.hash="notes/"+fresh};
q.oninput=list;
$("ndel").onclick=()=>{if(!cur)return;load();gone=notes.find(n=>n.id===cur.id)||null;notes=notes.filter(n=>n.id!==cur.id);if(!store())return say("n_fail");
  fresh="";goBack();cur=null;if(gone){$("nundo").hidden=false;clearTimeout(timer);timer=setTimeout(()=>{$("nundo").hidden=true;gone=null},6000)}};
$("nundobtn").onclick=()=>{if(!gone)return;load();notes=notes.filter(n=>n.id!==gone.id).concat(gone);store();gone=null;$("nundo").hidden=true;if(!cur)list()};
$("ncopy").onclick=async()=>{if(!cur)return;const v=[cur.t,cur.b].filter(x=>x.trim()).join("\n\n");
  try{await navigator.clipboard.writeText(v);say("n_copied")}catch(e){const a=document.createElement("textarea");a.value=v;pg.append(a);a.select();let ok=false;try{ok=document.execCommand("copy")}catch(x){}a.remove();say(ok?"n_copied":"n_nocopy")}};
function labels(){[["ncopy","n_copy"],["ndel","n_del"]].forEach(([id,k])=>{$(id).title=L()[k];$(id).setAttribute("aria-label",L()[k])});pg.setAttribute("aria-label",L().n_t)}
addEventListener("hashchange",()=>{if(!history.state)try{history.replaceState({inApp:1},"")}catch(e){}route()});
addEventListener("storage",e=>{if(e.key===KEY&&pg.classList.contains("open")&&!cur)list()});
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&!e.isComposing&&pg.classList.contains("open"))goBack()});
const prev=setLang;setLang=function(l){prev(l);labels();say("");if(cur)$("ndate").textContent=when(cur.u);else if(pg.classList.contains("open"))list()};
route();
})();
// ===== منچ =====
(function(){
Object.assign(T.en,{gm6:"Mensch (منچ)",gm7:"Spaceship Fight"});Object.assign(T.fa,{gm6:"منچ",gm7:"نبرد سفینه‌ها"});
const L={en:{names:["Red","Blue","Yellow","Green"],you:"Player",cpu:"Computer",off:"Not playing",setup:"New game",start:"Start game",cont:"Resume",restart:"Restart game",rules:"How to play",menu:"Menu",exit:"Back to site",back:"Back",need:"Choose at least two players.",
roll:"Tap the die",rolling:"Rolling…",got:"Rolled {n}.",pick:"Rolled {n}. Tap a glowing piece.",none:"Rolled {n}. No move.",again:"{n}! Roll again.",tries:"Rolled {n}. Tries left: {t}",six:"Six! Roll again.",cap:"Captured!",turn:"{c} · {w}",win:"{c} wins!",
r:["Roll a 6 to bring a piece onto your start square.","A 6 gives you another roll.","If no piece can move out or forward, and your finished pieces are packed at the end, you get 3 tries to roll a 6.","Land on an opponent to send it back home.","You can’t land on your own piece.","Go once around, then into your colored lane. You need a roll that fits.","The first to fill all 4 lane spots wins."]},
fa:{names:["قرمز","آبی","زرد","سبز"],you:"بازیکن",cpu:"کامپیوتر",off:"بازی نمی‌کنه",setup:"بازی جدید",start:"شروع بازی",cont:"ادامه",restart:"شروع دوباره",rules:"راهنما",menu:"منو",exit:"برگشت به سایت",back:"برگشت",need:"حداقل دو بازیکن انتخاب کن.",
roll:"روی تاس بزن",rolling:"تاس می‌چرخه…",got:"{n} آورد.",pick:"{n} آوردی. یه مهره‌ی روشن رو بزن.",none:"{n} آوردی. حرکتی نیست.",again:"{n}! دوباره تاس بریز.",tries:"{n} آوردی. فرصت باقی‌مونده: {t}",six:"شش! دوباره تاس بریز.",cap:"زدیش!",turn:"{c} · {w}",win:"{c} برنده شد!",
r:["برای آوردن مهره به خانه‌ی شروع باید ۶ بیاری.","با ۶ یه بار دیگه تاس می‌ریزی.","اگه هیچ مهره‌ای تو مسیر نداری و مهره‌های تموم‌شده ته خط چیده شدن، سه بار فرصت داری ۶ بیاری.","اگه روی مهره‌ی حریف بری، برمی‌گرده خونه.","روی مهره‌ی خودت نمی‌تونی بری.","یه دور کامل بزن و وارد مسیر رنگی خودت شو. عدد تاس باید جا بشه.","هرکی زودتر هر ۴ خانه‌ی آخرش رو پر کنه برنده‌ست."]}};
const $=id=>document.getElementById(id),tr=k=>L[lang][k],fa=n=>lang==="fa"?String(n).replace(/\d/g,d=>"۰۱۲۳۴۵۶۷۸۹"[d]):String(n);
const COL=["#e5343f","#2f6fe4","#f2ae00","#1f9d55"],DARK=["#8f1620","#16398a","#8a5f00","#0d5a2e"];
const TRACK="0,4 1,4 2,4 3,4 4,4 4,3 4,2 4,1 4,0 5,0 6,0 6,1 6,2 6,3 6,4 7,4 8,4 9,4 10,4 10,5 10,6 9,6 8,6 7,6 6,6 6,7 6,8 6,9 6,10 5,10 4,10 4,9 4,8 4,7 4,6 3,6 2,6 1,6 0,6 0,5".split(" ").map(s=>s.split(",").map(Number));
const LANE=[[[1,5],[2,5],[3,5],[4,5]],[[5,1],[5,2],[5,3],[5,4]],[[9,5],[8,5],[7,5],[6,5]],[[5,9],[5,8],[5,7],[5,6]]];
const BASE=[[0,0],[9,0],[9,9],[0,9]].map(([x,y])=>[[x,y],[x+1,y],[x,y+1],[x+1,y+1]]);
const START=[0,10,20,30];

/* --- board drawing --- */
function circle(x,y,r,fill,stroke,w){return'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="'+w+'"/>'}
function boardSvg(){
  let s='<svg viewBox="-.25 -.25 11.5 11.5" id="lsvg"><defs><linearGradient id="lwood" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fbe8c4"/><stop offset="1" stop-color="#e7c690"/></linearGradient>'+
  COL.map((c,i)=>'<radialGradient id="lg'+i+'" cx=".35" cy=".28" r=".8"><stop offset="0" stop-color="#fff" stop-opacity=".9"/><stop offset=".3" stop-color="'+c+'"/><stop offset="1" stop-color="'+DARK[i]+'"/></radialGradient>').join("")+
  '</defs><rect x="-.2" y="-.2" width="11.4" height="11.4" rx=".6" fill="url(#lwood)" stroke="#8a5a2b" stroke-width=".14"/>';
  BASE.forEach((b,i)=>{const x=b[0][0],y=b[0][1];s+='<rect x="'+(x+.04)+'" y="'+(y+.04)+'" width="1.92" height="1.92" rx=".4" fill="'+COL[i]+'" opacity=".25"/>';b.forEach(([a,c])=>s+=circle(a+.5,c+.5,.36,"#fff8ea",COL[i],.1))});
  s+='<polyline points="'+TRACK.concat([TRACK[0]]).map(([x,y])=>(x+.5)+","+(y+.5)).join(" ")+'" fill="none" stroke="#9a6b38" stroke-width=".07"/>';
  TRACK.forEach(([x,y],k)=>{const p=START.indexOf(k);s+=circle(x+.5,y+.5,.41,p<0?"#fffdf7":COL[p],"#7a4e22",.06);
    if(p>=0){const d=[0,90,180,270][p];s+='<path d="M-.17-.2L.22 0L-.17.2Z" fill="#fff" transform="translate('+(x+.5)+' '+(y+.5)+') rotate('+d+')"/>'}});
  LANE.forEach((l,i)=>l.forEach(([x,y])=>s+=circle(x+.5,y+.5,.38,COL[i],"#fff",.08)));
  s+='<g transform="translate(5.5 5.5)">'+["-.5-.5L0 0L-.5.5","-.5-.5L0 0L.5-.5",".5-.5L0 0L.5.5","-.5.5L0 0L.5.5"].map((d,i)=>'<path d="M'+d+'Z" fill="'+COL[i]+'"/>').join("")+circle(0,0,.16,"#fff","#7a4e22",.05)+"</g><g id=\"ltks\"></g></svg>";
  return s;
}
const NS="http://www.w3.org/2000/svg";
$("lboard").innerHTML=boardSvg();
const tokens=[0,1,2,3].map(p=>[0,1,2,3].map(i=>{const g=document.createElementNS(NS,"g");g.setAttribute("class","ltk");
  g.innerHTML='<circle r=".62" fill="transparent"/><circle class="halo" r=".49" fill="none" stroke="#111" stroke-width=".09"/><ellipse cy=".27" rx=".31" ry=".11" fill="#000" opacity=".28"/><g class="body"><path d="M-.29.25Q-.28.12-.13-.04L.13-.04Q.28.12.29.25Q0 .38-.29.25Z" fill="url(#lg'+p+')" stroke="#fff" stroke-width=".045"/><circle cy="-.17" r=".22" fill="url(#lg'+p+')" stroke="#fff" stroke-width=".045"/></g>';
  g.addEventListener("click",()=>choose(p,i));$("ltks").appendChild(g);return g}));

/* --- rules (pure functions, easy to test) --- */
const absPos=(p,v)=>(START[p]+v)%40;
function target(pos,p,i,n){const v=pos[p][i],to=v<0?(n===6?0:null):v+n;if(to===null||to>43||pos[p].some((o,j)=>j!==i&&o===to))return null;return to}
const moves=(pos,p,n)=>[0,1,2,3].filter(i=>target(pos,p,i,n)!==null);
function stuck(pos,p){const lane=pos[p].filter(v=>v>=40).sort((a,b)=>b-a);return pos[p].every(v=>v<0||v>=40)&&lane.every((v,k)=>v===43-k)}
function victim(pos,p,to){if(to>39)return null;const a=absPos(p,to);for(let q=0;q<4;q++)if(q!==p)for(let j=0;j<4;j++)if(pos[q][j]>=0&&pos[q][j]<40&&absPos(q,pos[q][j])===a)return[q,j];return null}
function threat(pos,p,v){if(v<0||v>39)return 0;const a=absPos(p,v);let n=0;
  for(let q=0;q<4;q++)if(q!==p&&S.seats[q]!=="off")pos[q].forEach(o=>{if(o>=0&&o<40){const d=(a-absPos(q,o)+40)%40;if(d>=1&&d<=6&&o+d<=39)n++}else if(o<0&&a===START[q])n++});return n}
function best(pos,p,n){let pick=null,top=-1e9;moves(pos,p,n).forEach(i=>{const v=pos[p][i],to=target(pos,p,i,n);let s=to*.5;
  if(to>=40&&v<40)s+=60;if(victim(pos,p,to))s+=80;if(v<0)s+=45;s+=threat(pos,p,v)*25-threat(pos,p,to)*30;s+=Math.random()*4;if(s>top){top=s;pick=i}});return pick}

/* --- game state --- */
let S=null,timers=[],isOpen=false,panel="",speed=1,faces=0;
const wait=(f,ms)=>timers.push(setTimeout(f,ms*speed));
const clearT=()=>{timers.forEach(clearTimeout);timers=[]};
const save=()=>store("ludo1",S&&!S.over?JSON.stringify({seats:S.seats,pos:S.pos,turn:S.turn,tries:S.tries,die:S.die,phase:S.phase==="pick"?"pick":"roll"}):"");
function loadSaved(){try{const d=JSON.parse(load("ludo1"));if(d&&Array.isArray(d.pos)&&d.pos.length===4)return Object.assign(d,{over:false,msg:["roll"]})}catch(e){}return null}
let prefs=(load("lseats")||"human,off,cpu,off").split(",");
const say=(k,o)=>{S.msg=[k,o];paintBar()};
function msgText(){const[k,o]=S.msg;let t=tr(k)||"";if(o)for(const x in o)t=t.replace("{"+x+"}",fa(o[x]));return t}
function paintBar(){if(!S)return;const p=S.turn;$("lbar").style.setProperty("--pc",COL[p]);
  $("lwho").textContent=tr("turn").replace("{c}",tr("names")[p]).replace("{w}",S.seats[p]==="cpu"?tr("cpu"):tr("you"));
  $("lmsg").textContent=msgText();$("ldice").disabled=!(S.phase==="roll"&&S.seats[p]==="human"&&!S.over&&!panel)}
function xy(p,i,v){const c=v<0?BASE[p][i]:v<40?TRACK[absPos(p,v)]:LANE[p][v-40];return[c[0]+.5,c[1]+.5]}
const put=(p,i,v)=>{const[x,y]=xy(p,i,v);tokens[p][i].style.transform="translate("+x+"px,"+y+"px)"};
function paintAll(){for(let p=0;p<4;p++)for(let i=0;i<4;i++){tokens[p][i].style.display=S&&S.seats[p]!=="off"?"":"none";tokens[p][i].classList.remove("can");if(S)put(p,i,S.pos[p][i])}}
const ROT={1:[0,0],2:[0,-90],3:[-90,0],4:[90,0],5:[0,90],6:[0,180]},DOTS={1:[5],2:[1,9],3:[1,5,9],4:[1,3,7,9],5:[1,3,5,7,9],6:[1,3,4,6,7,9]};
const FACE={1:"translateZ(24px)",2:"rotateY(90deg) translateZ(24px)",3:"rotateX(90deg) translateZ(24px)",4:"rotateX(-90deg) translateZ(24px)",5:"rotateY(-90deg) translateZ(24px)",6:"rotateY(180deg) translateZ(24px)"};
$("lcube").innerHTML=[1,2,3,4,5,6].map(n=>'<span class="face" style="transform:'+FACE[n]+'">'+DOTS[n].map(d=>'<i style="grid-area:'+Math.ceil(d/3)+"/"+((d-1)%3+1)+'"></i>').join("")+"</span>").join("");
function showDie(n,spin){if(spin)faces++;$("lcube").style.transform="translateZ(-24px) rotateX("+(ROT[n][0]+faces*720)+"deg) rotateY("+(ROT[n][1]+faces*360)+"deg)"}

function begin(){ // start of a turn (or a resumed one)
  if(!S||S.over||!isOpen||panel)return;clearT();
  if(S.phase==="pick")return offer();
  S.phase="roll";paintBar();if(S.seats[S.turn]==="cpu")wait(roll,650);
}
function roll(){
  if(!S||S.phase!=="roll"||panel)return;S.phase="rolling";GA.sfx("dice");S.die=1+Math.random()*6|0;showDie(S.die,true);say("rolling");wait(rolled,650)}
function rolled(){
  const p=S.turn,n=S.die,m=moves(S.pos,p,n);if(n===6)GA.sfx("six");
  if(m.length){S.phase="pick";save();return offer()}
  S.phase="busy";
  if(n===6){say("again",{n});return wait(()=>{S.phase="roll";S.msg=["roll"];save();begin()},800)}
  // record the outcome right away, so opening the menu can't be used to roll again
  if(stuck(S.pos,p)&&S.tries<2){S.tries++;S.phase="roll";save();S.phase="busy";say("tries",{n,t:3-S.tries});return wait(()=>{S.phase="roll";begin()},800)}
  const t=S.turn,tries=S.tries;advance();S.phase="roll";save();S.turn=t;S.tries=tries;S.phase="busy";
  say("none",{n});wait(next,1000)}
function offer(){
  const p=S.turn,m=moves(S.pos,p,S.die);showDie(S.die);say(S.seats[p]==="cpu"?"got":"pick",{n:S.die});
  if(S.seats[p]==="cpu")return wait(()=>choose(p,best(S.pos,p,S.die),true),600);
  const same=m.every(i=>S.pos[p][i]===S.pos[p][m[0]]); // only one real choice: pieces waiting at home
  if(m.length===1||same)return wait(()=>choose(p,m[0],true),450);
  m.forEach(i=>{tokens[p][i].classList.add("can");$("ltks").appendChild(tokens[p][i])})}
function choose(p,i,auto){
  if(!S||S.phase!=="pick"||p!==S.turn||panel||(!auto&&S.seats[p]!=="human"))return;
  const from=S.pos[p][i],to=target(S.pos,p,i,S.die);if(to===null)return;
  clearT();S.phase="busy";tokens[p].forEach(t=>t.classList.remove("can"));$("ltks").appendChild(tokens[p][i]);
  // apply the whole move at once so leaving mid-animation never corrupts the saved game
  const hit=victim(S.pos,p,to);S.pos[p][i]=to;if(hit)S.pos[hit[0]][hit[1]]=-1;
  const won=S.pos[p].every(v=>v>=40),six=S.die===6;
  if(won){S.over=true;save()}else{const t=S.turn,tries=S.tries;if(six)S.tries=0;else advance();S.phase="roll";save();S.turn=t;S.tries=tries;S.phase="busy"}
  const path=[];if(from<0)path.push(0);else for(let v=from+1;v<=to;v++)path.push(v);
  const step=k=>{if(k<path.length){put(p,i,path[k]);GA.sfx("move");return wait(()=>step(k+1),170)}
    if(hit){put(hit[0],hit[1],-1);say("cap");GA.sfx("capture")}else if(to>=40&&from<40)GA.sfx("home");
    if(won){GA.sfx("win");say("win",{c:tr("names")[p]});S.winner=p;return wait(()=>openPanel("win"),500)}
    if(six){S.tries=0;S.phase="roll";if(!hit)say("six");return wait(begin,hit?700:350)}
    wait(next,hit?800:300)};
  step(0)}
function advance(){do S.turn=(S.turn+1)%4;while(S.seats[S.turn]==="off");S.tries=0}
function next(){advance();S.phase="roll";S.msg=["roll"];save();begin()}
function newGame(seats){clearT();S={seats:seats.slice(),pos:[0,1,2,3].map(()=>[-1,-1,-1,-1]),turn:seats.findIndex(s=>s!=="off"),tries:0,die:1,phase:"roll",over:false,msg:["roll"]};save();closePanel();paintAll();showDie(1);begin()}
// stop timers; a move in progress is already saved, so reload it cleanly
function halt(){clearT();if(S&&!S.over&&S.phase!=="pick"){const d=loadSaved();if(d)S=d}if(S)paintAll()}

/* --- menus --- */
const btn=(id,t,primary)=>'<button class="btn'+(primary?" primary":"")+'" id="'+id+'">'+t+"</button>";
function openPanel(name){
  panel=name;const o=$("lov");o.hidden=false;let h="";
  if(name==="setup")h="<h3>"+T[lang].gm6+"</h3>"+[0,1,2,3].map(p=>'<label class="lseat"><i style="background:'+COL[p]+'"></i><span>'+tr("names")[p]+'</span><select data-p="'+p+'">'+[["human","you"],["cpu","cpu"],["off","off"]].map(([v,k])=>'<option value="'+v+'"'+(prefs[p]===v?" selected":"")+">"+tr(k)+"</option>").join("")+"</select></label>").join("")+'<p class="ier" id="lerr"></p>'+btn("p-start",tr("start"),true)+(S&&!S.over?btn("p-cont",tr("cont")):"")+btn("p-rules",tr("rules"))+btn("p-exit",tr("exit"));
  if(name==="menu")h="<h3>"+tr("menu")+"</h3>"+btn("p-cont",tr("cont"),true)+btn("p-restart",tr("restart"))+btn("p-setup",tr("setup"))+btn("p-rules",tr("rules"))+btn("p-exit",tr("exit"));
  if(name==="rules")h="<h3>"+tr("rules")+'</h3><ul class="rl">'+tr("r").map(x=>"<li>"+x+"</li>").join("")+"</ul>"+btn("p-back",tr("back"),true);
  if(name==="win")h='<div style="font-size:4rem;line-height:1.2">🏆</div><h3 style="color:'+COL[S.winner]+'">'+tr("win").replace("{c}",tr("names")[S.winner])+"</h3>"+btn("p-restart",tr("restart"),true)+btn("p-setup",tr("setup"))+btn("p-exit",tr("exit"));
  o.innerHTML='<div class="gpanel">'+h+"</div>";paintBar();
  const on=(id,f)=>{const e=$(id);if(e)e.onclick=f};
  o.querySelectorAll("select").forEach(x=>x.onchange=()=>{prefs[+x.dataset.p]=x.value;store("lseats",prefs.join(","))});
  on("p-start",()=>{if(prefs.filter(s=>s!=="off").length<2){$("lerr").textContent=tr("need");return}newGame(prefs)});
  on("p-cont",()=>{closePanel();begin()});
  on("p-restart",()=>newGame(S.seats));
  on("p-setup",()=>openPanel("setup"));
  on("p-rules",()=>{const from=name;openPanel("rules");$("p-back").onclick=()=>openPanel(from)});
  on("p-exit",()=>window.leaveGame());
}
function closePanel(){panel="";$("lov").hidden=true;paintBar()}
$("ldice").onclick=()=>{if(S&&S.seats[S.turn]==="human")roll()};
$("lmenu").onclick=()=>{if(panel)return;halt();openPanel(S&&!S.over?"menu":"setup")};
$("lrestart").onclick=()=>{if(S)newGame(S.seats)};
window.ludoGame={
  open(){isOpen=true;GA.play("ludo");if(!S||S.over){S=loadSaved()}paintAll();openPanel("setup")},
  close(){if(!isOpen)return;halt();GA.stop();isOpen=false;panel=""},
  relang(){if(isOpen){paintBar();if(panel)openPanel(panel)}}};
window.__ludo={state:()=>S,moves,target,stuck,victim,speed:v=>speed=v,newGame};
})();
// ===== Spaceship Fight =====
(function(){
Object.assign(T.en,{sh_fire:"SHOOT"});Object.assign(T.fa,{sh_fire:"شلیک"});
const L={en:{play:"New game",cont:"Start at level {n}",how:"How to play",resume:"Resume",restart:"Restart level",main:"Main menu",exit:"Back to site",back:"Back",paused:"Paused",over:"Game over",again:"Try this level again",best:"Best score: {n}",score:"Score: {n}",wave:"Wave {w}/10",lw:"Level {l} · Wave {w}/10",boss:"BOSS!",level:"Level {l}",clear:"Level {l} complete!",next:"Next level",bonus:"Hull repaired and one extra life.",soundOn:"Sound: on",soundOff:"Sound: off",
zones:["Blue Nebula","Crimson Belt","Violet Storm","Emerald Deep"],h:["Move with the arrow buttons. Hold SHOOT to keep firing.","On a keyboard: arrows or WASD to move, Space to shoot, P to pause.","Collect orbs: W upgrades your weapon, S gives a shield, + repairs your hull.","Each level has 10 waves. Wave 10 is a boss.","New levels bring new enemies, new places and tougher fights."]},
fa:{play:"بازی جدید",cont:"شروع از مرحله {n}",how:"راهنما",resume:"ادامه",restart:"شروع دوباره‌ی مرحله",main:"منوی اصلی",exit:"برگشت به سایت",back:"برگشت",paused:"توقف",over:"بازی تموم شد",again:"دوباره همین مرحله",best:"رکورد: {n}",score:"امتیاز: {n}",wave:"موج {w} از ۱۰",lw:"مرحله {l} · موج {w}/۱۰",boss:"غول آخر!",level:"مرحله {l}",clear:"مرحله {l} تموم شد!",next:"مرحله بعد",bonus:"بدنه تعمیر شد و یه جون اضافه گرفتی.",soundOn:"صدا: روشن",soundOff:"صدا: خاموش",
zones:["سحابی آبی","کمربند سرخ","طوفان بنفش","ژرفای سبز"],h:["با دکمه‌های جهت حرکت کن. دکمه‌ی شلیک رو نگه دار تا پشت سر هم شلیک بشه.","با کیبورد: جهت‌ها یا WASD برای حرکت، Space برای شلیک، P برای توقف.","گوی‌ها رو بگیر: W سلاح رو قوی‌تر می‌کنه، S سپر می‌ده، + بدنه رو تعمیر می‌کنه.","هر مرحله ۱۰ موج داره. موج دهم غول آخره.","تو مرحله‌های جدید دشمن‌ها و فضا عوض می‌شن و سخت‌تر می‌شه."]}};
const $=id=>document.getElementById(id),tr=k=>L[lang][k],loc=n=>lang==="fa"?String(n).replace(/\d/g,d=>"۰۱۲۳۴۵۶۷۸۹"[d]):String(n);
const cv=$("scan"),ctx=cv.getContext("2d"),view=$("sview"),W=360;let H=600,scale=1;
const rnd=(a,b)=>a+Math.random()*(b-a),clamp=(v,a,b)=>v<a?a:v>b?b:v,TAU=Math.PI*2;
const calm=matchMedia("(prefers-reduced-motion: reduce)").matches;
const ZONES=[{bg:["#050818","#0c1b46"],neb:["#2563eb","#06b6d4"],planet:["#7dd3fc","#1e3a8a"]},{bg:["#12040a","#3b0b14"],neb:["#dc2626","#f97316"],planet:["#fdba74","#7f1d1d"]},{bg:["#0b0418","#25104a"],neb:["#9333ea","#db2777"],planet:["#e9d5ff","#581c87"]},{bg:["#02100d","#063a2e"],neb:["#10b981","#84cc16"],planet:["#a7f3d0","#065f46"]}];
const zone=l=>(l-1)%ZONES.length;

/* --- sprites are drawn once, then copied each frame (keeps it smooth) --- */
function sprite(w,h,draw){const c=document.createElement("canvas");c.width=w*3;c.height=h*3;const g=c.getContext("2d");g.scale(3,3);g.translate(w/2,h/2);draw(g);return{c,w,h}}
const blit=(s,x,y,a,k)=>{k=k||1;if(a){ctx.save();ctx.translate(x,y);ctx.rotate(a);ctx.drawImage(s.c,-s.w*k/2,-s.h*k/2,s.w*k,s.h*k);ctx.restore()}else ctx.drawImage(s.c,x-s.w*k/2,y-s.h*k/2,s.w*k,s.h*k)};
function poly(g,pts,fill,stroke,glow){g.beginPath();pts.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath();if(glow){g.shadowColor=glow;g.shadowBlur=18}g.fillStyle=fill;g.fill();g.shadowBlur=0;if(stroke){g.strokeStyle=stroke;g.lineWidth=1.4;g.stroke()}}
const grad=(g,y0,y1,a,b)=>{const q=g.createLinearGradient(0,y0,0,y1);q.addColorStop(0,a);q.addColorStop(1,b);return q};
const mirror=p=>p.concat(p.slice().reverse().map(([x,y])=>[-x,y]));
function orbDot(g,x,y,r,c){const q=g.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,"#fff");q.addColorStop(.45,c);q.addColorStop(1,"rgba(0,0,0,0)");g.fillStyle=q;g.beginPath();g.arc(x,y,r,0,TAU);g.fill()}
const SP={
player:sprite(60,64,g=>{poly(g,mirror([[0,-28],[6,-12],[9,4],[26,16],[26,22],[10,17],[7,24]]),grad(g,-28,24,"#f0f9ff","#3b82f6"),"#bae6fd","#22d3ee");poly(g,[[0,-15],[4.5,0],[0,6],[-4.5,0]],"#0e7490","#a5f3fc");[-22,22].forEach(x=>{g.fillStyle="#fb7185";g.fillRect(x-1.5,10,3,11)})}),
drone:sprite(48,48,g=>{poly(g,mirror([[0,16],[8,2],[18,-6],[14,-14],[5,-9],[0,-14]]),grad(g,-14,16,"#7c2d12","#fb923c"),"#fed7aa","#f97316");orbDot(g,0,-1,6,"#fde047")}),
zig:sprite(48,48,g=>{poly(g,mirror([[0,18],[6,0],[20,-14],[6,-8],[0,-16]]),grad(g,-16,18,"#064e3b","#34d399"),"#a7f3d0","#10b981");orbDot(g,0,-2,5,"#a7f3d0")}),
shooter:sprite(56,56,g=>{poly(g,mirror([[0,20],[7,10],[7,18],[13,18],[15,2],[22,-4],[16,-16],[0,-10]]),grad(g,-16,20,"#4c1d95","#c084fc"),"#e9d5ff","#a855f7");orbDot(g,0,0,8,"#f0abfc")}),
rush:sprite(40,52,g=>{poly(g,mirror([[0,23],[7,-2],[13,-18],[4,-12],[0,-22]]),grad(g,-22,23,"#7f1d1d","#f87171"),"#fecaca","#ef4444");orbDot(g,0,2,5,"#fef08a")}),
tank:sprite(76,72,g=>{poly(g,mirror([[0,28],[18,20],[30,2],[28,-18],[14,-26],[0,-20]]),grad(g,-26,28,"#334155","#94a3b8"),"#e2e8f0","#64748b");[-19,19].forEach(x=>{g.fillStyle="#1e293b";g.fillRect(x-4,4,8,22)});orbDot(g,0,0,12,"#fb7185")}),
spinner:sprite(60,60,g=>{const p=[];for(let i=0;i<16;i++){const r=i%2?10:24,a=i*TAU/16;p.push([Math.cos(a)*r,Math.sin(a)*r])}poly(g,p,"#831843","#fbcfe8","#ec4899");orbDot(g,0,0,10,"#f9a8d4")}),
mine:sprite(44,44,g=>{for(let i=0;i<8;i++){g.save();g.rotate(i*TAU/8);poly(g,[[-3,-9],[0,-18],[3,-9]],"#facc15");g.restore()}g.beginPath();g.arc(0,0,11,0,TAU);g.fillStyle="#3f3f46";g.fill();orbDot(g,0,0,7,"#ef4444")}),
rock:sprite(64,64,g=>{const p=[];for(let i=0;i<11;i++){const a=i*TAU/11,r=24+((i*37)%9)-4;p.push([Math.cos(a)*r,Math.sin(a)*r])}poly(g,p,grad(g,-26,26,"#a8a29e","#44403c"),"#d6d3d1");[[-8,-6,6],[9,5,4],[-2,12,3],[10,-11,3]].forEach(([x,y,r])=>{g.beginPath();g.arc(x,y,r,0,TAU);g.fillStyle="#57534e";g.fill()})}),
shot:sprite(12,26,g=>{g.shadowColor="#22d3ee";g.shadowBlur=14;g.fillStyle="#cffafe";g.fillRect(-2,-9,4,18)}),
ebolt:sprite(22,22,g=>orbDot(g,0,0,10,"#f43f5e")),
eorb:sprite(22,22,g=>orbDot(g,0,0,10,"#d946ef"))};
const BOSSES=[["#1d4ed8","#7dd3fc"],["#991b1b","#fdba74"],["#6b21a8","#f0abfc"],["#065f46","#6ee7b7"]].map(([a,b],k)=>sprite(176,132,g=>{
  const shape=[mirror([[0,50],[18,34],[34,44],[40,18],[76,24],[66,-14],[34,-22],[22,-48],[0,-34]]),mirror([[0,52],[14,16],[48,40],[44,6],[78,-30],[36,-24],[20,-46],[0,-26]]),mirror([[0,46],[30,36],[56,48],[74,8],[50,0],[68,-32],[24,-30],[0,-50]]),mirror([[0,54],[22,28],[62,30],[78,-4],[46,-10],[54,-42],[14,-34],[0,-46]])][k];
  poly(g,shape,grad(g,-50,52,a,"#0f172a"),b,b);poly(g,shape.map(([x,y])=>[x*.55,y*.55]),a,b);orbDot(g,0,0,18,b);[-42,42].forEach(x=>orbDot(g,x,10,8,"#fb7185"))}));
const POW={W:"#f59e0b",S:"#38bdf8","+":"#22c55e"};
Object.keys(POW).forEach(k=>SP["p"+k]=sprite(40,40,g=>{g.shadowColor=POW[k];g.shadowBlur=14;g.beginPath();g.arc(0,0,13,0,TAU);g.fillStyle="#0b1020";g.fill();g.lineWidth=3;g.strokeStyle=POW[k];g.stroke();g.shadowBlur=0;g.fillStyle="#fff";g.font="800 16px sans-serif";g.textAlign="center";g.textBaseline="middle";g.fillText(k,0,1)}));

/* --- environment --- */
let back=null,backZ=-1,nebula=null,stars=[],decor=[],flash=0,envT=0;
function buildEnv(z){backZ=z;const Z=ZONES[z];
  back=document.createElement("canvas");back.width=2;back.height=256;let g=back.getContext("2d");const q=g.createLinearGradient(0,0,0,256);q.addColorStop(0,Z.bg[0]);q.addColorStop(1,Z.bg[1]);g.fillStyle=q;g.fillRect(0,0,2,256);
  // a tall, seamlessly repeating cloud layer
  nebula=document.createElement("canvas");nebula.width=360;nebula.height=900;g=nebula.getContext("2d");
  for(let i=0;i<14;i++){const x=rnd(0,360),y=rnd(0,900),r=rnd(70,170);[-900,0,900].forEach(o=>{const n=g.createRadialGradient(x,y+o,0,x,y+o,r);n.addColorStop(0,Z.neb[i%2]+"40");n.addColorStop(1,Z.neb[i%2]+"00");g.fillStyle=n;g.fillRect(x-r,y+o-r,r*2,r*2)})}
  decor=[planet(z,rnd(40,320),rnd(60,220),rnd(34,62))]}
function planet(z,x,y,r){const Z=ZONES[z],ring=Math.random()<.5;return{x,y,v:rnd(5,11),r,s:sprite(r*4,r*3,g=>{const q=g.createRadialGradient(-r*.4,-r*.4,r*.1,0,0,r);q.addColorStop(0,Z.planet[0]);q.addColorStop(1,Z.planet[1]);g.globalAlpha=.8;g.fillStyle=q;g.beginPath();g.arc(0,0,r,0,TAU);g.fill();
  g.globalAlpha=.18;g.fillStyle="#000";for(let i=-2;i<3;i++){g.beginPath();g.ellipse(0,i*r*.3,Math.sqrt(1-(i*.3)**2)*r*.96,r*.06,0,0,TAU);g.fill()}
  if(ring){g.globalAlpha=.55;g.strokeStyle=Z.planet[0];g.lineWidth=r*.09;g.beginPath();g.ellipse(0,0,r*1.6,r*.4,-.35,-.25,Math.PI+.25);g.stroke()}})}}
for(let i=0;i<90;i++){const d=i%3;stars.push({x:rnd(0,W),y:rnd(0,720),v:[18,44,95][d],r:[.8,1.3,2][d],a:[.4,.65,.95][d]})}
function updateEnv(dt){envT+=dt;const boost=state==="play"?1+wave*.04:.5;
  stars.forEach(s=>{s.y+=s.v*boost*dt;if(s.y>H){s.y=-4;s.x=rnd(0,W)}});
  decor.forEach(d=>d.y+=d.v*dt*(d.streak?30:1));
  decor=decor.filter(d=>d.y<H+d.r*2);
  if(!decor.some(d=>!d.streak))decor.push(planet(backZ,rnd(20,340),-130,rnd(22,64)));
  if(Math.random()<dt*.25)decor.push({streak:true,x:rnd(0,W),y:-30,v:rnd(10,18),r:30});
  if(backZ===2&&!calm&&Math.random()<dt*.12)flash=.18;flash=Math.max(0,flash-dt)}
function drawEnv(){ctx.drawImage(back,0,0,W,H);
  const off=(envT*16)%900;for(let y=off-900;y<H;y+=900)ctx.drawImage(nebula,0,y);
  decor.forEach(d=>{if(d.streak){ctx.strokeStyle="rgba(255,255,255,.35)";ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(d.x,d.y);ctx.lineTo(d.x+14,d.y-44);ctx.stroke()}else blit(d.s,d.x,d.y)});
  ctx.fillStyle="#fff";stars.forEach(s=>{ctx.globalAlpha=s.a;ctx.fillRect(s.x,s.y,s.r,s.r*(s.v>60?3:1))});ctx.globalAlpha=1;
  if(flash>0){ctx.fillStyle="rgba(216,180,254,"+flash*.6+")";ctx.fillRect(0,0,W,H)}}

/* --- sound (made in the browser, no files) --- */
let mute=false;const beep=(f,to,dur,type,vol)=>GA.blip(f,to,dur,type,vol);
const SFX={shot:()=>beep(760,300,.07,"square",.018),boom:()=>beep(170,40,.25,"sawtooth",.06),hurt:()=>beep(220,60,.3,"square",.07),power:()=>beep(440,1200,.22,"triangle",.07),wave:()=>beep(330,660,.3,"triangle",.06)};

/* --- game --- */
const KINDS={drone:{hp:2,r:15,v:75,pts:100},zig:{hp:2,r:15,v:85,pts:130},shooter:{hp:5,r:19,v:60,pts:220},rush:{hp:2,r:14,v:95,pts:180},tank:{hp:16,r:30,v:34,pts:450},spinner:{hp:9,r:22,v:45,pts:350},mine:{hp:3,r:15,v:55,pts:150},rock:{hp:4,r:24,v:70,pts:80}};
// which enemies each zone uses, in the order they appear as waves go up
const ROSTER=[["drone","rock","zig","shooter","rush","tank"],["rush","drone","tank","rock","spinner","shooter"],["zig","mine","spinner","shooter","rush","tank"],["mine","zig","rush","spinner","tank","shooter"]];
let state="menu",panel="main",level=1,wave=1,score=0,lives=3,startScore=0;
let P,enemies=[],shots=[],eshots=[],parts=[],drops=[],queue=[],spawnT=0,banner={t:0,a:"",b:""},between=0,shake=0,boss=null;
let best=+load("sbest2")||0,reached=Math.max(1,+load("slevel")||1);
const input={up:false,down:false,left:false,right:false,fire:false};
const power=()=>1+(level-1)*.28+(wave-1)*.07;           // enemy toughness
const speed=()=>1+(wave-1)*.035+Math.min(5,level-1)*.06; // enemy speed
const rate=()=>1+(wave-1)*.09+(level-1)*.12;             // enemy fire rate
const newPlayer=()=>({x:W/2,y:H-60,hp:100,gun:1,cool:0,inv:1.5,shield:0});
function resetField(){enemies=[];shots=[];eshots=[];parts=[];drops=[];queue=[];boss=null;between=0;shake=0}
function startLevel(l,keepScore){level=l;if(!keepScore)score=0;startScore=score;lives=3;resetField();P=newPlayer();if(backZ!==zone(l))buildEnv(zone(l));closePanel();state="play";startWave(1)}
function buildWave(w){
  if(w===10)return[{boss:true,at:1.2}];
  const R=ROSTER[zone(level)],pool=R.slice(0,Math.min(R.length,1+Math.ceil(w*.6)+(level>1?1:0))),list=[];
  const count=Math.round(6+w*1.8+Math.min(8,level-1)*1.5),forms=["scatter","line","vee","column","sides"];
  let made=0,g=0;
  while(made<count){
    const form=forms[(w+g+level)%forms.length],n=Math.min(count-made,3+(w>4?1:0)+(w>7?1:0));
    // the newest enemy type is guaranteed in the first group
    let type=g===0?pool[pool.length-1]:pool[Math.random()*pool.length|0];
    const big=type==="tank"||type==="spinner",size=big?Math.min(n,1+(w>6?1:0)):n,x0=rnd(70,290);
    for(let i=0;i<size;i++){
      let x=rnd(30,330),y=-30,gap=.4;
      if(form==="line"){x=(i+1)*W/(size+1);gap=i?0:.4}
      if(form==="vee"){const k=Math.ceil(i/2)*(i%2?1:-1);x=clamp(W/2+k*48,24,336);y=-30-Math.abs(k)*28;gap=i?0:.4}
      if(form==="column"){x=x0;gap=.34}
      if(form==="sides"){x=i%2?336:24;gap=.28}
      list.push({type,x,y,at:i?gap:Math.max(.9,2.4-w*.14-level*.05)});made++}
    g++}
  return list}
function startWave(w){wave=w;queue=buildWave(w);spawnT=0;banner={t:2,a:w===10?tr("boss"):tr("wave").replace("{w}",loc(w)),b:w===1?tr("level").replace("{l}",loc(level))+" · "+tr("zones")[zone(level)]:""};if(w===1)banner.t=2.6;SFX.wave();hud()}
function spawn(s){
  if(s.boss){const hp=Math.round(150+(level-1)*75);boss={type:"boss",x:W/2,y:-80,hp,max:hp,r:54,t:0,cool:2,pat:0,pts:3000+level*500,flash:0,v:0};enemies.push(boss);return}
  const k=KINDS[s.type],hp=Math.max(1,Math.round(k.hp*power()));
  enemies.push({type:s.type,x:s.x,y:s.y,x0:s.x,hp,max:hp,r:k.r,v:k.v*speed(),pts:k.pts,t:rnd(0,6),cool:rnd(1,2.2),vx:s.type==="rock"?rnd(-30,30):0,flash:0,stop:rnd(70,H*.34),stay:9})}
const fire=(x,y,a,v,orb)=>{if(eshots.length<180)eshots.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,orb,r:5})};
const aim=e=>Math.atan2(P.y-e.y,P.x-e.x);
function burst(x,y,color,n){for(let i=0;i<n&&parts.length<240;i++){const a=rnd(0,TAU),v=rnd(30,190),t=rnd(.25,.7);parts.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,t,max:t,c:color,r:rnd(1.5,3.5)})}}
function hurt(d){if(P.inv>0||state!=="play")return;if(P.shield>0){P.inv=.4;return}
  P.hp-=d;P.inv=.9;shake=calm?0:.25;SFX.hurt();burst(P.x,P.y,"#7dd3fc",12);
  if(P.hp<=0){lives--;burst(P.x,P.y,"#fb923c",40);P.gun=Math.max(1,P.gun-1);if(lives<=0){P.hp=0;gameOver()}else{P.hp=100;P.inv=2.5;eshots=[]}}hud()}
function kill(e){e.dead=true;score+=e.pts;SFX.boom();burst(e.x,e.y,e.type==="rock"?"#d6d3d1":"#fb923c",e===boss?90:16);
  if(e.type==="rock"&&e.r>18)[-1,1].forEach(d=>enemies.push({type:"rock",small:true,x:e.x+d*10,y:e.y,hp:Math.ceil(e.max/3),max:Math.ceil(e.max/3),r:13,v:e.v*1.15,vx:d*55,pts:40,t:0,flash:0}));
  if(e.type==="mine")for(let i=0;i<6;i++)fire(e.x,e.y,i*TAU/6+.3,115,true);
  if(e===boss){boss=null;eshots=[];drops.push({x:e.x,y:e.y,k:"+"})}
  else if(!e.small&&(Math.random()<.11||e.type==="tank"))drops.push({x:e.x,y:e.y,k:["W","S","+"][Math.random()*3|0]});
  hud()}
function updateBoss(e,dt){
  if(e.y<110){e.y+=60*dt;return}
  const enraged=e.hp<e.max*.45,z=zone(level);e.x=W/2+Math.sin(e.t*(.6+(enraged?.35:0)))*112;e.cool-=dt;
  if(e.cool>0)return;e.pat++;
  const kind=(z+e.pat)%3,v=125+Math.min(60,level*8);
  if(kind===0){const n=5+Math.min(4,level-1)+(enraged?2:0),a=aim(e);for(let i=0;i<n;i++)fire(e.x,e.y+30,a+(i-(n-1)/2)*.2,v)}
  else if(kind===1){const n=14+Math.min(8,level*2);for(let i=0;i<n;i++)fire(e.x,e.y,i*TAU/n+e.pat*.21,v*.75,true)}
  else{[-42,42].forEach(dx=>{for(let i=-1;i<2;i++)fire(e.x+dx,e.y+20,Math.PI/2+i*.17,v*1.1)})
    ;if(level>1&&enemies.length<5)[-1,1].forEach(d=>spawn({type:ROSTER[z][0],x:W/2+d*130,y:-20}))}
  e.cool=Math.max(.75,(enraged?1.25:1.75)-level*.08)}
function update(dt){
  // player
  let dx=(input.right?1:0)-(input.left?1:0),dy=(input.down?1:0)-(input.up?1:0);const d=Math.hypot(dx,dy)||1;
  P.x=clamp(P.x+dx/d*235*dt,22,W-22);P.y=clamp(P.y+dy/d*235*dt,60,H-30);P.lean=(P.lean||0)+(dx*.18-(P.lean||0))*Math.min(1,dt*12);
  P.cool-=dt;P.inv-=dt;P.shield=Math.max(0,P.shield-dt);
  if(input.fire&&P.cool<=0){P.cool=.17;const add=(ox,vx)=>shots.push({x:P.x+ox,y:P.y-24,vx,vy:-520});
    if(P.gun===1)add(0,0);else if(P.gun===2){add(-9,0);add(9,0)}else if(P.gun===3){add(0,0);add(-12,-80);add(12,80)}else{add(-7,0);add(7,0);add(-18,-100);add(18,100)}SFX.shot()}
  // waves
  if(queue.length){spawnT+=dt;while(queue.length&&spawnT>=queue[0].at){spawnT-=queue[0].at;spawn(queue.shift())}}
  else if(!enemies.length){between+=dt;if(between>1.4){between=0;if(wave<10){score+=wave*50;P.hp=Math.min(100,P.hp+10);startWave(wave+1)}else levelDone()}}
  // enemies
  for(const e of enemies){if(e.dead)continue;e.t+=dt;e.flash-=dt;
    if(e.type==="boss")updateBoss(e,dt);
    else if(e.type==="drone"){e.y+=e.v*dt;e.x+=Math.sin(e.t*2.2)*35*dt}
    else if(e.type==="zig"){e.y+=e.v*.8*dt;e.x=clamp(e.x0+Math.sin(e.t*3)*80,18,W-18)}
    else if(e.type==="rush"){if(e.y<P.y-70){const a=aim(e);e.vx+=Math.cos(a)*190*dt;e.vx=clamp(e.vx,-e.v,e.v)}e.x+=e.vx*dt;e.y+=e.v*(e.y>60?1.6:1)*dt}
    else if(e.type==="rock"){e.x+=e.vx*dt;e.y+=e.v*dt;if(e.x<14||e.x>W-14)e.vx*=-1}
    else if(e.type==="mine"){e.y+=e.v*dt;e.x+=clamp(P.x-e.x,-1,1)*18*dt}
    else{ // shooter, tank, spinner: fly in, hold position and attack, then leave
      if(e.y<e.stop||e.stay<=0)e.y+=e.v*(e.stay<=0?1.8:1)*dt;else{e.stay-=dt;e.x=clamp(e.x+Math.sin(e.t*1.3)*40*dt,24,W-24)}
      e.cool-=dt;if(e.cool<=0&&e.y>10&&e.y<H*.6){const v=Math.min(240,140*speed());
        if(e.type==="shooter"){fire(e.x,e.y+14,aim(e),v);e.cool=2.1/rate()+.35}
        else if(e.type==="tank"){for(let i=-2;i<3;i++)fire(e.x,e.y+22,Math.PI/2+i*.28,v*.8);e.cool=2.8/rate()+.5}
        else{for(let i=0;i<8;i++)fire(e.x,e.y,i*TAU/8+e.t,v*.7,true);e.cool=2.6/rate()+.5}}}
    if(e.y>H+70||e.x<-60||e.x>W+60)e.dead=true;
    else if(Math.hypot(e.x-P.x,e.y-P.y)<e.r+13){if(e.type==="boss")hurt(30);else if(P.inv<=0||P.shield>0){hurt(e.type==="tank"?40:24);kill(e)}}
    if(state!=="play")return}
  // bullets
  for(const s of shots){s.x+=s.vx*dt;s.y+=s.vy*dt;if(s.y<-20)s.dead=true;else for(const e of enemies)if(!e.dead&&e.y>-10&&Math.abs(s.x-e.x)<e.r+3&&Math.abs(s.y-e.y)<e.r+6){s.dead=true;e.hp--;e.flash=.07;burst(s.x,s.y,"#a5f3fc",2);if(e.hp<=0)kill(e);break}}
  for(const s of eshots){s.x+=s.vx*dt;s.y+=s.vy*dt;if(s.y>H+20||s.y<-30||s.x<-20||s.x>W+20)s.dead=true;else if(Math.hypot(s.x-P.x,s.y-P.y)<s.r+(P.shield>0?24:10)){s.dead=true;hurt(14);if(state!=="play")return}}
  for(const p of drops){p.y+=70*dt;if(p.y>H+20)p.dead=true;else if(Math.hypot(p.x-P.x,p.y-P.y)<30){p.dead=true;SFX.power();if(p.k==="W"){if(P.gun<4)P.gun++;else score+=500}if(p.k==="S")P.shield=7;if(p.k==="+")P.hp=Math.min(100,P.hp+35);hud()}}
  const alive=a=>a.filter(x=>!x.dead);enemies=alive(enemies);shots=alive(shots);eshots=alive(eshots);drops=alive(drops);
}
function updateFx(dt){banner.t-=dt;shake-=dt;for(const p of parts){p.x+=p.vx*dt;p.y+=p.vy*dt;p.t-=dt}parts=parts.filter(p=>p.t>0)}
function draw(){
  ctx.setTransform(scale,0,0,scale,0,0);
  if(shake>0)ctx.translate(rnd(-4,4),rnd(-4,4));
  drawEnv();
  if(state!=="menu"&&P){
    drops.forEach(p=>blit(SP["p"+p.k],p.x,p.y,0,1+Math.sin(envT*6)*.07));
    shots.forEach(s=>blit(SP.shot,s.x,s.y,s.vx/600));
    for(const e of enemies){const s=e.type==="boss"?BOSSES[zone(level)]:SP[e.type],spin=e.type==="rock"?e.t*1.3:e.type==="spinner"?e.t*2.4:e.type==="mine"?e.t:e.type==="rush"?-Math.atan2(e.vx,e.v*1.6):0;
      blit(s,e.x,e.y,spin,e.small?.55:1);
      if(e.flash>0){ctx.globalCompositeOperation="lighter";ctx.globalAlpha=.6;blit(s,e.x,e.y,spin,e.small?.55:1);ctx.globalAlpha=1;ctx.globalCompositeOperation="source-over"}
      if(e.type==="tank"&&e.hp<e.max){ctx.fillStyle="#0008";ctx.fillRect(e.x-22,e.y-38,44,4);ctx.fillStyle="#f87171";ctx.fillRect(e.x-22,e.y-38,44*e.hp/e.max,4)}}
    if(state!=="over"&&!(P.inv>0&&(envT*12&1))){
      ctx.globalCompositeOperation="lighter";const f=14+Math.random()*10+(input.up?8:0);[-8,8].forEach(o=>{ctx.fillStyle="#f97316";ctx.beginPath();ctx.moveTo(P.x+o-4,P.y+20);ctx.lineTo(P.x+o,P.y+20+f);ctx.lineTo(P.x+o+4,P.y+20);ctx.fill()});ctx.globalCompositeOperation="source-over";
      blit(SP.player,P.x,P.y,P.lean);
      if(P.shield>0&&(P.shield>2||(envT*8&1))){ctx.strokeStyle="#38bdf8";ctx.lineWidth=2.5;ctx.beginPath();ctx.arc(P.x,P.y,34+Math.sin(envT*8)*2,0,TAU);ctx.stroke();ctx.fillStyle="rgba(56,189,248,.13)";ctx.fill()}}
    eshots.forEach(s=>blit(s.orb?SP.eorb:SP.ebolt,s.x,s.y));
    ctx.globalCompositeOperation="lighter";parts.forEach(p=>{ctx.globalAlpha=p.t/p.max;ctx.fillStyle=p.c;ctx.fillRect(p.x-p.r/2,p.y-p.r/2,p.r,p.r)});ctx.globalAlpha=1;ctx.globalCompositeOperation="source-over";
    if(boss){ctx.fillStyle="#0009";ctx.fillRect(40,14,280,9);ctx.fillStyle=boss.hp<boss.max*.45?"#f43f5e":"#fbbf24";ctx.fillRect(40,14,280*Math.max(0,boss.hp)/boss.max,9)}
    if(banner.t>0&&state==="play"){ctx.globalAlpha=Math.min(1,banner.t*2);ctx.textAlign="center";ctx.fillStyle=wave===10?"#fb7185":"#fff";ctx.font="800 32px Vazirmatn,sans-serif";ctx.fillText(banner.a,W/2,H*.4);ctx.font="600 15px Vazirmatn,sans-serif";ctx.fillStyle="#a5f3fc";ctx.fillText(banner.b,W/2,H*.4+30);ctx.globalAlpha=1}}
}
function hud(){if(!P)return;$("shwave").textContent=tr("lw").replace("{l}",loc(level)).replace("{w}",loc(wave));const i=$("shhull");i.style.width=Math.max(0,P.hp)+"%";i.style.background=P.hp>50?"#22c55e":P.hp>25?"#f59e0b":"#ef4444";$("shlives").textContent="♥ "+loc(Math.max(0,lives))+" ·";$("shscore").textContent=loc(score)}

/* --- loop: runs only while this page is open and visible --- */
let raf=0,last=0,isOpen=false;
function frame(t){raf=requestAnimationFrame(frame);const dt=Math.min(.033,(t-last)/1000||0);last=t;
  if(state==="play"||state==="menu"){updateEnv(dt)}
  if(state==="play"){update(dt);updateFx(dt)}else if(state==="over"||state==="done")updateFx(dt);
  draw()}
const startLoop=()=>{if(!raf&&isOpen){last=performance.now();raf=requestAnimationFrame(frame)}};
const stopLoop=()=>{cancelAnimationFrame(raf);raf=0};
function resize(){if(!isOpen)return;const w=view.clientWidth,h=view.clientHeight;if(!w||!h)return;
  H=clamp(W*h/w,460,760);const k=Math.min(w/W,h/H),dpr=Math.min(2,devicePixelRatio||1);
  cv.style.width=W*k+"px";cv.style.height=H*k+"px";cv.width=Math.round(W*k*dpr);cv.height=Math.round(H*k*dpr);scale=cv.width/W;
  if(P){P.y=Math.min(P.y,H-30)}draw()}

/* --- menus --- */
const btn=(id,t,primary)=>'<button class="btn'+(primary?" primary":"")+'" id="'+id+'">'+t+"</button>";
function openPanel(name){
  panel=name;releaseAll();const o=$("sov");o.hidden=false;let h="";
  const snd="";
  if(name==="main")h="<h3>🚀 "+T[lang].gm7+"</h3><p>"+tr("best").replace("{n}",loc(best))+"</p>"+btn("s-play",tr("play"),true)+(reached>1?btn("s-cont",tr("cont").replace("{n}",loc(reached))):"")+btn("s-how",tr("how"))+snd+btn("s-exit",tr("exit"));
  if(name==="pause")h="<h3>"+tr("paused")+"</h3>"+btn("s-resume",tr("resume"),true)+btn("s-restart",tr("restart"))+btn("s-how",tr("how"))+snd+btn("s-main",tr("main"))+btn("s-exit",tr("exit"));
  if(name==="how")h="<h3>"+tr("how")+'</h3><ul class="rl">'+tr("h").map(x=>"<li>"+x+"</li>").join("")+"</ul>"+btn("s-back",tr("back"),true);
  if(name==="over")h="<h3>"+tr("over")+"</h3><p>"+tr("score").replace("{n}",loc(score))+" · "+tr("lw").replace("{l}",loc(level)).replace("{w}",loc(wave))+"</p><p>"+tr("best").replace("{n}",loc(best))+"</p>"+btn("s-restart",tr("again"),true)+btn("s-main",tr("main"))+btn("s-exit",tr("exit"));
  if(name==="done")h="<h3>🏆 "+tr("clear").replace("{l}",loc(level))+"</h3><p>"+tr("score").replace("{n}",loc(score))+"</p><p>"+tr("bonus")+"</p>"+btn("s-next",tr("next")+" · "+tr("zones")[zone(level+1)],true)+btn("s-main",tr("main"))+btn("s-exit",tr("exit"));
  o.innerHTML='<div class="gpanel">'+h+"</div>";
  const on=(id,f)=>{const e=$(id);if(e)e.onclick=f};
  on("s-play",()=>startLevel(1));on("s-cont",()=>startLevel(reached));
  on("s-resume",resume);on("s-restart",restart);
  on("s-how",()=>{const from=name;openPanel("how");$("s-back").onclick=()=>openPanel(from)});
  on("s-main",toMain);on("s-sound",()=>{toggleSound();openPanel(name)});
  on("s-next",()=>{const l=level+1,keep=lives,gun=P.gun;startLevel(l,true);lives=Math.min(5,keep+1);P.gun=gun;hud()});
  on("s-exit",()=>window.leaveGame())}
function closePanel(){panel="";$("sov").hidden=true;if(document.activeElement)document.activeElement.blur()}
function pause(){if(state!=="play")return;state="paused";openPanel("pause")}
function resume(){if(state==="paused"){state="play";closePanel()}}
function restart(){if(state==="menu")return;score=startScore;startLevel(level,true)}
function toMain(){state="menu";resetField();openPanel("main")}
function record(){if(score>best){best=score;store("sbest2",best)}}
function gameOver(){state="over";record();GA.sfx("lose");openPanel("over")}
function levelDone(){state="done";record();GA.sfx("win");if(level+1>reached){reached=level+1;store("slevel",reached)}openPanel("done")}
function toggleSound(){mute=!mute;store("smute",mute?"1":"0");paintSound()}
const paintSound=()=>$("ssound").innerHTML='<svg class="gi" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9z'+(mute?"M17 9l5 6M22 9l-5 6":"M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12")+'"/></svg>';

/* --- controls: several fingers at once; you can slide between arrows --- */
const pad=$("dpad"),fireB=$("sfire"),fingers=new Map(),keys=new Set(),fireF=new Set();
const KEY={ArrowUp:"up",ArrowDown:"down",ArrowLeft:"left",ArrowRight:"right",KeyW:"up",KeyS:"down",KeyA:"left",KeyD:"right",Space:"fire"};
function sync(){["up","down","left","right"].forEach(k=>{input[k]=keys.has(k)||[...fingers.values()].includes(k);pad.querySelector('[data-k="'+k+'"]').classList.toggle("on",input[k])});input.fire=keys.has("fire")||fireF.size>0;fireB.classList.toggle("on",input.fire)}
function releaseAll(){fingers.clear();fireF.clear();keys.clear();sync()}
const under=e=>{const el=document.elementFromPoint(e.clientX,e.clientY),b=el&&el.closest("#dpad button");return b?b.dataset.k:""};
pad.addEventListener("pointerdown",e=>{e.preventDefault();try{pad.setPointerCapture(e.pointerId)}catch(x){}fingers.set(e.pointerId,under(e));sync()});
pad.addEventListener("pointermove",e=>{if(fingers.has(e.pointerId)){fingers.set(e.pointerId,under(e));sync()}});
fireB.addEventListener("pointerdown",e=>{e.preventDefault();try{fireB.setPointerCapture(e.pointerId)}catch(x){}fireF.add(e.pointerId);sync()});
["pointerup","pointercancel","lostpointercapture"].forEach(n=>{pad.addEventListener(n,e=>{fingers.delete(e.pointerId);sync()});fireB.addEventListener(n,e=>{fireF.delete(e.pointerId);sync()})});
$("shippage").querySelector(".spad").addEventListener("contextmenu",e=>e.preventDefault());
addEventListener("keydown",e=>{if(!isOpen)return;
  if(e.code==="KeyP"||e.key==="Escape"){e.preventDefault();if(state==="play")pause();else if(state==="paused")resume();return}
  const k=KEY[e.code];if(k&&state==="play"){e.preventDefault();keys.add(k);sync()}});
addEventListener("keyup",e=>{const k=KEY[e.code];if(k&&isOpen){if(state==="play")e.preventDefault();keys.delete(k);sync()}});
addEventListener("blur",()=>{if(isOpen){releaseAll();pause()}});
document.addEventListener("visibilitychange",()=>{if(!isOpen)return;if(document.hidden){pause();stopLoop()}else startLoop()});
addEventListener("resize",resize);
$("smenu").onclick=()=>{if(state==="play")pause();else if(state==="paused")resume()};
$("srestart").onclick=restart;
$("ssound").onclick=()=>{toggleSound();if(panel==="main"||panel==="pause")openPanel(panel)};
paintSound();
window.shipGame={
  open(){isOpen=true;GA.play("ship");if(!back)buildEnv(0);openPanel(state==="paused"?"pause":state==="over"?"over":state==="done"?"done":"main");requestAnimationFrame(()=>{resize();startLoop()})},
  close(){if(!isOpen)return;pause();releaseAll();isOpen=false;stopLoop();GA.stop()},
  relang(){if(isOpen){hud();if(panel)openPanel(panel)}}};
window.__ship={info:()=>({state,level,wave,lives,score,hp:P&&P.hp,enemies:enemies.length,eshots:eshots.length,boss:!!boss}),
  // test hook: advance the simulation without waiting for real time
  sim(sec,god){for(let i=0;i<sec*60&&state==="play";i++){if(god){P.inv=1;P.gun=4;input.fire=true;const t=boss||enemies.filter(e=>e.y>0).sort((a,b)=>b.y-a.y)[0];input.left=!!t&&t.x<P.x-5;input.right=!!t&&t.x>P.x+5}updateEnv(1/60);update(1/60);updateFx(1/60)}if(god){input.fire=input.left=input.right=false}},
  hurt:d=>{P.inv=0;hurt(d)},waveSize:(l,w)=>{const o=level;level=l;const n=buildWave(w);level=o;return n.length+":"+[...new Set(n.map(x=>x.type||"boss"))].join(",")},draw};
})();

// ===== Football bet =====
(function(){
const $=id=>document.getElementById(id),L=()=>T[lang],f=(s,o)=>s.replace(/\{(\w)\}/g,(_,k)=>o[k]);
Object.assign(T.en,{learn_t:"Learn English for free",learn_d:"Level test, grammar, vocabulary and reading.",bt_t:"Bets & Predictions",bt_cat_d:"Bet your $100 on live matches. Just for fun!",bt_s:"Pick a match, pick a result and watch the odds move.",bt_note:"Play money only. Odds change with the score and the clock.",bt_matches:"Matches",bt_bal:"Balance",bt_live:"LIVE",bt_soon:"Starts in {t}",bt_ft:"Full time",bt_watch:"Watch",bt_draw:"Draw",bt_place:"Place bet",bt_all:"All in",bt_mybets:"My bets",bt_won:"Won",bt_lost:"Lost",bt_pend:"Pending",bt_nomoney:"Not enough balance",bt_min:"Minimum bet is $1",bt_win:"Win {x}",bt_gift_t:"You’re out of money!",bt_gift_d:"Here’s $5 on us. Spend it wisely.",bt_gift_b:"Claim $5",bt_goal:"GOAL!",bt_ko:"Kick-off",bt_ht:"Half time",bt_ev:"Match events",bt_ph:"Amount ($)"});
Object.assign(T.fa,{learn_t:"آموزش رایگان انگلیسی",learn_d:"آزمون سطح، گرامر، لغات و خوندن.",bt_t:"شرط‌بندی و پیش‌بینی",bt_cat_d:"با ۱۰۰ دلار روی بازی‌های زنده شرط ببند. فقط برای سرگرمی!",bt_s:"یه بازی انتخاب کن، یه نتیجه رو بزن و ضریب‌ها رو دنبال کن.",bt_note:"فقط پول بازی. ضریب‌ها با نتیجه و زمان عوض می‌شن.",bt_matches:"بازی‌ها",bt_bal:"موجودی",bt_live:"زنده",bt_soon:"شروع تا {t}",bt_ft:"پایان بازی",bt_watch:"تماشا",bt_draw:"مساوی",bt_place:"ثبت شرط",bt_all:"همه",bt_mybets:"شرط‌های من",bt_won:"برد",bt_lost:"باخت",bt_pend:"در انتظار",bt_nomoney:"موجودی کافی نیست",bt_min:"حداقل شرط ۱ دلاره",bt_win:"برد: {x}",bt_gift_t:"پولت تموم شد!",bt_gift_d:"۵ دلار هدیه از طرف ما. با فکر خرجش کن.",bt_gift_b:"دریافت ۵ دلار",bt_goal:"گل!",bt_ko:"شروع بازی",bt_ht:"پایان نیمه اول",bt_ev:"رویدادهای بازی",bt_ph:"مبلغ ($)"});
const TEAMS=[["Manchester City",93,"#6cabdd","eng.1"],["Liverpool",90,"#c8102e","eng.1"],["Arsenal",89,"#ef0107","eng.1"],["Chelsea",83,"#034694","eng.1"],["Manchester United",80,"#da291c","eng.1"],["Tottenham",80,"#132257","eng.1"],["Bournemouth",68,"#da291c","eng.1"],
["Real Madrid",92,"#f2f2f2","esp.1"],["Barcelona",90,"#a50044","esp.1"],["Atlético Madrid",85,"#cb3524","esp.1"],["Valencia",70,"#f58220","esp.1"],
["Bayern Munich",91,"#dc052d","ger.1"],["Bayer Leverkusen",84,"#e32221","ger.1"],["Borussia Dortmund",83,"#fde100","ger.1"],["RB Leipzig",80,"#dd0741","ger.1"],
["Inter Milan",87,"#0b4ea2","ita.1"],["Juventus",82,"#333333","ita.1"],["AC Milan",82,"#fb090b","ita.1"],["Napoli",81,"#12a0d7","ita.1"],
["PSG",88,"#004170","fra.1"],["Monaco",75,"#e51b22","fra.1"],["Lyon",73,"#1a3f8f","fra.1"],["Marseille",74,"#2faee0","fra.1"],
["Benfica",78,"#e30613","por.1"],["Sporting CP",77,"#00864e","por.1"],["Porto",77,"#003f8a","por.1"],
["PSV",75,"#ed1c24","ned.1"],["Ajax",76,"#d2122e","ned.1"],["Feyenoord",74,"#e2001a","ned.1"],
["Galatasaray",74,"#fdb913","tur.1"],["Fenerbahçe",74,"#fcdd00","tur.1"],["Beşiktaş",71,"#222222","tur.1"],
["Persepolis",66,"#d71920","irn.1"],["Esteghlal",66,"#1e5bc6","irn.1"],["Sepahan",65,"#fdd835","irn.1"],["Tractor",64,"#c62828","irn.1"]];
const CASH_UNTIL=60,CASH_FEE=.05; // cash out is open up to this match minute
const SPM=4; // real seconds per match minute (4 = a 6-minute match; set to 60 for a true 90-minute clock)
const fm=c=>"$"+(c/100).toFixed(2),mmss=t=>{t=Math.max(0,Math.ceil(t));return Math.floor(t/60)+":"+String(t%60).padStart(2,"0")};
Object.assign(T.en,{bt_s:"Pick a match, pick a result and watch the odds move.",bt_vtab:"Matches",bt_rtab:"Real games",bt_htab:"History",bt_vnote:"Simulated matches. Play money only. Odds change with the score and the clock.",bt_rnote:"Real matches from top leagues. Play money only. Bets settle automatically when the match ends.",bt_open:"Open bets",bt_cash:"Cash out {x}",bt_cancel:"Cancel · refund {x}",bt_cashed:"Cashed out",bt_hs_net:"Net",bt_f_all:"All",bt_clear:"Clear history",bt_hist_empty:"No finished bets yet.",bt_virtual:"Virtual",bt_real:"Real",bt_loading:"Loading real matches…",bt_rfail:"Couldn’t load real matches. Check your connection and try again.",bt_retry:"Retry",bt_rnone:"No matches in the next few days."});
Object.assign(T.fa,{bt_s:"یه بازی انتخاب کن، یه نتیجه رو بزن و ضریب‌ها رو دنبال کن.",bt_vtab:"بازی‌ها",bt_rtab:"بازی‌های واقعی",bt_htab:"تاریخچه",bt_vnote:"بازی‌های شبیه‌سازی‌شده. فقط پول بازی. ضریب‌ها با نتیجه و زمان عوض می‌شن.",bt_rnote:"بازی‌های واقعی از لیگ‌های معتبر. فقط پول بازی. بعد از پایان بازی نتیجه خودکار حساب می‌شه.",bt_open:"پیش‌بینی‌های باز",bt_cash:"برداشت زودهنگام {x}",bt_cancel:"لغو · بازگشت {x}",bt_cashed:"برداشت زودهنگام",bt_hs_net:"سود/زیان",bt_f_all:"همه",bt_clear:"پاک کردن تاریخچه",bt_hist_empty:"هنوز پیش‌بینی تمام‌شده‌ای نداری.",bt_virtual:"مجازی",bt_real:"واقعی",bt_loading:"در حال دریافت بازی‌های واقعی…",bt_rfail:"بازی‌های واقعی دریافت نشد. اینترنتت رو چک کن و دوباره امتحان کن.",bt_retry:"تلاش دوباره",bt_rnone:"تو چند روز آینده بازی‌ای نیست."});
Object.assign(T.en,{bt_vnote:"Simulated matches. Play money only. Odds change with the score and the clock. Cash out is open until minute 60.",bt_more:"More options",bt_btts:"Both teams score",bt_dc:"{t} wins or draws",bt_win:"{s} × {o} = {x}",bt_ret:"To return {x}",bt_closed:"Cash out closed",bt_lockres:"You bet on the match result, so all other options in this match are locked.",bt_lockalt:"Win and draw bets are locked because you chose another option in this match.",bt_cancelled:"Cancelled"});
Object.assign(T.fa,{bt_vnote:"بازی‌های شبیه‌سازی‌شده. فقط پول بازی. ضریب‌ها با نتیجه و زمان عوض می‌شن. برداشت زودهنگام تا دقیقه‌ی ۶۰ بازه.",bt_more:"گزینه‌های بیشتر",bt_btts:"هر دو تیم گل می‌زنن",bt_dc:"{t} می‌بره یا مساوی",bt_win:"⁦{s} × {o} = {x}⁩",bt_ret:"دریافتی در صورت برد: \u2066{x}\u2069",bt_closed:"برداشت زودهنگام بسته شد",bt_lockres:"روی نتیجه‌ی بازی شرط بستی، پس بقیه‌ی گزینه‌های این بازی قفل شدن.",bt_lockalt:"چون گزینه‌ی دیگه‌ای رو انتخاب کردی، شرط روی برد و مساوی این بازی قفل شده.",bt_cancelled:"لغو شد"});
Object.assign(T.en,{bt_yours:"Your odds",bt_ret:"Win:\u00a0{x} · Lose:\u00a0−\u2060{s}",bt_cash:"Cash out now {x}"});
Object.assign(T.fa,{bt_yours:"ضریب تو",bt_ret:"اگه ببری: ⁦{x}⁩ · اگه ببازی: ⁦−{s}⁩"});
const LGS=[["eng.1","Premier League","لیگ برتر انگلیس"],["esp.1","La Liga","لالیگا"],["ger.1","Bundesliga","بوندس‌لیگا"],["ita.1","Serie A","سری آ"],["fra.1","Ligue 1","لیگ ۱ فرانسه"],["uefa.champions","Champions League","لیگ قهرمانان اروپا"],["uefa.europa","Europa League","لیگ اروپا"],["por.1","Primeira Liga","لیگ پرتغال"],["ned.1","Eredivisie","اردیویسه"],["tur.1","Süper Lig","سوپرلیگ ترکیه"],["irn.1","Persian Gulf Pro League","لیگ برتر ایران"]];
const lgName=s=>{const g=LGS.find(x=>x[0]===s);return g?(lang==="fa"?g[2]:g[1]):s};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const loc=()=>lang==="fa"?"fa-IR":"en-GB";
let bal=10000,bets=[],M=[],R=[],uid=0,bseq=0,watching=null,raf=0,started=false,tab="v",hf="all",rlg="all",rstate="idle",rbusy=false,rsig="",csig="";
try{const v=localStorage.getItem("bt_bal");if(v!==null&&!isNaN(+v))bal=Math.max(0,Math.round(+v))}catch(e){}
try{const s=JSON.parse(localStorage.getItem("bt_bets")||"[]");if(Array.isArray(s))bets=s.filter(b=>b&&b.id&&b.stake>0)}catch(e){}
bets.forEach(b=>{if(b.st==="p"&&b.kind==="r"){b.st="c";b.ret=b.stake;b.tf=Date.now();bal+=b.stake}});
// virtual bets are refunded on reload (the match is gone); real pending bets and all history are kept
const save=()=>{try{
 localStorage.setItem("bt_bal",String(bal+bets.reduce((a,b)=>a+(b.st==="p"&&b.kind!=="r"?b.stake:0),0)));
 const keep=bets.filter(b=>b.st==="p"&&b.kind==="r").concat(bets.filter(b=>b.st!=="p").sort((a,b)=>(b.tf||b.ts)-(a.tf||a.ts)).slice(0,200));
 localStorage.setItem("bt_bets",JSON.stringify(keep))}catch(e){}};
const paintBal=()=>{const t=L().bt_bal+": "+fm(bal);$("btbal").textContent=t;$("wbal").textContent=t};
const chk=()=>{if(bal<=0&&!$("giftmodal").classList.contains("open"))setTimeout(()=>{if(bal<=0)$("giftmodal").classList.add("open")},500)};
const canOpen=m=>!!m&&(m.s==="u"||(m.s==="l"&&m.min<(m.kind==="v"?88:85)));
const findM=b=>(b.kind==="v"?M:R).find(x=>x.id===b.mid);
// bet types: 0 home win, 1 draw, 2 away win, "bt" both teams score, "hd" home or draw, "ad" away or draw
const KEYS=[0,1,2,"bt","hd","ad"];
const slot=k=>typeof k==="number"?"res":k==="bt"?"bt":"dc";
// one result bet locks the whole match; otherwise one "both score" and one "win or draw" (one team only)
const allowed=(m,k)=>{const t=m.taken;if(t.res)return false;const s=slot(k);return s==="res"?!t.bt&&!t.dc:!t[s]};
const decided=(m,k)=>k==="bt"&&m.sc[0]>0&&m.sc[1]>0;
const label=(k,h,a)=>k===0?h:k===1?L().bt_draw:k===2?a:k==="bt"?L().bt_btts:f(L().bt_dc,{t:k==="hd"?h:a});
const pick=b=>b.kind==="h"?"#"+(b.k+1)+" "+hn(b.k):label(b.k,b.h,b.a);
const payout=(stake,od)=>Math.round(stake*Math.round(od*100)/100);
const isWin=(k,[h,a])=>k===0?h>a:k===1?h===a:k===2?a>h:k==="bt"?h>0&&a>0:k==="hd"?h>=a:a>=h;
// cash out value = possible return ÷ current odds (what the bet is worth now), minus a 5% fee
const cashVal=b=>{const m=findM(b);if(!m)return null;if(m.s==="u")return b.stake;
 if(m.s!=="l"||m.min>CASH_UNTIL)return null;
 return Math.floor(payout(b.stake,b.od)/m.od[b.k]*(1-CASH_FEE)+1e-6)};
function cash(id){const b=bets.find(x=>x.id===id&&x.st==="p");if(!b)return;const v=cashVal(b);if(v===null)return;
 const m=findM(b);if(m.s==="u"){b.x=1;delete m.taken[slot(b.k)]} // cancelled before kick-off: choose again
 b.st="c";b.ret=v;b.tf=Date.now();bal+=v;save();paintBal();refresh();chk()}
function settleMatch(m){let ch=0;
 bets.forEach(b=>{if(b.st==="p"&&b.kind===m.kind&&b.mid===m.id){b.fs=m.sc[0]+" - "+m.sc[1];b.tf=Date.now();
  if(isWin(b.k,m.sc)){b.st="w";b.ret=payout(b.stake,b.od);bal+=b.ret}else{b.st="l";b.ret=0}ch=1}});
 if(ch){save();paintBal();refresh();chk()}}
function voidMatch(m){let ch=0;bets.forEach(b=>{if(b.st==="p"&&b.kind===m.kind&&b.mid===m.id){b.st="c";b.ret=b.stake;b.tf=Date.now();bal+=b.stake;ch=1}});
 if(ch){save();paintBal();refresh()}}
const plists=[];
function refresh(){plists.forEach(p=>p.up());M.concat(R).forEach(m=>m.uis.forEach(u=>u.up()));if(tab==="h")renderHist()}
$("giftgo").onclick=()=>{bal+=500;save();paintBal();$("giftmodal").classList.remove("open");refresh()};
const pois=(mu,n)=>{const a=[Math.exp(-mu)];for(let i=1;i<=n;i++)a[i]=a[i-1]*mu/i;return a};
function odds(m){const r=Math.max(0,90-m.min)/90,A=pois(m.mh*r,10),B=pois(m.ma*r,10),d=m.sc[0]-m.sc[1],p=[0,0,0];
 for(let i=0;i<=10;i++)for(let j=0;j<=10;j++){const x=d+i-j;p[x>0?0:x===0?1:2]+=A[i]*B[j]}
 for(let i=0;i<=10;i++)for(let j=0;j<=10;j++){const x=d+i-j;p[x>0?0:x===0?1:2]+=A[i]*B[j]}
 const s=p[0]+p[1]+p[2],q=p.map(v=>v/s),score=(g,mu)=>g>0?1:1-Math.exp(-mu*r);
 const price=v=>Math.round(Math.min(99,Math.max(1.03,.93/Math.max(v,1e-4)))*100)/100;
 return{0:price(q[0]),1:price(q[1]),2:price(q[2]),bt:price(score(m.sc[0],m.mh)*score(m.sc[1],m.ma)),hd:price(q[0]+q[1]),ad:price(q[1]+q[2])}}
// both teams always come from the same league; teams already in a running match are skipped
function pair(){const used=M.flatMap(x=>[x.h.n,x.a.n]);let g={};
 TEAMS.forEach(t=>{if(!used.includes(t[0]))(g[t[3]]=g[t[3]]||[]).push(t)});
 let ks=Object.keys(g).filter(k=>g[k].length>1);
 if(!ks.length){g={};TEAMS.forEach(t=>(g[t[3]]=g[t[3]]||[]).push(t));ks=Object.keys(g)}
 const pool=g[ks[Math.floor(Math.random()*ks.length)]].slice(),a=pool.splice(Math.floor(Math.random()*pool.length),1)[0];
 return[a,pool[Math.floor(Math.random()*pool.length)]]}
// if the two kits look alike, the away team plays in white (or dark if the home team is white)
const kit=(x,y)=>{const p=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),u=p(x),v=p(y);return Math.abs(u[0]-v[0])+Math.abs(u[1]-v[1])+Math.abs(u[2]-v[2])<150?(x==="#f2f2f2"?"#222222":"#f2f2f2"):y};
function mk(live){const[a,b]=pair();
 const d=(a[1]-b[1])/100,m={kind:"v",id:"v"+Date.now().toString(36)+"-"+(++uid),taken:{},lg:a[3],h:{n:a[0],c:a[2]},a:{n:b[0],c:kit(a[2],b[2])},sc:[0,0],t:0,min:0,s:"u",cd:15+Math.random()*50,ft:0,ev:[],uis:[]};
 m.mh=1.4*Math.exp(1.6*d);m.ma=1.15*Math.exp(-1.6*d);
 m.lh=m.mh*(.75+Math.random()*.55);m.la=m.ma*(.75+Math.random()*.55); // hidden form: upsets happen
 if(live){m.s="l";const to=8+Math.floor(Math.random()*68);m.ev.unshift({min:0,k:"ko"});while(m.min<to)step(m,1);m.t=m.min}
 m.od=odds(m);return m}
function step(m,q){m.min++;m.t=m.min;
 [0,1].forEach(s=>{if(Math.random()<(s?m.la:m.lh)/90){m.sc[s]++;m.ev.unshift({min:m.min,k:"g",s,r:m.sc[0]+" - "+m.sc[1]});if(!q&&m.scene)m.scene.goal(s)}});
 if(m.min===45)m.ev.unshift({min:45,k:"ht"});
 if(m.min>=90&&!q)fin(m)}
function fin(m){m.s="f";m.t=90;m.min=90;m.ev.unshift({min:90,k:"ft"});settleMatch(m)}
const koStr=m=>new Date(m.ko).toLocaleString(loc(),{weekday:"short",day:"numeric",month:"short",hour:"2-digit",minute:"2-digit"});
function head(m){const el=document.createElement("div");
 el.innerHTML='<div class="bthead"><span class="btst"></span><span class="btclk"></span></div><div class="btrow"><div class="bttm"><i></i><span></span></div><b class="btsc"></b><div class="bttm r"><span></span><i></i></div></div>';
 const q=s=>el.querySelector(s),st=q(".btst"),ck=q(".btclk"),sc=q(".btsc"),n=el.querySelectorAll(".bttm span"),dots=el.querySelectorAll(".bttm i");
 n[0].textContent=m.h.n;n[1].textContent=m.a.n;dots[0].style.background=m.h.c;dots[1].style.background=m.a.c;
 return{el,up(){const l=L();let s=m.s==="l"?"● "+l.bt_live:m.s==="f"?l.bt_ft:"";if(m.lg)s=(s?s+" · ":"")+lgName(m.lg);
  st.className="btst "+m.s;st.textContent=s;
  ck.textContent=m.s==="l"?m.min+"′":m.s==="u"?(m.kind==="r"?koStr(m):f(l.bt_soon,{t:mmss(m.cd)})):"90′";
  sc.textContent=m.s==="u"?"– : –":lang==="fa"?m.sc[1]+" - "+m.sc[0]:m.sc[0]+" - "+m.sc[1]}}}
function betui(m){const el=document.createElement("div");
 const odb=k=>'<button type="button" class="btod" data-k="'+k+'"><small></small><b></b></button>';
 el.innerHTML='<div class="btodds">'+KEYS.slice(0,3).map(odb).join("")+'</div><p class="btmore"></p><div class="btodds btalt">'+KEYS.slice(3).map(odb).join("")+'</div><p class="btlock" hidden></p><div class="btslip" hidden><p class="btpick"></p><div class="btchips">'+[5,10,25,50].map(v=>'<button type="button" class="btn btchip" data-v="'+v+'">$'+v+'</button>').join("")+'<button type="button" class="btn btchip" data-v="all"></button></div><div class="btline"><input type="number" inputmode="decimal" min="1" step="any" class="btin"><button type="button" class="btn primary btgo"></button></div><p class="btinfo"></p></div>';
 const q=s=>el.querySelector(s),ods=[...el.querySelectorAll(".btod")],slip=q(".btslip"),inp=q(".btin"),go=q(".btgo"),info=q(".btinfo"),all=q('[data-v="all"]'),lock=q(".btlock");
 let sel=null,err="";const can=k=>canOpen(m)&&allowed(m,k)&&!decided(m,k);
 ods.forEach((b,i)=>b.onclick=()=>{const k=KEYS[i];if(!can(k))return;sel=sel===k?null:k;err="";up()});
 el.querySelectorAll(".btchip").forEach(b=>b.onclick=()=>{inp.value=b.dataset.v==="all"?(Math.floor(bal)/100).toFixed(2):b.dataset.v;err="";up()});
 inp.oninput=()=>{err="";up()};
 go.onclick=()=>{if(sel===null||!can(sel))return up();const st=Math.round(parseFloat(inp.value)*100);
  if(!(st>=100)){err=L().bt_min;return up()}if(st>bal){err=L().bt_nomoney;return up()}
  const id=Date.now().toString(36)+(++bseq);m.taken[slot(sel)]=id;
  bal-=st;bets.unshift({id,kind:m.kind,mid:m.id,lg:m.lg||"",ko:m.ko||0,h:m.h.n,a:m.a.n,k:sel,stake:st,od:m.od[sel],st:"p",ret:0,ts:Date.now()});
  sel=null;inp.value="";err="";save();paintBal();refresh();chk()};
 function up(){const l=L(),t=m.taken;if(sel!==null&&!can(sel))sel=null;
  
  ods.forEach((b,i)=>{const k=KEYS[i],d=canOpen(m)&&decided(m,k);const my=bets.find(x=>x.mid===m.id&&x.k===k&&x.st!=="c"); // your bet keeps the odds it was placed at
   b.querySelector("small").textContent=label(k,m.h.n,m.a.n)+(my?" · "+l.bt_yours:"");b.querySelector("b").textContent=my?"🔒 "+my.od.toFixed(2):d?"✓":m.od[k].toFixed(2);
   b.classList.toggle("on",sel===k);b.classList.toggle("mine",!!my);b.disabled=!can(k)});
  q(".btmore").textContent=l.bt_more;
  const note=!canOpen(m)?"":t.res?l.bt_lockres:t.bt||t.dc?l.bt_lockalt:"";lock.hidden=!note;lock.textContent=note?"🔒 "+note:"";
  slip.hidden=sel===null;go.textContent=l.bt_place;all.textContent=l.bt_all;inp.placeholder=l.bt_ph;
  q(".btpick").textContent=sel===null?"":label(sel,m.h.n,m.a.n)+" @ "+m.od[sel].toFixed(2);
  const v=Math.round(parseFloat(inp.value)*100);info.textContent=err||(sel!==null&&v>0?f(l.bt_win,{s:fm(v),o:m.od[sel].toFixed(2),x:fm(payout(v,m.od[sel]))}):"")}
 return{el,up}}
// list of open bets with Cash out / Cancel buttons (rebuilt only when the set of bets changes, so taps never get lost)
function plist(sel,hd){const el=document.createElement("div");let sig="";
 el.addEventListener("click",e=>{const x=e.target.closest(".btco");if(x)cash(x.dataset.id)});
 function up(){const l=L(),list=bets.filter(b=>b.st==="p"&&sel(b)),s=list.map(b=>b.id).join();
  if(s!==sig){sig=s;el.innerHTML=(hd&&list.length?'<h3 class="btsec"></h3>':"")+list.map(b=>'<div class="btbet p" data-id="'+b.id+'"><div><b class="pk"></b><small class="mt"></small><small class="rt"></small></div><div class="btbr"><span class="sk"></span><button type="button" class="btn btco" data-id="'+b.id+'"></button></div></div>').join("")}
  const h3=el.querySelector("h3");if(h3)h3.textContent=l.bt_open;
  list.forEach(b=>{const r=el.querySelector('.btbet[data-id="'+b.id+'"]');if(!r)return;
   r.querySelector(".pk").textContent=pick(b);r.querySelector(".mt").textContent=b.h+" – "+b.a+(b.kind==="r"?" · "+lgName(b.lg):"");
   r.querySelector(".sk").textContent=fm(b.stake)+" @ "+b.od.toFixed(2);r.querySelector(".rt").textContent=f(l.bt_ret,{x:fm(payout(b.stake,b.od)),s:fm(b.stake)});
   const btn=r.querySelector(".btco"),v=cashVal(b),m=findM(b);btn.hidden=!m||m.s==="f";btn.disabled=v===null;btn.textContent=v===null?l.bt_closed:f(m.s==="u"?l.bt_cancel:l.bt_cash,{x:fm(v)})})}
 const o={el,up};plists.push(o);return o}
function renderHist(){const box=$("bthist"),l=L(),all=bets.filter(b=>b.st!=="p").sort((a,b)=>(b.tf||b.ts)-(a.tf||a.ts));
 const won=all.filter(b=>b.st==="w").length,lost=all.filter(b=>b.st==="l").length,net=all.reduce((a,b)=>a+b.ret-b.stake,0);
 const list=all.filter(b=>hf==="all"||b.st===hf),sg=(v)=>(v>0?"+":v<0?"−":"")+fm(Math.abs(v));
 const flt=[["all",l.bt_f_all],["w",l.bt_won],["l",l.bt_lost],["c",l.bt_cashed]];
 box.innerHTML='<div class="btstats"><div class="btstat w"><b>'+won+'</b><span>'+l.bt_won+'</span></div><div class="btstat l"><b>'+lost+'</b><span>'+l.bt_lost+'</span></div><div class="btstat '+(net>0?"w":net<0?"l":"")+'"><b>'+sg(net)+'</b><span>'+l.bt_hs_net+'</span></div></div>'
  +'<div class="btflt">'+flt.map(x=>'<button type="button" data-f="'+x[0]+'" class="'+(hf===x[0]?"on":"")+'">'+x[1]+'</button>').join("")+'</div>'
  +(list.length?list.map(b=>{const pr=b.ret-b.stake,t=b.x?l.bt_cancelled:b.st==="w"?l.bt_won+" "+fm(b.ret)+" ("+sg(pr)+")":b.st==="l"?l.bt_lost+" "+sg(pr):l.bt_cashed+" "+fm(b.ret)+" ("+sg(pr)+")";
    return '<div class="btbet '+b.st+'"><div><b>'+esc(pick(b))+'</b><small>'+(b.kind==="h"?esc(l.hr_t):esc(b.h)+' – '+esc(b.a)+(b.fs?" ("+b.fs+")":""))+' · '+(b.kind==="r"?l.bt_real:l.bt_virtual)+'</small></div><div class="btbr"><span>'+fm(b.stake)+' @ '+b.od.toFixed(2)+' · '+new Date(b.tf||b.ts).toLocaleDateString(loc(),{day:"numeric",month:"short"})+'</span><em>'+t+'</em></div></div>'}).join("")
   :'<p class="btnote">'+l.bt_hist_empty+'</p>')
  +(all.length?'<button type="button" class="btn btclr" data-clr="1">'+l.bt_clear+'</button>':"")}
$("bthist").addEventListener("click",e=>{const x=e.target.closest("[data-f]");if(x){hf=x.dataset.f;return renderHist()}
 if(e.target.closest("[data-clr]")){bets=bets.filter(b=>b.st==="p");save();renderHist()}});
function card(m){const el=document.createElement("div");el.className="btcard";
 const h=head(m),b=betui(m),pl=plist(x=>x.kind===m.kind&&x.mid===m.id);
 el.append(h.el,b.el,pl.el);m.uis.push(h,b,pl);
 if(m.kind==="v"){const w=document.createElement("button");w.type="button";w.className="btn btwatch";w.onclick=()=>watch(m);el.append(w);m.uis.push({up(){w.textContent="▶ "+L().bt_watch}})}
 m.card=el;m.uis.forEach(u=>u.up());return el}
function scene(cv,m){const W=640,H=400,x=cv.getContext("2d"),fl=lang==="fa",
 F=[[.05,.5],[.22,.14],[.22,.38],[.22,.62],[.22,.86],[.45,.25],[.45,.5],[.45,.75],[.68,.2],[.68,.5],[.68,.8]],
 P=[0,1].map(s=>F.map(([a,b])=>{const bx0=(s?1-a:a)*W,bx=fl?W-bx0:bx0,by=b*H;return{bx,by,x:bx,y:by}})),B={x:W/2,y:H/2,tx:W/2,ty:H/2};
 let go=0,gs=0,gt="",time=0,nt=0;
 function goal(s){gs=s;go=1.8;B.tx=(!!s!==fl)?12:W-12;B.ty=H/2+(Math.random()-.5)*50;gt=L().bt_goal+" "+(s?m.a.n:m.h.n)}
 function frame(dt){time+=dt;const live=m.s==="l";
  if(go>0){go-=dt;if(go<=0){B.x=B.tx=W/2;B.y=B.ty=H/2;nt=.6}}
  else if(live){nt-=dt;if(nt<=0){nt=.45+Math.random()*.6;const ps=Math.random()<.25+.5*m.lh/(m.lh+m.la)?0:1,pl=P[ps][1+Math.floor(Math.random()*10)];B.tx=pl.x+(Math.random()-.5)*24;B.ty=pl.y+(Math.random()-.5)*24}}
  else{B.tx=W/2;B.ty=H/2}
  const k=Math.min(1,dt*(go>0?4:7));B.x+=(B.tx-B.x)*k;B.y+=(B.ty-B.y)*k;
  P.forEach((T_,s)=>{let ch=-1,best=1e9;T_.forEach((p,i)=>{if(i){const d=(p.x-B.x)**2+(p.y-B.y)**2;if(d<best){best=d;ch=i}}});
   T_.forEach((p,i)=>{let tx=p.bx,ty=p.by;if(live||go>0){if(i){tx+=(B.x/W-.5)*90;ty+=(B.y/H-.5)*40}tx+=Math.sin(time*2+i*1.7+s)*6;ty+=Math.cos(time*1.7+i*2.3)*6;if(i===ch&&go<=0){tx=B.x;ty=B.y}}
    const q=Math.min(1,dt*2.4);p.x+=(tx-p.x)*q;p.y+=(ty-p.y)*q})});
  draw()}
 function draw(){x.fillStyle="#2e7d32";x.fillRect(0,0,W,H);x.fillStyle="rgba(255,255,255,.06)";for(let i=0;i<8;i+=2)x.fillRect(i*W/8,0,W/8,H);
  x.strokeStyle="rgba(255,255,255,.85)";x.lineWidth=2;x.strokeRect(10,10,W-20,H-20);x.beginPath();x.moveTo(W/2,10);x.lineTo(W/2,H-10);x.stroke();
  x.beginPath();x.arc(W/2,H/2,42,0,7);x.stroke();x.strokeRect(10,H/2-85,90,170);x.strokeRect(W-100,H/2-85,90,170);x.strokeRect(10,H/2-30,32,60);x.strokeRect(W-42,H/2-30,32,60);
  P.forEach((T_,s)=>{const c=s?m.a.c:m.h.c;T_.forEach((p,i)=>{x.beginPath();x.arc(p.x,p.y,8,0,7);x.fillStyle=i?c:"#ffd54f";x.fill();x.lineWidth=2;x.strokeStyle="#fff";x.stroke()})});
  x.beginPath();x.arc(B.x,B.y,5.5,0,7);x.fillStyle="#fff";x.fill();x.lineWidth=1.5;x.strokeStyle="#111";x.stroke();
  if(go>0){x.fillStyle="rgba(0,0,0,.5)";x.fillRect(0,H/2-46,W,92);x.fillStyle="#fff";x.font="700 38px system-ui,sans-serif";x.textAlign="center";x.textBaseline="middle";x.fillText(gt,W/2,H/2)}}
 return{frame,goal}}
function loop(){let last=performance.now();const t=now=>{const m=watching;if(!m)return;const dt=Math.min(.05,(now-last)/1000);last=now;m.scene.frame(dt);raf=requestAnimationFrame(t)};raf=requestAnimationFrame(t)}
function watch(m){watching=m;const box=$("wbody");box.innerHTML="";
 const h=head(m),cv=document.createElement("canvas"),b=betui(m),pl=plist(x=>x.kind===m.kind&&x.mid===m.id),lg=document.createElement("div"),tt=document.createElement("h3");
 cv.width=640;cv.height=400;cv.className="btcv";tt.className="btsec";
 const ev={w:1,up(){const l=L();tt.textContent=l.bt_ev;lg.innerHTML=m.ev.slice(0,12).map(e=>'<div class="btev">'+e.min+"′ "+(e.k==="g"?"⚽ "+(e.s?m.a.n:m.h.n)+" ("+e.r+")":e.k==="ko"?l.bt_ko:e.k==="ht"?l.bt_ht:l.bt_ft)+"</div>").join("")}};
 h.w=b.w=pl.w=1;box.append(h.el,cv,b.el,pl.el,tt,lg);m.uis.push(h,b,pl,ev);m.scene=scene(cv,m);m.uis.forEach(u=>u.up());
 $("watchpage").classList.add("open");loop()}
function unwatch(){const m=watching;watching=null;cancelAnimationFrame(raf);if(m){m.scene=null;m.uis=m.uis.filter(u=>!u.w)}$("watchpage").classList.remove("open")}
$("wback").onclick=unwatch;
function tick(dt){M.forEach((m,i)=>{
 if(m.s==="u"){m.cd-=dt;if(m.cd<=0){m.s="l";m.t=m.min=0;m.ev.unshift({min:0,k:"ko"})}}
 else if(m.s==="l"){m.t=Math.min(90,m.t+dt/SPM);while(m.s==="l"&&m.min<Math.floor(m.t))step(m)}
 else{m.ft+=dt;if(m.ft>14&&watching!==m){const n=mk(false);M[i]=n;m.card.replaceWith(card(n));return}}
 m.od=odds(m);m.uis.forEach(u=>u.up())});
 hrAdvance(dt);plists.forEach(p=>p.up())}
let last=Date.now();
setInterval(()=>{const now=Date.now(),dt=Math.min(1,(now-last)/1000);last=now;if(started&&$("betpage").classList.contains("open"))tick(dt)},250);

plist(b=>b.kind==="v",1);$("btv-open").append(plists[plists.length-1].el);

// ===== horse racing =====
Object.assign(T.en,{bt_vtab:"Games",bt_s:"Pick a game and place your bet.",bt_cat_d:"Bet your $100 on football matches and horse races. Just for fun!",
 bt_fb_t:"Football",bt_fb_d:"Bet on live simulated matches.",hr_t:"Horse racing",hr_d:"5-minute races. Pick a horse, win double.",
 hr_note:"Each race lasts 5 minutes. Pick a horse before the start. If it crosses the finish line first you win double your stake. If not, you lose it.",
 hr_pick:"Pick your horse",hr_open:"Betting open",hr_fin:"Finished",hr_lock:"You already bet on this race.",hr_closed:"Betting is closed for this race. The next one starts soon.",hr_win:"🏆 {n} wins!"});
Object.assign(T.fa,{bt_vtab:"بازی‌ها",bt_s:"یه بازی انتخاب کن و شرطت رو ببند.",bt_cat_d:"با ۱۰۰ دلار روی فوتبال و اسب‌دوانی شرط ببند. فقط برای سرگرمی!",
 bt_fb_t:"فوتبال",bt_fb_d:"روی بازی‌های زنده‌ی شبیه‌سازی‌شده شرط ببند.",hr_t:"اسب‌دوانی",hr_d:"مسابقه‌های ۵ دقیقه‌ای. یه اسب انتخاب کن، اگه ببره دو برابر می‌گیری.",
 hr_note:"هر مسابقه ۵ دقیقه طول می‌کشه. قبل از شروع یه اسب انتخاب کن. اگه اسبت اول از خط پایان رد بشه، دو برابر شرطت رو می‌گیری. اگه نه، شرطت رو می‌بازی.",
 hr_pick:"اسبت رو انتخاب کن",hr_open:"شرط‌بندی بازه",hr_fin:"تموم شد",hr_lock:"روی این مسابقه شرط بستی.",hr_closed:"شرط‌بندی این مسابقه بسته شده. مسابقه‌ی بعدی به‌زودی شروع می‌شه.",hr_win:"🏆 {n} برنده شد!"});
const HR_T=300,HR_WAIT=45,HR_END=20,HR_PAY=2,HR_L=7000,HR_X0=110,HR_W=640,HR_LANE=52,HR_TOP=12; // 300 s = 5 minutes
const ink=c=>{const p=[1,3,5].map(i=>parseInt(c.slice(i,i+2),16));return p[0]*.299+p[1]*.587+p[2]*.114>150?"#222":"#fff"};
// every horse has its own colour (silks + saddle cloth), number and name
const HORSES=[{c:"#e53935",n:["Red Comet","ستاره سرخ"]},{c:"#1e88e5",n:["Blue Thunder","تندر آبی"]},{c:"#fdd835",n:["Golden Arrow","تیر طلایی"]},{c:"#43a047",n:["Green Storm","طوفان سبز"]}];
HORSES.forEach(h=>h.k=ink(h.c));
const HR_H=HR_TOP+HORSES.length*HR_LANE+68;
const hn=i=>HORSES[i].n[lang==="fa"?1:0];
let hr=null,hrRaf=0,hrCv=null,bview="hub";
function hrNew(){const win=Math.floor(Math.random()*HORSES.length);
 // every horse gets a smooth, always-forward progress curve that hits the finish line at time T; the winner's T is exactly 5:00
 return{id:"h"+Date.now().toString(36)+"-"+(++uid),ph:"w",cd:HR_WAIT,rt:0,dn:0,win,la:performance.now(),
  hs:HORSES.map((h,i)=>({T:i===win?HR_T:HR_T+3+Math.random()*12,A:[2,3,4,5].map(()=>(.002+Math.random()*.0045)*(Math.random()<.5?-1:1))}))}}
const hrP=(h,t)=>{const u=t/h.T;let p=u;for(let k=0;k<4;k++)p+=h.A[k]*Math.sin((k+2)*Math.PI*u);return p};
const hrMine=r=>bets.find(b=>b.kind==="h"&&b.mid===r.id&&b.st!=="c");
function hrFinish(r){r.ph="d";r.dn=Math.max(0,r.rt-HR_T);let ch=0;
 bets.forEach(b=>{if(b.st==="p"&&b.kind==="h"&&b.mid===r.id){b.tf=Date.now();
  if(b.k===r.win){b.st="w";b.ret=payout(b.stake,b.od);bal+=b.ret}else{b.st="l";b.ret=0}ch=1}});
 if(ch){save();paintBal();refresh();chk()}}
function hrAdvance(dt){const r=hr;if(!r)return;r.la=performance.now();
 if(r.ph==="w"){r.cd-=dt;if(r.cd<=0){r.ph="r";r.rt=-r.cd;r.cd=0}}
 else if(r.ph==="r"){r.rt+=dt;if(r.rt>=HR_T)hrFinish(r)}
 else{r.rt+=dt;r.dn+=dt;if(r.dn>=HR_END)hr=hrNew()}}
function hrHorse(x,cx,cy,col,kc,num,ph,run){
 const s=run?Math.sin(ph):0,c2=run?Math.cos(ph):0;cy+=run?-Math.abs(Math.sin(ph))*2:0;x.lineCap="round";
 x.strokeStyle="#4a2c12";x.lineWidth=3.2;
 [[9,s],[6,-s],[-9,-c2],[-12,c2]].forEach(([o,a])=>{x.beginPath();x.moveTo(cx+o,cy+5);x.lineTo(cx+o+a*8,cy+16-(a<0?3:0));x.stroke()});
 x.strokeStyle="#2b1a0a";x.lineWidth=3;x.beginPath();x.moveTo(cx-16,cy-3);x.quadraticCurveTo(cx-26,cy+(run?-2+s*3:4),cx-27,cy+(run?4:10));x.stroke();
 x.fillStyle="#8a5426";x.beginPath();x.ellipse(cx,cy,18,8,0,0,7);x.fill();
 x.strokeStyle="#8a5426";x.lineWidth=7;x.beginPath();x.moveTo(cx+12,cy-3);x.lineTo(cx+21,cy-11);x.stroke();
 x.beginPath();x.ellipse(cx+26,cy-12,6,4,.5,0,7);x.fill();
 x.strokeStyle="#2b1a0a";x.lineWidth=2;x.beginPath();x.moveTo(cx+12,cy-8);x.lineTo(cx+20,cy-15);x.stroke();
 x.fillStyle=col;x.fillRect(cx-8,cy-7,14,12);x.strokeStyle="rgba(255,255,255,.8)";x.lineWidth=1;x.strokeRect(cx-8,cy-7,14,12);
 x.fillStyle=kc;x.font="800 10px system-ui,sans-serif";x.textAlign="center";x.textBaseline="middle";x.fillText(num,cx-1,cy-0.5);
 x.fillStyle=col;x.beginPath();x.ellipse(cx+2,cy-13,5,6,.4,0,7);x.fill();x.strokeStyle="#fff";x.lineWidth=1.5;x.stroke();
 x.beginPath();x.arc(cx+6,cy-20,4,0,7);x.fillStyle=col;x.fill();x.stroke()}
function hrDraw(){const r=hr,cv=hrCv;if(!r||!cv)return;const x=cv.getContext("2d"),W=HR_W,H=HR_H,N=HORSES.length,y1=HR_TOP+N*HR_LANE,now=performance.now();
 const t=r.ph==="w"?0:r.rt+Math.min(.5,(now-r.la)/1000),run=r.ph!=="w";
 const ps=r.hs.map(h=>t>0?hrP(h,t):0),lead=Math.max(...ps),xF=HR_X0+HR_L;
 const cam=Math.max(0,Math.min(HR_X0+lead*HR_L-W*.68,xF+90-W));
 x.fillStyle="#3b8b3f";x.fillRect(0,0,W,H);
 x.fillStyle="#c59a63";x.fillRect(0,HR_TOP,W,N*HR_LANE);
 x.strokeStyle="rgba(255,255,255,.45)";x.lineWidth=1.5;x.setLineDash([14,12]);x.lineDashOffset=cam%26;
 for(let i=1;i<N;i++){const y=HR_TOP+i*HR_LANE;x.beginPath();x.moveTo(0,y);x.lineTo(W,y);x.stroke()}
 x.setLineDash([]);
 x.fillStyle="#fff";x.fillRect(0,HR_TOP-3,W,3);x.fillRect(0,y1,W,3);
 for(let wx=Math.floor(cam/120)*120;wx<cam+W+120;wx+=120){const sx=wx-cam;x.fillRect(sx-2,HR_TOP-11,4,9);x.fillRect(sx-2,y1+4,4,9)}
 const gx=HR_X0+8-cam;if(gx>-10&&gx<W+10){x.fillStyle="rgba(255,255,255,.9)";x.fillRect(gx,HR_TOP,3,N*HR_LANE)}
 const fx=xF-cam;if(fx>-20&&fx<W+20){for(let j=0;j<N*HR_LANE/8;j++)for(let c=0;c<2;c++){x.fillStyle=(j+c)%2?"#111":"#fff";x.fillRect(fx+c*8,HR_TOP+j*8,8,8)}}
 for(let i=0;i<N;i++){const sx=HR_X0+ps[i]*HR_L-cam;if(sx<-40||sx>W+50)continue;const cy=HR_TOP+i*HR_LANE+HR_LANE/2+6;
  x.fillStyle="rgba(0,0,0,.18)";x.beginPath();x.ellipse(sx-30,cy+17,20,3.5,0,0,7);x.fill();
  hrHorse(x,sx-32,cy,HORSES[i].c,HORSES[i].k,String(i+1),now/1000*11+i*1.1,run);
  if(r.ph==="d"&&i===r.win){x.font="20px system-ui,sans-serif";x.textAlign="center";x.fillText("🏆",sx-30,cy-30)}}
 // mini-map: where every horse is on the whole track
 const my=y1+12;x.fillStyle="rgba(0,0,0,.45)";x.fillRect(0,my,W,H-my);
 for(let i=0;i<N;i++){const y=my+14+i*14;x.strokeStyle="rgba(255,255,255,.28)";x.lineWidth=2;x.beginPath();x.moveTo(34,y);x.lineTo(W-34,y);x.stroke();
  const px=34+Math.max(0,Math.min(1,ps[i]))*(W-68);x.beginPath();x.arc(px,y,6.5,0,7);x.fillStyle=HORSES[i].c;x.fill();x.lineWidth=1.5;x.strokeStyle="#fff";x.stroke();
  x.fillStyle=HORSES[i].k;x.font="800 8px system-ui,sans-serif";x.textAlign="center";x.textBaseline="middle";x.fillText(String(i+1),px,y+.5)}
 x.font="16px system-ui,sans-serif";x.textAlign="center";x.textBaseline="middle";x.fillText("🏁",W-17,my+(H-my)/2)}
const hrVis=()=>$("betpage").classList.contains("open")&&tab==="v"&&bview==="hr";
function hrLoop(){if(hrRaf||!hrVis())return;const f=()=>{if(!hrVis()){hrRaf=0;return}hrDraw();hrRaf=requestAnimationFrame(f)};hrRaf=requestAnimationFrame(f)}
function setView(v){bview=v;$("bt-hub").hidden=v!=="hub";$("bt-fb").hidden=v!=="fb";$("bt-hr").hidden=v!=="hr";refresh();hrLoop()}
function hrUI(){const el=document.createElement("div");el.className="btcard";
 el.innerHTML='<div class="bthead"><span class="btst"></span><span class="btclk"></span></div><canvas class="btcv" width="'+HR_W+'" height="'+HR_H+'"></canvas><p class="hrres" hidden></p><p class="btmore hrpk"></p>'
  +'<div class="hrpick">'+HORSES.map((h,i)=>'<button type="button" class="btod hrh"><span class="hrsw" style="background:'+h.c+';color:'+h.k+'">'+(i+1)+'</span><small></small><b>×'+HR_PAY+'</b></button>').join("")+'</div>'
  +'<p class="btlock" hidden></p><div class="btslip" hidden><p class="btpick"></p><div class="btchips">'+[5,10,25,50].map(v=>'<button type="button" class="btn btchip" data-v="'+v+'">$'+v+'</button>').join("")+'<button type="button" class="btn btchip" data-v="all"></button></div><div class="btline"><input type="number" inputmode="decimal" min="1" step="any" class="btin"><button type="button" class="btn primary btgo"></button></div><p class="btinfo"></p></div><div class="hrbet" hidden></div>';
 const q=s=>el.querySelector(s),st=q(".btst"),ck=q(".btclk"),res=q(".hrres"),hb=[...el.querySelectorAll(".hrh")],lock=q(".btlock"),slip=q(".btslip"),inp=q(".btin"),go=q(".btgo"),info=q(".btinfo"),all=q('[data-v="all"]'),bb=q(".hrbet");
 hrCv=q("canvas");let sel=null,err="",rid="",bsig="";
 const open=()=>!!hr&&hr.ph==="w"&&!hrMine(hr);
 hb.forEach((b,i)=>b.onclick=()=>{if(!open())return;sel=sel===i?null:i;err="";up()});
 el.querySelectorAll(".btchip").forEach(b=>b.onclick=()=>{inp.value=b.dataset.v==="all"?(Math.floor(bal)/100).toFixed(2):b.dataset.v;err="";up()});
 inp.oninput=()=>{err="";up()};
 go.onclick=()=>{if(sel===null||!open())return up();const v=Math.round(parseFloat(inp.value)*100);
  if(!(v>=100)){err=L().bt_min;return up()}if(v>bal){err=L().bt_nomoney;return up()}
  bal-=v;bets.unshift({id:Date.now().toString(36)+(++bseq),kind:"h",mid:hr.id,lg:"",ko:0,h:"",a:"",k:sel,stake:v,od:HR_PAY,st:"p",ret:0,ts:Date.now()});
  sel=null;inp.value="";err="";save();paintBal();refresh();chk()};
 bb.addEventListener("click",e=>{const c=e.target.closest(".btco");if(!c||!hr||hr.ph!=="w")return;const b=bets.find(x=>x.id===c.dataset.id&&x.st==="p");if(!b)return;
  b.x=1;b.st="c";b.ret=b.stake;b.tf=Date.now();bal+=b.stake;save();paintBal();refresh();chk()});
 function up(){const l=L(),r=hr;if(!r)return;
  if(rid!==r.id){rid=r.id;sel=null;err="";inp.value="";bsig=""}
  const mine=hrMine(r),op=open();if(sel!==null&&!op)sel=null;
  st.className="btst "+(r.ph==="r"?"l":r.ph==="d"?"f":"u");
  st.textContent=r.ph==="r"?"● "+l.bt_live:r.ph==="d"?l.hr_fin:l.hr_open;
  ck.textContent=r.ph==="w"?f(l.bt_soon,{t:mmss(r.cd)}):mmss(Math.min(HR_T,Math.floor(r.rt)))+" / "+mmss(HR_T);
  hb.forEach((b,i)=>{b.querySelector("small").textContent=hn(i);b.classList.toggle("on",sel===i);b.classList.toggle("mine",!!mine&&mine.k===i);b.disabled=!op});
  q(".hrpk").textContent=l.hr_pick;
  const note=mine?l.hr_lock:r.ph==="w"?"":l.hr_closed;lock.hidden=!note;lock.textContent=note?"🔒 "+note:"";
  res.hidden=r.ph!=="d";if(r.ph==="d"){res.textContent=f(l.hr_win,{n:"#"+(r.win+1)+" "+hn(r.win)});res.style.borderColor=HORSES[r.win].c}
  slip.hidden=sel===null;go.textContent=l.bt_place;all.textContent=l.bt_all;inp.placeholder=l.bt_ph;
  q(".btpick").textContent=sel===null?"":"#"+(sel+1)+" "+hn(sel)+" × "+HR_PAY.toFixed(2);
  const v=Math.round(parseFloat(inp.value)*100);info.textContent=err||(sel!==null&&v>0?f(l.bt_win,{s:fm(v),o:HR_PAY.toFixed(2),x:fm(payout(v,HR_PAY))}):"");
  const sg=mine?mine.id+mine.st+r.ph+lang:"";
  if(sg!==bsig){bsig=sg;bb.hidden=!mine;bb.innerHTML=mine?'<div class="btbet '+mine.st+'"><div><b>#'+(mine.k+1)+' '+esc(hn(mine.k))+'</b><small>'+fm(mine.stake)+' @ '+mine.od.toFixed(2)+'</small><small class="rt">'+f(l.bt_ret,{x:fm(payout(mine.stake,mine.od)),s:fm(mine.stake)})+'</small></div><div class="btbr">'
   +(mine.st==="p"?(r.ph==="w"?'<button type="button" class="btn btco" data-id="'+mine.id+'">'+f(l.bt_cancel,{x:fm(mine.stake)})+'</button>':'<em>'+l.bt_pend+'</em>'):'<em>'+(mine.st==="w"?l.bt_won+" "+fm(mine.ret):l.bt_lost)+'</em>')+'</div></div>':""}}
 return{el,up}}

function setTab(t){tab=t;["v","h"].forEach(k=>{$("bt-"+k).hidden=k!==t});
 document.querySelectorAll("#bttabs button").forEach(b=>b.classList.toggle("on",b.dataset.tab===t));
 if(t==="h")renderHist();refresh();hrLoop()}
$("bttabs").addEventListener("click",e=>{const b=e.target.closest("[data-tab]");if(b)setTab(b.dataset.tab)});
$("betopen").addEventListener("click",()=>{
 if(!started){started=true;for(let i=0;i<7;i++)M.push(mk(i<4));$("btlist").append(...M.map(card));hr=hrNew();const u=hrUI();$("hrmount").append(u.el);plists.push(u)}
 paintBal();refresh();last=Date.now();$("betpage").classList.add("open");document.body.style.overflow="hidden";setView("hub");chk()});
$("bback").onclick=()=>{if($("betpage").classList.contains("open")&&tab==="v"&&bview!=="hub"){setView("hub");return}unwatch();$("betpage").classList.remove("open")};
$("hubfb").onclick=()=>setView("fb");$("hubhr").onclick=()=>setView("hr");
document.addEventListener("keydown",e=>{if(e.key!=="Escape")return;if($("watchpage").classList.contains("open"))unwatch();else if($("betpage").classList.contains("open"))$("bback").click()});
const prev=setLang;setLang=function(l){prev(l);paintBal();refresh()};
// ===== Hokm / Pasur (4-player trump card game, free play) =====
(function(){
const $=id=>document.getElementById(id);
if(!$("hubhk"))return;
const SU=["♠","♥","♦","♣"],RED=[0,1,1,0],SN={en:["Spades","Hearts","Diamonds","Clubs"],fa:["پیک","دل","خشت","گشنیز"]};
// Optional: put real photo URLs here and some computer players will use them.
const HK_PHOTOS=[];
const S={en:{title:"Hokm",sub:"Your partner sits opposite you",match:"Play to",pts:"points",speed:"Speed",normal:"Normal",fast:"Fast",snd:"Sound",start:"Start game",how:"How to play",
 r1:"4 players in 2 teams. You and the player across from you are partners.",r2:"One player is the Hakem (ruler). He looks at his first 5 cards and picks the Hokm (trump suit). The first Hakem is whoever is dealt the first Ace.",r3:"Everyone gets 13 cards. You must follow the suit that was led. If you can't, play any card, and a Hokm card beats every other suit.",r4:"The highest Hokm card wins the trick, otherwise the highest card of the led suit. The winner leads next.",r5:"The first team to win 7 tricks takes the round: 1 point. Kot (7–0) is 2 points. Hakem-Kot is 3 points.",r6:"If the Hakem's team loses the round, the Hakem moves to the next player on the right. First team to the target points wins.",
 find:"Finding players…",us:"Us",them:"Them",hokm:"Hokm",you_n:"You",partner:"Partner",un:"Username",edit:"Edit",
 ace:"Dealing for the first Ace…",acehk:"{n} got the Ace and is the Hakem",youhk:"You are the Hakem. Choose the Hokm.",hkpick:"{n} is choosing the Hokm…",hkis:"Hokm is {s}",
 your:"Your turn · drag a card to the middle",yourf:"Your turn · follow {s}",only:"Only one card you can play",auto:"Time's up · auto-played",turn:"{n} is playing…",take:"{n} takes the trick",must:"You must follow {s}",
 rw:"Round won: +{p}",rl:"Round lost: +{p} for them",kot:"Kot!",hkot:"Hakem-Kot!",nr:"Next round…",
 won:"You won!",lost:"You lost",wonm:"Nice game!",lostm:"Good try. Want another go?",again:"Play again",exit:"Leave table",
 leave:"Leave the game?",leavem:"The current game will end.",stay:"Keep playing",lv:"Leave"},
fa:{title:"پاسور (حکم)",sub:"هم‌تیمی‌ت روبه‌روته",match:"بازی تا",pts:"امتیاز",speed:"سرعت",normal:"عادی",fast:"سریع",snd:"صدا",start:"شروع بازی",how:"طرز بازی",
 r1:"۴ بازیکن در ۲ تیم. تو و بازیکنِ روبه‌روت هم‌تیمی هستین.",r2:"یه نفر حاکمه. حاکم ۵ ورق اولش رو می‌بینه و حکم (خال برنده) رو اعلام می‌کنه. اولین حاکم کسیه که اولین آس بهش برسه.",r3:"به همه ۱۳ ورق می‌رسه. باید هم‌خال بازی کنی. اگه نداری هر ورقی بزن، و ورق حکم از همه‌ی خال‌های دیگه بالاتره.",r4:"بالاترین ورق حکم دست رو می‌بره، وگرنه بالاترین ورقِ هم‌خالِ اولین ورق. برنده‌ی دست، دست بعد رو شروع می‌کنه.",r5:"تیمی که اول ۷ دست ببره، دور رو می‌بره: ۱ امتیاز. کوت (۷ به ۰) ۲ امتیاز. حاکم‌کوت ۳ امتیاز.",r6:"اگه تیم حاکم ببازه، حاکمی به نفر سمت راست می‌ره. اولین تیمی که به امتیاز هدف برسه برنده‌ست.",
 find:"در حال پیدا کردن بازیکن…",us:"ما",them:"اونا",hokm:"حکم",you_n:"تو",partner:"هم‌تیمی",un:"نام کاربری",edit:"ویرایش",
 ace:"پخش برای اولین آس…",acehk:"{n} آس گرفت و حاکم شد",youhk:"تو حاکمی. حکم رو انتخاب کن.",hkpick:"{n} داره حکم رو انتخاب می‌کنه…",hkis:"حکم {s} شد",
 your:"نوبت توئه · ورق رو بکش وسط میز",yourf:"نوبت توئه · {s} بزن",only:"فقط یه ورق می‌تونی بزنی",auto:"وقت تموم شد · خودکار بازی شد",turn:"{n} داره بازی می‌کنه…",take:"{n} دست رو برد",must:"باید {s} بزنی",
 rw:"دور رو بردین: +{p}",rl:"دور رو باختین: +{p} برای اونا",kot:"کوت!",hkot:"حاکم‌کوت!",nr:"دور بعد…",
 won:"بردی!",lost:"باختی",wonm:"بازی قشنگی بود!",lostm:"خوب بازی کردی. یه دور دیگه؟",again:"بازی دوباره",exit:"ترک میز",
 leave:"بازی رو ترک می‌کنی؟",leavem:"بازی فعلی تموم می‌شه.",stay:"ادامه بازی",lv:"ترک"}};
const s=()=>S[lang],tp=(t,o)=>t.replace(/\{(\w+)\}/g,(_,k)=>o&&o[k]!=null?o[k]:""),nf=n=>(+n).toLocaleString(lang==="fa"?"fa-IR":"en-US"),sn=i=>SU[i]+"\uFE0E "+SN[lang][i];

/* ---------- computer players: names, usernames and profile pictures ---------- */
const NM=[["Ali","علی"],["Mehdi","مهدی"],["Reza","رضا"],["Amir","امیر"],["Hossein","حسین"],["Arash","آرش"],["Kian","کیان"],["Navid","نوید"],["Sina","سینا"],["Payam","پیام"],["Saeed","سعید"],["Farhad","فرهاد"],["Babak","بابک"],["Omid","امید"],["Pouya","پویا"],["Shahab","شهاب"],["Daniel","دانیال"],["Kaveh","کاوه"]];
const NF=[["Sara","سارا"],["Maryam","مریم"],["Neda","ندا"],["Parisa","پریسا"],["Niloofar","نیلوفر"],["Shirin","شیرین"],["Mina","مینا"],["Zahra","زهرا"],["Negar","نگار"],["Atefeh","عاطفه"],["Samira","سمیرا"],["Hasti","هستی"],["Yasaman","یاسمن"],["Ronak","رونک"]];
const LN=[["Rezaei","رضایی"],["Karimi","کریمی"],["Ahmadi","احمدی"],["Hosseini","حسینی"],["Moradi","مرادی"],["Jafari","جعفری"],["Tehrani","تهرانی"],["Sadeghi","صادقی"],["Mohammadi","محمدی"],["Najafi","نجفی"],["Kazemi","کاظمی"],["Farahani","فراهانی"],["Shams","شمس"],["Bagheri","باقری"]];
const WRD=["shadow","king","ace","joker","spade","hakem","kot","queen","tiger","wolf","night","pro","cool","lucky"];

const rr=sd=>{let a=sd>>>0;return()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}};
const pk=(r,a)=>a[Math.floor(r()*a.length)];
const sh=(h,k)=>{const n=parseInt(h.slice(1),16);return"#"+[n>>16,n>>8&255,n&255].map(v=>Math.max(0,Math.min(255,Math.round(v*(1+k)))).toString(16).padStart(2,"0")).join("")};
const BG=["#7fa6c9","#c9a27f","#8fbf9f","#b59ac9","#d9a0a0","#9aa7b8","#e0c88a","#6f8fa8","#a8c4c0","#c98f7f","#8d9bb5","#bfae9a"];
let gc=0;
function faceSVG(r,fem){
 const id="hf"+(++gc),skin=pk(r,["#f6dcc7","#efc9a8","#e2ae88","#cf9468","#b47a50","#8f5b3a","#6d432b","#f2d3b9"]),sd=sh(skin,-.2);
 const hc=pk(r,["#14100d","#241810","#3b271a","#5a3b25","#7a5632","#a37a45","#bdbdbd","#2c2018"]),hd=sh(hc,-.3),hl=sh(hc,.4);
 const cloth=pk(r,["#2f3a4f","#44546a","#6b2d3a","#2e5a4a","#1f1f27","#8b8f9c","#b6603a","#3c3c66","#d6d2c6","#254a6b"]);
 const ic=pk(r,["#3b2616","#2a1c12","#4a3a1f","#2f5d7a","#4d6b3a","#5a4630"]);
 const sty=fem?pk(r,["long","long","bun","hijab","hijab","wavy"]):pk(r,["short","side","curly","buzz","bald","short","side"]);
 const beard=fem?"none":pk(r,["none","none","stub","full","must","goat"]),glasses=r()<.2,smile=pk(r,["c","o","c"]),scarf=pk(r,["#1c1c24","#2b3a5c","#6b2038","#cdbfa8","#4f5b3d","#8a6a86","#e8e4dc"]);
 const head="M31.5 44C31.5 28 40 24.5 50 24.5C60 24.5 68.5 28 68.5 44C68.5 58 61 70 50 70C39 70 31.5 58 31.5 44Z";
 const brow=sty==="hijab"||sty==="bald"?sh(skin,-.55):hd;
 let h='<defs><linearGradient id="'+id+'b" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="'+pk(r,BG)+'"/><stop offset="1" stop-color="'+pk(r,BG)+'"/></linearGradient>'
 +'<radialGradient id="'+id+'s" cx=".38" cy=".32" r=".85"><stop offset="0" stop-color="'+sh(skin,.08)+'"/><stop offset="1" stop-color="'+sh(skin,-.17)+'"/></radialGradient>'
 +'<linearGradient id="'+id+'l" x1="0" x2="1"><stop offset=".45" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".24"/></linearGradient>'
 +'<radialGradient id="'+id+'v" cx=".5" cy=".45" r=".72"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".38"/></radialGradient>'
 +'<radialGradient id="'+id+'k"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient></defs><rect width="100" height="100" fill="url(#'+id+'b)"/>'
 +'<g opacity=".8"><circle cx="'+(8+r()*25)+'" cy="'+(10+r()*25)+'" r="'+(10+r()*12)+'" fill="'+pk(r,BG)+'"/><circle cx="'+(65+r()*30)+'" cy="'+(10+r()*40)+'" r="'+(14+r()*12)+'" fill="url(#\'+id+\'k)"/><circle cx="'+(40+r()*30)+'" cy="'+(70+r()*20)+'" r="'+(16+r()*10)+'" fill="url(#\'+id+\'k)"/></g>';
 if(sty==="hijab"){h+='<path d="M10 100C16 84 24 70 25 50C22 16 78 16 75 50C76 70 84 84 90 100Z" fill="'+scarf+'"/>'}
 else{h+='<path d="M8 100C10 82 26 74 43 73L50 80L57 73C74 74 90 82 92 100Z" fill="'+cloth+'"/>';
  if(fem&&(sty==="long"||sty==="wavy"))h+='<path d="M29 46C24 18 76 18 71 46C72 62 76 74 80 92L20 92C24 74 28 62 29 46Z" fill="'+hc+'"/>';
  h+='<path d="M43 62L43 76Q50 81 57 76L57 62Z" fill="'+sd+'"/><path d="M43 73L50 83L57 73Z" fill="'+sd+'"/><path d="M43 73L50 85L57 73" fill="none" stroke="'+sh(cloth,-.3)+'" stroke-width="1.6"/>';
  h+='<ellipse cx="31" cy="49" rx="3" ry="5" fill="'+sd+'"/><ellipse cx="69" cy="49" rx="3" ry="5" fill="'+sd+'"/>'}
 h+='<path d="'+head+'" fill="url(#'+id+'s)"/><path d="'+head+'" fill="url(#'+id+'l)"/>';
 if(beard==="stub")h+='<path d="M32 50C32 66 40 72 50 72C60 72 68 66 68 50C66 60 60 63 50 63C40 63 34 60 32 50Z" fill="'+hc+'" opacity=".35"/>';
 if(beard==="full")h+='<path d="M31.5 48C31 66 40 75 50 75C60 75 69 66 68.5 48C66 58 62 61 56 61.5Q50 59.5 44 61.5C38 61 34 58 31.5 48Z" fill="'+hc+'"/>';
 if(sty==="short")h+='<path d="M31 45C28 22 44 17 52 18C68 18 73 30 69 45C67 37 63 31 50 30.5C38 31 34 37 31 45Z" fill="'+hc+'"/>';
 if(sty==="side"||sty==="bun")h+='<path d="M31 45C28 21 46 15 56 18C70 21 72 33 69 45C66 36 58 30 44 33C38 35 33 39 31 45Z" fill="'+hc+'"/><path d="M40 24Q52 19 64 25" stroke="'+hl+'" fill="none" stroke-width="1.2" opacity=".6"/>'+(sty==="bun"?'<circle cx="50" cy="15" r="8" fill="'+hc+'"/>':"");
 if(sty==="long"||sty==="wavy")h+='<path d="M31 46C28 22 44 16 54 18C70 20 72 32 69 46C66 34 58 28 46 31C38 34 33 40 31 46Z" fill="'+hc+'"/>';
 if(sty==="curly"){for(let a=Math.PI;a<=Math.PI*2+.01;a+=Math.PI/8)h+='<circle cx="'+(50+Math.cos(a)*19).toFixed(1)+'" cy="'+(37+Math.sin(a)*17).toFixed(1)+'" r="6.5" fill="'+hc+'"/>';h+='<circle cx="50" cy="26" r="11" fill="'+hc+'"/>'}
 if(sty==="buzz")h+='<path d="M32 43C30 24 42 20 50 20C60 20 70 25 68 43C66 35 62 31 50 31C38 31 34 35 32 43Z" fill="'+hc+'" opacity=".5"/>';
 if(sty==="bald")h+='<ellipse cx="45" cy="29" rx="6" ry="2.5" fill="#fff" opacity=".15"/>';
 if(sty==="hijab")h+='<path fill-rule="evenodd" d="M25 50C22 16 78 16 75 50C76 70 84 84 90 100L10 100C16 84 24 70 25 50ZM33 47C33 33 41 27 50 27C59 27 67 33 67 47C67 59 60 68 50 68C40 68 33 59 33 47Z" fill="'+scarf+'"/><path d="M33 47C33 33 41 27 50 27" stroke="'+sh(scarf,.3)+'" stroke-width="1" fill="none" opacity=".6"/>';
 const bw=fem?1.1:1.7;
 h+='<path d="M36.5 41.8Q41 39 45.5 41.2" stroke="'+brow+'" stroke-width="'+bw+'" fill="none" stroke-linecap="round"/><path d="M54.5 41.2Q59 39 63.5 41.8" stroke="'+brow+'" stroke-width="'+bw+'" fill="none" stroke-linecap="round"/>';
 [41.5,58.5].forEach(x=>{h+='<ellipse cx="'+x+'" cy="47" rx="3.6" ry="2.2" fill="#f8f4f0"/><circle cx="'+x+'" cy="47" r="1.9" fill="'+ic+'"/><circle cx="'+x+'" cy="47" r=".9" fill="#111"/><circle cx="'+(x+.6)+'" cy="46.4" r=".45" fill="#fff"/><path d="M'+(x-3.8)+' 47Q'+x+' 43.6 '+(x+3.8)+' 47" stroke="'+sh(skin,-.5)+'" stroke-width="'+(fem?1.2:.9)+'" fill="none"/>'});
 h+='<path d="M50 48C48.5 54 46.8 56 48 57.6Q50 58.6 52 57.6C53.2 56 51.5 54 50 48" fill="none" stroke="'+sh(skin,-.35)+'" stroke-width=".9" opacity=".6"/>';
 if(fem)h+='<circle cx="38" cy="56" r="4" fill="#e58a8a" opacity=".22"/><circle cx="62" cy="56" r="4" fill="#e58a8a" opacity=".22"/>';
 if(beard==="must"||beard==="goat")h+='<path d="M42 60.5Q50 57 58 60.5Q54 62.5 50 61.5Q46 62.5 42 60.5Z" fill="'+hc+'"/>'+(beard==="goat"?'<path d="M45 66Q50 74 55 66Q50 69 45 66Z" fill="'+hc+'"/>':"");
 if(fem)h+='<path d="M44.5 63.5Q47.5 61.8 50 63Q52.5 61.8 55.5 63.5Q50 68 44.5 63.5Z" fill="'+pk(r,["#c2635f","#b04a55","#d0807a"])+'"/>';
 else if(smile==="o"&&beard!=="full")h+='<path d="M44 63Q50 70 56 63Q50 65 44 63Z" fill="#fff" stroke="#9a4a45" stroke-width=".8"/>';
 else h+='<path d="M44.5 63.5Q50 67 55.5 63.5" stroke="'+(beard==="full"?"#6a3a36":"#9a4a45")+'" stroke-width="1.5" fill="none" stroke-linecap="round"/>';
 if(glasses)h+='<g fill="rgba(255,255,255,.1)" stroke="#1a1a22" stroke-width="1.1"><rect x="36" y="43.5" width="11" height="8.5" rx="3"/><rect x="53" y="43.5" width="11" height="8.5" rx="3"/><path d="M47 47Q50 45.5 53 47" fill="none"/><path d="M36 46L31.5 45M64 46L68.5 45" fill="none"/></g>';
 return'<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" aria-hidden="true">'+h+'<rect width="100" height="100" fill="url(#'+id+'v)"/></svg>'}
function sceneSVG(r){const id="hs"+(++gc),a=pk(r,BG),b=pk(r,BG),e=pk(r,["🐱","🐶","🦅","🌸","🏔️","🌙","☕","⚽","🏎️","🎸","🌊","🦁","🌹","🎧","🐺","🚀"]);
 return'<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" aria-hidden="true"><defs><linearGradient id="'+id+'" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="'+a+'"/><stop offset="1" stop-color="'+b+'"/></linearGradient></defs><rect width="100" height="100" fill="url(#'+id+')"/><path d="M0 100V74L24 54L44 72L66 46L100 78V100Z" fill="rgba(0,0,0,.22)"/><text x="50" y="66" font-size="44" text-anchor="middle">'+e+'</text></svg>'}
function initSVG(r,ch){const id="hi"+(++gc),a=pk(r,["#e0562b","#2b6be0","#7a4fd0","#1f9d74","#c2418c","#d08a1f","#3b4a6b"]);
 return'<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" aria-hidden="true"><defs><linearGradient id="'+id+'" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="'+a+'"/><stop offset="1" stop-color="'+sh(a,-.35)+'"/></linearGradient></defs><rect width="100" height="100" fill="url(#'+id+')"/><text x="50" y="66" font-size="46" font-weight="800" fill="#fff" text-anchor="middle" font-family="system-ui,sans-serif">'+ch+'</text></svg>'}
const noneSVG='<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" aria-hidden="true"><rect width="100" height="100" fill="#3a4250"/><circle cx="50" cy="38" r="17" fill="#7b8596"/><ellipse cx="50" cy="96" rx="32" ry="26" fill="#7b8596"/></svg>';
const meSVG='<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" aria-hidden="true"><defs><linearGradient id="hkme" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffc857"/><stop offset="1" stop-color="#ff7a6b"/></linearGradient></defs><rect width="100" height="100" fill="url(#hkme)"/><circle cx="50" cy="38" r="16" fill="#fff" opacity=".92"/><ellipse cx="50" cy="96" rx="30" ry="25" fill="#fff" opacity=".92"/></svg>';

const usedH=new Set();
function mkProfile(){
 const r=rr(Math.random()*4294967296),fem=r()<.45,nm=pk(r,fem?NF:NM),ln=pk(r,LN),f=nm[0].toLowerCase(),l=ln[0].toLowerCase();let handle;
 if(usedH.size>300)usedH.clear();
 do{const p=[()=>f+"_"+l,()=>f+Math.floor(r()*99),()=>f+"."+l+Math.floor(r()*90+10),()=>pk(r,WRD)+"_"+f,()=>"x"+f+"x"+Math.floor(r()*9),()=>f+l[0]+(1360+Math.floor(r()*45)),()=>pk(r,WRD)+Math.floor(r()*999)];handle="@"+p[Math.floor(r()*p.length)]()}while(usedH.has(handle));usedH.add(handle);
 const roll=r();let av;
 if(roll<.6)av=HK_PHOTOS.length&&r()<.5?'<img alt="" src="'+esc(pk(r,HK_PHOTOS))+'" style="width:100%;height:100%;object-fit:cover">':faceSVG(r,fem);
 else if(roll<.72)av=sceneSVG(r);else if(roll<.86)av=initSVG(r,nm[0][0]);else av=noneSVG;
 return{name:[nm[0]+" "+ln[0],nm[1]+" "+ln[1]],handle,av,spd:pk(r,[.35,.5,.8,1,1.3,1.8,2.4])}}


/* ---------- cards ---------- */
const RK=r=>r<11?String(r):"JQKA"[r-11];
const PIPS={2:[[50,32],[50,108]],3:[[50,32],[50,70],[50,108]],4:[[34,32],[66,32],[34,108],[66,108]],5:[[34,32],[66,32],[50,70],[34,108],[66,108]],6:[[34,32],[66,32],[34,70],[66,70],[34,108],[66,108]],7:[[34,32],[66,32],[50,51],[34,70],[66,70],[34,108],[66,108]],8:[[34,32],[66,32],[50,51],[34,70],[66,70],[50,89],[34,108],[66,108]],9:[[34,32],[66,32],[34,57],[66,57],[50,70],[34,83],[66,83],[34,108],[66,108]],10:[[34,32],[66,32],[50,45],[34,57],[66,57],[34,83],[66,83],[50,95],[34,108],[66,108]]};
const defs='<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>'
 +'<symbol id="hks0" viewBox="0 0 100 100"><path d="M50 4C60 26 94 40 94 62C94 78 82 86 70 86C62 86 56 82 54 77C55 86 58 92 66 96L34 96C42 92 45 86 46 77C44 82 38 86 30 86C18 86 6 78 6 62C6 40 40 26 50 4Z"/></symbol>'
 +'<symbol id="hks1" viewBox="0 0 100 100"><path d="M50 92C10 60 4 40 4 30C4 14 16 6 28 6C38 6 46 12 50 20C54 12 62 6 72 6C84 6 96 14 96 30C96 40 90 60 50 92Z"/></symbol>'
 +'<symbol id="hks2" viewBox="0 0 100 100"><path d="M50 3C58 24 78 38 92 50C78 62 58 76 50 97C42 76 22 62 8 50C22 38 42 24 50 3Z"/></symbol>'
 +'<symbol id="hks3" viewBox="0 0 100 100"><circle cx="50" cy="27" r="21"/><circle cx="26" cy="62" r="21"/><circle cx="74" cy="62" r="21"/><path d="M50 50C50 76 44 90 32 97L68 97C56 90 50 76 50 50Z"/></symbol></defs></svg>';
const us=(i,x,y,w,fl)=>'<use href="#hks'+i+'" x="'+(x-w/2)+'" y="'+(y-w/2)+'" width="'+w+'" height="'+w+'"'+(fl?' transform="rotate(180 '+x+' '+y+')"':"")+'/>';
function faceHTML(c){const col=RED[c.s]?"#d4202f":"#15171f",k=RK(c.r);let g='';
 if(c.r===14)g+=us(c.s,50,70,50);
 else if(c.r>10){g+='<rect x="22" y="28" width="56" height="84" rx="5" fill="'+(RED[c.s]?"#fdeceb":"#eceef4")+'" stroke="'+col+'" stroke-width="1.6"/><rect x="26" y="32" width="48" height="76" rx="3" fill="none" stroke="'+col+'" stroke-width=".6" opacity=".6"/>'
  +(c.r>11?'<path transform="translate(50 52)" d="M-13 9L-13 -5L-6 2L0 -9L6 2L13 -5L13 9Z" fill="#e0a82a" stroke="#9a6a10" stroke-width=".8"/>':'<path transform="translate(50 52)" d="M-10 8Q0 -10 10 8Q0 2 -10 8Z" fill="#2b6be0" opacity=".85"/>')
  +'<text x="50" y="86" font-size="30" font-weight="700" text-anchor="middle" font-family="Georgia,serif" fill="'+col+'">'+k+'</text>'+us(c.s,50,98,12)+us(c.s,50,40,10,1)}
 else PIPS[c.r].forEach(p=>g+=us(c.s,p[0],p[1],c.r<4?26:22,p[1]>70));
 const corner='<text x="12" y="20" font-size="'+(c.r===10?15:18)+'" font-weight="800" text-anchor="middle" font-family="Georgia,serif" fill="'+col+'">'+k+'</text>'+us(c.s,12,31,11);
 return'<svg viewBox="0 0 100 140" width="100%" height="100%" fill="'+col+'" aria-hidden="true">'+corner+'<g transform="rotate(180 50 70)">'+corner+'</g>'+g+'</svg>'}


/* ---------- sound effects (synthesized with Web Audio, no files) ---------- */
let AC=null,OUT=null,NB=null,snd=true;try{snd=localStorage.getItem("hk_snd")!=="0"}catch(e){}
function ac(){try{if(!AC){const C=window.AudioContext||window.webkitAudioContext;if(!C)return null;AC=new C();const cp=AC.createDynamicsCompressor(),mg=AC.createGain();mg.gain.value=.9;cp.connect(mg);mg.connect(AC.destination);OUT=cp;NB=AC.createBuffer(1,AC.sampleRate,AC.sampleRate);const d=NB.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1}if(AC.state==="suspended")AC.resume()}catch(e){return null}return AC}
function nz(t,d,type,f0,f1,v,q){const s=AC.createBufferSource();s.buffer=NB;const f=AC.createBiquadFilter();f.type=type;f.Q.value=q||1;f.frequency.setValueAtTime(f0,t);if(f1)f.frequency.exponentialRampToValueAtTime(f1,t+d);const g=AC.createGain();g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);s.connect(f);f.connect(g);g.connect(OUT);s.start(t,Math.random()*.5);s.stop(t+d+.02)}
function tn(t,f0,d,v,type,f1){const o=AC.createOscillator();o.type=type||"sine";o.frequency.setValueAtTime(f0,t);if(f1)o.frequency.exponentialRampToValueAtTime(f1,t+d);const g=AC.createGain();g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+.012);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g);g.connect(OUT);o.start(t);o.stop(t+d+.03)}
const arp=(t,fs,gap,d,v,ty)=>fs.forEach((f,i)=>tn(t+i*gap,f,d,v,ty||"triangle"));
const SFX={
 deal:t=>nz(t,.05,"bandpass",3800,1800,.35,1.2),
 play:t=>{nz(t,.09,"lowpass",1800,500,.7);tn(t,170,.11,.4,"sine",60)},
 shuffle:t=>{for(let i=0;i<10;i++)nz(t+i*.045,.05,"bandpass",2500+Math.random()*1500,1500,.22,.8)},
 collect:t=>nz(t,.32,"bandpass",500,2600,.3,.9),
 turn:t=>{tn(t,880,.14,.12);tn(t+.09,1318,.16,.1)},
 ding:t=>tn(t,988,.3,.12,"sine"),
 click:t=>tn(t,700,.05,.15,"triangle"),
 pop:t=>tn(t,420,.12,.15,"sine",900),
 err:t=>tn(t,160,.14,.2,"square",110),
 hokm:t=>arp(t,[523,659,784,1047],.08,.35,.14),
 rw:t=>arp(t,[523,659,784],.09,.3,.15),
 kot:t=>{arp(t,[523,659,784,1047,1319],.07,.4,.17);tn(t,131,.6,.2,"sine")},
 rl:t=>arp(t,[392,330,262],.13,.3,.14,"sine"),
 win:t=>{arp(t,[523,659,784,1047,784,1047,1319],.11,.45,.17);[523,659,784].forEach(f=>tn(t+.8,f,1,.1,"sine"))},
 lose:t=>arp(t,[330,294,262,196],.2,.5,.15,"sine")};
function sfx(n){if(!snd)return;const a=ac();if(!a)return;try{SFX[n](a.currentTime)}catch(e){}}
function setSnd(v){snd=v;try{localStorage.setItem("hk_snd",v?"1":"0")}catch(e){}const m=$("hkmute");if(m)m.textContent=v?"🔊":"🔇";if(v){ac();sfx("click")}}

/* ---------- state ---------- */
let user=Player.name;
let SAT=0,SAB=0,gid=0,G=null,cards=null,hands,deck,trick,hokm,hakem,scores,tw,target=7,fast=false,profs,pc,W_=0,H_=0,cw=60,ch=84;
const wait=ms=>new Promise((res,rej)=>{const g=gid;setTimeout(()=>g===gid?res():rej("abort"),fast?ms*.55:ms)});
const shuf=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const nm=i=>i===0?user:profs[i].name[0].split(" ")[0];
const team=i=>i%2;
const tx=(id,v)=>{const e=$(id);if(e.textContent!==v)e.textContent=v};

/* ---------- DOM ---------- */
const pg=document.createElement("div");pg.className="page gpage hkpage";pg.id="hokmpage";pg.setAttribute("role","dialog");pg.setAttribute("aria-label","Hokm");
pg.innerHTML=defs+'<button class="hkmute" id="hkmute" type="button" aria-label="Sound"></button><div class="gtop"><button class="btn" id="hkx" aria-label="Back"><svg class="gi" viewBox="0 0 24 24" aria-hidden="true"><path d="M15 6l-6 6 6 6"/></svg></button><b data-hk="title"></b><span></span></div>'
+'<div class="hkmain"><div class="hklobby" id="hklobby"></div><div class="hkgame" id="hkgame" hidden>'
+'<div class="hksb"><div class="hkt2 us"><small data-hk="us"></small><b id="hkpu">0</b><em class="pips" id="hkpipU"></em></div><div class="hkmid"><span class="hkbadge" id="hkhk">–</span><small data-hk="hokm"></small></div><div class="hkt2 them"><small data-hk="them"></small><b id="hkpt">0</b><em class="pips t" id="hkpipT"></em></div></div>'
+'<div class="hkt" id="hkt"><i id="hksa"></i><div class="hkring"></div><div id="hkseats"></div><div class="hkcards" id="hkcards"></div><div class="hkban" id="hkban"></div><div class="hkpick" id="hkpick" hidden></div><div class="hksay" id="hksay" aria-live="polite"></div><button class="hkchat" id="hkchat" type="button" aria-label="Quick chat" aria-expanded="false">💬</button><div class="hkqm" id="hkqm" dir="rtl" hidden></div><div class="hkres" id="hkres" hidden></div></div>'
+'<div class="hkbar" id="hkmsg" role="status"></div></div></div>';
document.body.appendChild(pg);

function paintTxt(){pg.querySelectorAll("[data-hk]").forEach(e=>{const v=s()[e.dataset.hk];if(e.textContent!==v)e.textContent=v})}
function lobby(){const l=s();user=Player.name;
 const fan=[[14,0],[13,1],[12,2],[11,3],[10,0]].map((a,i)=>'<div class="mc" style="transform:rotate('+(i-2)*14+'deg)">'+faceHTML({r:a[0],s:a[1]})+'</div>').join("");
 const chip=(a,on,t)=>'<button type="button" class="btn btchip'+(on?" on":"")+'" '+a+'>'+t+'</button>';
 $("hklobby").innerHTML='<div class="hkhero"><div class="hkfan">'+fan+'</div><h1>'+l.title+'</h1><p>'+l.sub+'</p></div>'
 +'<div class="hkopts"><div class="hkopt"><span>'+l.un+'</span><div><span class="hkun">@'+esc(user)+'</span>'+chip('data-edit="1"',0,l.edit)+'</div></div><div class="hkopt"><span>'+l.match+'</span><div>'+[3,7].map(n=>chip('data-t="'+n+'"',target===n,nf(n)+" "+l.pts)).join("")+'</div></div>'
 +'<div class="hkopt"><span>'+l.speed+'</span><div>'+chip('data-sp="0"',!fast,l.normal)+chip('data-sp="1"',fast,l.fast)+'</div></div>'
 +'<div class="hkopt"><span>'+l.snd+'</span><div>'+chip('data-snd="1"',snd,snd?"🔊":"🔇")+'</div></div></div>'
 +'<button class="btn primary hkgo" id="hkgo" type="button">'+l.start+'</button>'
 +'<details class="hkrules"><summary>'+l.how+'</summary><ol>'+[1,2,3,4,5,6].map(n=>'<li>'+l["r"+n]+'</li>').join("")+'</ol></details>'}
$("hklobby").addEventListener("click",e=>{
 if(e.target.closest("[data-edit]")){Player.ask(lobby,true);return}
 if(e.target.closest("[data-snd]")){setSnd(!snd);lobby();return}
 const sp=e.target.closest("[data-sp]");if(sp){fast=sp.dataset.sp==="1";pg.classList.toggle("fast",fast);lobby();return}
 const t=e.target.closest("[data-t]");if(t){target=+t.dataset.t;lobby();return}
 if(e.target.closest("#hkgo"))start()});

/* ---------- avatar from the player name ---------- */
const hsh=t=>{let h=2166136261;for(const q of t){h^=q.codePointAt(0);h=Math.imul(h,16777619)}return h>>>0};
const myAv=()=>initSVG(rr(hsh(user)),[...user][0].toUpperCase());

/* ---------- layout ---------- */
function geo(){const t=$("hkt");if(!t||!t.clientWidth)return;W_=t.clientWidth;H_=t.clientHeight;const a=getComputedStyle($("hksa"));SAT=parseFloat(a.paddingTop)||0;SAB=parseFloat(a.paddingBottom)||0;cw=Math.max(44,Math.min(84,W_*.19));ch=cw*1.4;t.style.setProperty("--cw",cw+"px");t.style.setProperty("--ch",ch+"px");pg.style.setProperty("--ch",ch+"px")}
const CX=()=>W_/2,CY=()=>H_*.47;
const pilePos=q=>[[W_-30,H_-SAB-ch-64],[W_-30,H_*.47+110],[W_/2+74,44],[30,H_*.47+110]][q];
function place(c){
 if(!W_)return;const p=c.p,cx=CX(),cy=CY();let x=cx,y=cy,r=0,sc=.92,z=1,up=false;
 if(p.t==="deck"){x=cx+(c.sx||0)+(c.dz%7)*.12;y=cy-(c.dz%9)*.2;sc=.9;z=c.dz}
 else if(p.t==="hand"){const h=hands[p.s],n=h.length,i=h.indexOf(c),d=i-(n-1)/2;z=120+i;
  if(p.s===0){const sp=Math.min(cw*.64,(W_-cw-16)/Math.max(1,n-1));x=cx+d*sp;y=H_-SAB-ch*.5-28+d*d*.28-(c.m==="ok"?12:0);r=d*1.7;sc=1;up=true;if(c.dg){x=c.dg[0];y=c.dg[1];r=0;sc=1.08;z=300}}
  else if(p.s===2){const sp=Math.min(13,W_*.5/Math.max(n,1));x=cx-d*sp;y=SAT+150+ch*.275;r=-d*1.2;sc=.55}
  else{const sp=Math.min(12,H_*.34/Math.max(n,1));y=H_*.47+d*sp;x=p.s===1?W_-ch*.28-6:ch*.28+6;r=90;sc=.55}}
 else if(p.t==="trick"){const o=[[0,.42*ch],[.64*cw,.04*ch],[0,-.42*ch],[-.64*cw,.04*ch]][p.s];x=cx+o[0];y=cy+o[1];r=c.rt||0;sc=.95;z=200+(c.k||0);up=true}
 else if(p.t==="pile"){const q=pilePos(p.s);x=q[0]+(c.pi%4)*.6;y=q[1]-c.pi*.3;r=(c.rt||0)*3;sc=.34;z=60+c.pi}
 const e=c.el,tr="translate3d("+(x-cw/2)+"px,"+(y-ch/2)+"px,0) rotate("+r+"deg) scale("+sc+")";
 if(up&&!c.fb){c.fb=1;e.firstChild.firstChild.innerHTML=faceHTML(c)}
 if(c.tp!==tr){c.tp=tr;e.style.transform=tr}if(c.zz!==z){c.zz=z;e.style.zIndex=z}
 const k=(up?1:0)+(c.m==="ok"?2:c.m==="no"?4:0)+(c.hl?8:0)+(c.dg?32:0);if(c.ck!==k){c.ck=k;e.classList.toggle("up",up);e.classList.toggle("ok",c.m==="ok");e.classList.toggle("no",c.m==="no");e.classList.toggle("hl",!!c.hl);e.classList.toggle("drg",!!c.dg)}}
const layout=()=>{if(hands)hands.forEach(h=>h.forEach(place))};
let rq=0;function relayout(){if(rq)return;rq=requestAnimationFrame(()=>{rq=0;geo();if(!cards)return;cards.forEach(place);seatPos()})}
function seatPos(){const E=q=>document.querySelector('.hks[data-s="'+q+'"]');if(!E(0)||!W_)return;
 const fh=Math.min(12,H_*.34/13)*6+cw*.275,t=Math.max(SAT+170,H_*.47-fh-86);
 E(0).style.cssText="left:10px;top:"+(H_-SAB-ch-128)+"px";E(2).style.cssText="left:50%;top:"+(SAT+76)+"px;transform:translateX(-50%)";E(1).style.cssText="right:6px;top:"+t+"px";E(3).style.cssText="left:6px;top:"+t+"px"}
function buildSeats(){$("hkseats").innerHTML=[0,1,2,3].map(q=>'<div class="hks" data-s="'+q+'"><div class="hka"><span class="hkav">'+(q?'<i class="hksp"></i>':myAv())+'</span><i class="hkcr">👑</i><span class="hkdots"><b></b><b></b><b></b></span></div><div class="hkn">'+(q?"…":"@"+esc(user))+'</div>'+(q===2?'<span class="hktag" data-hk="partner">'+s().partner+'</span>':"")+'</div>').join("");seatPos()}
const seatEl=q=>document.querySelector('.hks[data-s="'+q+'"]');
function setSeat(q){const e=seatEl(q),p=profs[q];e.querySelector(".hkav").innerHTML=p.av;e.querySelector(".hkn").textContent=p.handle;e.classList.add("pop");sfx("pop")}
function mkCards(){if(cards)return;cards=[];const box=$("hkcards");let i=0;for(let q=0;q<4;q++)for(let r=2;r<=14;r++){const c={s:q,r,p:{t:"deck"},rt:0,m:"",dz:0,i:i++},e=document.createElement("div");e.className="hkc";e.dataset.i=c.i;e.innerHTML='<div class="i"><div class="f"></div><div class="b"></div></div>';c.el=e;box.appendChild(e);cards.push(c)}}

/* ---------- messages ---------- */
function say(k,v){if(G)G.last=[k,v];tx("hkmsg",k?tp(s()[k],v):"")}
function banner(h,ms){const b=$("hkban");b.innerHTML=h;b.classList.remove("show");void b.offsetWidth;b.classList.add("show");const g=gid;setTimeout(()=>{if(g===gid)b.classList.remove("show")},ms||1500)}
function hud(){tx("hkpu",nf(scores[0]));tx("hkpt",nf(scores[1]));["U","T"].forEach((k,i)=>{const e=$("hkpip"+k),key=tw[i];if(e.dataset.k!==""+key){e.dataset.k=key;e.innerHTML=[0,1,2,3,4,5,6].map(n=>"<i"+(n<key?" class=on":"")+"></i>").join("")}});
 $("hkhk").innerHTML=hokm==null?"–":'<span class="'+(RED[hokm]?"r":"")+'">'+SU[hokm]+"\uFE0E</span>";
 [0,1,2,3].forEach(q=>seatEl(q).classList.toggle("hkr",q===hakem))}
function turnMark(q){[0,1,2,3].forEach(i=>{const e=seatEl(i);if(e.classList.contains("turn")!==(i===q))e.classList.toggle("turn",i===q)})}
const think=(q,on)=>seatEl(q).classList.toggle("think",on);

/* ---------- rules ---------- */
const beats=(a,b)=>a.s===b.s?a.r>b.r:(a.s===hokm&&b.s!==hokm);
function legal(q){const h=hands[q];if(!trick.length)return h.slice();const f=h.filter(c=>c.s===trick[0].c.s);return f.length?f:h.slice()}
function winner(){let b=trick[0];for(let i=1;i<trick.length;i++)if(beats(trick[i].c,b.c))b=trick[i];return b}
const val=c=>c.r+(c.s===hokm?20:0),low=a=>a.slice().sort((x,y)=>val(x)-val(y))[0];
function cpuHokm(q){const sc=[0,0,0,0];hands[q].forEach(c=>sc[c.s]+=1.5+(c.r===14?5:c.r===13?4:c.r===12?3:c.r===11?2:c.r>=9?1:0));let b=0;for(let i=1;i<4;i++)if(sc[i]>sc[b]||(sc[i]===sc[b]&&Math.random()<.5))b=i;return b}
function cpuPick(q){const lg=legal(q);if(lg.length===1)return lg[0];const pr=(q+2)%4;
 if(!trick.length){const A=lg.filter(c=>c.r===14&&c.s!==hokm);if(A.length)return A[0];const tr=lg.filter(c=>c.s===hokm).sort((a,b)=>b.r-a.r);if(team(q)===team(hakem)&&tr.length>=4)return tr[0];
  const no=lg.filter(c=>c.s!==hokm);if(no.length){const K=no.filter(c=>c.r===13);if(K.length&&Math.random()<.6)return K[0];return low(no)}return low(lg)}
 const w=winner(),pw=w.s===pr,last=trick.length===3,wins=lg.filter(c=>beats(c,w.c)).sort((a,b)=>val(a)-val(b));
 if(pw){if(!last&&w.c.r<11&&w.c.s!==hokm&&wins.length&&Math.random()<.45)return wins[0];return low(lg)}
 if(wins.length)return wins[0];return low(lg)}

/* ---------- animation helpers ---------- */
async function gather(){const all=shuf(cards.slice());all.forEach((c,i)=>{c.p={t:"deck"};c.dz=i;c.m="";c.hl=0;c.dg=null;c.rt=0;c.sx=0});deck=all.slice();hands=[[],[],[],[]];trick=[];pc=[0,0,0,0];all.forEach(place);await wait(750)}
async function riffle(){sfx("shuffle");for(let k=0;k<2;k++){deck.forEach((c,i)=>{c.sx=(i%2?-1:1)*(40+k*10);place(c)});await wait(230);deck.forEach(c=>{c.sx=0;place(c)});await wait(260)}}
async function deal(n){for(let k=0;k<4;k++){const q=(hakem+k)%4;for(let j=0;j<n;j++){const c=deck.pop();c.p={t:"hand",s:q};hands[q].push(c);hands[q].forEach(place);sfx("deal");await wait(70)}}await wait(250)}
function sortMine(){const ord=[0,1,3,2];hands[0].sort((a,b)=>(a.s===hokm?-1:b.s===hokm?1:ord[a.s]-ord[b.s])||b.r-a.r);hands[0].forEach(place)}
function pickHokm(){return new Promise(res=>{const bx=$("hkpick");bx.innerHTML=[0,1,3,2].map(i=>'<button type="button" class="hkpb'+(RED[i]?" r":"")+'" data-i="'+i+'"><b>'+SU[i]+"\uFE0E</b><small>"+SN[lang][i]+"</small></button>").join("");bx.hidden=false;G.pick=i=>{bx.hidden=true;G.pick=null;res(i)}})}
$("hkpick").addEventListener("click",e=>{const b=e.target.closest("[data-i]");if(b&&G&&G.pick){sfx("click");G.pick(+b.dataset.i)}});
const yourMsg=()=>say(trick.length?"yourf":"your",{s:trick.length?sn(trick[0].c.s):""});
async function human(){const lg=legal(0);turnMark(0);
 hands[0].forEach(c=>{c.m=lg.includes(c)?"ok":"no";place(c)});if(lg.length===1)say("only");else yourMsg();sfx("turn");return new Promise(res=>{G.wait=c=>{stopClock();res(c)};startClock()})}
const shake=el=>{el.classList.remove("shake");void el.offsetWidth;el.classList.add("shake")};
$("hkt").addEventListener("pointerdown",e=>{if(!G||!G.wait||G.drag||e.button>0)return;const el=e.target.closest(".hkc");if(!el)return;const c=cards[+el.dataset.i];if(!hands[0].includes(c))return;
 // keep the grab point under the finger, so the card does not jump when the drag starts
 const t=$("hkt"),r=t.getBoundingClientRect(),b=el.getBoundingClientRect(),x=b.left+b.width/2-r.left,y=b.top+b.height/2-r.top;
 G.drag={c,id:e.pointerId,sx:e.clientX,sy:e.clientY,x,y,px:x,py:y,moved:false,raf:0};try{t.setPointerCapture(e.pointerId)}catch(_){}});
const dragTo=(d,e)=>{d.px=d.x+e.clientX-d.sx;d.py=d.y+e.clientY-d.sy};
// the card counts as "in the middle" once it is clearly above the hand
const dropY=()=>H_-SAB-ch*1.45-28;
$("hkt").addEventListener("pointermove",e=>{const d=G&&G.drag;if(!d||e.pointerId!==d.id)return;
 if(!d.moved){if(Math.hypot(e.clientX-d.sx,e.clientY-d.sy)<6)return;d.moved=true;$("hkt").classList.add("dragging");sfx("click")}
 dragTo(d,e);
 if(!d.raf)d.raf=requestAnimationFrame(()=>{d.raf=0;if(G&&G.drag===d){d.c.dg=[d.px,d.py];place(d.c);$("hkt").classList.toggle("drop",d.c.m==="ok"&&d.py<dropY())}})});
function endDrag(e){const d=G&&G.drag;if(!d||e.pointerId!==d.id)return;G.drag=null;cancelAnimationFrame(d.raf);$("hkt").classList.remove("dragging","drop");const c=d.c,cancelled=e.type!=="pointerup";
 const must=()=>{sfx("err");say("must",{s:sn(trick[0].c.s)});shake(c.el)};
 if(!d.moved){if(!cancelled){if(c.m==="no")must();else if(c.m==="ok")yourMsg()}return}
 if(!cancelled)dragTo(d,e);const inZone=!cancelled&&d.py<dropY();c.dg=null;
 if(inZone&&c.m==="ok"&&G.wait){const w=G.wait;G.wait=null;hands[0].forEach(x=>{x.m="";if(x!==c)place(x)});w(c)}
 else{if(inZone&&c.m==="no")must();place(c)}}
["pointerup","pointercancel","lostpointercapture"].forEach(n=>$("hkt").addEventListener(n,endDrag));
async function cpu(q){turnMark(q);say("turn",{n:nm(q)});think(q,true);const p=profs[q];let d=(450+Math.random()*1500)*p.spd;if(Math.random()<.12)d+=1500*p.spd;if(hands[q].length<=2)d*=.45;await wait(Math.min(d,5200));think(q,false);return cpuPick(q)}
async function play(q,c){hands[q]=hands[q].filter(x=>x!==c);c.m="";c.k=trick.length;c.rt=Math.random()*14-7+(q===1?8:q===3?-8:0);c.p={t:"trick",s:q};trick.push({s:q,c});layout();place(c);sfx("play");await wait(560)}
async function take(w){turnMark(-1);const t=trick.slice();t.forEach(x=>x.c.hl=x.s===w.s);t.forEach(x=>place(x.c));seatEl(w.s).classList.add("win");if(w.s===0)sfx("ding");say("take",{n:nm(w.s)});await wait(1100);
 sfx("collect");t.forEach(x=>{x.c.hl=0;x.c.p={t:"pile",s:w.s};x.c.pi=pc[w.s]++;place(x.c)});seatEl(w.s).classList.remove("win");trick=[];tw[team(w.s)]++;hud();afterTrick(w,t.map(x=>x));await wait(520)}

/* ---------- quick chat: ready-made messages (always sent in Persian) ---------- */
const MSG={hurry:"بازی کن دیگه!",bravo:"آفرین",winning:"داریم می‌بریم",lost:"باختید که😂",rookie:"هنوز خیلی مونده حرفه ای بشی🍼",thanks:"ممنون از بازیت"};
let chatT=[],bub=[],lastBot=0,lastNudge=0,roundN=0,said={},mood=[1,1,1,1],myLast=0;
const later=(f,ms)=>{const g=gid;chatT.push(setTimeout(()=>{if(g===gid)f()},ms))};
const rnd=(a,b)=>a+Math.random()*(b-a),chance=p=>Math.random()<p;
function chatReset(){chatT.forEach(clearTimeout);chatT=[];bub.forEach(b=>b&&clearTimeout(b.t));bub=[];lastBot=0;lastNudge=0;roundN=0;said={};$("hksay").textContent="";chatMenu(false)}
function bubble(q,k){const t=$("hkt"),seat=seatEl(q);if(!seat||$("hkgame").hidden)return;
 if(bub[q]){clearTimeout(bub[q].t);bub[q].el.remove()}
 const el=document.createElement("div");el.className="hkbub s"+q;el.dir="rtl";el.textContent=MSG[k];
 // above my seat, below the other three, kept inside the table
 if(q===0)el.style.cssText="left:8px;bottom:"+(t.clientHeight-seat.offsetTop+16)+"px";
 else el.style.cssText="top:"+(seat.offsetTop+(q===2?66:80))+"px;"+(q===1?"right:6px":q===3?"left:6px":"left:50%;margin-left:-90px;width:180px");
 $("hksay").appendChild(el);sfx("pop");bub[q]={el,t:setTimeout(()=>el.remove(),3200)}}
// a computer player speaks after a human-like pause; limits keep the table from getting noisy
function botSay(q,k,p,o){o=o||{};if(!q||!chance(p*mood[q]))return false;const now=Date.now();
 if(!o.free&&(roundN>=3||now-lastBot<8000||said[q+k]))return false;
 lastBot=now;if(!o.free){roundN++;said[q+k]=1}
 later(()=>{if(!o.when||o.when())bubble(q,k)},o.delay||rnd(700,2000));return true}
const botOf=tm=>tm===0?2:chance(.5)?1:3;
function afterTrick(w,t){const tm=team(w.s),mine=tw[tm],theirs=tw[1-tm],mate=(w.s+2)%4,cut=w.c.s===hokm&&t[0].c.s!==hokm;
 if(mine>=7||theirs>=7)return;
 if(mine===6&&theirs<=3&&!said["l"+tm]){said["l"+tm]=1;if(botSay(botOf(tm),"lost",.35))return}
 if(mine===5&&mine-theirs>=2&&!said["w"+tm]){said["w"+tm]=1;if(botSay(botOf(tm),"winning",.5))return}
 if(cut&&t.some(x=>team(x.s)!==tm&&x.c.r>=13)&&botSay(w.s||2,"rookie",.15))return;
 botSay(mate,"bravo",cut?.3:w.c.r<=11?.18:.04)}
function afterRound(wt,kot){roundN=0;lastBot=0;if(kot)botSay(botOf(wt),"rookie",.6);else if(wt===0)botSay(2,"bravo",.3);else botSay(botOf(1),"bravo",.15)}
function afterMatch(){[1,2,3].forEach(q=>botSay(q,"thanks",.6,{free:1,delay:rnd(500,2200)}))}

/* ---------- my messages ---------- */
function chatMenu(on){const m=$("hkqm");if(on&&!m.firstChild)m.innerHTML=Object.keys(MSG).map(k=>'<button type="button" data-m="'+k+'">'+MSG[k]+'</button>').join("");m.hidden=!on;$("hkchat").setAttribute("aria-expanded",on)}
$("hkchat").onclick=()=>chatMenu($("hkqm").hidden);
$("hkt").addEventListener("pointerdown",e=>{if(!e.target.closest("#hkqm,#hkchat"))chatMenu(false)});
$("hkqm").addEventListener("click",e=>{const b=e.target.closest("[data-m]");if(!b||!G)return;chatMenu(false);
 const now=Date.now();if(now-myLast<3000)return;myLast=now;const k=b.dataset.m;bubble(0,k);
 // sometimes somebody answers
 if(k==="thanks")[1,2,3].forEach(q=>botSay(q,"thanks",.4,{free:1,delay:rnd(900,2600)}));
 else if(k==="winning"||k==="lost")botSay(botOf(1),"rookie",.25,{delay:rnd(1200,2600)})});

/* ---------- turn clock: a nudge may come at 10s, a card is auto-played at 15s ---------- */
const NUDGE_MS=10000,TURN_MS=15000;let nudgeT=0,autoT=0;
function stopClock(){clearTimeout(nudgeT);clearTimeout(autoT);const me=seatEl(0);if(me)me.classList.remove("tick")}
function startClock(){stopClock();if(!G||!G.wait||!$("hkres").hidden)return;const turn=G.wait,bar=seatEl(0);
 void bar.offsetWidth;bar.classList.add("tick"); // the countdown bar is pure CSS
 nudgeT=setTimeout(()=>{if(G&&G.wait===turn&&Date.now()-lastNudge>45000&&botSay([1,2,3][Math.random()*3|0],"hurry",.65,{free:1,delay:rnd(300,1800),when:()=>G&&G.wait===turn}))lastNudge=Date.now()},NUDGE_MS);
 autoT=setTimeout(()=>autoPlay(turn),TURN_MS)}
function autoPlay(turn,late){if(!G||G.wait!==turn)return;
 if(G.drag){ // a card is being dragged: allow a moment to finish
  if(!late){autoT=setTimeout(()=>autoPlay(turn,true),1500);return}
  const d=G.drag;G.drag=null;cancelAnimationFrame(d.raf);d.c.dg=null;$("hkt").classList.remove("dragging","drop")}
 const c=cpuPick(0);hands[0].forEach(x=>{x.m="";place(x)});say("auto");G.wait=null;turn(c)}

/* ---------- match flow ---------- */
async function round(first){
 tw=[0,0];hokm=null;hud();say("nr");
 await gather();await riffle();
 if(first){say("ace");let q=Math.floor(Math.random()*4),n=0;for(;;){const c=deck.pop();c.p={t:"trick",s:q};c.k=n++;c.rt=Math.random()*10-5;place(c);sfx("deal");await wait(340);if(c.r===14){hakem=q;break}q=(q+1)%4}
  seatEl(hakem).classList.add("win");hud();say("acehk",{n:nm(hakem)});banner('<div class="hkbig"><span>👑</span><small>'+nm(hakem)+"</small></div>",1600);await wait(1800);seatEl(hakem).classList.remove("win");await gather();await riffle()}
 hud();await deal(5);sortMine();
 if(hakem===0){say("youhk");sfx("turn");hokm=await pickHokm()}else{say("hkpick",{n:nm(hakem)});think(hakem,true);await wait((900+Math.random()*1500)*profs[hakem].spd);think(hakem,false);hokm=cpuHokm(hakem)}
 hud();say("hkis",{s:sn(hokm)});sfx("hokm");banner('<div class="hkbig"><span class="'+(RED[hokm]?"r":"")+'">'+SU[hokm]+'\uFE0E</span><small>'+s().hokm+"</small></div>",1500);await wait(1300);
 await deal(4);await deal(4);sortMine();await wait(300);
 let lead=hakem;
 while(tw[0]<7&&tw[1]<7){for(let k=0;k<4;k++){const q=(lead+k)%4,c=q===0?await human():await cpu(q);await play(q,c)}const w=winner();lead=w.s;await take(w)}
 const wt=tw[0]>=7?0:1,lt=tw[1-wt];let pts=1,msg="";
 if(lt===0){pts=team(hakem)===1-wt?3:2;msg=pts===3?s().hkot:s().kot}
 scores[wt]+=pts;hud();turnMark(-1);if(scores[wt]<target)afterRound(wt,lt===0);sfx(wt===0?(msg?"kot":"rw"):"rl");
 say(wt===0?"rw":"rl",{p:nf(pts)});banner('<div class="hkbig"><span class="'+(wt===0?"g":"l")+'">'+(msg||"+"+nf(pts))+"</span><small>"+tp(s()[wt===0?"rw":"rl"],{p:nf(pts)})+"</small></div>",2200);await wait(2500);
 if(team(hakem)!==wt)hakem=(hakem+1)%4;
 return scores.some(v=>v>=target)}
function start(){
 if(!user)return;usedH.add("@"+user.toLowerCase());ac();sfx("click");
 const id=++gid;G={id,done:false,last:null};scores=[0,0];hakem=-1;hokm=null;tw=[0,0];hands=null;
 profs=[{name:[s().you_n,s().you_n]},null,null,null];
 stopClock();chatReset();mood=[1,rnd(.5,1.3),rnd(.5,1.3),rnd(.5,1.3)];
 $("hklobby").hidden=true;$("hkgame").hidden=false;pg.classList.add("full");$("hkres").hidden=true;$("hkpick").hidden=true;
 buildSeats();mkCards();requestAnimationFrame(()=>{geo();cards.forEach(c=>{c.p={t:"deck"};c.dz=c.i;c.m="";c.dg=null;place(c)});seatPos();hud();paintTxt();run()})}
async function run(){
 try{say("find");for(let q=1;q<4;q++){profs[q]=mkProfile();await wait(500+Math.random()*700);setSeat(q)}
  await wait(600);let first=true,over=false;
  while(!over){over=await round(first);first=false}
  afterMatch();await new Promise(r=>later(r,3000));
  finish(scores[0]>=target?0:1)}
 catch(e){if(e!=="abort")console.error(e)}}
function finish(wt){if(G.done)return;G.done=true;chatMenu(false);const w=wt===0,l=s();sfx(w?"win":"lose");
 const r=$("hkres");r.innerHTML='<div class="hkrc '+(w?"w":"l")+'"><div class="hke">'+(w?"🏆":"🃏")+"</div><h2>"+(w?l.won:l.lost)+'</h2><p class="hksc">'+nf(scores[0])+" – "+nf(scores[1])+"</p><p>"+(w?l.wonm:l.lostm)+'</p><button class="btn primary hkgo" id="hkagain" type="button">'+l.again+'</button><button class="btn" id="hkout" type="button">'+l.exit+"</button></div>";r.hidden=false}
function toLobby(){gid++;G=null;stopClock();chatReset();$("hkt").classList.remove("dragging","drop");$("hkgame").hidden=true;pg.classList.remove("full");$("hklobby").hidden=false;lobby();paintTxt()}
function closeHk(){gid++;G=null;stopClock();chatReset();pg.classList.remove("open","full");document.body.classList.remove("hkon");$("hkgame").hidden=true;$("hklobby").hidden=false}
function askLeave(){stopClock();chatMenu(false);const l=s(),r=$("hkres");r.innerHTML='<div class="hkrc"><h2>'+l.leave+"</h2><p>"+l.leavem+'</p><button class="btn primary hkgo" id="hkstay" type="button">'+l.stay+'</button><button class="btn" id="hklv" type="button">'+l.lv+"</button></div>";r.hidden=false}
$("hkres").addEventListener("click",e=>{const id=e.target.closest("button");if(!id)return;
 if(id.id==="hkagain"){$("hkres").hidden=true;start()}else if(id.id==="hkout"){closeHk()}else if(id.id==="hkstay"){$("hkres").hidden=true;startClock()}else if(id.id==="hklv"){$("hkres").hidden=true;toLobby()}});
function back(){const r=$("hkres");if(!$("hkqm").hidden){chatMenu(false);return}if(G&&!G.done){if(r.hidden)askLeave();else{r.hidden=true;startClock()}return}if(G&&G.done){closeHk();return}closeHk()}
$("hkx").onclick=back;
$("hubhk").onclick=()=>Player.ask(()=>{$("hub").classList.remove("open");toLobby();pg.classList.add("open");document.body.classList.add("hkon");pg.classList.toggle("fast",fast)});
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&pg.classList.contains("open")){e.stopImmediatePropagation();back()}},true);

/* ---------- misc ---------- */
if(window.ResizeObserver)new ResizeObserver(()=>{if(!$("hkgame").hidden)relayout()}).observe($("hkt"));
addEventListener("resize",()=>{if(!$("hkgame").hidden)relayout()});
const _sl=setLang;setLang=function(l){_sl(l);lobby();paintTxt();if(G&&!$("hkgame").hidden){if(G.last)say(G.last[0],G.last[1]);if(hands)hud();seatEl(0).querySelector(".hkn").textContent="@"+user}};
$("hkmute").textContent=snd?"🔊":"🔇";$("hkmute").onclick=()=>setSnd(!snd);
lobby();paintTxt();
})();

paintBal();
})();
// ===== Story game: The Prince's Oath =====
(function(){
const $=id=>document.getElementById(id),TAU=Math.PI*2;
const clamp=(v,a,b)=>v<a?a:v>b?b:v,lerp=(a,b,t)=>a+(b-a)*t,rnd=(a,b)=>a+Math.random()*(b-a),sign=v=>v<0?-1:1;
Object.assign(T.en,{gm8:"The Prince’s Oath"});Object.assign(T.fa,{gm8:"عهد شاهزاده"});

/* ---------- words ---------- */
const S={
en:{play:"New story",cont:"Continue · Chapter {n}",chapters:"Chapters",how:"How to play",exit:"Back to site",back:"Back",next:"Next",skip:"Skip story",begin:"Begin",resume:"Resume",retry:"Try again from checkpoint",restart:"Restart chapter",main:"Main menu",paused:"Paused",
tag:"A sword, an oath, and a long road to the Shadow Castle.",chapter:"Chapter {n}",
how_l:["Move with ◀ ▶ (keyboard: arrows or A / D).","Jump with ▲ (Space, W or ↑). Hold it to jump higher.","Strike with the sword button (J, X or K). Your blade can also cut arrows and fireballs.","You have five hearts. Every hit takes one.","Blue flags are checkpoints. They save your place and refill your hearts.","Strike stones, crystals and torches to solve puzzles."],
story:[["A quiet evening","Prince Arman and Princess Darya watched the sun set over their peaceful kingdom."],["The shadow comes","Without warning, the sorcerer Malgor swept down from the clouds and carried Darya away."],["The oath","Arman put on his silver armour and raised his father’s sword. “I will bring you home, Darya.”"]],
ch:[["The Whispering Forest","The road to Malgor begins among ancient trees. Something huge is guarding the path."],["The Crystal Caves","Under the mountain, bats wake and old bones walk. Listen to what the crystals sing."],["The Burning Bridge","Across the rivers of fire, a stone guardian asks riddles and a drake rules the sky."],["The Shadow Castle","Darya is close. Light the torches of truth and face Malgor."]],
done:["The beast is defeated, and the forest breathes again. A cave opens in the mountain.","The golem crumbles. A hot red light shines at the far end of the tunnel.","The drake falls. Across the bridge stand the black towers of the Shadow Castle."],
clear:"Chapter complete",fell:"Your hearts are gone",fellp:"A true prince gets up again.",
boss:["Thorn Beast","Stone Golem","Fire Drake","Malgor the Shadow"],
check:"Checkpoint! Hearts restored.",
s_move:"Strike enemies with your sword. Jump over pits and thorns.",
s_rune:"Carved words: “The day wakes first, the night follows, and the little light comes last.” Strike the stones in that order.",
s_echo:"Strike the bell, watch the crystals sing, then strike them in the same order.",
s_riddle:"Strike the stone face to hear its riddles.",
s_torch:"Light all four torches. Striking a torch also changes the torches beside it.",
torchhint:"Hint: strike the second, third and fourth torches once each.",
runebad:"The stones go dark. Read the carving and try again.",echobad:"Wrong crystal. Strike the bell to listen again.",listen:"Listen…",yourturn:"Your turn.",solved:"The gate opens!",locked:"The gate is sealed. Solve the puzzle first.",
riddle:"Riddle {n} of 3",wrong:"“Wrong,” rumbles the stone. Think again.",
riddles:[["The more of me you take, the more you leave behind. What am I?",["Footsteps","Coins","Water"],0],["I have no mouth, yet I answer when you shout in the mountains. What am I?",["The wind","An echo","A shadow"],1],["I am tall when I am young and short when I am old. What am I?",["A tree","A river","A candle"],2]],
t_golem:"Its stone skin is too hard. Strike when the core glows!",t_malgor:"A shield protects him. Strike his dark orbs back at him!",t_stun:"Now! Strike him!",free:"Malgor is gone! Go to Darya.",
end_t:"Darya is free!",end_p:"The shadow melted away with the sunrise. Arman and Darya rode home, and the kingdom sang for seven days. The End.",again:"Play again",rotate:"Tip: turn your phone sideways for a wider view."},
fa:{play:"داستان جدید",cont:"ادامه · فصل {n}",chapters:"فصل‌ها",how:"راهنما",exit:"برگشت به سایت",back:"برگشت",next:"بعدی",skip:"رد کردن داستان",begin:"شروع",resume:"ادامه",retry:"دوباره از ایست بازرسی",restart:"شروع دوباره‌ی فصل",main:"منوی اصلی",paused:"توقف",
tag:"یک شمشیر، یک عهد، و راهی دراز تا قلعه‌ی سایه.",chapter:"فصل {n}",
how_l:["حرکت با ◀ ▶ (کیبورد: فلش‌ها یا A و D).","پرش با ▲ (فاصله، W یا ↑). نگه دار تا بلندتر بپری.","ضربه با دکمه‌ی شمشیر (J یا X یا K). شمشیرت تیر و گلوله‌ی آتش رو هم می‌زنه.","پنج تا قلب داری. هر ضربه یکی کم می‌کنه.","پرچم‌های آبی ایست بازرسی‌ان؛ جات رو ذخیره و قلب‌ها رو پر می‌کنن.","برای حل معماها به سنگ‌ها، کریستال‌ها و مشعل‌ها ضربه بزن."],
story:[["یک غروب آرام","شاهزاده آرمان و شاهدخت دریا غروب خورشید رو بالای سرزمین آرومشون تماشا می‌کردن."],["سایه می‌رسه","ناگهان مالگور جادوگر از میان ابرها اومد و دریا رو با خودش برد."],["عهد","آرمان زره نقره‌ای‌ش رو پوشید و شمشیر پدرش رو بلند کرد: «دریا، برت می‌گردونم خونه.»"]],
ch:[["جنگل زمزمه‌ها","راه رسیدن به مالگور از بین درخت‌های کهن شروع می‌شه. یه چیز غول‌پیکر از راه نگهبانی می‌کنه."],["غارهای کریستال","زیر کوه، خفاش‌ها بیدار می‌شن و استخون‌ها راه می‌رن. به آواز کریستال‌ها گوش بده."],["پل آتشین","اون طرف رودهای آتیش، نگهبان سنگی معما می‌پرسه و اژدها آسمون رو در اختیار داره."],["قلعه‌ی سایه","دریا نزدیکه. مشعل‌های حقیقت رو روشن کن و با مالگور روبه‌رو شو."]],
done:["هیولا شکست خورد و جنگل دوباره نفس کشید. دهانه‌ی غاری توی کوه باز شد.","گولم فرو ریخت. ته تونل یه نور سرخ و داغ می‌درخشه.","اژدها سقوط کرد. اون طرف پل، برج‌های سیاه قلعه‌ی سایه پیداست."],
clear:"فصل تموم شد",fell:"قلب‌هات تموم شد",fellp:"شاهزاده‌ی واقعی دوباره بلند می‌شه.",
boss:["هیولای خار","گولم سنگی","اژدهای آتش","مالگور سایه"],
check:"ایست بازرسی! قلب‌ها پر شد.",
s_move:"با شمشیر به دشمن‌ها ضربه بزن. از روی گودال‌ها و خارها بپر.",
s_rune:"نوشته‌ی سنگی: «اول روز بیدار می‌شه، بعد شب می‌رسه، و نور کوچک آخر از همه.» سنگ‌ها رو به همین ترتیب بزن.",
s_echo:"به زنگ ضربه بزن، آواز کریستال‌ها رو ببین، بعد به همون ترتیب بزنشون.",
s_riddle:"به صورتک سنگی ضربه بزن تا معماهاش رو بشنوی.",
s_torch:"هر چهار مشعل رو روشن کن. ضربه به هر مشعل، مشعل‌های کنارش رو هم عوض می‌کنه.",
torchhint:"راهنمایی: به مشعل دوم، سوم و چهارم هر کدوم یه بار ضربه بزن.",
runebad:"سنگ‌ها خاموش شدن. نوشته رو بخون و دوباره امتحان کن.",echobad:"کریستال اشتباه. برای شنیدن دوباره زنگ رو بزن.",listen:"گوش کن…",yourturn:"نوبت توئه.",solved:"دروازه باز شد!",locked:"دروازه بسته‌ست. اول معما رو حل کن.",
riddle:"معمای {n} از ۳",wrong:"سنگ غرید: «اشتباهه!» دوباره فکر کن.",
riddles:[["هر چی بیشتر ازم برداری، بیشتر پشت سرت جا می‌ذاری. من چی‌ام؟",["قدم","سکه","آب"],0],["دهن ندارم، ولی وقتی توی کوه داد بزنی جوابت رو می‌دم. من چی‌ام؟",["باد","پژواک","سایه"],1],["جوون که هستم بلندم و پیر که می‌شم کوتاه. من چی‌ام؟",["درخت","رودخونه","شمع"],2]],
t_golem:"پوست سنگی‌ش خیلی سفته. وقتی هسته‌ش درخشید بزن!",t_malgor:"سپر جادویی داره. گوی‌های تاریکش رو با شمشیر برگردون!",t_stun:"حالا! بزنش!",free:"مالگور نابود شد! برو پیش دریا.",
end_t:"دریا آزاد شد!",end_p:"سایه با طلوع آفتاب محو شد. آرمان و دریا به خونه برگشتن و سرزمین هفت روز جشن گرفت. پایان.",again:"بازی دوباره",rotate:"نکته: برای دید بازتر گوشی رو افقی بگیر."}};
const hash=n=>{const v=Math.sin(n*12.9898)*43758.5453;return v-Math.floor(v)};
const tr=k=>S[lang][k],num=n=>Number(n).toLocaleString(lang==="fa"?"fa-IR":"en-US");

/* ---------- levels ---------- */
// ground: [from,to] · plat: [x,y,w] · mover: [x,y,w,travel,seconds] · crumb: [x,y,w] · foe: [type,x]
const LV=[
{theme:"forest",len:3500,ground:[[-100,620],[690,1150],[1330,2300],[2374,3600]],plat:[[860,-62,90],[2540,-66,80]],mover:[[1178,0,62,76,2.6]],crumb:[],
 spikes:[[1075,32],[2470,40]],stal:[],jets:[],blades:[],foe:[["slime",400],["slime",830],["wolf",990],["wolf",1520],["slime",1640],["wolf",2640],["bat",2200]],hearts:[[905,-90]],
 check:[1385,2780],signs:[[150,"s_move"],[1700,"s_rune"]],puzzle:{type:"rune",x:1780,gate:2040},arena:[2880,3380],boss:"beast"},
{theme:"cave",len:3500,ground:[[-100,450],[710,1200],[1500,2250],[2320,3600]],plat:[[880,-62,80],[2420,-64,70]],mover:[[1232,-6,66,168,4.6]],crumb:[[492,-4,56],[594,-30,56]],
 spikes:[[2150,48]],stal:[820,1010,1110,2400,2610],jets:[],blades:[],foe:[["bat",320],["skeleton",900],["bat",1060],["bat",1660],["skeleton",2490],["bat",2570]],hearts:[[920,-92],[2455,-94]],
 check:[1545,2730],signs:[[170,"s_move"],[1610,"s_echo"]],puzzle:{type:"echo",x:1720,gate:2085},arena:[2840,3340],boss:"golem"},
{theme:"lava",len:3600,ground:[[-100,420],[760,1150],[1520,2250],[2520,3700]],plat:[[466,-20,64],[580,-48,64],[684,-24,42],[1418,-22,62]],mover:[[1182,-6,62,128,3.8]],crumb:[[2292,-10,54],[2394,-36,54]],
 spikes:[[2790,34]],stal:[],jets:[[880,0],[985,1.3],[2620,.6]],blades:[],foe:[["imp",330],["skeleton",1075],["archer",1730],["imp",2680],["skeleton",2740]],hearts:[[610,-84],[1448,-60]],
 check:[1580,2870],signs:[[170,"s_move"],[1850,"s_riddle"]],puzzle:{type:"riddle",x:1960,gate:2080},arena:[2960,3460],boss:"drake"},
{theme:"castle",len:3700,ground:[[-100,900],[1160,2250],[2500,3800]],plat:[[1092,-38,46],[2610,-66,70]],mover:[[928,-6,60,86,3]],crumb:[[2288,-8,54],[2392,-32,54]],
 spikes:[[1280,36]],stal:[],jets:[[1360,0]],blades:[[610,0],[760,1.4],[2570,.7]],foe:[["knight",380],["archer",870],["knight",1430],["bat",1200],["archer",2710],["knight",2800]],hearts:[[1115,-76],[2645,-96]],
 check:[1540,2910],signs:[[170,"s_move"],[1640,"s_torch"]],puzzle:{type:"torch",x:1750,gate:2080},arena:[3000,3500],boss:"malgor"}];

/* ---------- page and state ---------- */
const page=$("questpage"),view=$("qview"),cv=$("qcan"),ov=$("qov"),msgEl=$("qmsg"),pad=$("qpad");
let c=cv.getContext("2d"),W=400,H=300,sc=1,dpr=1,GY=240,minW=340;
let isOpen=false,state="menu",panel="main",raf=0,lastT=0,acc=0,time=0;
let level=0,lv=null,P,foes=[],boss=null,shots=[],waves=[],zones=[],parts=[],amb=[],movers=[],crumbs=[],stals=[],hearts=[],checks=[],pz=null,cam={x:0,y:0},shake=0,banner={t:0,a:"",b:""},msg={t:0,s:""},cpx=40,walls=null,winT=0,freed=false,story=0,qn=0,flash=0,tipped=false,god=false;
let layers={},solved={};
const save={get(){try{return clamp(+localStorage.getItem("quest_ch")||1,1,4)}catch(e){return 1}},set(n){try{if(n>save.get())localStorage.setItem("quest_ch",n)}catch(e){}}};

/* ---------- sound ---------- */
const sfx=n=>GA.sfx(n),note=(f,d)=>GA.note(f,d||.22,"triangle",.25);

/* ---------- building a level ---------- */
function newPlayer(x){return{x,y:0,vx:0,vy:0,w:18,h:40,face:1,ground:true,hp:5,inv:0,atk:0,cool:0,swing:0,coyote:0,buffer:0,run:0,safe:x,stand:null,dead:0}}
function build(n,fromCheck){
  if(!fromCheck){cpx=40;solved={}}
  level=n;lv=LV[n];P=newPlayer(cpx);shots=[];waves=[];zones=[];parts=[];boss=null;walls=null;winT=0;freed=false;shake=0;flash=0;banner.t=0;msg={t:0,s:""};
  foes=lv.foe.filter(f=>fromCheck?f[1]>cpx+140:true).map(f=>makeFoe(f[0],f[1]));
  movers=lv.mover.map(m=>({x:m[0],y:m[1],w:m[2],bx:m[0],travel:m[3],per:m[4],dx:0,t:0}));
  crumbs=lv.crumb.map(m=>({x:m[0],y:m[1],w:m[2],t:-1,fall:0,off:false,vy:0,dy:0}));
  stals=lv.stal.map(x=>({x,y:-210,vy:0,st:0,t:0}));
  hearts=lv.hearts.map(h=>({x:h[0],y:h[1],got:false}));
  checks=lv.check.map(x=>({x,on:x<=cpx}));
  const q=lv.puzzle;pz={type:q.type,x:q.x,gate:q.gate,done:!!solved[n],lift:solved[n]?1:0,items:[],step:0,seq:[],show:-1,showT:0,lit:0,tries:0};
  if(q.type==="rune")pz.items=[["star",0],["sun",1],["moon",2]].map(([k,i])=>({x:q.x+i*74,k,on:pz.done}));
  if(q.type==="echo"){pz.items=[0,1,2,3].map(i=>({x:q.x+66+i*56,i,on:0}));pz.bell={x:q.x,ring:0};pz.seq=[];let last=-1;while(pz.seq.length<4){const r=Math.floor(Math.random()*4);if(r!==last){pz.seq.push(r);last=r}}}
  if(q.type==="torch")pz.items=[0,1,2,3].map(i=>({x:q.x+i*66,on:pz.done?true:i%2===1}));
  if(q.type==="riddle")pz.items=[{x:q.x}];
  makeAmbient();cam.x=P.x;cam.y=0;
  if(!layers[lv.theme])layers={[lv.theme]:makeLayers(lv.theme)}; // keep one theme in memory
}
const FOE={slime:{w:28,h:20,hp:2},wolf:{w:36,h:24,hp:2},bat:{w:22,h:18,hp:1},skeleton:{w:20,h:38,hp:3},knight:{w:24,h:42,hp:4},archer:{w:20,h:38,hp:2},imp:{w:22,h:24,hp:2}};
function makeFoe(type,x){const d=FOE[type],fly=type==="bat"||type==="imp";return{type,x,home:x,y:fly?-78:0,vx:0,vy:0,w:d.w,h:d.h,hp:d.hp,face:-1,st:"idle",t:rnd(.4,1.4),flash:0,hit:-1,ph:rnd(0,9),dead:0}}

/* ---------- helpers ---------- */
const box=e=>({l:e.x-e.w/2,r:e.x+e.w/2,t:e.y-e.h,b:e.y});
const overlap=(a,b)=>a.l<b.r&&a.r>b.l&&a.t<b.b&&a.b>b.t;
const onGround=x=>lv.ground.some(g=>x>g[0]&&x<g[1]);
function burst(x,y,col,n,sp,life,grav){for(let i=0;i<n;i++){const a=rnd(0,TAU),v=rnd(.2,1)*(sp||110);parts.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-30,t:life||rnd(.3,.7),m:life||.7,r:rnd(1,3),c:col,g:grav===undefined?260:grav})}}
function say(k,d){msg={t:d||3.2,s:tr(k)||k}}

/* ---------- damage ---------- */
function hurt(fromX){if(P.inv>0||P.dead||state!=="play"||winT>0||freed)return false;if(god){P.inv=1;return false}
  P.hp--;P.inv=1.35;P.vx=(P.x<fromX?-1:1)*190;P.vy=-230;P.ground=false;shake=.35;flash=.25;sfx("qhurt");burst(P.x,P.y-24,"#ff5a6e",14);
  if(P.hp<=0){P.dead=1.4;sfx("lose");GA.stop()}return true}
function fellIn(){if(!god){P.hp--;sfx("qhurt");flash=.25}
  P.x=P.safe;P.y=0;
  if(P.hp<=0){P.dead=.6;P.vx=P.vy=0;sfx("lose");GA.stop();return}
 P.y=0;P.vx=P.vy=0;P.inv=1.5;P.ground=true;P.stand=null}
function swordBox(){const f=P.face;return{l:f>0?P.x-2:P.x-48,r:f>0?P.x+48:P.x+2,t:P.y-58,b:P.y+4}}
function hitFoe(f,from){f.hp--;f.flash=.18;sfx("qhit");burst(f.x,f.y-f.h/2,"#fff2b0",8,150,.35);
  if(f.st!=="lunge")f.vx=sign(f.x-from)*130;
  if(f.hp<=0){f.dead=.45;sfx("qkill");burst(f.x,f.y-f.h/2,{slime:"#8dff8a",wolf:"#b9a58c",bat:"#c08cff",skeleton:"#eee7d4",knight:"#9fb4d8",archer:"#d9c08a",imp:"#ff9a3c"}[f.type],22,170);
    if(Math.random()<.14&&P.hp<5)hearts.push({x:f.x,y:-26,got:false})}}

/* ---------- update ---------- */
function update(dt){
  time+=dt;
  if(shake>0)shake-=dt;if(flash>0)flash-=dt;if(banner.t>0)banner.t-=dt;if(msg.t>0)msg.t-=dt;
  updateFx(dt);
  movers.forEach(m=>{m.t+=dt;const k=(1-Math.cos(m.t/m.per*Math.PI))/2,nx=m.bx+m.travel*k;m.dx=nx-m.x;m.x=nx});
  crumbs.forEach(m=>{m.dy=0;if(m.t>=0){m.t+=dt;if(m.t>.65){m.vy+=700*dt;m.fall+=m.vy*dt;m.dy=m.vy*dt;if(m.t>1)m.off=true;if(m.t>3.4){m.t=-1;m.fall=0;m.vy=0;m.off=false}}}});
  if(P.dead){P.dead-=dt;P.vy+=900*dt;P.y=Math.min(P.y<0?0:P.y,P.y+P.vy*dt);if(P.dead<=0){P.dead=.001;state="dead";open_("dead")}return}
  updatePlayer(dt);if(state!=="play")return;
  updateFoes(dt);updateBoss(dt);updateShots(dt);updateHazards(dt);updatePuzzle(dt);
  hearts.forEach(h=>{if(!h.got&&P.hp<5&&Math.abs(h.x-P.x)<20&&h.y>P.y-P.h-14&&h.y<P.y+10){h.got=true;P.hp++;sfx("qheart");burst(h.x,h.y,"#ff6b81",16,90,.6,40)}});
  checks.forEach(k=>{if(!k.on&&Math.abs(k.x-P.x)<26){k.on=true;cpx=k.x;P.hp=5;sfx("qheart");say("check");burst(k.x,-40,"#7fd4ff",26,120,.8,60)}});
  if(winT>0){winT-=dt;if(winT<=0){if(level<3){save.set(level+2);state="clear";sfx("win");GA.stop();open_("clear")}else{freed=true;walls=null;say("free",6);GA.play("quest")}}}
  if(freed&&P.x>lv.arena[1]-75){state="end";sfx("win");GA.play("mem");open_("end")}
}
function updatePlayer(dt){
  const p=P,dir=(input.right?1:0)-(input.left?1:0);
  if(p.inv>0)p.inv-=dt;if(p.cool>0)p.cool-=dt;
  const target=dir*155,acc_=p.ground?1500:950;
  p.vx+=clamp(target-p.vx,-acc_*dt,acc_*dt);
  if(dir&&p.atk<=0)p.face=dir;
  if(input.jumpHit){p.buffer=.13;input.jumpHit=false}else p.buffer-=dt;
  p.coyote=p.ground?.1:p.coyote-dt;
  if(p.buffer>0&&p.coyote>0){p.vy=-520;p.ground=false;p.stand=null;p.coyote=0;p.buffer=0;sfx("qjump");burst(p.x,p.y,"rgba(220,220,230,.8)",6,50,.3,0)}
  if(!input.jump&&p.vy<-200&&p.inv<1.1)p.vy+=1900*dt;
  if(input.atkHit){input.atkHit=false;if(p.cool<=0){p.atk=.26;p.cool=.34;p.swing++;sfx("qswing")}}
  if(p.atk>0)p.atk-=dt;
  // ride platforms
  if(p.stand){if(p.stand.dx)p.x+=p.stand.dx;if(p.stand.off){p.stand=null;p.ground=false}}
  p.vy=Math.min(760,p.vy+1500*dt);
  const prevY=p.y;p.x+=p.vx*dt;p.y+=p.vy*dt;
  // walls: level ends, puzzle gate, boss arena
  let lo=12,hi=lv.len;
  if(!pz.done){if(p.x<pz.gate)hi=pz.gate-16;if(p.x>hi&&msg.t<=0)say("locked",2)}
  if(walls){lo=walls[0]+10;hi=walls[1]-10}
  p.x=clamp(p.x,lo,hi);
  const was=p.ground;p.ground=false;p.stand=null;
  if(p.vy>=0){
    const l=p.x-p.w/2+3,r=p.x+p.w/2-3;
    if(prevY<=.5&&p.y>=0&&lv.ground.some(g=>r>g[0]&&l<g[1])){p.y=0;p.vy=0;p.ground=true}
    const tryLand=(m,y,dy)=>{if(!p.ground&&r>m.x&&l<m.x+m.w&&prevY<=y-dy+3&&p.y>=y){p.y=y;p.vy=0;p.ground=true;p.stand=m;return true}return false};
    lv.plat.forEach(m=>tryLand({x:m[0],w:m[2]},m[1],0));
    movers.forEach(m=>tryLand(m,m.y,0));
    crumbs.forEach(m=>{if(!m.off&&tryLand(m,m.y+m.fall,m.dy)&&m.t<0){m.t=0;sfx("tick")}});
  }
  if(p.ground&&!was&&prevY<p.y+1)burst(p.x,p.y,"rgba(220,220,230,.7)",4,40,.25,0);
  if(p.ground){p.run+=Math.abs(p.vx)*dt*.085;
    if(p.y===0&&!p.stand&&lv.ground.some(g=>p.x>g[0]+34&&p.x<g[1]-34)&&!lv.spikes.some(s=>p.x>s[0]-40&&p.x<s[0]+s[1]+40)&&!lv.jets.some(j=>Math.abs(p.x-j[0])<40)&&!lv.blades.some(b=>Math.abs(p.x-b[0])<70))p.safe=p.x}
  if(p.y>110)fellIn();
}
function updateFoes(dt){
  for(const f of foes){
    if(f.dead){f.dead-=dt;if(f.dead<=0)f.gone=true;continue}
    const dx=P.x-f.x,dist=Math.abs(dx);if(f.flash>0)f.flash-=dt;
    if(dist>520){continue}
    f.t-=dt;f.ph+=dt;
    const walk=v=>{const nx=f.x+v*dt;if(onGround(nx+sign(v)*f.w*.6)&&!(!pz.done&&Math.abs(nx-pz.gate)<24))f.x=nx;else f.vx=0};
    if(f.type==="slime"){
      if(f.y<0||f.vy<0){f.vy+=900*dt;f.y+=f.vy*dt;walk(f.face*72);if(f.y>=0){f.y=0;f.vy=0;f.t=rnd(.6,1.1)}}
      else if(f.t<=0&&dist<260){f.face=sign(dx);f.vy=-250;f.y=-1}
    }else if(f.type==="wolf"){
      if(f.st==="idle"){f.face=sign(dx);if(dist<240&&dist>70)walk(f.face*62);if(dist<130&&f.t<=0){f.st="wind";f.t=.5}}
      else if(f.st==="wind"){if(f.t<=0){f.st="lunge";f.t=.55;f.vy=-210;f.y=-1;sfx("qgrowl")}}
      else if(f.st==="lunge"){walk(f.face*215);f.vy+=900*dt;f.y=Math.min(0,f.y+f.vy*dt);if(f.t<=0&&f.y>=0){f.st="idle";f.t=rnd(1,1.7)}}
    }else if(f.type==="skeleton"||f.type==="knight"){
      if(f.st==="idle"){f.face=sign(dx);if(dist<250&&dist>34)walk(f.face*(f.type==="knight"?46:58));if(dist<48&&f.t<=0&&P.y>-50){f.st="wind";f.t=f.type==="knight"?.6:.5}}
      else if(f.st==="wind"){if(f.t<=0){f.st="strike";f.t=.18;sfx("qswing");if(f.type==="knight")f.vx=f.face*260}}
      else if(f.st==="strike"){const b={l:f.face>0?f.x:f.x-42,r:f.face>0?f.x+42:f.x,t:f.y-40,b:f.y};if(overlap(b,box(P)))hurt(f.x);if(f.t<=0){f.st="idle";f.t=rnd(.9,1.5)}}
    }else if(f.type==="archer"){
      f.face=sign(dx);
      if(f.st==="idle"&&f.t<=0&&dist<330){f.st="wind";f.t=.75}
      else if(f.st==="wind"&&f.t<=0){shots.push({k:"arrow",x:f.x+f.face*14,y:f.y-25,vx:f.face*215,vy:0,g:0,r:5,t:3});sfx("qarrow");f.st="idle";f.t=rnd(1.7,2.5)}
    }else if(f.type==="bat"){
      if(f.st==="idle"){f.x+=(f.home+Math.sin(f.ph*1.3)*55-f.x)*dt*2;f.y+=(-82+Math.sin(f.ph*3)*10-f.y)*dt*3;if(dist<150&&f.t<=0){f.st="wind";f.t=.45}}
      else if(f.st==="wind"){f.y-=14*dt;if(f.t<=0){const a=Math.atan2((P.y-20)-(f.y-9),dx);f.vx=Math.cos(a)*190;f.vy=Math.sin(a)*190;f.st="lunge";f.t=.8}}
      else if(f.st==="lunge"){f.x+=f.vx*dt;f.y=Math.min(-4,f.y+f.vy*dt);if(f.t<=0){f.st="idle";f.home=f.x;f.t=rnd(1.4,2.2)}}
      f.face=sign(dx);
    }else if(f.type==="imp"){
      f.face=sign(dx);f.x+=(f.home+Math.sin(f.ph)*40-f.x)*dt*2;f.y=-66+Math.sin(f.ph*2.4)*14;
      if(f.st==="idle"&&f.t<=0&&dist<300){f.st="wind";f.t=.65}
      else if(f.st==="wind"&&f.t<=0){aim("fire",f.x,f.y-12,150,6);sfx("qfire");f.st="idle";f.t=rnd(2,2.8)}
    }
    if(f.vx&&f.type!=="bat"){walk(f.vx);f.vx*=Math.pow(.002,dt);if(Math.abs(f.vx)<8)f.vx=0}
    if(P.atk>.06&&P.atk<.22&&f.hit!==P.swing&&overlap(swordBox(),box(f))){f.hit=P.swing;hitFoe(f,P.x)}
    if(!f.dead&&f.hit!==P.swing||!f.dead&&P.atk<=0){const b=box(f);b.l+=3;b.r-=3;b.t+=3;if(overlap(b,box(P)))hurt(f.x)}
  }
  foes=foes.filter(f=>!f.gone);
}
function aim(k,x,y,v,r,spread){const a=Math.atan2((P.y-22)-y,P.x-x)+(spread||0);shots.push({k,x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,g:0,r,t:5})}
function lob(k,x,y,tx,T_,r){shots.push({k,x,y,vx:(tx-x)/T_,vy:(-10-y-.5*600*T_*T_)/T_,g:600,r,t:4})}
function updateShots(dt){
  for(const s of shots){
    s.t-=dt;s.vy+=s.g*dt;s.x+=s.vx*dt;s.y+=s.vy*dt;
    if(s.k==="fire"||s.k==="orb"||s.k==="back")if(Math.random()<dt*40)parts.push({x:s.x,y:s.y,vx:rnd(-12,12),vy:rnd(-20,8),t:.35,m:.35,r:rnd(1.5,3),c:s.k==="fire"?"#ffae3c":s.k==="orb"?"#b85cff":"#7ff3ff",g:0});
    if(s.y>2&&onGround(s.x)){s.t=0;burst(s.x,0,s.k==="rock"?"#b9a48c":"#ffb35c",8,80,.35)}
    if(s.y>120)s.t=0;
    if(s.k==="back"){if(boss&&!boss.dead&&Math.hypot(s.x-boss.x,s.y-(boss.y-30))<30){s.t=0;stunMalgor()}continue}
    const bx={l:s.x-s.r,r:s.x+s.r,t:s.y-s.r,b:s.y+s.r};
    if(s.t>0&&P.atk>.04&&overlap(swordBox(),bx)){
      if(s.k==="orb"&&boss){const a=Math.atan2(boss.y-30-s.y,boss.x-s.x);s.k="back";s.vx=Math.cos(a)*340;s.vy=Math.sin(a)*340;s.t=3;sfx("qclang");burst(s.x,s.y,"#7ff3ff",10)}
      else if(s.k!=="rock"){s.t=0;sfx("qclang");burst(s.x,s.y,"#ffe9a8",9)}
      if(s.k!=="rock")continue}
    if(s.t>0&&overlap(bx,box(P))&&hurt(s.x-s.vx*.1))s.t=0;
  }
  shots=shots.filter(s=>s.t>0);
  for(const w of waves){w.x+=w.vx*dt;w.t-=dt;if(overlap({l:w.x-9,r:w.x+9,t:-20,b:0},box(P)))hurt(w.x-w.vx*.1);if(walls&&(w.x<walls[0]||w.x>walls[1]))w.t=0}
  waves=waves.filter(w=>w.t>0);
  for(const z of zones){z.t-=dt;if(z.t<=0){z.on-=dt;if(!z.snd){z.snd=1;sfx("qfire")}if(overlap({l:z.x-18,r:z.x+18,t:-230,b:2},box(P)))hurt(z.x)}}
  zones=zones.filter(z=>z.on>0);
}
const jetOn=j=>{const k=(time+j[1])%2.8;return k<1?2:k<1.45&&k>=1?0:k>2.25?1:0}; // 2 burning · 1 warning
const bladePos=b=>{const a=Math.sin((time+b[1])*1.8)*1.15;return{a,x:b[0]+Math.sin(a)*150,y:-176+Math.cos(a)*150}};
function updateHazards(dt){
  const pb=box(P);
  lv.spikes.forEach(s=>{if(overlap({l:s[0]+3,r:s[0]+s[1]-3,t:-11,b:1},pb))hurt(s[0]+s[1]/2)});
  lv.jets.forEach(j=>{if(jetOn(j)===2&&overlap({l:j[0]-9,r:j[0]+9,t:-66,b:0},pb))hurt(j[0])});
  lv.blades.forEach(b=>{const q=bladePos(b);if(overlap({l:q.x-17,r:q.x+17,t:q.y-12,b:q.y+14},pb))hurt(q.x)});
  stals.forEach(s=>{
    if(s.st===0&&Math.abs(P.x+P.vx*.35-s.x)<34){s.st=1;s.t=.5;sfx("tick")}
    else if(s.st===1){s.t-=dt;if(s.t<=0)s.st=2}
    else if(s.st===2){s.vy+=700*dt;s.y+=s.vy*dt;if(overlap({l:s.x-7,r:s.x+7,t:s.y,b:s.y+30},pb))hurt(s.x);if(s.y>-28){s.st=3;s.t=3.2;burst(s.x,-4,"#9fd6ff",16,120);sfx("qrock")}}
    else if(s.st===3){s.t-=dt;if(s.t<=0){s.st=0;s.y=-210;s.vy=0}}});
}

/* ---------- puzzles ---------- */
function solve(){if(pz.done)return;pz.done=true;solved[level]=true;say("solved");sfx("good");shake=.5;burst(pz.gate,-60,"#ffe27a",40,170,1,80)}
function updatePuzzle(dt){
  if(pz.done){pz.lift=Math.min(1,pz.lift+dt*.7);return}
  const sb=swordBox(),striking=P.atk>.06&&P.atk<.22&&pz.hit!==P.swing;
  const touch=x=>striking&&overlap(sb,{l:x-14,r:x+14,t:-54,b:0});
  if(pz.type==="echo"){
    if(pz.bell.ring>0)pz.bell.ring-=dt;pz.items.forEach(i=>{if(i.on>0)i.on-=dt});
    if(pz.show>=0){pz.showT-=dt;if(pz.showT<=0){if(pz.show<pz.seq.length){const k=pz.seq[pz.show++];pz.items[k].on=.45;note([392,494,587,740][k],.35);pz.showT=.7}else{pz.show=-1;pz.step=0;pz.ready=true;say("yourturn",2.5)}}return}
    if(touch(pz.bell.x)){pz.hit=P.swing;pz.bell.ring=.8;pz.ready=false;pz.show=0;pz.showT=.8;note(880,.6);say("listen",2);return}
    pz.items.forEach(i=>{if(touch(i.x)){pz.hit=P.swing;i.on=.4;note([392,494,587,740][i.i],.3);
      if(!pz.ready)return;
      if(pz.seq[pz.step]===i.i){pz.step++;if(pz.step===pz.seq.length)solve()}else{pz.ready=false;pz.step=0;sfx("bad");say("echobad")}}})}
  else if(pz.type==="rune"){pz.items.forEach(i=>{if(!i.on&&touch(i.x)){pz.hit=P.swing;const order=["sun","moon","star"];
      if(order[pz.step]===i.k){i.on=true;pz.step++;note([523,659,784][pz.step-1],.3);burst(i.x,-34,"#ffe27a",12);if(pz.step===3)solve()}
      else{pz.items.forEach(q=>q.on=false);pz.step=0;sfx("bad");say("runebad")}}})}
  else if(pz.type==="torch"){pz.items.forEach((i,n)=>{if(!pz.done&&touch(i.x)){pz.hit=P.swing;[n-1,n,n+1].forEach(k=>{const q=pz.items[k];if(q){q.on=!q.on;burst(q.x,-46,q.on?"#ffb03c":"#8892b0",8,60,.4,-30)}});note(330+n*90,.2);
      if(pz.items.every(q=>q.on))solve();else if(++pz.tries===10)say("torchhint",7)}})}
  else if(touch(pz.x)){pz.hit=P.swing;state="riddle";releaseAll();open_("riddle")}
}

/* ---------- bosses ---------- */
const BOSS={beast:{hp:12,w:70,h:52},golem:{hp:14,w:58,h:86},drake:{hp:15,w:64,h:50},malgor:{hp:18,w:28,h:60}};
function startBoss(){const a=lv.arena,d=BOSS[lv.boss];walls=a;
  boss={k:lv.boss,x:a[1]-90,y:lv.boss==="drake"?-124:lv.boss==="malgor"?-64:0,w:d.w,h:d.h,hp:d.hp,max:d.hp,face:-1,st:"intro",t:1.6,flash:0,hit:-1,n:0,dead:0,vx:0,vy:0,tx:0,shots:0,stunHits:0,summoned:false,told:false};
  banner={t:2.2,a:tr("boss")[level],b:""};sfx("qroar");shake=.8;GA.play("qboss")}
function stunMalgor(){const b=boss;b.hp-=2;b.flash=.3;sfx("qroar");burst(b.x,b.y-30,"#7ff3ff",34,200);shake=.4;
  if(b.hp<=0)return killBoss();b.st="stun";b.t=3.2;b.stunHits=0;say("t_stun",2)}
function killBoss(){const b=boss;b.hp=0;b.dead=2;b.st="dead";shots=[];waves=[];zones=[];foes.forEach(f=>{if(f.x>walls[0])f.gone=true});sfx("qboom");GA.stop();shake=1.4;winT=2.4}
function updateBoss(dt){
  if(!boss){if(!freed&&!winT&&P.x>lv.arena[0]+70&&pz.done)startBoss();return}
  const b=boss,a=walls||lv.arena;
  if(b.dead){b.dead=Math.max(.001,b.dead-dt);if(b.dead>.1){if(Math.random()<dt*30)burst(b.x+rnd(-30,30),b.y-rnd(0,b.h),["#fff2b0","#ff9a3c","#b85cff"][Math.floor(rnd(0,3))],10,130,.6)}if(b.y<0)b.y=Math.min(0,b.y+120*dt);return}
  b.t-=dt;if(b.flash>0)b.flash-=dt;
  const dx=P.x-b.x,L_=a[0]+b.w/2+8,R=a[1]-b.w/2-8,rage=b.hp<=b.max/2;
  if(b.k==="beast"){
    if(b.st==="intro"||b.st==="idle"){b.face=sign(dx);if(b.t<=0){if(b.n++%3===1){b.st="spitw";b.t=.7}else{b.st="wind";b.t=rage?.6:.85;sfx("qgrowl")}}}
    else if(b.st==="wind"){if(b.t<=0){b.st="charge";b.vx=b.face*(rage?330:280)}}
    else if(b.st==="charge"){b.x+=b.vx*dt;if(Math.random()<dt*30)burst(b.x-b.face*30,0,"#8a7257",3,60,.3);if(b.x<=L_||b.x>=R){b.x=clamp(b.x,L_,R);b.st="stun";b.t=rage?1.6:2;shake=.5;sfx("qrock")}}
    else if(b.st==="spitw"){if(b.t<=0){[-60,0,60].forEach(o=>lob("seed",b.x+b.face*30,b.y-34,clamp(P.x+o,a[0],a[1]),rage?.9:1.05,6));sfx("qarrow");b.st="idle";b.t=1.2}}
    else if(b.t<=0){b.st="idle";b.t=.5;b.face=sign(dx)}
  }else if(b.k==="golem"){
    if(b.st==="intro"){if(b.t<=0){b.st="walk";b.t=1.4}}
    else if(b.st==="walk"){b.face=sign(dx);if(Math.abs(dx)>74)b.x=clamp(b.x+b.face*(rage?66:48)*dt,L_,R);if(b.t<=0){if(b.n++%2===0){b.st="throww";b.t=.75;b.shots=rage?2:1}else{b.st="slamw";b.t=rage?.75:.95}}}
    else if(b.st==="throww"){b.face=sign(dx);if(b.t<=0){lob("rock",b.x+b.face*22,b.y-82,P.x,1,11);sfx("qswing");if(--b.shots>0)b.t=.55;else{b.st="walk";b.t=1.2}}}
    else if(b.st==="slamw"){if(b.t<=0){[-1,1].forEach(d=>waves.push({x:b.x+d*34,vx:d*(rage?215:180),t:3}));shake=.6;sfx("qboom");burst(b.x,0,"#9fd6ff",30,180);b.st="rest";b.t=rage?2.1:2.5}}
    else if(b.t<=0){b.st="walk";b.t=1.3}
  }else if(b.k==="drake"){
    if(b.st==="intro"){if(b.t<=0){b.st="fly";b.t=1.2;b.tx=a[0]+90}}
    else if(b.st==="fly"){b.x+=clamp(b.tx-b.x,-150*dt,150*dt);b.y+=(-124+Math.sin(time*3)*8-b.y)*dt*3;b.face=sign(dx);
      if(b.t<=0){const m=b.n++%3;if(m===0){b.st="volley";b.t=.6;b.shots=rage?4:3}else if(m===1){b.st="pillars";b.t=1.7;(rage?[-110,0,110]:[-80,40]).forEach((o,i)=>zones.push({x:clamp(P.x+o,a[0]+20,a[1]-20),t:.9+i*.12,on:.5,k:"fire"}))}else{b.st="swoopw";b.t=.8;sfx("qroar")}}}
    else if(b.st==="volley"){b.face=sign(dx);b.y+=(-116-b.y)*dt*3;if(b.t<=0){aim("fire",b.x+b.face*34,b.y-34,165,7);sfx("qfire");if(--b.shots>0)b.t=.6;else{b.st="fly";b.t=1;b.tx=P.x<(a[0]+a[1])/2?a[1]-90:a[0]+90}}}
    else if(b.st==="pillars"){if(b.t<=0){b.st="fly";b.t=.8}}
    else if(b.st==="swoopw"){b.face=sign(dx);b.tx=clamp(P.x,L_,R);b.y+=(-140-b.y)*dt*3;if(b.t<=0){b.st="swoop";b.vx=(b.tx-b.x)/.55;b.vy=(0-b.y)/.55;b.t=.55}}
    else if(b.st==="swoop"){b.x=clamp(b.x+b.vx*dt,L_,R);b.y=Math.min(0,b.y+b.vy*dt);if(b.t<=0){b.y=0;b.st="rest";b.t=rage?2.2:2.7;shake=.5;sfx("qboom");burst(b.x,0,"#ff9a3c",26,170)}}
    else if(b.t<=0){b.st="fly";b.t=1.1;b.tx=P.x<(a[0]+a[1])/2?a[1]-90:a[0]+90}
  }else{ // malgor
    if(b.st==="intro"){if(b.t<=0){b.st="cast";b.t=1;b.shots=2;say("t_malgor",5)}}
    else if(b.st==="cast"){b.face=sign(dx);b.y+=(-62+Math.sin(time*2.4)*7-b.y)*dt*4;if(b.t<=0){aim("orb",b.x+b.face*20,b.y-36,rage?150:120,9);sfx("qfire");if(--b.shots>0)b.t=rage?.8:1.15;else{b.st="gap";b.t=1.7}}}
    else if(b.st==="gap"){b.y+=(-62+Math.sin(time*2.4)*7-b.y)*dt*4;if(b.t<=0){b.st="vanish";b.t=.5;sfx("qwarp")}}
    else if(b.st==="vanish"){if(b.t<=0){burst(b.x,b.y-30,"#b85cff",20,120,.5,0);let nx;do{nx=rnd(a[0]+60,a[1]-60)}while(Math.abs(nx-P.x)<120);b.x=nx;burst(b.x,b.y-30,"#b85cff",20,120,.5,0);b.st="cast";b.t=.9;b.shots=rage?3:2;b.n++;
        if(rage&&b.n%2===0)[-90,0,90].forEach((o,i)=>zones.push({x:clamp(P.x+o,a[0]+20,a[1]-20),t:1+i*.2,on:.45,k:"dark"}));
        if(rage&&!b.summoned){b.summoned=true;[a[0]+60,a[1]-60].forEach(x=>foes.push(makeFoe("bat",x)))}}}
    else if(b.st==="stun"){b.y=Math.min(0,b.y+220*dt);if(b.t<=0){b.st="vanish";b.t=.35}}
  }
  // sword
  if(P.atk>.06&&P.atk<.22&&b.hit!==P.swing&&overlap(swordBox(),box(b))){b.hit=P.swing;
    const open=b.k==="golem"?b.st==="rest":b.k==="malgor"?b.st==="stun":b.st!=="intro";
    if(!open){sfx("qclang");burst(b.x-b.face*-10,P.y-28,"#cfe6ff",7);if((b.k==="golem"||b.k==="malgor")&&!b.told){b.told=true;say(b.k==="golem"?"t_golem":"t_malgor",4)}}
    else{b.hp--;b.flash=.16;sfx("qhit");burst(clamp(P.x+P.face*34,b.x-b.w/2,b.x+b.w/2),P.y-28,"#fff2b0",14,170,.4);shake=Math.max(shake,.15);
      if(b.hp<=0)return killBoss();if(b.k==="malgor"&&++b.stunHits>=4){b.st="vanish";b.t=.35}}}
  const safe=b.st==="stun"||b.st==="rest"||b.st==="vanish"||b.st==="intro";
  if(!safe){const q=box(b);q.l+=8;q.r-=8;q.t+=8;if(overlap(q,box(P)))hurt(b.x)}
}

/* ---------- particles and weather ---------- */
function makeAmbient(){const t=lv.theme,n=t==="castle"?90:46;amb=[];for(let i=0;i<n;i++)amb.push({x:Math.random(),y:Math.random(),s:rnd(.4,1),p:rnd(0,9)})}
function updateFx(dt){for(const q of parts){q.t-=dt;q.vy+=q.g*dt;q.x+=q.vx*dt;q.y+=q.vy*dt}parts=parts.filter(q=>q.t>0);if(parts.length>500)parts.splice(0,parts.length-500);
  const t=lv.theme;for(const a of amb){if(t==="castle"){a.y+=dt*a.s*1.5;a.x-=dt*a.s*.2}else if(t==="lava"){a.y-=dt*a.s*.14;a.x+=Math.sin(time+a.p)*dt*.03}else{a.x+=Math.sin(time*.6+a.p)*dt*.025;a.y+=Math.cos(time*.8+a.p*2)*dt*.018}a.x=(a.x+1)%1;a.y=(a.y+1)%1}}

/* =================== drawing =================== */
const glows={};
function glowSprite(col){if(glows[col])return glows[col];const g=document.createElement("canvas");g.width=g.height=128;const x=g.getContext("2d"),r=x.createRadialGradient(64,64,0,64,64,64);r.addColorStop(0,"rgba("+col+",.95)");r.addColorStop(.35,"rgba("+col+",.36)");r.addColorStop(1,"rgba("+col+",0)");x.fillStyle=r;x.fillRect(0,0,128,128);return glows[col]=g}
function glow(x,y,r,col,a){c.save();c.globalCompositeOperation="lighter";c.globalAlpha=a===undefined?1:a;c.drawImage(glowSprite(col),x-r,y-r,r*2,r*2);c.restore()}
const grad=(y0,y1,stops,x)=>{const g=(x||c).createLinearGradient(0,y0,0,y1);stops.forEach((s,i)=>g.addColorStop(i/(stops.length-1),s));return g};
function poly(pts,fill,stroke,lw){c.beginPath();c.moveTo(pts[0],pts[1]);for(let i=2;i<pts.length;i+=2)c.lineTo(pts[i],pts[i+1]);c.closePath();if(fill){c.fillStyle=fill;c.fill()}if(stroke){c.strokeStyle=stroke;c.lineWidth=lw||1;c.stroke()}}
function circle(x,y,r,fill){c.beginPath();c.arc(x,y,r,0,TAU);c.fillStyle=fill;c.fill()}
function oval(x,y,rx,ry,fill,rot){c.beginPath();c.ellipse(x,y,rx,ry,rot||0,0,TAU);c.fillStyle=fill;c.fill()}
function rrect(x,y,w,h,r,fill){c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath();c.fillStyle=fill;c.fill()}
function line(pts,col,w){c.beginPath();c.moveTo(pts[0],pts[1]);for(let i=2;i<pts.length;i+=2)c.lineTo(pts[i],pts[i+1]);c.strokeStyle=col;c.lineWidth=w;c.lineCap="round";c.lineJoin="round";c.stroke()}

const TH={
forest:{sky:["#071027","#14365a","#2f6f78","#8fbf9a"],moon:"200,240,255",far:"#1c4a5c",mid:"#10323c",near:"#08202a",ground:["#3b2b22","#1c130f"],top:"#4fae5a",top2:"#2c7a45",amb:"190,255,140",pit:"4,20,30"},
cave:{sky:["#05040f","#130f33","#24205a","#1c1030"],moon:null,far:"#1d1a48",mid:"#141235",near:"#0b0a20",ground:["#2b2850","#100e24"],top:"#6e74c8",top2:"#43468c",amb:"130,210,255",pit:"20,40,110"},
lava:{sky:["#150409","#4a0f14","#a82f16","#f08a2c"],moon:"255,190,110",far:"#5c1a1c",mid:"#35101a",near:"#1c0810",ground:["#3a1d1c","#14090b"],top:"#7a3b2c",top2:"#4a201c",amb:"255,150,60",pit:"255,90,20"},
castle:{sky:["#04030c","#120c2a","#2a1748","#54306a"],moon:"220,200,255",far:"#251a45",mid:"#150f2c",near:"#0a0718",ground:["#2c2a3c","#100f1a"],top:"#7d7a96",top2:"#4b4964",amb:"170,150,255",pit:"90,30,140"}};
const LW=960,LH=420; // background tiles repeat every LW units
function makeLayers(name){
  const t=TH[name];let seed=name.length*977+name.charCodeAt(0);const r=(a,b)=>{seed=(seed*16807)%2147483647;return a+(seed/2147483647)*(b-a)};
  return [0,1,2].map(n=>{const el=document.createElement("canvas");el.width=LW*2;el.height=LH*2;const x=el.getContext("2d");x.scale(2,2);
    const col=[t.far,t.mid,t.near][n],old=c;c=x;
    const wrap=fn=>{fn(0);fn(-LW);fn(LW)};
    const ridge=(base,amp,peaks)=>{const pts=[];for(let i=0;i<=peaks;i++)pts.push(i===peaks?pts[0]:r(-amp,amp));c.beginPath();c.moveTo(0,LH);for(let i=0;i<=peaks;i++){const px=i*LW/peaks,py=base+pts[i];if(!i)c.lineTo(px,py);else{const qx=px-LW/peaks/2,qy=base+(pts[i]+pts[i-1])/2+r(-amp,amp)*.5;c.quadraticCurveTo(qx,qy,px,py)}}c.lineTo(LW,LH);c.fillStyle=col;c.fill()};
    if(name==="forest"){
      ridge([230,290,350][n],[50,30,16][n],[7,9,12][n]);
      const count=[26,17,9][n];
      for(let i=0;i<count;i++){const tx=i*LW/count+r(-14,14),h=[r(60,120),r(110,200),r(180,300)][n],base=[270,330,390][n]+r(-10,14);
        wrap(o=>{const X=tx+o;if(n<2){for(let k=0;k<4;k++){const y=base-h+k*h*.19,w=(k+1.4)*h*.07;poly([X,y,X+w,y+h*.34,X+w*.35,y+h*.3,X,y+h*.34,X-w*.35,y+h*.3,X-w,y+h*.34],col)}c.fillStyle=col;c.fillRect(X-3,base-h*.25,6,h*.4)}
          else{const w=h*.07;poly([X-w,LH,X-w*.5,base-h*.7,X-w*.8,base-h,X+w*.8,base-h,X+w*.45,base-h*.7,X+w*1.1,LH],col);line([X,base-h*.7,X-w*3,base-h*.9],col,w*.5);line([X,base-h*.55,X+w*3.2,base-h*.8],col,w*.45);
            [[-w*3,-h*.93,h*.15],[0,-h*1.04,h*.22],[w*3,-h*.84,h*.14]].forEach(q=>circle(X+q[0],base+q[1],q[2],col))}})}
      if(n===2)for(let i=0;i<60;i++){const X=r(0,LW),y=r(385,405);wrap(o=>oval(X+o,y,r(10,26),r(8,18),col))}
    }else if(name==="cave"){
      ridge([260,320,370][n],[44,30,18][n],[8,11,14][n]);
      for(let i=0;i<[18,12,8][n];i++){const X=r(0,LW),h=r(40,90+n*50),w=r(14,30+n*8);wrap(o=>{poly([X+o-w,0,X+o+w,0,X+o+r(-3,3),h],col);poly([X+o-w*1.2,LH,X+o+w*.4,390-h*r(.8,1.4),X+o+w*1.2,LH],col)})}
      if(n<2)for(let i=0;i<9-n*3;i++){const X=r(30,LW-30),y=r(250,340),h=r(18,40),hue=["110,220,255","190,130,255","110,255,200"][i%3];c.globalAlpha=.9;c.drawImage(glowSprite(hue),X-40,y-52,80,80);for(let k=-1;k<2;k++)poly([X+k*9-5,y,X+k*14,y-h*(k?.65:1),X+k*9+5,y],"rgba("+hue+","+(n?.75:.5)+")");c.globalAlpha=1}
    }else if(name==="lava"){
      ridge([225,300,368][n],[80,46,20][n],[5,8,13][n]);
      if(n===0){const X=620;poly([X-190,330,X-34,105,X-12,118,X+8,100,X+36,108,X+200,330],col);c.drawImage(glowSprite("255,130,40"),X-90,40,180,140);line([X-4,112,X-22,170,X-8,215,X-40,290],"rgba(255,140,40,.8)",4);line([X+14,112,X+42,180,X+34,240],"rgba(255,110,30,.6)",3)}
      if(n===1)for(let i=0;i<5;i++){const X=i*192+r(20,120),h=r(70,130);wrap(o=>{c.fillStyle=col;c.fillRect(X+o-9,330-h,18,h+90);c.fillRect(X+o-14,330-h-8,28,10);c.beginPath();c.moveTo(X+o+9,340);c.quadraticCurveTo(X+o+96,270,X+o+190,340);c.lineWidth=9;c.strokeStyle=col;c.stroke()})}
    }else{
      if(n<2){const base=n?350:300;ridge(base+20,14,9);
        for(let i=0;i<[7,5][n];i++){const X=i*LW/[7,5][n]+r(0,50),h=r(90,170)+n*30,w=r(20,34)+n*8;wrap(o=>{const q=X+o;c.fillStyle=col;c.fillRect(q-w,base-h,w*2,h+120);poly([q-w-6,base-h,q,base-h-w*2.4,q+w+6,base-h],col);c.fillRect(q+w,base-h*.5,LW/12,h);for(let m=0;m<6;m++)c.fillRect(q+w+m*14,base-h*.5-8,8,9);line([q,base-h-w*2.4,q,base-h-w*2.4-16],col,2);poly([q,base-h-w*2.4-16,q+16,base-h-w*2.4-11,q,base-h-w*2.4-6],"#7a2350")});
          for(let k=0;k<3;k++){const wx=X+r(-w*.5,w*.5),wy=base-h+20+k*30;c.drawImage(glowSprite("255,190,90"),wx-14,wy-12,28,28);rrect(wx-3,wy-5,6,12,3,"#ffcf7a")}}}
      else{c.fillStyle=col;for(let i=0;i<6;i++){const X=i*160+40;c.fillRect(X-16,130,32,300);c.fillRect(X-24,126,48,14);c.beginPath();c.moveTo(X+16,150);c.quadraticCurveTo(X+80,70,X+144,150);c.lineTo(X+144,120);c.lineTo(X+16,120);c.fill();poly([X+66,128,X+94,128,X+94,190,X+80,176,X+66,190],"#4a1030");circle(X+80,150,6,"#c8a04a");c.fillStyle=col}c.fillRect(0,112,LW,12);ridge(396,8,10)}
    }
    c=old;return el});
}
function drawBackground(){
  const t=TH[lv.theme];c.fillStyle=grad(0,GY+30,t.sky);c.fillRect(0,0,W,H);
  if(lv.theme!=="cave"){for(let i=0;i<70;i++){const x=(hash(i)*W-cam.x*.02)%W,y=hash(i+99)*GY*.62;c.globalAlpha=.25+.55*Math.abs(Math.sin(time*.7+i));c.fillStyle="#fff";c.fillRect((x+W)%W,y,i%9?1:2,i%9?1:2)}c.globalAlpha=1}
  if(t.moon){const mx=W*.76-cam.x*.01,my=Math.max(70,GY-235);glow(mx,my,110,t.moon,.5);circle(mx,my,24,lv.theme==="lava"?"#ffd59a":"#eef6ff");circle(mx-7,my-5,5,"rgba(0,0,0,.08)");circle(mx+8,my+7,3.5,"rgba(0,0,0,.08)")}
  const ly=layers[lv.theme];
  [.12,.28,.5].forEach((f,i)=>{let x=-((cam.x*f)%LW);if(x>0)x-=LW;const y=GY-[330,355,378][i]-cam.y*f*.5;
    for(;x<W;x+=LW){c.drawImage(ly[i],x,y,LW+.7,LH);}
    if(y+LH<H){c.fillStyle=[t.far,t.mid,t.near][i];c.fillRect(0,y+LH-1,W,H-y-LH+1)}
    if(i<2){c.fillStyle=grad(GY-120-cam.y*f*.5,GY+30,["rgba(255,255,255,0)",lv.theme==="lava"?"rgba(255,120,40,.17)":lv.theme==="forest"?"rgba(150,230,210,.11)":"rgba(130,110,255,.1)"]);c.fillRect(0,GY-120-cam.y*f*.5,W,150)}});
  if(lv.theme==="cave"){ // rocky ceiling
    const top=Math.max(0,GY-300-cam.y);c.fillStyle="#08071a";c.beginPath();c.moveTo(0,0);c.lineTo(0,top+14);const off=cam.x*.6;for(let x=-(off%46)-46;x<W+46;x+=46){const k=Math.floor((x+off)/46+.5);c.lineTo(x+23,top+18+((k*37)%31+31)%31);c.lineTo(x+46,top+10+((k*13)%11+11)%11)}c.lineTo(W,0);c.fill()}
}
const sx=x=>x-cam.x+W/2,sy=y=>y+GY-cam.y;
function drawWorld(){
  const t=TH[lv.theme],left=cam.x-W/2-60,right=cam.x+W/2+60,bottom=H+cam.y-GY+20;
  // what lies in the pits
  if(lv.theme==="lava"){c.fillStyle=grad(34,90,["#ffd23c","#ff5a14","#7a1204"]);c.beginPath();c.moveTo(left,bottom);for(let x=left;x<=right;x+=14)c.lineTo(x,46+Math.sin(x*.05+time*2.4)*4+Math.sin(x*.11-time*1.7)*3);c.lineTo(right,bottom);c.fill();for(let i=0;i<lv.ground.length-1;i++){const m=(lv.ground[i][1]+lv.ground[i+1][0])/2;glow(m,52,120,"255,110,20",.55)}}
  else for(let i=0;i<lv.ground.length-1;i++){const a=lv.ground[i][1],b=lv.ground[i+1][0];c.fillStyle=grad(0,90,["rgba("+t.pit+",0)","rgba("+t.pit+",.85)"]);c.fillRect(a,0,b-a,Math.max(90,bottom));glow((a+b)/2,100,(b-a)*.7,t.amb,.25)}
  // ground
  lv.ground.forEach(g=>{const a=Math.max(g[0],left),b=Math.min(g[1],right);if(a>=b)return;
    c.fillStyle=grad(0,120,t.ground);c.fillRect(a,0,b-a,Math.max(bottom,10));
    if(lv.theme==="castle"||lv.theme==="cave"){for(let row=0;row*22<bottom;row++){const y=8+row*22;for(let x=Math.floor(a/44)*44+(row%2)*22;x<b;x+=44){const x0=Math.max(a,x+1),x1=Math.min(b,x+42);if(x1>x0){c.fillStyle="rgba(255,255,255,"+(.035+((x*7+row*13)%5+5)%5*.008)+")";c.fillRect(x0,y,x1-x0,19)}}}}
    else for(let x=Math.floor(a/23)*23;x<b;x+=23){const k=Math.abs((x*31)%97);if(x+6<b&&x>a){oval(x+4,16+k%40,3+k%5,2+k%3,"rgba(255,255,255,.07)");oval(x+14,50+k%53,4+k%4,3,"rgba(0,0,0,.28)")}}
    c.fillStyle=t.top2;c.fillRect(a,0,b-a,8);c.fillStyle=t.top;c.fillRect(a,-1,b-a,3.5);
    if(lv.theme==="forest")for(let x=Math.floor(a/9)*9;x<b-3;x+=9){if(x<a)continue;const k=Math.abs(x*53%41);line([x,1,x+Math.sin(time*1.6+x)*1.6+(k%5-2),-4-k%6],k%3?t.top:"#8fdc70",1.4);if(k===7){circle(x,-8,2.2,"#ffd1ec");circle(x,-8,.9,"#ffcf3c")}oval(x+3,7,5,3+k%4,t.top2)}
    if(lv.theme==="lava")for(let x=Math.floor(a/57)*57;x<b-26;x+=57){if(x<a)continue;line([x,12,x+9,22,x+4,34,x+15,46],"rgba(255,120,30,"+(.35+.25*Math.sin(time*2+x))+")",1.6)}
    [g[0],g[1]].forEach((e,i)=>{if(e>left&&e<right){c.fillStyle=i?"rgba(0,0,0,.35)":"rgba(255,255,255,.12)";c.fillRect(i?e-6:e,0,6,bottom)}})});
  if(lv.theme==="forest")for(let x=Math.floor(left/310)*310+120;x<right;x+=310)if(onGround(x)&&onGround(x+20)){rrect(x-2,-9,4,10,2,"#e8d9c0");oval(x,-9,8,5,"#e0503c");circle(x-3,-10,1.4,"#fff");circle(x+3,-8,1,"#fff");glow(x,-8,18,"255,120,90",.25)}
  if(lv.theme==="castle")for(let x=Math.floor(left/270)*270+90;x<right;x+=270){if(!onGround(x))continue;c.fillStyle="#2a2438";c.fillRect(x-2,-62,4,62);flame(x,-66,.7);glow(x,-66,52,"255,160,60",.4)}
  // platforms
  const slab=(x,y,w,kind,shk)=>{const ox=shk?Math.sin(time*60)*1.5:0;x+=ox;
    const cols={forest:["#8a6238","#4a2f1c"],cave:["#7c7ed0","#2c2a66"],lava:["#8a4a38","#341612"],castle:["#8d8aa8","#3a374f"]}[lv.theme];
    c.fillStyle=grad(y,y+16,cols);poly([x,y,x+w,y,x+w-5,y+11,x+w*.62,y+16,x+w*.3,y+13,x+5,y+11],c.fillStyle);c.fillStyle=t.top;c.fillRect(x,y,w,3);
    if(kind==="crumb"){line([x+w*.35,y+3,x+w*.45,y+9,x+w*.4,y+13],"rgba(0,0,0,.55)",1.2);line([x+w*.68,y+3,x+w*.6,y+10],"rgba(0,0,0,.55)",1.2)}
    if(kind==="move"){glow(x+w/2,y+18,26,t.amb,.55);circle(x+9,y+7,2,"rgb("+t.amb+")");circle(x+w-9,y+7,2,"rgb("+t.amb+")")}};
  lv.plat.forEach(m=>slab(m[0],m[1],m[2]));movers.forEach(m=>slab(m.x,m.y,m.w,"move"));crumbs.forEach(m=>{if(m.t<1.6)slab(m.x,m.y+m.fall,m.w,"crumb",m.t>=0)});
  // hazards
  lv.spikes.forEach(s=>{const n=Math.floor(s[1]/8),w=s[1]/n;for(let i=0;i<n;i++){const x=s[0]+i*w;if(lv.theme==="forest"){line([x+1,2,x+w/2+Math.sin(i*3)*3,-13],"#3d2433",3.4);line([x+w,1,x+w/2,-6],"#5a3248",2);circle(x+w/2+Math.sin(i*3)*3,-13,1.3,"#ff6f8e")}else{poly([x,0,x+w/2,-13,x+w,0],"#cdd5e6");poly([x+w/2,-13,x+w,0,x+w/2,0],"#6f7890")}}glow(s[0]+s[1]/2,-6,s[1]*.7,"255,70,90",.18)});
  lv.jets.forEach(j=>{const s=jetOn(j);rrect(j[0]-13,-4,26,7,3,"#3b3440");if(s===1){glow(j[0],-5,24,"255,140,40",.6+.4*Math.sin(time*30));if(Math.random()<.3)parts.push({x:j[0]+rnd(-7,7),y:-4,vx:0,vy:rnd(-60,-20),t:.3,m:.3,r:1.6,c:"#ffb23c",g:0})}if(s===2){glow(j[0],-34,50,"255,110,30",.8);for(let i=0;i<3;i++){const w=12-i*3.4,h=68-i*15;c.beginPath();c.moveTo(j[0]-w,-2);c.quadraticCurveTo(j[0]-w*1.1+Math.sin(time*23+i)*5,-h*.6,j[0]+Math.sin(time*17+i*2)*4,-h);c.quadraticCurveTo(j[0]+w*1.1+Math.cos(time*19+i)*5,-h*.55,j[0]+w,-2);c.fillStyle=["#ff4a12","#ff9a1e","#ffe27a"][i];c.fill()}}});
  lv.blades.forEach(b=>{const q=bladePos(b);line([b[0],-176,q.x,q.y],"#6d6a80",3);circle(b[0],-176,6,"#a9a4c0");c.save();c.translate(q.x,q.y);c.rotate(-q.a);c.beginPath();c.moveTo(-23,-3);c.quadraticCurveTo(0,30,23,-3);c.quadraticCurveTo(0,8,-23,-3);c.fillStyle=grad(-4,18,["#f2f6ff","#7b86a3"]);c.fill();circle(0,1,3.5,"#c8a04a");c.restore();glow(q.x,q.y+8,24,"200,220,255",.25)});
  stals.forEach(s=>{if(s.st===3)return;const ox=s.st===1?Math.sin(time*55)*2:0,x=s.x+ox;poly([x-11,s.y-8,x+11,s.y-8,x+4,s.y+12,x,s.y+30,x-5,s.y+10],"#5d64b4");poly([x-5,s.y-8,x+1,s.y-8,x,s.y+30,x-5,s.y+10],"#9aa8ee");if(s.st>0)glow(x,s.y+20,22,"255,110,110",.55)});
}
function flame(x,y,s){for(let i=0;i<3;i++){const w=(7-i*2)*s,h=(18-i*4.5)*s,f=Math.sin(time*14+i*2+x)*2.4*s;c.beginPath();c.moveTo(x-w,y+4*s);c.quadraticCurveTo(x-w*1.2,y-h*.4,x+f,y-h);c.quadraticCurveTo(x+w*1.2,y-h*.35,x+w,y+4*s);c.quadraticCurveTo(x,y+8*s,x-w,y+4*s);c.fillStyle=["#ff5b17","#ffa41f","#fff0a0"][i];c.fill()}}
function rune(k,x,y,col){c.strokeStyle=col;c.fillStyle=col;c.lineWidth=2.2;if(k==="sun"){circle(x,y,4.5,col);for(let i=0;i<8;i++){const a=i*TAU/8;line([x+Math.cos(a)*7,y+Math.sin(a)*7,x+Math.cos(a)*10,y+Math.sin(a)*10],col,1.8)}}else if(k==="moon"){c.beginPath();c.arc(x,y,9,.75,TAU-.75);c.quadraticCurveTo(x-6,y,x+Math.cos(.75)*9,y+Math.sin(.75)*9);c.fill()}else{const p=[];for(let i=0;i<10;i++){const a=i*TAU/10-Math.PI/2,r=i%2?4:10;p.push(x+Math.cos(a)*r,y+Math.sin(a)*r)}poly(p,col)}}
function drawPuzzle(){
  checks.forEach(k=>{line([k.x,0,k.x,-58],"#d9dbe8",3);circle(k.x,-60,3,"#ffd35a");const w=Math.sin(time*5)*3,y=k.on?-56:-30;c.beginPath();c.moveTo(k.x+1,y);c.quadraticCurveTo(k.x+14,y+w,k.x+28,y+6);c.quadraticCurveTo(k.x+14,y+12-w,k.x+1,y+16);c.fillStyle=k.on?"#3fb6ff":"#6b6f86";c.fill();if(k.on)glow(k.x+10,y+8,32,"80,190,255",.5)});
  lv.signs.forEach(s=>{const x=s[0];c.fillStyle="#5a3d24";c.fillRect(x-2,-24,4,24);rrect(x-15,-42,30,22,4,"#a8794a");rrect(x-12,-39,24,16,3,"#c9985f");[0,1,2].forEach(i=>line([x-8,-35+i*5,x+8-i*3,-35+i*5],"#6b4526",1.4));if(Math.abs(P.x-x)<90)glow(x,-31,30,"255,220,130",.5)});
  if(pz.type==="rune")pz.items.forEach(i=>{poly([i.x-16,0,i.x-14,-40,i.x-6,-52,i.x+8,-50,i.x+15,-38,i.x+16,0],grad(-52,0,["#8b93a6","#3f4558"]),"#232838",1.5);if(i.on)glow(i.x,-30,40,"255,210,90",.8);rune(i.k,i.x,-29,i.on?"#ffe27a":"#c7cede")});
  if(pz.type==="echo"){const b=pz.bell,sw=b.ring>0?Math.sin(time*18)*.35*b.ring:0;line([b.x-18,0,b.x-18,-60,b.x+18,-60,b.x+18,0],"#6b5636",5);c.save();c.translate(b.x,-58);c.rotate(sw);c.beginPath();c.moveTo(-4,4);c.quadraticCurveTo(-13,6,-13,28);c.lineTo(-17,34);c.lineTo(17,34);c.lineTo(13,28);c.quadraticCurveTo(13,6,4,4);c.fillStyle=grad(4,34,["#ffe69a","#b07f1e"]);c.fill();circle(0,37,3.5,"#7a5612");c.restore();if(b.ring>0)glow(b.x,-30,46,"255,220,100",b.ring);
    pz.items.forEach(i=>{const col=["255,95,110","90,200,255","120,255,150","255,200,70"][i.i],lit=i.on>0||pz.done;if(lit)glow(i.x,-30,52,col,.95);poly([i.x-13,0,i.x-16,-22,i.x,-48,i.x+15,-24,i.x+12,0],"rgba("+col+","+(lit?1:.5)+")","rgba(255,255,255,"+(lit?.9:.35)+")",1.4);poly([i.x-3,0,i.x,-48,i.x+15,-24,i.x+12,0],"rgba(255,255,255,.18)")})}
  if(pz.type==="torch")pz.items.forEach(i=>{poly([i.x-9,0,i.x-5,-34,i.x+5,-34,i.x+9,0],"#46415c");poly([i.x-11,-34,i.x+11,-34,i.x+7,-44,i.x-7,-44],"#a8863e");if(i.on){glow(i.x,-52,58,"255,160,50",.75);flame(i.x,-48,1.05)}else{circle(i.x,-45,3,"#222032");c.globalAlpha=.35;circle(i.x+Math.sin(time*2+i.x)*2,-54-(time*8+i.x)%12,2.4,"#bbb");c.globalAlpha=1}});
  if(pz.type==="riddle"){const x=pz.x,lit=pz.done;poly([x-27,0,x-30,-52,x-18,-76,x+18,-76,x+30,-52,x+27,0],grad(-76,0,["#a87866","#4a2a28"]),"#2a1414",2);[-11,11].forEach(o=>{oval(x+o,-50,7,4.5,"#1c0a08");circle(x+o,-50,2.8,lit?"#7dff9a":"#ffb22e");glow(x+o,-50,16,lit?"100,255,140":"255,160,40",.8)});poly([x-4,-46,x+4,-46,x+7,-32,x-7,-32],"rgba(0,0,0,.25)");rrect(x-14,-24,28,lit?4:9+Math.sin(time*2)*1.5,3,"#1c0a08");line([x-20,-62,x-5,-57],"#3a1c1a",3.5);line([x+20,-62,x+5,-57],"#3a1c1a",3.5)}
  // gate
  const g=pz.gate,up=pz.lift*152;if(pz.lift<1){c.save();c.beginPath();c.rect(g-30,-170,60,171);c.clip();for(let i=-12;i<=12;i+=8){line([g+i,-160-up,g+i,-4-up],"#8f93ad",3.5);poly([g+i-3,-5-up,g+i+3,-5-up,g+i,3-up],"#cfd3e8")}[-135,-90,-45].forEach(y=>line([g-15,y-up,g+15,y-up],"#6a6e8c",4));c.restore();if(!pz.done)glow(g,-70,44,"255,80,90",.25+.12*Math.sin(time*3))}
  [-21,21].forEach(o=>{rrect(g+o-7,-172,14,173,3,"#3c3a52");c.fillStyle="rgba(255,255,255,.09)";c.fillRect(g+o-7,-172,4,172)});rrect(g-33,-186,66,18,5,"#4a4866");circle(g,-177,5,pz.done?"#7dff9a":"#ff5a6e");glow(g,-177,18,pz.done?"120,255,150":"255,80,100",.8);
  hearts.forEach(h=>{if(h.got)return;const y=h.y+Math.sin(time*3+h.x)*3;glow(h.x,y,26,"255,80,110",.6);heart(h.x,y,8,"#ff4766")});
}
function heart(x,y,s,fill){c.beginPath();c.moveTo(x,y+s*.9);c.bezierCurveTo(x-s*1.7,y-s*.15,x-s*.8,y-s*1.35,x,y-s*.45);c.bezierCurveTo(x+s*.8,y-s*1.35,x+s*1.7,y-s*.15,x,y+s*.9);c.fillStyle=fill;c.fill()}

/* ---------- characters ---------- */
function prince(x,y,face,o){
  o=o||{};c.save();c.translate(x,y);c.scale(face,1);
  const run=o.run||0,mv=o.moving,air=o.air,b=mv||air?0:Math.sin(time*2.6)*.7,sw=mv?Math.sin(run):0,speed=o.speed||0;
  if(o.dead){c.rotate(-Math.PI/2*Math.min(1,o.dead));c.translate(0,-4)}
  // cape
  const flow=Math.min(1,speed/155),wave=Math.sin(time*(4+flow*6))*(2+flow*3),lift=air?clamp((o.vy||0)/40,-6,10):0;
  c.beginPath();c.moveTo(-3,-31+b);c.bezierCurveTo(-14-flow*8,-26,-14-flow*16,-12+wave*.4,-12-flow*20+wave*.3,-3-flow*8-lift);c.quadraticCurveTo(-8-flow*8,-8+wave,-3,-4-flow*3);c.quadraticCurveTo(-1,-18,4,-30+b);c.closePath();c.fillStyle=grad(-31,0,["#e8334f","#7a0d28"]);c.fill();c.strokeStyle="#ffcf5a";c.lineWidth=.9;c.stroke();
  // legs with greaves
  const leg=(s,col,boot)=>{let kx,ky,fx,fy;if(air){kx=s*4+2;ky=-8;fx=s*5-2;fy=-2+(s>0?-3:0)}else if(mv){kx=Math.sin(run+(s>0?0:Math.PI))*5;ky=-8;fx=Math.sin(run+(s>0?0:Math.PI))*9;fy=-Math.max(0,Math.cos(run+(s>0?0:Math.PI)))*5}else{kx=s*3;ky=-8;fx=s*4;fy=0}
    line([s*1.5,-16,kx,ky],"#26334f",5.2);line([kx,ky,fx,fy-2.5],col,5);rrect(fx-3.2,fy-4.4,8.4,4.8,2,boot);circle(kx,ky,2.4,"#e9b949")};
  leg(-1,"#7d8cab","#3a2418");leg(1,"#b9c6de","#53331f");
  // torso armour
  const ty=-31+b;poly([-7,ty,7,ty,8,ty+7,5.5,ty+16,-5.5,ty+16,-8,ty+7],grad(ty,ty+16,["#f6f9ff","#a9bad8","#6676a0"]),"#39456b",1);
  poly([-1,ty+1,1.5,ty+1,1,ty+14,-.5,ty+14],"rgba(255,255,255,.75)");poly([1.5,ty+4,5,ty+7,2.2,ty+11,-.8,ty+7],"#2f68d8","#ffd35a",1);
  rrect(-6.6,ty+13.5,13.2,3.6,1,"#6a4320");rrect(-1.6,ty+13.5,3.6,3.6,1,"#ffd35a");poly([-5.5,ty+17,5.5,ty+17,3.5,ty+21,0,ty+18.5,-3.5,ty+21],"#2a4aa0");
  // head
  const hy=ty-8;oval(.5,hy,6.8,7.4,"#f2c29b");c.beginPath();c.moveTo(-7,hy+3);c.quadraticCurveTo(-10,hy-9,1,hy-9.5);c.quadraticCurveTo(9,hy-9,7.6,hy-2.5);c.quadraticCurveTo(3,hy-5.5,-.5,hy-3);c.quadraticCurveTo(-3,hy+1,-3.4,hy+6);c.closePath();c.fillStyle="#5a3018";c.fill();
  if(o.hurt){line([2.6,hy-1.4,5.4,hy+.4],"#222",1.2);line([2.6,hy+.4,5.4,hy-1.4],"#222",1.2)}else if(time%3.4<.12)line([3,hy,5.6,hy],"#2a1a12",1);else{oval(4.4,hy-.3,1.15,1.6,"#1d2744");circle(4.8,hy-.9,.45,"#fff")}
  line([2.8,hy-3,6,hy-2.6],"#45230f",1);line([3.4,hy+3.8,5.4,hy+3.3],"#a8594a",.9);
  poly([-5,hy-7.6,-5.6,hy-14,-2.4,hy-10.6,.4,hy-15.4,3.2,hy-10.6,6.4,hy-13.6,5.8,hy-7.4],grad(hy-15,hy-7,["#fff0a8","#e0a41e"]),"#9a6a0a",.8);circle(.4,hy-9.6,1.3,"#e8334f");
  // sword arm
  let ang,reach=0;if(o.atk>0){const k=1-o.atk/.26;ang=lerp(-2.35,1.15,Math.min(1,k*1.5));reach=2}else ang=mv?.55+sw*.25:air?-.5:.75+Math.sin(time*2.6)*.04;
  if(o.atk>0){const k=1-o.atk/.26,a1=lerp(-2.35,1.15,Math.min(1,k*1.5)),a0=Math.max(-2.35,a1-1.9);c.save();c.globalCompositeOperation="lighter";c.beginPath();c.arc(3,ty+5,38,a0,a1);c.arc(3,ty+5,17,a1,a0,true);c.closePath();const g=c.createRadialGradient(3,ty+5,16,3,ty+5,39);g.addColorStop(0,"rgba(120,200,255,0)");g.addColorStop(1,"rgba(190,235,255,"+(.75*(1-k))+")");c.fillStyle=g;c.fill();c.restore()}
  const hx=3+Math.cos(ang*.6+.35)*(7+reach),hY=ty+5+Math.sin(ang*.6+.35)*(7+reach);
  line([2,ty+4,hx,hY],"#9aabce",4.6);circle(2,ty+3,4.6,grad(ty-2,ty+8,["#ffffff","#7e8eb4"]));circle(2,ty+3,1.4,"#e9b949");
  c.save();c.translate(hx,hY);c.rotate(ang);poly([2,-2.1,22,-1.7,27,0,22,1.7,2,2.1],grad(-2,2,["#ffffff","#8fa6cc"]),"#4a5a80",.6);line([4,0,21,0],"rgba(90,170,255,.8)",.7);rrect(.2,-5.2,2.6,10.4,1,"#ffd35a");rrect(-4.6,-1.4,5,2.8,1,"#6a3a1c");circle(-5.2,0,1.8,"#ffd35a");c.restore();circle(hx,hY,2.5,"#cfd9ee");
  c.restore();
}
function darya(x,y,face,wave){c.save();c.translate(x,y);c.scale(face,1);const s=Math.sin(time*2.2)*1.2;
  c.beginPath();c.moveTo(-5,-34);c.bezierCurveTo(-15,-30,-13+s,-16,-12-s,-9);c.quadraticCurveTo(-5,-13,-3,-24);c.fillStyle="#2a1530";c.fill();
  poly([-5,-26,5,-26,7,-17,14+s,0,0,2,-14+s,0,-7,-17],grad(-26,0,["#4fd0d8","#2a6fb8"]),"#d8f6ff",.8);line([-5,-17,5,-17],"#ffd35a",2.4);line([-9+s,-2,-4,-6,0,-2,5,-6,9+s,-2],"rgba(255,255,255,.55)",1);
  line([3,-23,9,wave?-30+Math.sin(time*8)*3:-16],"#f4c8a6",2.8);
  oval(.5,-33,6.2,6.8,"#f4c8a6");c.beginPath();c.moveTo(-6.4,-30);c.quadraticCurveTo(-9,-42,1,-42);c.quadraticCurveTo(9,-41,7,-34);c.quadraticCurveTo(1,-39,-2.6,-34);c.quadraticCurveTo(-3,-30,-4,-27);c.fillStyle="#2a1530";c.fill();
  oval(3.8,-33,1,1.5,"#231a3a");line([2.8,-29.4,4.6,-29.7],"#c0566a",1);poly([-3,-41,-1.5,-45,.8,-42.6,3,-46,4.4,-41.4],"#ffe27a");circle(.9,-42.2,1,"#4fd0ff");c.restore()}
function malgorBody(x,y,face,o){o=o||{};c.save();c.translate(x,y);c.scale(face,1);const s=Math.sin(time*3)*2;
  glow(0,-30,62,"150,60,220",.55);
  c.beginPath();c.moveTo(-12,-42);c.bezierCurveTo(-30,-26,-24,-8,-28+s,6);c.lineTo(-17,-1);c.lineTo(-10,8+s);c.lineTo(-2,0);c.lineTo(8,7-s);c.lineTo(13,-1);c.lineTo(23+s,4);c.bezierCurveTo(18,-12,18,-30,11,-42);c.closePath();c.fillStyle=grad(-44,8,["#3d1a5e","#120720"]);c.fill();c.strokeStyle="#9a4fd8";c.lineWidth=1.4;c.stroke();
  line([-1,-38,1,-6],"#c8a04a",2);poly([-13,-42,-22,-56,-8,-48],"#241038","#9a4fd8",1);poly([11,-42,22,-56,7,-48],"#241038","#9a4fd8",1);
  oval(0,-50,8,9,"#b9c0d8");poly([-8,-53,-14,-70,-3,-58],"#20102f");poly([7,-53,14,-70,2,-58],"#20102f");c.beginPath();c.arc(0,-52,8.6,Math.PI,TAU);c.fillStyle="#20102f";c.fill();
  [1.2,5.6].forEach(e=>{oval(e,-50,1.6,o.stun?.5:1.2,o.stun?"#555":"#ff3d6e");if(!o.stun)glow(e,-50,7,"255,60,110",.9)});poly([0,-45,6,-45,3,-38],"#20102f");
  const hand=o.cast?-46+Math.sin(time*12)*2:-26;line([8,-34,18,hand],"#4a2370",5);line([20,hand+22,22,hand-20],"#6b4a2a",2.6);circle(22,hand-23,5,"#e08cff");glow(22,hand-23,o.cast?30:16,"210,110,255",1);c.restore()}
function foeArt(f){
  const a=f.dead?Math.max(0,f.dead/.45):1;c.save();c.globalAlpha=a;c.translate(f.x,f.y);
  const flash=f.flash>0,F=col=>flash?"#fff":col,warn=f.st==="wind";c.fillStyle="rgba(0,0,0,.28)";if(f.y>-3){c.beginPath();c.ellipse(0,1,f.w*.55,3,0,0,TAU);c.fill()}
  c.scale(f.face,1);if(f.dead)c.scale(1+(1-a)*.4,a*.7+.3);
  if(f.type==="slime"){const sq=f.y<0?1.18:1+Math.sin(f.ph*5)*.07;c.beginPath();c.moveTo(-15,0);c.bezierCurveTo(-17,-14*sq,-9,-22*sq,0,-22*sq);c.bezierCurveTo(10,-22*sq,17,-13*sq,15,0);c.quadraticCurveTo(0,4,-15,0);c.fillStyle=F(grad(-22,0,["#b6ff8a","#2fae62"]));c.fill();c.strokeStyle="#1c6b44";c.lineWidth=1.4;c.stroke();oval(-6,-15*sq,3.4,2.2,"rgba(255,255,255,.6)",-.6);[2,9].forEach(e=>{oval(e,-10*sq,2.4,3,"#fff");circle(e+.8,-10*sq,1.4,"#14301f")});line([2,-4,6,-3,10,-4.5],"#14301f",1.2)}
  else if(f.type==="wolf"){const run=Math.sin(f.ph*(f.st==="lunge"?22:9))*(f.st==="wind"?0:4),cr=warn?4:0;[[-12,run],[-6,-run],[8,-run],[13,run]].forEach((l,i)=>line([l[0],-11+cr,l[0]+l[1],0],F(i%2?"#4c4658":"#686076"),4));
    line([-15,-16+cr,-25,-20+cr+Math.sin(f.ph*6)*3],F("#6d6480"),6);oval(-1,-15+cr,18,9,F(grad(-24,-6,["#9890aa","#4c4560"])));oval(13,-21+cr,9,8,F("#7e7592"));poly([17,-23+cr,29,-18+cr,27,-14+cr,16,-15+cr],F("#8d84a2"));circle(28,-17.5+cr,1.8,"#181420");poly([8,-26+cr,9,-35+cr,14,-27+cr],F("#4c4560"));poly([15,-28+cr,19,-35+cr,20,-26+cr],F("#6d6480"));circle(17,-21+cr,1.7,"#ffd23c");glow(17,-21+cr,warn?16:8,warn?"255,50,50":"255,200,60",.9);line([18,-14+cr,26,-14.6+cr],"#fff",1)}
  else if(f.type==="bat"){const w=Math.sin(f.ph*(f.st==="lunge"?26:15));[-1,1].forEach(d=>{c.beginPath();c.moveTo(d*4,-11);c.quadraticCurveTo(d*14,-24+w*9,d*25,-12+w*11);c.quadraticCurveTo(d*19,-9+w*5,d*16,-4+w*6);c.quadraticCurveTo(d*11,-8,d*5,-5);c.closePath();c.fillStyle=F("#6a3d9c");c.fill();c.strokeStyle="#b98ae8";c.lineWidth=.8;c.stroke()});oval(0,-9,7,8,F("#3f2164"));poly([-6,-14,-5,-23,-1,-16],F("#3f2164"));poly([1,-16,5,-23,6,-14],F("#3f2164"));[0,4.4].forEach(e=>circle(e,-11,1.5,"#ff5470"));glow(2,-11,warn?18:9,"255,70,110",.8);poly([0,-5,1.2,-2,2.4,-5],"#fff")}
  else if(f.type==="imp"){const w=Math.sin(f.ph*13);[-1,1].forEach(d=>poly([d*5,-16,d*19,-28+w*6,d*17,-17+w*4,d*13,-18,d*10,-10],F("#8c1f1a")));line([-5,-5,-12,0,-17,-6+w*2],F("#c93a22"),2.4);oval(0,-9,7,9,F("#e0502a"));circle(1,-20,8,F(grad(-28,-12,["#ff8a4a","#c22e1e"])));poly([-6,-25,-9,-34,-2,-27],"#f4e0b0");poly([5,-27,11,-34,8,-24],"#f4e0b0");[2,7].forEach(e=>circle(e,-21,1.6,"#fff23c"));line([2,-16,8,-15.5],"#380a06",1.4);if(warn){glow(10,-12,24,"255,150,40",1);circle(10,-12,4,"#ffd24a")}}
  else{const knight=f.type==="knight",arch=f.type==="archer",bone=f.type==="skeleton",step=f.st==="idle"&&!arch?Math.sin(f.ph*8)*4:0;
    const leg=knight?"#454b68":arch?"#4a3826":"#d8cfb8";line([-3,-15,-4-step,0],F(leg),knight?5:3.4);line([3,-15,4+step,0],F(leg),knight?5:3.4);
    if(knight){poly([-11,-36,11,-36,9,-14,-9,-14],F(grad(-36,-14,["#6a72a0","#232844"])),"#c05a6a",1.2);line([0,-33,0,-17],"#c0304a",2.4);circle(0,-43,8,F("#555c84"));c.fillStyle="#0b0c18";c.fillRect(0,-46,9,3.6);circle(5.5,-44.2,1.5,"#ff3d4e");glow(5.5,-44,10,"255,50,70",.9);poly([-4,-50,-10,-60,2,-51],"#c0304a");[-9,9].forEach(o=>circle(o,-34,4.6,F("#7d86b4")))}
    else if(bone){line([0,-28,0,-15],F("#e8e0ca"),3.4);[-26,-22,-18].forEach(y=>line([-6,y+1,0,y-1,6,y+1],F("#e8e0ca"),1.8));circle(1,-35,7.4,F("#f2ead6"));rrect(-2,-30,8,4,1.5,F("#e0d7bf"));[0,5.4].forEach(e=>{oval(e,-35.5,2,2.4,"#241a30");circle(e,-35.5,.9,"#64f0ff")});glow(3,-35,10,"90,230,255",.7)}
    else{poly([-8,-28,8,-28,7,-13,-7,-13],F("#5a7a3c"));circle(1,-34,6.5,F("#e2b48c"));c.beginPath();c.arc(0,-35,8.4,2.4,6.1);c.fillStyle=F("#35522a");c.fill();circle(4,-34,1.1,"#111")}
    if(arch){const pull=warn?7:0;line([5,-26,14,-25],F("#e2b48c"),3);c.beginPath();c.arc(8,-25,14,-1.15,1.15);c.strokeStyle="#c0894a";c.lineWidth=2.4;c.stroke();line([13.7,-37.8,13.7-pull,-25,13.7,-12.2],"#eee",.8);if(warn){line([13.7-pull,-25,26,-25],"#e8d6a8",1.4);poly([26,-28,31,-25,26,-22],"#ccd6ee");glow(28,-25,12,"255,80,60",.8)}}
    else{let ang=f.st==="wind"?-2.2:f.st==="strike"?.35:.7;const hx=9,hy=-25;line([4,-28,hx,hy],F(knight?"#6a72a0":"#e8e0ca"),knight?5:3);c.save();c.translate(hx,hy);c.rotate(ang);const len=knight?28:23;poly([2,-2,len,-1.6,len+5,0,len,1.6,2,2],bone?"#b9a98a":"#dde4f6","#4a4a68",.6);rrect(0,-5,2.4,10,1,"#7a5530");c.restore();if(warn)glow(hx-8,hy-16,18,"255,60,60",.85);
      if(f.st==="strike"){c.beginPath();c.arc(5,-26,32,-1.6,.7);c.strokeStyle="rgba(255,150,150,.75)";c.lineWidth=4;c.stroke()}}}
  c.restore();
}
function bossArt(b){
  c.save();if(b.dead)c.globalAlpha=clamp(b.dead/1.2,0,1);
  const jit=(b.st==="wind"||b.st==="slamw"||b.st==="swoopw"||b.dead>.2)?Math.sin(time*60)*2.2:0,F=col=>b.flash>0?"#fff":col;
  if(b.k==="malgor"){if(b.st==="vanish")c.globalAlpha*=clamp(b.t*2,0,1);malgorBody(b.x+jit,b.y,b.face,{cast:b.st==="cast",stun:b.st==="stun"});
    if(b.st!=="stun"&&b.st!=="vanish"&&!b.dead){c.beginPath();c.ellipse(b.x,b.y-32,30,42,0,0,TAU);c.strokeStyle="rgba(200,130,255,"+(.35+.2*Math.sin(time*6))+")";c.lineWidth=1.8;c.stroke()}
    if(b.st==="stun")for(let i=0;i<3;i++){const a=time*5+i*TAU/3;rune("star",b.x+Math.cos(a)*16,b.y-72+Math.sin(a)*4,"#ffe27a")}c.restore();return}
  c.translate(b.x+jit,b.y);if(b.y>-3){c.fillStyle="rgba(0,0,0,.35)";c.beginPath();c.ellipse(0,2,b.w*.65,6,0,0,TAU);c.fill()}c.scale(b.face,1);
  if(b.k==="beast"){const run=b.st==="charge"?Math.sin(time*26)*9:0,dz=b.st==="stun";
    [[-24,run],[-10,-run],[14,-run],[27,run]].forEach((l,i)=>{line([l[0],-18,l[0]+l[1],-2],F(i%2?"#33261f":"#4c382a"),10);rrect(l[0]+l[1]-6,-5,12,6,2,"#1c140f")});
    for(let i=0;i<9;i++){const a=Math.PI+.15+i*.31,x=Math.cos(a)*33-4,y=-29+Math.sin(a)*24;line([x,y,x+Math.cos(a)*17,y+Math.sin(a)*17+Math.sin(time*3+i)],F("#2f7a44"),4);circle(x+Math.cos(a)*17,y+Math.sin(a)*17,2,"#ff6f8e")}
    oval(-4,-28,36,25,F(grad(-54,-4,["#8a6040","#3c271c"])));[[-18,-38],[-2,-44],[-26,-22],[10,-30]].forEach(q=>oval(q[0],q[1],9,4,F("#4f8a45"),-.5));
    const hd=b.st==="wind"?6:dz?10:0;oval(28,-28+hd,18,17,F("#74503a"));oval(43,-23+hd,10,9,F("#a8765a"));circle(46,-24+hd,1.7,"#25140c");circle(41,-22+hd,1.7,"#25140c");
    [[37,-16],[27,-14]].forEach(q=>{c.beginPath();c.moveTo(q[0],q[1]+hd);c.quadraticCurveTo(q[0]+16,q[1]+8+hd,q[0]+17,q[1]-10+hd);c.quadraticCurveTo(q[0]+10,q[1]+hd,q[0]+3,q[1]-4+hd);c.fillStyle="#f6ead0";c.fill()});
    poly([14,-41+hd,15,-57+hd,27,-43+hd],F("#4c382a"));line([22,-37+hd,36,-33+hd],"#22120a",3.4);if(dz){line([27,-33+hd,33,-27+hd],"#111",1.8);line([27,-27+hd,33,-33+hd],"#111",1.8)}else{circle(30,-31+hd,3,b.st==="wind"||b.st==="charge"?"#ff2e2e":"#ffd23c");glow(30,-31+hd,b.st==="wind"?30:13,b.st==="wind"?"255,40,30":"255,200,50",.9)}}
  else if(b.k==="golem"){const rest=b.st==="rest",up=b.st==="slamw"||b.st==="throww",step=b.st==="walk"?Math.sin(time*5)*5:0,dy=rest?9:0;
    const rock=(pts,l)=>poly(pts,F(grad(-90,0,l?["#9aa2d8","#454a86"]:["#6a70ac","#2b2e5c"])),"#171938",1.6);
    rock([-24,-30,-6,-30,-8-step,0,-28-step,0]);rock([6,-30,24,-30,28+step,0,8+step,0],1);
    rock([-31,-70+dy,-10,-82+dy,18,-78+dy,32,-60+dy,22,-28+dy,-22,-28+dy],1);
    rock([-12,-84+dy,-8,-100+dy,12,-101+dy,17,-84+dy,6,-76+dy,-6,-76+dy]);[0,9].forEach(e=>{c.fillStyle=rest?"#444":"#8ff6ff";c.fillRect(e,-91+dy,5,2.6);if(!rest)glow(e+2.5,-90+dy,10,"100,240,255",.9)});
    const core=rest?"255,170,40":"90,220,255",pulse=rest?.75+.25*Math.sin(time*12):.35;glow(2,-54+dy,rest?52:24,core,pulse);poly([2,-66+dy,13,-54+dy,2,-41+dy,-9,-54+dy],rest?"#ffcf4a":"#4fb8e8","#fff",1.2);
    [-1,1].forEach(d=>{const hx=up?d*30+8:d*40,hy=up?-102:rest?-8:-30+d*step;line([d*26,-66+dy,d*42,(hy-66)/2+dy,hx,hy],F(d>0?"#6f76b6":"#454a86"),13);rock([hx-12,hy-9,hx+9,hy-12,hx+14,hy+5,hx-4,hy+12,hx-14,hy+3],d>0)});
    line([-20,-62+dy,-12,-50+dy,-17,-40+dy],"#12132e",1.4);line([18,-70+dy,14,-62+dy,22,-52+dy],"#12132e",1.4)}
  else{const rest=b.st==="rest",flap=rest?.15:Math.sin(time*(b.st==="swoop"?4:9));
    const wing=(ox,col)=>{c.beginPath();c.moveTo(ox,-36);c.quadraticCurveTo(ox-22,-76-flap*26,ox-56,-62-flap*34);c.quadraticCurveTo(ox-42,-52-flap*16,ox-48,-34-flap*18);c.quadraticCurveTo(ox-31,-40-flap*8,ox-30,-22-flap*7);c.quadraticCurveTo(ox-17,-32,ox-8,-22);c.closePath();c.fillStyle=F(col);c.fill();c.strokeStyle="#ffb060";c.lineWidth=1.2;c.stroke();line([ox,-36,ox-56,-62-flap*34],"#5a0f12",3)};
    wing(18,"#7a1a1c");c.beginPath();c.moveTo(-22,-24);c.bezierCurveTo(-50,-4,-62,-22+Math.sin(time*4)*8,-72,-12+Math.sin(time*4)*10);c.strokeStyle=F("#b02a22");c.lineWidth=9;c.lineCap="round";c.stroke();poly([-70,-17+Math.sin(time*4)*10,-86,-13+Math.sin(time*4)*10,-70,-5+Math.sin(time*4)*10],"#ffb040");
    [[-12,0],[12,0]].forEach(q=>{line([q[0],-18,q[0]+5,rest?-2:-4],F("#8c201c"),8);line([q[0]+5,rest?-1:-3,q[0]+12,rest?0:-2],"#f6dcae",3)});
    oval(-2,-26,30,19,F(grad(-45,-7,["#e8482c","#841412"])));oval(2,-19,21,10,F("#f2a63c"));[-10,0,10,18].forEach(x=>line([x,-26,x-3,-12],"rgba(120,40,0,.45)",1.4));
    for(let i=0;i<5;i++)poly([-24+i*10,-40-(i<4?3:0),-20+i*10,-52,-15+i*10,-42],"#ffb040");
    line([18,-30,32,rest?-30:-44],F("#c8341f"),15);const hy=rest?-30:-48;oval(36,hy,14,11,F("#d63c22"));poly([42,hy-7,59,hy-2,58,hy+3,42,hy+2],F("#e04a28"));const open=b.st==="volley"?8:3;poly([40,hy+4,56,hy+4+open,40,hy+9],F("#9a2016"));[46,51].forEach(x=>poly([x,hy+2,x+1.6,hy+6,x+3,hy+2],"#fff"));
    poly([28,hy-8,16,hy-24,36,hy-10],"#f4d9a4");poly([37,hy-9,34,hy-24,44,hy-8],"#fff0c8");circle(40,hy-3,2.8,rest?"#885522":"#fff23c");if(!rest)glow(40,hy-3,12,"255,230,60",.9);line([35,hy-7,46,hy-5],"#4a0a08",2.2);
    if(b.st==="volley")glow(58,hy+6,28,"255,140,30",1);wing(2,"#b8302a")}
  c.restore();
}
function drawThings(){
  foes.forEach(foeArt);if(boss&&!(boss.dead&&boss.dead<.05))bossArt(boss);
  if(level===3){const x=lv.arena[1]-34;if(!freed&&state!=="end"){darya(x,-8,-1,false);rrect(x-26,-6,52,8,2,"#4a4562");for(let i=-22;i<=22;i+=11)line([x+i,-6,x+i,-58],"rgba(190,180,230,.85)",2.2);c.beginPath();c.moveTo(x-24,-56);c.quadraticCurveTo(x,-82,x+24,-56);c.strokeStyle="#b9aee0";c.lineWidth=3;c.stroke();glow(x,-32,54,"190,120,255",.35+.15*Math.sin(time*3))}else{darya(x,0,-1,true);glow(x,-24,50,"255,220,150",.5);if(Math.random()<.08)parts.push({x:x+rnd(-14,14),y:rnd(-50,-20),vx:0,vy:-28,t:1.2,m:1.2,r:2,c:"#ff8aa8",g:0,h:1})}}
  if(!(P.inv>0&&!P.dead&&Math.floor(P.inv*14)%2))prince(P.x,P.y,P.face,{run:P.run,moving:P.ground&&Math.abs(P.vx)>18,air:!P.ground&&!P.dead,vy:P.vy,speed:Math.abs(P.vx),atk:P.atk,hurt:P.inv>1,dead:P.dead?(1.4-P.dead)*3:0});
  else{c.globalAlpha=.35;prince(P.x,P.y,P.face,{run:P.run,moving:P.ground&&Math.abs(P.vx)>18,air:!P.ground,vy:P.vy,speed:Math.abs(P.vx),atk:P.atk,hurt:P.inv>1});c.globalAlpha=1}
  glow(P.x,P.y-22,64,lv.theme==="lava"?"255,190,140":"160,200,255",.16);
  shots.forEach(s=>{if(s.k==="arrow"){const d=sign(s.vx);line([s.x-d*14,s.y,s.x+d*4,s.y],"#e8d6a8",1.8);poly([s.x+d*3,s.y-3.4,s.x+d*10,s.y,s.x+d*3,s.y+3.4],"#dbe4ff");line([s.x-d*14,s.y,s.x-d*18,s.y-3.4],"#ff7a7a",1.4);line([s.x-d*14,s.y,s.x-d*18,s.y+3.4],"#ff7a7a",1.4);glow(s.x,s.y,13,"255,120,100",.55)}
    else if(s.k==="fire"){glow(s.x,s.y,s.r*3.8,"255,120,30",1);circle(s.x,s.y,s.r,"#ff8a1e");circle(s.x,s.y,s.r*.5,"#fff3b0")}
    else if(s.k==="orb"||s.k==="back"){const k=s.k==="orb";glow(s.x,s.y,s.r*3.6,k?"180,70,255":"90,240,255",1);circle(s.x,s.y,s.r,k?"#4a1478":"#bff8ff");circle(s.x,s.y,s.r*.45,k?"#e9a8ff":"#fff");for(let i=0;i<3;i++){const a=time*8+i*2.1;circle(s.x+Math.cos(a)*(s.r+4),s.y+Math.sin(a)*(s.r+4),1.6,k?"#d68cff":"#9ff")}}
    else{c.save();c.translate(s.x,s.y);c.rotate(time*7);if(s.k==="rock"){poly([-11,-4,-3,-11,9,-7,11,4,2,11,-9,7],"#7a80bc","#22244a",1.5);poly([-3,-11,9,-7,1,-1],"#a6adE6")}else{for(let i=0;i<6;i++){const a=i*TAU/6;line([0,0,Math.cos(a)*10,Math.sin(a)*10],"#3f8a4a",2.4)}circle(0,0,5.5,"#7a3a4a");circle(0,0,2.2,"#ff8aa0")}c.restore();glow(s.x,s.y,18,s.k==="rock"?"140,180,255":"255,90,130",.35)}});
  waves.forEach(w=>{glow(w.x,-8,30,"100,220,255",.9);for(let i=0;i<3;i++){const x=w.x-sign(w.vx)*i*8,h=20-i*5+Math.sin(time*30+i)*2;poly([x-6,0,x,-h,x+6,0],i?"rgba(150,200,255,"+(.7-i*.2)+")":"#dff6ff")}});
  zones.forEach(z=>{const fire=z.k==="fire",col=fire?"255,120,30":"170,70,255";if(z.t>0){const a=.35+.35*Math.sin(time*24);c.fillStyle="rgba("+col+","+a*.35+")";c.fillRect(z.x-18,-220,36,220);oval(z.x,0,20,5,"rgba("+col+","+(a+.2)+")");c.setLineDash([5,6]);line([z.x,-6,z.x,-190],"rgba(255,255,255,"+a+")",1.2);c.setLineDash([])}
    else{glow(z.x,-60,95,col,.8);c.fillStyle=grad(-230,0,["rgba("+col+",0)","rgba("+col+",.95)"]);c.fillRect(z.x-18,-230,36,232);c.fillStyle=fire?"#ffe27a":"#e8c8ff";c.fillRect(z.x-6+Math.sin(time*40)*2,-200,12,200)}});
  for(const q of parts){c.globalAlpha=clamp(q.t/q.m,0,1);if(q.h)heart(q.x,q.y,q.r*2,q.c);else circle(q.x,q.y,q.r,q.c)}c.globalAlpha=1;
}
function drawFront(){
  const t=TH[lv.theme];
  if(lv.theme==="castle"){c.strokeStyle="rgba(180,190,255,.32)";c.lineWidth=1;c.beginPath();for(const a of amb){const x=a.x*W,y=a.y*H;c.moveTo(x,y);c.lineTo(x-2.4*a.s,y+13*a.s)}c.stroke();if(time%7.3<.14){c.fillStyle="rgba(200,190,255,.2)";c.fillRect(0,0,W,H)}}
  else for(const a of amb){const x=((a.x*W-cam.x*.35*a.s)%W+W)%W,y=a.y*(GY+20),k=.5+.5*Math.sin(time*2.4+a.p*3);glow(x,y,6+a.s*5,t.amb,.35+k*.6);c.globalAlpha=k;circle(x,y,a.s*1.1,"#fff");c.globalAlpha=1}
  const v=c.createRadialGradient(W/2,H*.52,Math.min(W,H)*.35,W/2,H*.52,Math.max(W,H)*.75);v.addColorStop(0,"rgba(0,0,0,0)");v.addColorStop(1,"rgba(0,0,10,.55)");c.fillStyle=v;c.fillRect(0,0,W,H);
  if(flash>0){c.fillStyle="rgba(255,30,60,"+flash*1.1+")";c.fillRect(0,0,W,H)}
}
function text(s,x,y,size,col,align,max){c.save();c.font="800 "+size+"px "+(lang==="fa"?"Vazirmatn":"'Plus Jakarta Sans'")+",system-ui,sans-serif";c.direction=lang==="fa"?"rtl":"ltr";c.textAlign=align||"center";c.textBaseline="middle";c.lineWidth=size*.22;c.lineJoin="round";c.strokeStyle="rgba(0,0,0,.72)";c.strokeText(s,x,y,max||W-20);c.fillStyle=col;c.fillText(s,x,y,max||W-20);c.restore()}
function drawHud(){
  rrect(8,8,122,26,13,"rgba(5,6,20,.55)");
  for(let i=0;i<5;i++){const full=i<P.hp,beat=full&&P.hp===1?1+Math.sin(time*9)*.14:1;heart(22+i*23,21,7.4*beat,full?"#ff3b5f":"rgba(255,255,255,.16)");if(full){oval(19.5+i*23,18,2.2,1.4,"rgba(255,255,255,.7)",-.6);glow(22+i*23,21,15,"255,60,100",.35)}}
  text(num(level+1)+" · "+tr("ch")[level][0],W-10,21,11,"#fff","right",W-150);
  if(boss&&!boss.dead){const w=Math.min(300,W-40),x=(W-w)/2,y=54;text(tr("boss")[level],W/2,y-9,12,"#ffd9a0");rrect(x-3,y,w+6,13,6,"rgba(5,6,20,.7)");const f=boss.hp/boss.max;if(f>0){c.fillStyle=grad(y+2,y+11,["#ff7a5a","#c0143c"]);c.fillRect(x+1,y+3,(w-2)*f,7);c.fillStyle="rgba(255,255,255,.3)";c.fillRect(x+1,y+3,(w-2)*f,2)}}
  if(banner.t>0){c.globalAlpha=clamp(banner.t,0,1);const y=Math.max(100,GY-170);c.fillStyle="rgba(0,0,0,.45)";c.fillRect(0,y-26,W,banner.b?66:52);text(banner.a,W/2,y,22,"#ffe3a0");if(banner.b)text(banner.b,W/2,y+25,12,"#fff");c.globalAlpha=1}
}
function drawStory(){ // painted scenes behind the story, menu and ending
  const end=state==="end",n=end?3:state==="story"?story:2,wide=cv.width>cv.height,box_=ov.firstElementChild;
  // sideways screens: the panel sits on the right. Upright screens: the scene sits just above the panel.
  const gy=wide||!box_||ov.hidden?H*(wide?.76:.6):clamp(box_.offsetTop/sc-12,150,H*.62),cx=wide&&panel?W*.28:W/2;
  const sky=n===0?["#2b1a5c","#a84a7c","#ff9a5c","#ffd98a"]:n===1?["#05030f","#1d0c38","#47195c","#7a2a5a"]:end?["#2a4a9a","#6aa8e8","#ffc98a","#fff0c0"]:["#050c22","#12305a","#2f6a82","#86c0a6"];
  c.fillStyle=grad(0,gy+20,sky);c.fillRect(0,0,W,H);
  if(n===1||n===2)for(let i=0;i<80;i++){c.globalAlpha=.3+.6*Math.abs(Math.sin(time+i));c.fillStyle="#fff";c.fillRect(hash(i)*W,hash(i+99)*gy*.7,1.4,1.4)}c.globalAlpha=1;
  const sunY=n===0?gy-62:end?gy-96:gy-150;
  glow(cx+(n===2?W*.22:0),sunY,130,n===0?"255,170,90":end?"255,230,150":"200,225,255",.7);circle(cx+(n===2?W*.22:0),sunY,n===2?22:34,n===0?"#ffd27a":end?"#fff4c8":n===1?"#b9a0e8":"#eef6ff");
  const hill=(y,amp,col,k)=>{c.fillStyle=col;c.beginPath();c.moveTo(0,H);for(let x=0;x<=W+10;x+=10)c.lineTo(x,y+Math.sin(x*k)*amp+Math.sin(x*k*2.3+1)*amp*.4);c.lineTo(W+10,H);c.fill()};
  const castle=(x,y,col)=>{c.fillStyle=col;[[-52,50,18],[-26,74,22],[4,98,26],[38,66,20]].forEach(q=>{c.fillRect(x+q[0],y-q[1],q[2],q[1]+30);poly([x+q[0]-4,y-q[1],x+q[0]+q[2]/2,y-q[1]-28,x+q[0]+q[2]+4,y-q[1]],col);rrect(x+q[0]+q[2]/2-2.5,y-q[1]+12,5,9,2.5,"#ffd27a");c.fillStyle=col});c.fillRect(x-52,y-30,110,60)};
  hill(gy-52,16,n===0?"#7a3a68":n===1?"#241040":end?"#5a8ab0":"#1a4458",.017);
  if(n===0||end)castle(W*.2,gy-40,n===0?"#4a2150":"#7a6aa0");if(n===2)castle(W*.82,gy-46,"#120c24");
  hill(gy-18,11,n===0?"#4e2450":n===1?"#160a2a":end?"#3f7a58":"#0e2c34",.028);
  c.fillStyle=n===0?"#2c1432":n===1?"#0b0518":end?"#2f6b3c":"#082018";c.fillRect(0,gy,W,H-gy);c.fillStyle=end?"#6cc46a":n===0?"#6a3458":"#2c6a50";c.fillRect(0,gy-1,W,3);
  for(let i=0;i<40;i++){const x=(i*97)%W,y=gy+((i*53)%40);line([x,y,x+Math.sin(time*1.5+i)*2,y-6],"rgba(255,255,255,.16)",1.2);if((end||n===0)&&i%3===0)circle(x+3,y-3,2,["#ffd1ec","#fff2a0","#c8e8ff"][i%9/3])}
  c.save();c.translate(cx,gy);const z=Math.min(2.1,(gy-44)/76);c.scale(z,z);
  const wait=(x,y,face)=>prince(x,y,face,{});
  if(n===0){wait(-19,0,1);darya(19,0,-1,false);heart(0,-62+Math.sin(time*2)*3,6,"#ff5f84");glow(0,-62,26,"255,100,140",.6)}
  else if(n===1){wait(-52,0,1);const lift=-34+Math.sin(time*2)*4;glow(34,lift-24,70,"160,60,230",.8);darya(14,lift,-1,true);malgorBody(48,lift-4,-1,{cast:true});for(let i=0;i<12;i++){const a=time*2+i*.52;circle(30+Math.cos(a)*42,lift-24+Math.sin(a)*30,1.8,"#d28cff")}}
  else if(end){wait(-16,0,1);darya(16,0,-1,true);for(let i=0;i<7;i++){const k=(time*.35+i/7)%1;c.globalAlpha=1-k;heart(Math.sin(i*5+time)*34,-46-k*60,4+i%3,["#ff5f84","#ff8fb0","#ffd35a"][i%3])}c.globalAlpha=1}
  else{prince(0,0,1,{atk:0});glow(0,-30,50,"170,210,255",.35)}
  c.restore();
  for(let i=0;i<26;i++){const x=(i*83+Math.sin(time+i)*14)%W,y=(i*47+(end?time*14:-time*8))%gy;glow((x+W)%W,(y+gy)%gy,7,end?"255,200,220":"255,235,170",.5+.4*Math.sin(time*3+i))}
  if(state==="menu"){text(T[lang].gm8,cx,Math.max(34,gy-190),Math.min(30,W/(W>H?22:13)),"#ffe3a0","center",W>H?W*.5:W-20)}
}
function resize(){const r=view.getBoundingClientRect();if(!r.width||!r.height)return;dpr=Math.min(2,window.devicePixelRatio||1);cv.width=Math.round(r.width*dpr);cv.height=Math.round(r.height*dpr);fit()}
function fit(){const cw=cv.width/dpr,ch=cv.height/dpr;if(!cw)return;const story_=state==="menu"||state==="story"||state==="end";
  sc=Math.min(cw/(story_?330:minW),ch/(story_?300:270+(minW-350)/3));W=cw/sc;H=ch/sc;GY=H-clamp(H*.23-(minW-350)*.15,56,170)}
function camera(dt){
  const want=boss&&!boss.dead?440:350;if(Math.abs(minW-want)>.5){minW+=(want-minW)*Math.min(1,dt*3);fit()}
  let x=P.x+P.face*Math.min(60,W*.12);
  if(walls){const mid=boss?(P.x+boss.x)/2:P.x;x=clamp(mid,P.x-W*.38,P.x+W*.38);const a=walls[0]-40,b=walls[1]+40;x=b-a<W?(a+b)/2:clamp(x,a+W/2,b-W/2)}
  else x=clamp(x,W/2-30,Math.max(W/2,lv.len+60-W/2));
  cam.x+=(x-cam.x)*Math.min(1,dt*(walls?3.5:6));
  const up=Math.min(0,P.y+Math.max(70,GY-110));cam.y+=(up-cam.y)*Math.min(1,dt*4);
}
function draw(){
  c.setTransform(dpr*sc,0,0,dpr*sc,0,0);
  if(state==="menu"||state==="story"||state==="end"||!lv){drawStory();return}
  const s=shake>0?Math.min(shake,.5)*9:0;c.save();c.translate(s?rnd(-s,s):0,s?rnd(-s,s):0);
  drawBackground();c.save();c.translate(W/2-cam.x,GY-cam.y);drawWorld();drawPuzzle();drawThings();c.restore();c.restore();drawFront();drawHud();
}
function showMsg(){let s=msg.t>0?msg.s:"";if(!s&&state==="play"&&lv){const g=lv.signs.find(q=>Math.abs(P.x-q[0])<(q[1]==="s_move"?90:130));if(g&&!(pz.done&&g[1]!=="s_move"))s=tr(g[1])}
  if(!s&&pz&&!pz.done&&lv&&P.x>pz.x-60&&P.x<pz.gate&&state==="play"&&!lv.signs.some(q=>q[1]==="s_move"&&Math.abs(P.x-q[0])<90))s=tr({rune:"s_rune",echo:"s_echo",torch:"s_torch",riddle:"s_riddle"}[pz.type]);
  if(state!=="play"||banner.t>.3)s="";if(msgEl.textContent!==s)msgEl.textContent=s;msgEl.hidden=!s;if(s){const top=Math.round((boss&&!boss.dead?76:42)*sc)+"px";if(msgEl.style.top!==top)msgEl.style.top=top}}

/* ---------- loop ---------- */
function frame(now){raf=requestAnimationFrame(frame);const dt=Math.min(.05,(now-lastT)/1000||0);lastT=now;
  if(state==="play"){acc+=dt;let n=0;while(acc>=1/60&&n++<4){if(state==="play")update(1/60);acc-=1/60}camera(dt)}
  else{if(state!=="paused"&&state!=="riddle")time+=dt;if(state==="dead"||state==="clear")updateFx(dt)}
  draw();showMsg()}
const startLoop=()=>{if(!raf){lastT=performance.now();raf=requestAnimationFrame(frame)}},stopLoop=()=>{cancelAnimationFrame(raf);raf=0};

/* ---------- panels ---------- */
const btn=(a,t,primary)=>'<button type="button" class="btn'+(primary?" primary":"")+'" data-q="'+a+'">'+t+"</button>";
function open_(name){panel=name;let h="";const L_=S[lang];
  if(name==="main"){const r=save.get();h="<h3>"+T[lang].gm8+"</h3><p>"+L_.tag+"</p>"+(r>1?btn("cont",L_.cont.replace("{n}",num(r)),true)+btn("new",L_.play):btn("new",L_.play,true))+(r>1?btn("chapters",L_.chapters):"")+btn("how",L_.how)+btn("exit",L_.exit);if(cv.height>cv.width*1.15)h+="<p>"+L_.rotate+"</p>"}
  if(name==="chapters")h="<h3>"+L_.chapters+"</h3>"+L_.ch.slice(0,save.get()).map((q,i)=>btn("ch"+i,num(i+1)+" · "+q[0])).join("")+btn("main",L_.back,true);
  if(name==="how")h="<h3>"+L_.how+'</h3><ul class="rl">'+L_.how_l.map(x=>"<li>"+x+"</li>").join("")+"</ul>"+btn("howback",L_.back,true);
  if(name==="story")h="<h3>"+L_.story[story][0]+"</h3><p>"+L_.story[story][1]+"</p>"+btn("snext",story<2?L_.next:L_.begin,true)+(story<2?btn("sskip",L_.skip):"");
  if(name==="card")h="<p>"+L_.chapter.replace("{n}",num(level+1))+"</p><h3>"+L_.ch[level][0]+"</h3><p>"+L_.ch[level][1]+"</p>"+btn("go",L_.begin,true);
  if(name==="pause")h="<h3>"+L_.paused+"</h3>"+btn("resume",L_.resume,true)+btn("retry",L_.retry)+btn("restart",L_.restart)+btn("how",L_.how)+btn("main",L_.main)+btn("exit",L_.exit);
  if(name==="dead")h="<h3>💔 "+L_.fell+"</h3><p>"+L_.fellp+"</p>"+btn("retry",L_.retry,true)+btn("restart",L_.restart)+btn("main",L_.main);
  if(name==="clear")h="<h3>🏆 "+L_.clear+"</h3><p>"+L_.done[level]+"</p>"+btn("nextch",L_.next,true)+btn("main",L_.main);
  if(name==="riddle"){const q=L_.riddles[qn];h="<p>"+L_.riddle.replace("{n}",num(qn+1))+"</p><h3 class=\"qq\">"+q[0]+"</h3>"+q[1].map((a,i)=>btn("a"+i,a)).join("")+'<p class="qwrong" role="status">'+(wrong?L_.wrong:"")+"</p>"+btn("leave",L_.back)}
  if(name==="end")h="<h3>💖 "+L_.end_t+"</h3><p>"+L_.end_p+"</p>"+btn("new",L_.again,true)+btn("main",L_.main)+btn("exit",L_.exit);
  ov.innerHTML='<div class="gpanel">'+h+"</div>";ov.hidden=false;ov.scrollTop=0;
  ov.className="gov"+(/^(story|main|card|end)$/.test(name)?" low":"");pad.hidden=true;releaseAll();fit();
  const f=name==="riddle"?null:ov.querySelector(".primary")||ov.querySelector("button");if(f)setTimeout(()=>{try{f.focus({preventScroll:true})}catch(e){}},30)}
let wrong=false,howFrom="main";
function closePanel(){panel="";ov.hidden=true;pad.hidden=false;fit()}
function toMenu(){state="menu";boss=null;open_("main");GA.play("quest")}
function startChapter(n){build(n,false);qn=0;state="card";open_("card");camera(1);GA.play("quest")}
function go(){state="play";closePanel();input.jumpHit=input.atkHit=false;acc=0;banner={t:2.4,a:tr("ch")[level][0],b:tr("chapter").replace("{n}",num(level+1))};if(boss&&!boss.dead)GA.play("qboss");else GA.play("quest");camera(1)}
function retry(){build(level,true);go()}
function pause(){if(state!=="play")return;state="paused";releaseAll();open_("pause");GA.stop()}
ov.addEventListener("click",e=>{const b=e.target.closest("[data-q]");if(!b)return;const a=b.dataset.q;
  if(a==="new"){story=0;state="story";open_("story");GA.play("mem")}
  else if(a==="cont")startChapter(save.get()-1);
  else if(a==="chapters")open_("chapters");
  else if(/^ch\d$/.test(a))startChapter(+a[2]);
  else if(a==="how"){howFrom=panel;open_("how")}
  else if(a==="howback")open_(howFrom);
  else if(a==="main")toMenu();
  else if(a==="exit")window.leaveGame();
  else if(a==="snext"){if(story<2){story++;open_("story")}else startChapter(0)}
  else if(a==="sskip")startChapter(0);
  else if(a==="go")go();
  else if(a==="resume"){state="play";closePanel();GA.play(boss&&!boss.dead?"qboss":"quest")}
  else if(a==="retry")retry();
  else if(a==="restart"){build(level,false);go()}
  else if(a==="nextch")startChapter(level+1);
  else if(a==="leave"){state="play";wrong=false;closePanel()}
  else if(/^a\d$/.test(a)){if(+a[1]===S[lang].riddles[qn][2]){wrong=false;sfx("good");if(++qn>=3){qn=0;state="play";closePanel();solve()}else open_("riddle")}else{wrong=true;sfx("bad");open_("riddle")}}
});

/* ---------- controls: touch (several fingers, slide between arrows) and keyboard ---------- */
const input={left:false,right:false,jump:false,jumpHit:false,atkHit:false},keys=new Set(),fingers=new Map();
const KEY={ArrowLeft:"left",KeyA:"left",ArrowRight:"right",KeyD:"right",ArrowUp:"jump",KeyW:"jump",Space:"jump",KeyJ:"atk",KeyX:"atk",KeyK:"atk"};
let held=new Set();
function sync(){const now=new Set([...keys,...fingers.values()].filter(Boolean));
  if(now.has("jump")&&!held.has("jump"))input.jumpHit=true;if(now.has("atk")&&!held.has("atk"))input.atkHit=true;held=now;
  input.left=now.has("left");input.right=now.has("right");input.jump=now.has("jump");pad.querySelectorAll("[data-k]").forEach(b=>b.classList.toggle("on",now.has(b.dataset.k)))}
function releaseAll(){keys.clear();fingers.clear();held=new Set();input.left=input.right=input.jump=input.jumpHit=input.atkHit=false;pad.querySelectorAll("[data-k]").forEach(b=>b.classList.remove("on"))}
const under=e=>{const el=document.elementFromPoint(e.clientX,e.clientY),b=el&&el.closest("#qpad [data-k]");return b?b.dataset.k:""};
pad.addEventListener("pointerdown",e=>{const k=under(e);if(!k)return;e.preventDefault();try{e.target.setPointerCapture(e.pointerId)}catch(x){}fingers.set(e.pointerId,k);sync()});
pad.addEventListener("pointermove",e=>{if(fingers.has(e.pointerId)){const k=under(e),old=fingers.get(e.pointerId);if(k!==old&&(old==="left"||old==="right"||!old)){fingers.set(e.pointerId,k==="left"||k==="right"?k:"");sync()}}});
["pointerup","pointercancel","lostpointercapture"].forEach(n=>pad.addEventListener(n,e=>{if(fingers.delete(e.pointerId))sync()}));
page.addEventListener("contextmenu",e=>e.preventDefault());
addEventListener("keydown",e=>{if(!isOpen)return;
  if(e.code==="KeyP"||e.key==="Escape"){e.preventDefault();if(state==="play")pause();else if(state==="paused"&&panel==="pause"){state="play";closePanel();GA.play(boss&&!boss.dead?"qboss":"quest")}else if(panel==="how")open_(howFrom);else if(state==="riddle"){state="play";wrong=false;closePanel()}return}
  const k=KEY[e.code];if(k&&state==="play"){e.preventDefault();if(!e.repeat){keys.add(k);sync()}}});
addEventListener("keyup",e=>{const k=KEY[e.code];if(k&&isOpen&&keys.delete(k)){e.preventDefault();sync()}});
addEventListener("blur",()=>{if(isOpen){releaseAll();pause()}});
document.addEventListener("visibilitychange",()=>{if(!isOpen)return;if(document.hidden){pause();stopLoop()}else startLoop()});
addEventListener("resize",()=>{if(isOpen)resize()});
if(window.ResizeObserver)new ResizeObserver(()=>{if(isOpen)resize()}).observe(view);
$("qmenu").onclick=()=>{if(state==="play")pause();else if(state==="paused"){state="play";closePanel();GA.play(boss&&!boss.dead?"qboss":"quest")}else if(state!=="menu"){wrong=false;toMenu()}else window.leaveGame()};
$("qrestart").onclick=()=>{if(state==="play"||state==="paused"||state==="dead")retry()};
function labels(){page.setAttribute("aria-label",T[lang].gm8);const n=lang==="fa"?{left:"چپ",right:"راست",jump:"پرش",atk:"ضربه‌ی شمشیر"}:{left:"Left",right:"Right",jump:"Jump",atk:"Sword"};pad.querySelectorAll("[data-k]").forEach(b=>b.setAttribute("aria-label",n[b.dataset.k]))}
GA.ui(page.querySelector(".gtop"),$("qrestart"));
window.questGame={
  open(){isOpen=true;labels();if(state==="paused"){open_("pause")}else if(!panel){state="menu";open_("main")}else open_(panel);if(state!=="paused")GA.play(state==="menu"?"quest":"mem");requestAnimationFrame(()=>{resize();if(isOpen&&(panel==="main"))open_("main");startLoop()})},
  close(){if(!isOpen)return;pause();releaseAll();isOpen=false;stopLoop();GA.stop()},
  relang(){labels();if(isOpen&&panel)open_(panel)}};
// test hooks
window.__quest={info:()=>({state,panel,level,x:P&&P.x,y:P&&P.y,hp:P&&P.hp,foes:foes.length,boss:boss&&{k:boss.k,hp:boss.hp,st:boss.st,x:boss.x,y:boss.y,dead:boss.dead},done:pz&&pz.done,freed,cpx,ground:P&&P.ground}),
  raw:()=>({P,boss,foes,shots,waves,zones,movers,crumbs,stals,pz,lv,input,cam,solve}),
  god:v=>god=v,build,go,warp:x=>{P.x=P.safe=x;P.y=0;P.vx=P.vy=0;cam.x=x},
  key:(k,down)=>{if(down)keys.add(k);else keys.delete(k);sync()},
  sim(sec,bot){for(let i=0;i<sec*60&&state==="play";i++){if(bot)bot();update(1/60);camera(1/60)}},draw:()=>{draw();showMsg()}};
})();
// ===== The Girl of Greenland: a story platformer (#game-green) =====
(function(){
"use strict";
const $=id=>document.getElementById(id);
const page=$("grnpage"),cv=$("grncan"),gmain=$("grnview"),ctx=cv.getContext("2d",{alpha:false});
const TAU=Math.PI*2,R=Math.random,clamp=(v,a,b)=>v<a?a:v>b?b:v,lerp=(a,b,t)=>a+(b-a)*t,sgn=v=>v<0?-1:1;
const H0=420,GY=330;
Object.assign(T.en,{gm10:"The Girl of Greenland"});Object.assign(T.fa,{gm10:"دختر گرینلند"});

/* ---------- words ---------- */
const S={
en:{title:"The Girl of Greenland",tag:"Cross the dead lands. Survive the dark. Find Greenland.",play:"New journey",cont:"Continue",chapters:"Chapters",store:"Characters & Store",how:"How to play",exit:"Back to site",back:"Back",resume:"Resume",paused:"Paused",retry:"Try again",main:"Main menu",restartch:"Restart chapter",locked:"Locked",chapter:"Chapter {n}",start:"Start",next:"Next chapter",again:"Menu",flakes:"Snowflakes",buy:"Buy",wear:"Wear",worn:"Wearing",owned:"Owned",need:"Not enough snowflakes",
perk_athena:"Strong sparks",perk_alice:"High jumps",perk_jumanah:"Fast runner, wide magnet",tap:"Tap to continue",dead:"The cold wins this time",dead2:"Try again from the last checkpoint.",cpt:"Checkpoint reached",mapfound:"Old map found",done:"Chapter complete",got:"Snowflakes collected",wear_t:"Outfits",chars:"Choose your girl",
tbc:"To be continued ...",tbcs:"The way to Greenland is open, but something was buried beneath the ice.",hearts:"Hearts",ok:"OK",
b1:"The Winter Wraith",b2:"The Elder Treant",b3:"The Ice Serpent",
cn:["The Forgotten Village","The Whispering Forest","The Frozen Lake"],
cd:["A little village buried under endless snow. This is where the girl lives.","A massive forest where the trees seem alive.","An enormous frozen lake, beautiful and extremely dangerous."],
on:["Street Rebel","Wasteland Raider","Frost Reaper","Neon Samurai","Golden Champion","Night Assassin"],
how_l:["Move with the arrow buttons (keyboard: arrows or A / D).","Jump with the up button (Space, W or ↑). Hold it to jump higher.","Throw a glowing spark (J, X or K). Sparks hurt enemies and light braziers.","Catch the snowflakes that fall from the sky. Big ones are worth more.","Spend them in the store on new clothes for Athena, Alice and Jumanah.","Light braziers, repeat rune songs, push crates onto plates: then the way opens."],
h:{move:"Follow the glowing footprints →",jump:"Jump over the gap",spark:"Throw sparks at the wisp",bra:"Light all the braziers with sparks before they go out!",crate:"Push the crate onto the plate",crack:"Cracking ice! Keep moving",wind:"Wind gusts: time your jumps",rune:"Watch the runes, then repeat them with sparks",gate:"The gate is sealed",hidden:"A secret place!",cave:"A hidden cave under the ice",flake:"Catch the falling snowflakes"},
spk:{n:"",g:"{who}",t:"Traveler"},
dl:{
c1_wake:[["n","A little village, buried under endless snow. This is where she lives, or what is left of it."],["g","Strange footprints again... they lead out of the village. I have to follow them."]],
c1_house:[["n","Behind a broken shelf something glows: an old map."],["g","A map! A path through the frozen lands... all the way to Greenland!"],["g","The village, the forest, the frozen lake... and then green. Real green. I'm going."]],
c1_boss:[["n","The footprints end here. The snow itself rises."]],
c1_end:[["g","The footprints were a warning. But the way out of the village is open now."]],
c2_intro:[["n","A massive forest where the trees seem alive. Glowing snowflakes drift between the pines."]],
c2_trav:[["t","You should not be here, child."],["g","Who are you?"],["t","Only a traveler who went too far. The forest whispers, and the lake beyond it swallows everything."],["g","I have a map. Greenland is real."],["t","Greenland is real... and something is buried on the way there. Turn back while you can."],["g","I can't. Not after coming this far."],["t","Then take my lantern. May it find you some light."]],
c2_boss:[["n","The oldest tree of the forest opens its eyes."]],
c2_end:[["g","The whispering has stopped. Ahead, the frozen lake reaches to the horizon."]],
c3_intro:[["n","An enormous frozen lake. Beautiful, and extremely dangerous. The ice cracks under every step."]],
c3_cave:[["g","A hidden cave under the ice... something shimmers inside."]],
c3_boss:[["n","The ice trembles. Something huge swims beneath it."]],
c3_end:[["n","When the creature sinks, the ice clears like glass. Something lies buried under the lake."],["g","A door... a glowing green door, frozen into the lakebed. It has the same symbol as my map!"]]}},
fa:{title:"دختر گرینلند",tag:"از سرزمین‌های مرده بگذر. در تاریکی زنده بمان. گرینلند را پیدا کن.",play:"سفر تازه",cont:"ادامه",chapters:"فصل‌ها",store:"شخصیت‌ها و فروشگاه",how:"راهنما",exit:"بازگشت به سایت",back:"بازگشت",resume:"ادامه بازی",paused:"توقف",retry:"دوباره",main:"منوی اصلی",restartch:"شروع دوباره فصل",locked:"قفل",chapter:"فصل {n}",start:"شروع",next:"فصل بعد",again:"منو",flakes:"دانه‌های برف",buy:"خرید",wear:"پوشیدن",worn:"پوشیده",owned:"دارید",need:"دانه برف کافی نیست",
perk_athena:"جرقه‌های قوی",perk_alice:"پرش بلند",perk_jumanah:"دوندهٔ تند، جذب گسترده",tap:"برای ادامه بزنید",dead:"این بار سرما برنده شد",dead2:"از آخرین ایستگاه دوباره امتحان کنید.",cpt:"ایستگاه ثبت شد",mapfound:"نقشهٔ قدیمی پیدا شد",done:"فصل تمام شد",got:"دانه‌های برف جمع‌شده",wear_t:"لباس‌ها",chars:"دختر خود را انتخاب کنید",
tbc:"ادامه دارد ...",tbcs:"راه گرینلند باز شد، اما چیزی زیر یخ‌ها دفن شده بود.",hearts:"قلب‌ها",ok:"باشه",
b1:"شبح زمستان",b2:"درخت کهنسال",b3:"مار یخی",
cn:["دهکدهٔ فراموش‌شده","جنگل نجواگر","دریاچهٔ یخ‌زده"],
cd:["دهکده‌ای کوچک زیر برف بی‌پایان. جایی که دختر در آن زندگی می‌کند.","جنگلی عظیم که درخت‌هایش زنده به نظر می‌رسند.","دریاچه‌ای یخ‌زدهٔ بی‌کران، زیبا و بسیار خطرناک."],
on:["شورشی خیابان","غارتگر بیابان","شکارچی یخ","سامورایی نئون","قهرمان طلایی","آدمکش شب"],
how_l:["با دکمه‌های جهت حرکت کنید (صفحه‌کلید: جهت‌ها یا A / D).","با دکمهٔ بالا بپرید (Space ،W یا ↑). نگه دارید تا بلندتر بپرید.","جرقهٔ درخشان پرتاب کنید (J ،X یا K). جرقه به دشمن آسیب می‌زند و آتشدان‌ها را روشن می‌کند.","دانه‌های برفی را که از آسمان می‌بارند بگیرید. دانه‌های بزرگ ارزش بیشتری دارند.","در فروشگاه برای آتنا، آلیس و جُمانه لباس تازه بخرید.","آتشدان‌ها را روشن کنید، آهنگ نقش‌ها را تکرار کنید، جعبه‌ها را روی صفحه‌ها هل بدهید: راه باز می‌شود."],
h:{move:"ردپاهای درخشان را دنبال کنید ←",jump:"از روی شکاف بپرید",spark:"به شعلهٔ سرگردان جرقه بزنید",bra:"همهٔ آتشدان‌ها را پیش از خاموش شدن روشن کنید!",crate:"جعبه را روی صفحه هل بدهید",crack:"یخ در حال ترک خوردن است! نایستید",wind:"وزش باد: پریدن را حساب کنید",rune:"نقش‌ها را ببینید، سپس با جرقه تکرار کنید",gate:"دروازه بسته است",hidden:"یک جای مخفی!",cave:"غاری پنهان زیر یخ",flake:"دانه‌های برف را بگیرید"},
spk:{n:"",g:"{who}",t:"مسافر"},
dl:{
c1_wake:[["n","دهکده‌ای کوچک، زیر برف بی‌پایان. جایی که او زندگی می‌کند، یا آنچه از آن مانده است."],["g","باز هم ردپاهای عجیب... از دهکده بیرون می‌روند. باید دنبالشان بروم."]],
c1_house:[["n","پشت یک قفسهٔ شکسته چیزی می‌درخشد: یک نقشهٔ قدیمی."],["g","نقشه! راهی از میان سرزمین‌های یخ‌زده... تا گرینلند!"],["g","دهکده، جنگل، دریاچهٔ یخ‌زده... و بعد سبزی. سبزی واقعی. من می‌روم."]],
c1_boss:[["n","ردپاها اینجا تمام می‌شوند. خودِ برف برمی‌خیزد."]],
c1_end:[["g","ردپاها یک هشدار بودند. اما حالا راه بیرون از دهکده باز است."]],
c2_intro:[["n","جنگلی عظیم که درخت‌هایش زنده به نظر می‌رسند. دانه‌های برف درخشان میان درخت‌ها می‌رقصند."]],
c2_trav:[["t","تو نباید اینجا باشی، دخترجان."],["g","شما کی هستید؟"],["t","فقط مسافری که زیادی دور رفت. جنگل نجوا می‌کند و دریاچهٔ پشت آن همه‌چیز را می‌بلعد."],["g","من یک نقشه دارم. گرینلند واقعی است."],["t","گرینلند واقعی است... و در راهش چیزی دفن شده. تا دیر نشده برگرد."],["g","نمی‌توانم. نه بعد از این‌همه راه."],["t","پس فانوسم را بگیر. شاید کمی روشنایی پیدا کنی."]],
c2_boss:[["n","کهنسال‌ترین درخت جنگل چشم‌هایش را باز می‌کند."]],
c2_end:[["g","نجوا تمام شد. آن‌طرف، دریاچهٔ یخ‌زده تا افق کشیده شده است."]],
c3_intro:[["n","دریاچه‌ای یخ‌زدهٔ بی‌کران. زیبا و بسیار خطرناک. یخ زیر هر قدم ترک می‌خورد."]],
c3_cave:[["g","غاری پنهان زیر یخ... چیزی در آن می‌درخشد."]],
c3_boss:[["n","یخ می‌لرزد. چیزی بزرگ زیرش شنا می‌کند."]],
c3_end:[["n","وقتی موجود فرو می‌رود، یخ مثل شیشه شفاف می‌شود. چیزی زیر دریاچه دفن شده است."],["g","یک در... دری سبز و درخشان، یخ‌زده در بستر دریاچه. همان نشانهٔ روی نقشهٔ من!"]]}}};
S.en.how_l=["Circle pad (left): drag left / right to run, swipe UP to jump. Keyboard: arrows, Space = jump.","Jump button (or swipe up on the pad, or Space / W): hold it to jump higher.","Keyboard only: K / L / C is a heavy close-range punch.","Spark (or J / X): throw a glowing spark from a distance. It also lights braziers.","Kill villains and collect snowflakes to earn XP. Level up to 100: more damage, more hearts, more speed.","Light braziers, repeat rune songs, push crates onto plates: then the way opens."];
S.fa.how_l=["دایرهٔ حرکت (چپ): برای دویدن به چپ / راست بکشید، برای پرش انگشت را به بالا بکشید. صفحه‌کلید: جهت‌ها، Space پرش.","دکمهٔ پرش (یا کشیدن دایره به بالا، یا Space / W): نگه دارید تا بلندتر بپرید.","فقط صفحه‌کلید: K / L / C مشت سنگین از نزدیک است.","جرقه (یا J / X): جرقهٔ درخشان از دور. آتشدان‌ها را هم روشن می‌کند.","با کشتن شرورها و جمع کردن دانه‌های برف تجربه بگیرید. تا سطح ۱۰۰: قدرت، قلب و سرعت بیشتر.","آتشدان‌ها را روشن کنید، آهنگ نقش‌ها را تکرار کنید، جعبه‌ها را روی صفحه‌ها هل بدهید: راه باز می‌شود."];
S.en.h.crypt="A sealed crypt. Torches are the only light";S.en.h.plates="Push crates onto BOTH plates to open the gate";S.en.h.cavez="Careful: icicles fall when you pass under them";S.en.h.ghost="Ghosts fade in and out. Strike only when they are solid";S.en.h.moat="The moat is icy. Crumbling plates will not hold for long";S.en.h.rune2="A new rune song. Watch, then repeat it";S.en.h.climb="A secret balcony above hides treasure";S.en.h.exitc="Climb out through the broken wall";
S.fa.h.crypt="سردابه‌ای دربسته. تنها نور، مشعل‌هاست";S.fa.h.plates="جعبه‌ها را روی هر دو صفحه هل بدهید تا دروازه باز شود";S.fa.h.cavez="مراقب باشید: زیر قندیل‌ها که رد شوید می‌افتند";S.fa.h.ghost="روح‌ها محو و پدیدار می‌شوند. فقط وقتی جامدند ضربه بزنید";S.fa.h.moat="خندق یخ‌زده است. صفحه‌های ترک‌خورده زیاد دوام نمی‌آورند";S.fa.h.rune2="یک آهنگ نقش تازه. ببینید و تکرار کنید";S.fa.h.climb="بالکنی پنهان در بالا گنج دارد";S.fa.h.exitc="از دیوار شکسته بالا بروید";
S.en.zn={crypt:"The Frozen Crypt",temple:"The Sunken Temple",cave:"The Echoing Caves",palace:"The Snowy Palace"};S.fa.zn={crypt:"سردابهٔ یخ‌زده",temple:"معبد غرق‌شده",cave:"غارهای پژواک",palace:"کاخ برفی"};S.en.zone="A new place";S.fa.zone="جایی تازه";
Object.assign(S.en,{lv:"LV",lvl:"Level",lvup:"LEVEL UP!",dmgl:"Damage",spdl:"Speed",frl:"Fire rate",bpun:"Punch",bspk:"Spark",bjmp:"Jump"});
Object.assign(S.fa,{lv:"سطح",lvl:"سطح",lvup:"ارتقای سطح!",dmgl:"قدرت",spdl:"سرعت",frl:"سرعت شلیک",bpun:"مشت",bspk:"جرقه",bjmp:"پرش"});
const tr=k=>(S[lang]&&S[lang][k])||S.en[k]||k;
const fmt=(s,o)=>s.replace(/\{(\w+)\}/g,(_,k)=>o[k]);
const nf=n=>Number(n).toLocaleString(lang==="fa"?"fa-IR":"en-US");

/* ---------- characters, outfits ---------- */
const CHARS=[
{id:"athena",en:"Athena",fa:"آتنا",skin:"#f2cfae",eye:"#3a2418",hair:"#3a2418",hs:0,acc:"#e8b83a",dmg:2,jump:1,spd:1,mag:1},
{id:"alice",en:"Alice",fa:"آلیس",skin:"#f7d9bf",eye:"#3f78b8",hair:"#e9c35a",hs:1,acc:"#5aa9ee",dmg:1,jump:1.12,spd:1,mag:1},
{id:"jumanah",en:"Jumanah",fa:"جُمانه",skin:"#e6b88f",eye:"#2a1810",hair:"#17100d",hs:2,acc:"#2fbf8a",dmg:1,jump:1,spd:1.1,mag:1.5}];
const OUT=[
{p:0,coat:"#17171f",trim:"#e0364a",scarf:"#e0364a",hat:0,hc:"#e0364a",boot:"#0c0c10"},
{p:90,coat:"#4a3220",trim:"#e8a83a",scarf:"#a7512c",hat:1,hc:"#c08a2a",boot:"#1a120c"},
{p:170,coat:"#dfe4f0",trim:"#4fd0ff",scarf:"#4fd0ff",hat:2,hc:"#dfe9f6",boot:"#222a3a"},
{p:270,coat:"#321a5c",trim:"#52e0c4",scarf:"#52e0c4",hat:3,hc:"#3ff0c8",boot:"#120a24"},
{p:400,coat:"#c8941c",trim:"#fff0b8",scarf:"#8f3d1e",hat:4,hc:"#f2c640",boot:"#2a1c0a"},
{p:560,coat:"#0b0b13",trim:"#ff3d5a",scarf:"#ff3d5a",hat:5,hc:"#14141e",boot:"#07070c"}];
OUT.forEach(o=>{o.p*=4});

/* ---------- save ---------- */
function defSave(){const w={};CHARS.forEach(c=>w[c.id]={o:[0],e:0});return{f:0,c:"jumanah",w,u:1,cp:-1,ch:0,lv:1,xp:0}}
let SV=defSave();
try{const d=JSON.parse(localStorage.getItem("grn_v1"));if(d&&d.w){SV=Object.assign(defSave(),d);CHARS.forEach(c=>{if(!SV.w[c.id])SV.w[c.id]={o:[0],e:0}})}}catch(e){}
let saveT=0;
function save(){try{localStorage.setItem("grn_v1",JSON.stringify(SV))}catch(e){}}
const cur=()=>CHARS.find(c=>c.id===SV.c)||CHARS[2];
const nameOf=c=>c[lang==="fa"?"fa":"en"];
/* ---------- levels 1..100 ---------- */
const FM=4;
const lvCost=l=>Math.min(1000*Math.pow(2,l-1),64000);
function lvFromTot(t){let l=1;while(l<100&&t>=lvCost(l)){t-=lvCost(l);l++}return[l,l>=100?0:t]}
let ST=null;
function recalc(){const l=clamp(SV.lv||1,1,100);SV.lv=l;ST={lv:l,maxHp:5+Math.floor((l-1)/10),dmg:1+(l-1)*.06,spd:1+(l-1)*.002,jmp:1+(l-1)*.0012,cd:Math.max(.14,.3-(l-1)*.0016),mag:1+(l-1)*.006}}
if(SV.tot==null)SV.tot=SV.f||0;
{const r=lvFromTot(SV.tot);SV.lv=r[0];SV.xp=r[1]}
recalc();
const dmgs=[];
function popDmg(x,y,d,big){if(dmgs.length>30)dmgs.shift();dmgs.push({x:x+(R()-.5)*14,y,vy:-70-R()*20,t:.9,txt:String(Math.max(1,Math.round(d*10))),big:!!big||d>=cur().dmg*ST.dmg*1.9})}
function updDmgs(dt){for(let i=dmgs.length-1;i>=0;i--){const q=dmgs[i];q.t-=dt;q.y+=q.vy*dt;q.vy*=.94;if(q.t<=0)dmgs.splice(i,1)}}
function gainXp(n){SV.tot=(SV.tot||0)+n;const r=lvFromTot(SV.tot),up=r[0]>SV.lv;SV.lv=r[0];SV.xp=r[1];if(up){const old=ST.maxHp;recalc();levelUp(old)}paintXp();saveT=Math.max(saveT,1)}
function levelUp(oldMax){if(P&&state!=="dead"){P.hp=ST.maxHp;paintHearts()}GA.sfx("gsolve");if(P)burst(P.x+10,P.y+10,34,"#ff5a6e",260,120,3,1);
 bigToast(tr("lvl")+" "+nf(SV.lv),tr("lvup"));toast(tr("dmgl")+" "+nf(Math.round(ST.dmg*10))+" · "+tr("hearts")+" "+nf(ST.maxHp)+(ST.maxHp>oldMax?" ▲":""))}
function paintXp(){const need=SV.lv>=100?1:lvCost(SV.lv),r=SV.lv>=100?1:SV.xp/need;$("grnlvn").textContent=nf(SV.lv);$("grnxpf").style.transform="scaleX("+clamp(r,0,1)+")";$("grndmn").textContent=nf(Math.round(ST.dmg*10));$("grnlvt").textContent=tr("lv")}
function paintLabels(){page.querySelectorAll("[data-l]").forEach(e=>{e.textContent=tr(e.dataset.l)})}

/* ---------- levels ---------- */
function mk(W,theme){return{room:[],zn:[],W,theme,gr:[],pl:[],dec:[],fo:[],br:[],bp:[],ru:[],rp:[],pt:[],gt:[],cr:[],sp:[],ic:[],wn:[],cp:[],st:[],wt:[],it:[],npc:[],amb:[],hn:[],cave:[],boss:null,end:0,kill:900}}
const seg=(L,x1,x2,o)=>{o=o||{};L.gr.push({x1,x2,y:o.y==null?GY:o.y,y2:o.y2||(o.y==null?GY:o.y)+1200,ice:o.ice||0})};
const slope=(L,x1,x2,ya,yb,o)=>{o=o||{};L.gr.push({x1,x2,y:Math.min(ya,yb),ya,yb,sl:1,y2:Math.max(ya,yb)+1200,ice:o.ice||0})};
function terr(L,x){for(const s of L.gr){if(s.y>=600)continue;if(x>=s.x1&&x<=s.x2)return s.sl?s.ya+(s.yb-s.ya)*(x-s.x1)/(s.x2-s.x1):s.y}return GY}
const plat=(L,x,y,w,t,o)=>L.pl.push(Object.assign({x,y,w,t:t||0,hx:x,hy:y,st:0,tm:0,dx:0,dy:0,ph:R()*6},o||{}));
const dec=(L,k,x,y,s,f)=>L.dec.push({k,x,y:(y==null||y===GY)?terr(L,x):y,s:s||1,f:f||0,v:Math.floor(R()*3)});
const foe=(L,k,x,y,a,b)=>L.fo.push([k,x,y,a,b]);
const cpt=(L,x,y)=>L.cp.push({x,y:y==null?terr(L,x):y,on:0});
const gate=(L,id,x,h,y)=>L.gt.push({id,x,y:(y==null?GY:y)-h,w:24,h,open:0,a:1});
const brz=(L,id,x,y)=>L.br.push({id,x,y:y==null?terr(L,x):y,lit:0,t:0});
const hint=(L,x,k)=>L.hn.push({x,k,done:0});
const wnd=(L,x1,x2,a,per,duty)=>L.wn.push({x1,x2,a,per,duty});
function scatter(L,k,x1,x2,gap,y,s0){for(let x=x1;x<x2;x+=gap*(.7+R()*.6))dec(L,k,x,y,(s0||1)*(.8+R()*.5),R()<.5?1:0)}

function build1(){const L=mk(9600,0);
  seg(L,0,1000);seg(L,1090,2130);slope(L,2130,2220,330,300);seg(L,2220,2300,{y:300});slope(L,2300,2400,300,330);seg(L,2400,3900);seg(L,4020,4700);seg(L,4810,7100);slope(L,7100,7260,330,290);seg(L,7260,7420,{y:290});slope(L,7420,7580,290,330);seg(L,7580,9600);
 dec(L,"house",70,GY,1.1);dec(L,"well",420);dec(L,"sign",250,GY,1,"move");dec(L,"sign",880,GY,1,"jump");
 for(let x=520;x<1120;x+=64)dec(L,"foot",x,GY,1,Math.floor((x-520)/64)%2);
 hint(L,100,"move");hint(L,820,"jump");hint(L,1200,"flake");
 L.st.push({x:50,id:"c1_wake",done:0});
 cpt(L,1150);
 [1240,1640,2040,2340].forEach((x,i)=>dec(L,i%2?"ruin":"house",x,GY,1+R()*.2));
 [1500,2160].forEach(x=>dec(L,"well",x));dec(L,"fence",1380);dec(L,"fence",1900);dec(L,"lamp",1560);dec(L,"lamp",2250);
 foe(L,"wisp",1350,230,1200,1500);foe(L,"wolf",1750,GY,1500,2050);foe(L,"wisp",2200,220,2050,2380);
 hint(L,1320,"spark");
 // well puzzle
 cpt(L,2450);hint(L,2480,"bra");
 plat(L,2760,250,100);plat(L,2960,200,110);
 brz(L,"p1",2640);brz(L,"p1",2800,250);brz(L,"p1",3000,200);
 L.bp.push({id:"p1",n:3,gate:"g1",dur:14});gate(L,"g1",3380,170);
 dec(L,"well",2560);dec(L,"well",3180);dec(L,"lamp",2400);
 foe(L,"golem",2920,GY,2700,3150);
 // rooftops
 cpt(L,3500);plat(L,3935,300,60);
 plat(L,4100,270,140);plat(L,4300,220,120);plat(L,4480,170,120);plat(L,4620,120,160);
 L.sp.push({x:4170,y:GY,w:90});L.ic.push({x:4340,y:110,st:0,t:0,vy:0,oy:110});
 L.it.push({k:"chest",x:4700,y:120,got:0,v:30});hint(L,4600,"hidden");
 foe(L,"wisp",3720,230,3560,3860);foe(L,"wisp",4260,170,4100,4420);foe(L,"wolf",4950,GY,4830,5150);
 dec(L,"ruin",3600);dec(L,"house",3750,GY,1.2);dec(L,"ruin",4000);dec(L,"house",4160,GY,1.3);dec(L,"house",4560,GY,1.2);dec(L,"well",4900);
 cpt(L,4110);cpt(L,4850);
 // crate puzzle
 cpt(L,5200);hint(L,5240,"crate");
 L.cr.push({x:5350,y:GY-30,w:30,h:30,vx:0,vy:0});
 L.pt.push({x:5860,y:GY,w:64,gate:"g2",on:0});gate(L,"g2",6280,170);
 foe(L,"wolf",5550,GY,5420,5760);foe(L,"wolf",6050,GY,5950,6200);foe(L,"golem",5700,GY,5520,5800);
 dec(L,"house",5300,GY,1.1);dec(L,"ruin",5560);dec(L,"house",6000,GY,1.1);dec(L,"lamp",5800);
 // map house
 cpt(L,6420);dec(L,"bighouse",6800,GY,1.2);
 foe(L,"golem",6560,GY,6440,6700);foe(L,"wolf",7800,GY,7660,7950);foe(L,"wisp",7050,210,6950,7300);
 L.it.push({k:"map",x:6830,y:GY,got:0});cpt(L,6980);
 scatter(L,"dpine",7000,7900,170);
 // boss
 cpt(L,7600);L.boss={k:1,x1:8000,x2:8900,sx:8620,trig:8120};
 L.st.push({x:8120,id:"c1_boss",done:0,boss:1});
 scatter(L,"dpine",7600,9500,230);L.end=9350;
 dec(L,"sign",9300,GY,1,"end");
 scatter(L,"rock",120,9400,230,GY,1);
 [1010,4950,6430,7880].forEach((x,i)=>dec(L,"tower",x,GY,1+i*.07));[3620,5650,9050].forEach(x=>dec(L,"arch",x,GY,1));[7380,8330,8700].forEach(x=>dec(L,"rib",x,GY,1.1));dec(L,"stones",5000,GY,1.1);dec(L,"stones",8050,GY,1);
 L.mood=[[0,[110,70,160],.07,.46],[3000,[60,100,190],.06,.5],[5600,[40,120,140],.06,.54],[7600,[150,50,70],.07,.58],[9600,[150,50,70],.07,.58]];L.snz=[[3550,4650,2.6],[8000,8900,1.8]];
 L.cave=[];L.kill=800;return L}

function build2(){const L=mk(11500,1);
 seg(L,0,120);slope(L,120,190,330,296);slope(L,190,260,296,330);seg(L,260,4500);seg(L,4620,5560);slope(L,5560,5680,330,270);seg(L,5680,5980,{y:270});slope(L,5980,6100,270,330);seg(L,6100,9700);slope(L,9700,9760,330,296);slope(L,9760,9820,296,330);seg(L,9820,11500);
 L.st.push({x:40,id:"c2_intro",done:0});
 foe(L,"wolf",750,GY,600,1000);foe(L,"wisp",1000,230,880,1250);cpt(L,60);cpt(L,1350);
 plat(L,300,250,100);plat(L,500,200,100);plat(L,700,150,110);L.it.push({k:"chest",x:760,y:150,got:0,v:25});hint(L,520,"hidden");
 // canopy section
 [[1500,280],[1650,230],[1800,180],[1980,230],[2150,280],[2300,230]].forEach(p=>plat(L,p[0],p[1],100));
 foe(L,"wolf",1500,GY,1400,1800);foe(L,"wolf",1850,GY,1700,2050);foe(L,"wolf",2150,GY,2000,2400);
 foe(L,"wisp",1700,140,1550,1900);foe(L,"wisp",2050,170,1900,2250);
 L.ic.push({x:1760,y:90,st:0,t:0,vy:0,oy:90});L.ic.push({x:2100,y:90,st:0,t:0,vy:0,oy:90});
 L.sp.push({x:1900,y:GY,w:70});cpt(L,2350);
 // rune circle
 cpt(L,2850);hint(L,2900,"rune");
 [[3120,0],[3260,1],[3400,2],[3540,3]].forEach(r=>L.ru.push({x:r[0],y:GY,c:r[1],lit:0,t:0}));
 L.rp.push({id:"r1",seq:[2,0,3,1],gate:"g3",st:0,i:0,t:0,sh:0,done:0});gate(L,"g3",3840,170);
 foe(L,"wisp",3300,200,3100,3560);foe(L,"wisp",3600,230,3450,3750);
 // hidden pathways
 cpt(L,4050);hint(L,4120,"hidden");
 [[4220,250],[4400,200],[4600,160],[4800,200],[5000,250]].forEach(p=>plat(L,p[0],p[1],100));
 L.it.push({k:"chest",x:4650,y:160,got:0,v:40});
 plat(L,4530,300,60);
 L.sp.push({x:4700,y:GY,w:100});foe(L,"golem",4950,GY,4820,5250);foe(L,"wisp",4500,210,4350,4800);
 cpt(L,4960);
 // traveler
 cpt(L,5500);L.npc.push({x:5880,y:270,k:"trav",st:0});L.st.push({x:5760,id:"c2_trav",done:0,npc:1});cpt(L,5900);
 foe(L,"wolf",6350,GY,6200,6500);foe(L,"wolf",6500,GY,6350,6650);
 // braziers
 cpt(L,6720);hint(L,6760,"bra");
 plat(L,7050,250,100);plat(L,7250,200,110);
 brz(L,"p2",6900);brz(L,"p2",7100,250);brz(L,"p2",7300,200);brz(L,"p2",7520);
 L.bp.push({id:"p2",n:4,gate:"g4",dur:16});gate(L,"g4",7760,170);
 foe(L,"wisp",7000,160,6850,7200);foe(L,"wisp",7400,150,7250,7600);foe(L,"golem",7150,GY,6950,7350);
 cpt(L,7560);
 // spike field
 plat(L,7950,270,80);plat(L,8070,230,80);plat(L,8190,270,80);L.sp.push({x:7900,y:GY,w:420});
 cpt(L,7870);cpt(L,8350);
 // ambush
 L.amb.push({trig:8500,x1:8400,x2:9150,waves:[[["wolf",8800,GY,8450,9100],["wolf",8950,GY,8450,9100]],[["wisp",8700,200,8450,9100],["wisp",8900,170,8450,9100],["golem",9000,GY,8700,9100]]],st:0,w:0});
 cpt(L,9250);
 // boss
 cpt(L,9650);L.boss={k:2,x1:10000,x2:10900,sx:10650,trig:10120};L.st.push({x:10120,id:"c2_boss",done:0,boss:1});
 L.end=11350;dec(L,"sign",11300,GY,1,"end");L.cave=[];L.kill=800;
 scatter(L,"pine",100,11500,90,GY,1.2);scatter(L,"dpine",500,11400,300);
 scatter(L,"mush",300,11300,140,GY,1.6);scatter(L,"rock",200,11300,320,GY,1);scatter(L,"log",400,11200,520,GY,1);
 [1250,4060,6720,9420].forEach(x=>dec(L,"arch",x,GY,1.15));dec(L,"stones",3330,GY,1.8);dec(L,"stones",7400,GY,1.2);dec(L,"tower",9950,GY,.9);dec(L,"rib",8000,GY,1);
 L.mood=[[0,[40,150,130],.06,.52],[2800,[100,70,190],.07,.58],[5500,[220,150,70],.06,.46],[6800,[50,150,120],.06,.54],[8400,[40,120,140],.06,.58],[10000,[30,140,60],.07,.62],[11500,[40,140,100],.06,.5]];L.snz=[[5400,6700,.2],[8400,9200,2]];
 return L}

function build3(){const L=mk(13200,2);
 L.st.push({x:40,id:"c3_intro",done:0});
 seg(L,0,150);slope(L,150,230,330,296);seg(L,230,290,{y:296});slope(L,290,370,296,330);seg(L,370,1200);dec(L,"boat",600);dec(L,"boat",960,GY,1.1);plat(L,620,GY-40,110,0,{deck:1});plat(L,980,GY-42,120,0,{deck:1});
 foe(L,"wolf",660,GY,520,800);foe(L,"wolf",1050,GY,900,1150);cpt(L,60);cpt(L,1100);
 // cracking field 1
 seg(L,1200,1500,{ice:1});L.wt.push({x1:1500,x2:2060});
 [1540,1650,1760,1870,1980].forEach(x=>plat(L,x,GY,80,1));
 seg(L,2060,2500,{ice:1});hint(L,1440,"crack");cpt(L,1250);cpt(L,2100);
 foe(L,"wisp",1700,230,1500,2000);
 // floe crossing
 L.wt.push({x1:2500,x2:3050});plat(L,2540,GY,110,2,{ax:0,ay:0,rx:80,per:3.2});plat(L,2750,GY,110,2,{rx:70,per:2.6});plat(L,2930,GY,100,1);
 seg(L,3050,3200,{ice:1});slope(L,3200,3300,330,290,{ice:1});seg(L,3300,3380,{y:290,ice:1});slope(L,3380,3480,290,330,{ice:1});seg(L,3480,3500,{ice:1});cpt(L,3100);foe(L,"wisp",2780,200,2600,3000);foe(L,"wisp",3350,170,3200,3480);
 // snowstorm
 wnd(L,3500,5000,260,5,.55);hint(L,3560,"wind");cpt(L,3520);
 seg(L,3500,3900,{ice:1});L.sp.push({x:3700,y:GY,w:80});L.wt.push({x1:3900,x2:4020});plat(L,3930,GY,70,1);
 seg(L,4020,4300,{ice:1});foe(L,"golem",4150,GY,4050,4280);
 // cave dive
 cpt(L,4230);
 seg(L,4300,4600,{ice:1,y2:GY+60});seg(L,4720,5500,{ice:1,y2:GY+60});seg(L,4200,4300,{ice:1});seg(L,5500,5800,{ice:1});
 seg(L,4300,5500,{y:640,y2:1800});
 plat(L,4500,580,80);plat(L,4590,515,70);plat(L,4645,450,70);plat(L,4660,385,60);
 L.cave.push({x1:4300,x2:5500,y1:392});
 for(let x=4330;x<5480;x+=60+R()*40)dec(L,"crys",x,640,.7+R()*.7);for(let x=4330;x<5480;x+=80+R()*50)dec(L,"stal",x,392,.6+R()*.8);
 L.st.push({x:4650,y:420,id:"c3_cave",done:0});
 L.it.push({k:"chest",x:5100,y:640,got:0,v:60});L.it.push({k:"chest",x:4400,y:640,got:0,v:25});
 foe(L,"bat",4850,520,4750,5200);foe(L,"bat",5200,560,4950,5400);foe(L,"golem",4950,640,4800,5250);
 L.ic.push({x:4950,y:392,st:0,t:0,vy:0,oy:392});L.ic.push({x:5250,y:392,st:0,t:0,vy:0,oy:392});L.sp.push({x:5300,y:640,w:80});
 cpt(L,4420,640);cpt(L,5420,640);hint(L,4640,"cave");
 foe(L,"wolf",5650,GY,5520,5780);
 // floe river
 cpt(L,5750);L.wt.push({x1:5800,x2:6900});
 plat(L,5840,GY,110,1);plat(L,6010,GY,110,2,{rx:70,per:3});plat(L,6200,GY,100,1);plat(L,6350,GY,110,2,{rx:80,per:2.4});plat(L,6560,GY,100,1);plat(L,6720,GY,110,2,{rx:60,per:3.4});
 foe(L,"wisp",6050,200,5900,6300);foe(L,"wisp",6500,190,6300,6800);
 seg(L,6900,7400,{ice:1});cpt(L,6950);foe(L,"wolf",7150,GY,7000,7350);
 // storm & boats
 wnd(L,7400,9000,330,4.5,.6);cpt(L,7420);
 seg(L,7400,9000,{ice:1});dec(L,"boat",7600);dec(L,"boat",8300,GY,1.2);plat(L,7620,GY-40,110,0,{deck:1});plat(L,8325,GY-46,130,0,{deck:1});
 plat(L,7900,260,100);plat(L,8050,210,100);
 brz(L,"p3",7700);brz(L,"p3",7950,260);brz(L,"p3",8100,210);brz(L,"p3",8480);
 L.bp.push({id:"p3",n:4,gate:"g5",dur:16});gate(L,"g5",8700,170);
 foe(L,"wisp",7800,170,7650,8000);foe(L,"golem",8250,GY,8100,8450);foe(L,"wolf",7500,GY,7430,7650);
 cpt(L,7980);L.amb.push({trig:8800,x1:8720,x2:9300,waves:[[["wolf",9000,GY,8750,9250],["wolf",9150,GY,8750,9250],["wolf",8900,GY,8750,9250]],[["wisp",8900,190,8750,9250],["wisp",9100,170,8750,9250],["golem",9150,GY,8850,9250]]],st:0,w:0});
 seg(L,9000,9300,{ice:1});
 // last stretch
 seg(L,9300,9400,{ice:1});slope(L,9400,9500,330,280,{ice:1});seg(L,9500,9600,{y:280,ice:1});slope(L,9600,9700,280,330,{ice:1});cpt(L,9350);
 [[9800,330],[9920,290],[10040,250],[10160,290],[10280,330]].forEach(p=>plat(L,p[0],p[1],90,1));L.wt.push({x1:9700,x2:10400});
 foe(L,"wisp",9900,180,9750,10300);seg(L,10400,11000,{ice:1});cpt(L,10450);
 [[10550,0],[10670,1],[10790,2],[10910,3]].forEach(r=>L.ru.push({x:r[0],y:GY,c:r[1],lit:0,t:0,g:2}));
 L.rp.push({id:"r2",seq:[1,3,0,2,1],gate:"g6",st:0,i:0,t:0,sh:0,done:0,g:2});gate(L,"g6",11050,170);
 foe(L,"golem",10700,GY,10450,10950);foe(L,"wolf",10500,GY,10430,10700);
 seg(L,11000,11620,{ice:1});slope(L,11620,11680,330,300,{ice:1});slope(L,11680,11740,300,330,{ice:1});seg(L,11740,13200,{ice:1});
 cpt(L,11200);cpt(L,11500);L.boss={k:3,x1:11900,x2:12800,sx:12350,trig:12000};L.st.push({x:12000,id:"c3_boss",done:0,boss:1});
 L.end=13000;L.it.push({k:"door",x:12350,y:GY,got:0});
 scatter(L,"serac",100,13000,360,GY,1);scatter(L,"rock",100,13000,300,GY,1);
 dec(L,"fall",2250,GY,1.2);dec(L,"fall",8650,GY,1.1);dec(L,"fall",10250,GY,1.25);[3000,5900,9900].forEach(x=>dec(L,"arch",x,GY,1.2));[7480,8420].forEach(x=>dec(L,"rib",x,GY,1.15));
 L.mood=[[0,[100,150,220],.05,.4],[3400,[160,180,220],.08,.5],[5000,[90,200,230],.06,.5],[7300,[130,160,210],.08,.5],[10000,[70,150,180],.06,.46],[11800,[40,100,160],.08,.55],[13200,[90,255,170],.08,.38]];L.snz=[[0,13300,1.3]];
 L.kill=1200;return L}
const BUILD=[build1,build2,build3];

/* ---------- state ---------- */
let isOpen=false,state="idle",raf=0,last=0,time=0,dtA=1/60,W=300,H=300,dpr=1,sc=1,KS=1,Wl=600,Hl=H0,qual=1.5,slow=0;
let ch=0,L=null,P=null,foes=[],shots=[],parts=[],fl=[],walls=[],boss=null,arena=null,ambNow=null;
const cam={x:0,y:0};
const keys={l:0,r:0,j:0,a:0,m:0,jp:0};
let jbuf=0,flT=0,got=0,shake=0,safeT=0,hurtFlash=0,god=false,endT=0,wdT=0,wdP=0,windNow=0,bossDeadT=0,panel="",lastHearts=-1;
let dlg=null,toastT=0,txtN=0;
const ov=(a,b)=>a.x<b.x+b.w&&a.x+a.w>b.x&&a.y<b.y+b.h&&a.y+a.h>b.y;

/* ---------- particles ---------- */
const PC=140;
for(let i=0;i<PC;i++)parts.push({on:0,x:0,y:0,vx:0,vy:0,l:0,m:1,c:"#fff",s:2,g:0});
let pi=0;
function burst(x,y,n,c,sp,g,s,life){for(let i=0;i<n;i++){const p=parts[pi=(pi+1)%PC],a=R()*TAU,v=(.3+R()*.7)*(sp||120);p.on=1;p.x=x;p.y=y;p.vx=Math.cos(a)*v;p.vy=Math.sin(a)*v-(sp||120)*.3;p.l=p.m=(life||.5)*(.6+R()*.6);p.c=c||"#fff";p.s=s||2.4;p.g=g==null?260:g}}
function updParts(dt){for(let i=0;i<PC;i++){const p=parts[i];if(!p.on)continue;p.l-=dt;if(p.l<=0){p.on=0;continue}p.vy+=p.g*dt;p.x+=p.vx*dt;p.y+=p.vy*dt}}

/* ---------- snowflakes from the sky ---------- */
function spawnFlake(x,y,big,vy,vx){if(fl.length>=70)return;fl.push({x,y,vy:vy==null?32+R()*30:vy,vx:vx||0,big:big,ph:R()*6,age:0,land:0,sy:0})}
function dropFlakes(x,y,n,big){for(let i=0;i<n;i++)spawnFlake(x+(R()-.5)*16,y,big?1:0,-160-R()*140,(R()-.5)*160)}
function groundTop(x,fromY){let best=1e9;for(let i=0;i<L.gr.length;i++){const s=L.gr[i];if(x>s.x1&&x<s.x2){const y=s.sl?s.ya+(s.yb-s.ya)*(x-s.x1)/(s.x2-s.x1):s.y;if(y>=fromY-4&&y<best)best=y}}return best}
function updFlakes(dt){
 if(state==="play"&&P.y<400){flT-=dt;if(flT<=0){flT=(L.theme===1?.26:.32)+R()*.28;const big=R()<(L.theme===1?.26:.2);spawnFlake(P.x+(R()*1.5-.45)*Wl*.9,cam.y-14,big?1:0)}}
 const mag=cur().mag*ST.mag,px=P.x+P.w/2,py=P.y+P.h/2;
 for(let i=fl.length-1;i>=0;i--){const f=fl[i];f.age+=dt;
  if(!f.land){if(f.vy<60&&f.age>.6)f.vy=Math.min(f.vy+200*dt,60);else if(f.vy<0)f.vy+=900*dt;
   f.x+=(f.vx+Math.sin(time*1.4+f.ph)*14)*dt;f.vx*=.97;f.y+=f.vy*dt;
   if(f.vy>0){const gt=groundTop(f.x,f.y-30),r=f.big?9:5;if(f.y+r>=gt){f.y=gt-r;f.land=1;f.age=0}else if(f.y>L.kill){fl.splice(i,1);continue}}}
  else if(f.age>7.5){fl.splice(i,1);continue}
  if(!f.land&&f.y<cam.y-60&&f.vy<0){}
  const dx=px-f.x,dy=py-f.y,d2=dx*dx+dy*dy,pr=(f.big?34:24)*mag,mr=(f.big?120:100)*mag;
  if(f.age>.25&&d2<mr*mr&&state==="play"){const d=Math.sqrt(d2)||1,v=(1-d/mr)*320*dt*3+40*dt;f.x+=dx/d*v;f.y+=dy/d*v;f.land=0;f.vy=0}
  if(f.age>.15&&d2<pr*pr&&state==="play"){const v=(f.big?5:1)*FM;SV.f+=v;got+=v;gainXp(v);burst(f.x,f.y,f.big?10:5,f.big?"#ffe38a":"#ffffff",90,0,2.2,.4);GA.sfx(f.big?"gbig":"gflake");fl.splice(i,1);paintFlakes();saveT=Math.max(saveT,1)}}}

/* ---------- movement and collision ---------- */
function moveX(o,dx,isP){
 if(!dx)return;o.x+=dx;const gs=L.gr;
 for(let i=0;i<gs.length;i++){const s=gs[i];if(s.sl)continue;if(o.x+o.w>s.x1&&o.x<s.x2&&o.y+o.h>s.y+9&&o.y<s.y2){if(dx>0)o.x=s.x1-o.w;else o.x=s.x2;o.vx=0}}
 for(let i=0;i<L.gt.length;i++){const g=L.gt[i];if(!g.open&&o.x+o.w>g.x&&o.x<g.x+g.w&&o.y+o.h>g.y&&o.y<g.y+g.h){if(dx>0)o.x=g.x-o.w;else o.x=g.x+g.w;o.vx=0}}
 for(let i=0;i<walls.length;i++){const g=walls[i];if(o.x+o.w>g.x1&&o.x<g.x2){if(dx>0)o.x=g.x1-o.w;else o.x=g.x2;o.vx=0}}
 const cs=L.cr;
 for(let i=0;i<cs.length;i++){const c=cs[i];if(c===o)continue;
  if(o.x+o.w>c.x&&o.x<c.x+c.w&&o.y+o.h>c.y+3&&o.y<c.y+c.h){
   if(isP){const before=c.x;moveX(c,dx*.62,false);
    if(Math.abs(c.x-before)>.01&&wdP<=0){wdP=.3;GA.sfx("gpush")}}
   if(o.x+o.w>c.x&&o.x<c.x+c.w&&o.y+o.h>c.y+3){if(dx>0)o.x=c.x-o.w;else o.x=c.x+c.w;o.vx=0}}}}
function moveY(o,dy){
 const wg=o.ground,pb=o.y+o.h,pt=o.y;o.y+=dy;o.ground=false;o.on=null;o.ice=0;const gs=L.gr;
 for(let i=0;i<gs.length;i++){const s=gs[i];if(o.x+o.w>s.x1&&o.x<s.x2){
  if(s.sl){const cx=clamp(o.x+o.w/2,s.x1,s.x2),sf=s.ya+(s.yb-s.ya)*(cx-s.x1)/(s.x2-s.x1),bt=o.y+o.h;if(dy>=0&&((pb<=sf+10&&bt>=sf)||(wg&&bt<sf&&sf-bt<=7))){o.y=sf-o.h;o.vy=0;o.ground=true;o.on=s;o.ice=s.ice}continue}
  if(dy>=0&&pb<=s.y+10&&o.y+o.h>=s.y){o.y=s.y-o.h;o.vy=0;o.ground=true;o.on=s;o.ice=s.ice}
  else if(dy<0&&pt>=s.y2-10&&o.y<s.y2){o.y=s.y2;o.vy=0}}}
 if(dy>=0){const pl=L.pl;for(let i=0;i<pl.length;i++){const p=pl[i];if(p.st===2)continue;if(o.x+o.w>p.x&&o.x<p.x+p.w&&pb<=p.y+10&&o.y+o.h>=p.y){o.y=p.y-o.h;o.vy=0;o.ground=true;o.on=p;o.ice=0}}}
 for(let i=0;i<L.gt.length;i++){const g=L.gt[i];if(g.open)continue;if(o.x+o.w>g.x&&o.x<g.x+g.w&&o.y+o.h>g.y&&o.y<g.y+g.h){if(dy>0){o.y=g.y-o.h;o.vy=0;o.ground=true;o.on=g}else{o.y=g.y+g.h;o.vy=0}}}
 const cs=L.cr;for(let i=0;i<cs.length;i++){const c=cs[i];if(c===o)continue;if(o.x+o.w>c.x+2&&o.x<c.x+c.w-2&&o.y+o.h>c.y&&o.y<c.y+c.h){if(dy>=0&&pb<=c.y+10){o.y=c.y-o.h;o.vy=0;o.ground=true;o.on=c}else if(dy<0){o.y=c.y+c.h;o.vy=0}}}}
function inWater(x){for(let i=0;i<L.wt.length;i++){const w=L.wt[i];if(x>w.x1&&x<w.x2)return true}return false}

/* ---------- chapter start ---------- */
function resetPlayer(x,y){const c=cur();P={x,y,w:20,h:40,vx:0,vy:0,face:1,ground:false,on:null,ice:0,coy:0,hp:ST.maxHp,inv:1,atk:0,cd:0,mcd:0,mel:0,walk:0,ph:0,mv:0,sx:x,sy:y,dead:0}}

/* ---------- level extension: new places (dungeon, caves, palace) ---------- */
function shiftL(L,x0,D){
 const one=(o,k)=>{if(o[k]>=x0)o[k]+=D},two=(o,a,b)=>{if(o[a]>=x0){o[a]+=D;o[b]+=D}else if(o[b]>x0)o[b]+=D};
 for(const s of L.gr)two(s,"x1","x2");
 for(const p of L.pl){one(p,"x");one(p,"hx")}
 for(const k of["dec","br","ru","pt","gt","cr","sp","ic","cp","st","it","npc","hn","zn"])for(const o of L[k]){one(o,"x");if(o.hx!=null)one(o,"hx")}
 for(const f of L.fo){if(f[1]>=x0)f[1]+=D;if(f[3]>=x0){f[3]+=D;f[4]+=D}else if(f[4]>x0)f[4]+=D}
 for(const k of["wn","wt","cave","room"])for(const o of L[k])two(o,"x1","x2");
 for(const a of L.amb){const sp=a.trig>=x0;one(a,"trig");two(a,"x1","x2");for(const w of a.waves)for(const f of w){if(f[1]>=x0)f[1]+=D;if(f[3]>=x0){f[3]+=D;f[4]+=D}else if(f[4]>x0)f[4]+=D}}
 if(L.boss){const b=L.boss;one(b,"x1");one(b,"x2");one(b,"sx");one(b,"trig")}
 for(const m of L.mood)if(m[0]>=x0)m[0]+=D;
 for(const z of L.snz)two(z,0,1);
 if(L.end>=x0)L.end+=D;L.W+=D}
function cutGround(L,xa,xb){const out=[];for(const s of L.gr){if(s.sl||s.x2<=xa||s.x1>=xb){out.push(s);continue}
 if(s.x1<xa)out.push(Object.assign({},s,{x2:xa}));if(s.x2>xb)out.push(Object.assign({},s,{x1:xb}))}L.gr=out}
function insertZone(L,x0,D,fn){const prev=(L.mood.filter(m=>m[0]<=x0).pop()||L.mood[0]).slice();shiftL(L,x0,D);cutGround(L,x0,x0+D);
 L.mood.push([x0-60,prev[1],prev[2],prev[3]]);fn(L,x0,D);L.mood.push([x0+D+60,prev[1],prev[2],prev[3]])}
/* puzzle blocks */
function zPlates(L,o,U,id,cx,n){for(let i=0;i<n;i++){const x=o+cx+i*70;L.cr.push({x,y:U-30,w:30,h:30,vx:0,vy:0,hx:x,hy:U-30});L.pt.push({x:o+cx+300+i*130,y:U,w:64,gate:id,on:0})}
 gate(L,id,o+cx+300+n*130+60,170,U)}
function zBraz(L,o,U,id,list,gx,dur){list.forEach(b=>{const x=o+b[0],y=U-(b[1]||0);if(b[1])plat(L,x-45,y,90);brz(L,id,x,y)});L.bp.push({id,n:list.length,gate:id+"g",dur});gate(L,id+"g",o+gx,170,U)}
function zRunes(L,o,U,id,xs,seq,gx){xs.forEach((x,i)=>L.ru.push({x:o+x,y:U,c:i,g:1,lit:0,t:0}));L.rp.push({id,rg:1,seq,gate:id+"g",st:0,i:0,t:0,sh:0,done:0});gate(L,id+"g",o+gx,170,U)}
function zAmb(L,o,U,x1,x2,w1,w2){const mk=a=>a.map(f=>[f[0],o+f[1],f[2]==="g"?U:U-f[2],o+x1+10,o+x2-10]);L.amb.push({trig:o+x1+30,x1:o+x1,x2:o+x2,waves:[mk(w1),mk(w2)],st:0,w:0})}
function zDecor(L,o,x1,x2,y,kinds,gap){for(let x=o+x1;x<o+x2;x+=gap*(.8+R()*.4))dec(L,kinds[(R()*kinds.length)|0],x,y,.8+R()*.5,R()<.5?1:0)}

/* The dungeon: a deep pit you fall into, dark halls, puzzles, a climb out */
function zCrypt(L,o,D,v){const U=640,s=v?"B":"A",col=v?[40,120,90]:[110,60,150];
 seg(L,o,o+300,{y2:GY+60});seg(L,o+140,o+D-140,{y:U,y2:1800});seg(L,o+D-480,o+D-330,{y2:GY+60});seg(L,o+D-210,o+D,{y2:GY+60});
 L.room.push({x1:o+140,x2:o+D-140,y1:300,y2:U+110,k:v?"temple":"crypt"});L.cave.push({x1:o+300,x2:o+D-210,y1:392});L.snz.push([o+300,o+D-210,0]);
 L.mood.push([o+240,col,.05,.66]);L.mood.push([o+D-260,col,.05,.66]);L.zn.push({x:o+250,k:v?"temple":"crypt",done:0});
 dec(L,"arch",o+110,GY,1.1);dec(L,"torch",o+40,GY,1);dec(L,"torch",o+250,GY,1);dec(L,"grave",o+70,GY,1);dec(L,"grave",o+205,GY,.9);hint(L,o+300,"crypt");
 for(let x=o+200;x<o+D-420;x+=190)dec(L,"torch",x,U,1);for(let x=o+300;x<o+D-420;x+=380)dec(L,"col",x,U,1.1);
 for(let x=o+260;x<o+D-420;x+=300)dec(L,"banner",x,396,1);zDecor(L,o,360,D-500,U,v?["grave","mush","crys"]:["grave","statue","grave"],260);
 for(let x=o+360;x<o+D-420;x+=110)dec(L,"stal",x+R()*60,320,.7+R()*.7);
 cpt(L,o+380,U);cpt(L,o+1420,U);cpt(L,o+D-540,U);
 foe(L,"ghost",o+680,U-90,o+500,o+900);foe(L,"ghost",o+1000,U-80,o+820,o+1200);foe(L,"wolf",o+560,U,o+440,o+700);hint(L,o+560,"ghost");
 L.sp.push({x:o+640,y:U,w:100});L.ic.push({x:o+820,y:392,st:0,t:0,vy:0,oy:392});L.ic.push({x:o+880,y:392,st:0,t:0,vy:0,oy:392});
 if(!v){zPlates(L,o,U,"p"+s,760,2);hint(L,o+700,"plates");foe(L,"golem",o+1180,U,o+1000,o+1300);
  zBraz(L,o,U,"b"+s,[[1500,0],[1650,70],[1790,0]],1900,16);foe(L,"ghost",o+1700,U-110,o+1500,o+1850);foe(L,"bat",o+1600,U-160,o+1450,o+1850)}
 else{zRunes(L,o,U,"r"+s,[880,1010,1140,1270],[1,3,0,2,1],1400);hint(L,o+800,"rune2");foe(L,"ghost",o+1100,U-100,o+900,o+1300);
  zPlates(L,o,U,"p"+s,1450,1);foe(L,"wolf",o+1560,U,o+1450,o+1700);foe(L,"ghost",o+1750,U-90,o+1500,o+1900)}
 zAmb(L,o,U,1980,2330,[["ghost",2100,90],["ghost",2250,70],["wolf",2200,"g"]],[["golem",2150,"g"],["ghost",2200,100],["bat",2260,150]]);
 L.it.push({k:"chest",x:o+2290,y:U,got:0,v:60});L.it.push({k:"chest",x:o+250,y:U,got:0,v:25});
 plat(L,o+D-410,585,80);plat(L,o+D-345,520,70);plat(L,o+D-300,455,70);plat(L,o+D-270,390,60);hint(L,o+D-460,"exitc")}

/* The caves: a terraced descent, a pit with moving stones, falling icicles */
function zCave(L,o,D,v){const U=640,s=v?"D":"C",col=v?[60,90,170]:[80,60,140];
 seg(L,o,o+160);slope(L,o+160,o+420,GY,430);seg(L,o+420,o+540,{y:430});slope(L,o+540,o+800,430,540);seg(L,o+800,o+920,{y:540});slope(L,o+920,o+1180,540,U);
 seg(L,o+1180,o+1560,{y:U,y2:1800});seg(L,o+1780,o+2220,{y:U,y2:1800});
 slope(L,o+2220,o+2480,U,540);seg(L,o+2480,o+2600,{y:540});slope(L,o+2600,o+2860,540,430);seg(L,o+2860,o+2980,{y:430});slope(L,o+2980,o+3240,430,GY);seg(L,o+3240,o+D);
 L.room.push({x1:o+420,x2:o+D-420,y1:GY,y2:U+130,k:"cave"});L.cave.push({x1:o+420,x2:o+D-420,y1:380});L.snz.push([o+520,o+D-520,0]);
 L.mood.push([o+380,col,.05,.62]);L.mood.push([o+D-380,col,.05,.62]);L.zn.push({x:o+330,k:"cave",done:0});hint(L,o+520,"cavez");
 cpt(L,o+100);cpt(L,o+1200,U);cpt(L,o+1800,U);cpt(L,o+D-250);
 for(let x=o+440;x<o+1160;x+=90+R()*60){const y=x<o+540?430:x<o+800?(430+(x-o-540)*.42):540;dec(L,R()<.6?"crys":"mush",x,Math.min(y,x>o+920?560:y),.6+R()*.6)}
 zDecor(L,o,1190,1550,U,["crys","mush","crys"],90);zDecor(L,o,1790,2210,U,["crys","mush","stones"],100);
 for(let x=o+440;x<o+D-440;x+=120)dec(L,"stal",x+R()*50,340,.7+R()*.8);
 foe(L,"bat",o+700,420,o+520,o+900);foe(L,"ghost",o+1000,500,o+850,o+1150);foe(L,"bat",o+1350,520,o+1200,o+1550);foe(L,"golem",o+1900,U,o+1800,o+2150);foe(L,"ghost",o+2000,U-110,o+1800,o+2200);
 plat(L,o+1590,U-20,80,2,{rx:40,per:2.8});plat(L,o+1690,U-20,80,2,{rx:40,per:3.3});L.sp.push({x:o+1560,y:U+60,w:220});
 if(!v){L.cr.push({x:o+1210,y:U-30,w:30,h:30,vx:0,vy:0,hx:o+1210,hy:U-30});L.pt.push({x:o+1400,y:U,w:64,gate:"p"+s,on:0});gate(L,"p"+s,o+1500,170,U);hint(L,o+1260,"crate");
  zBraz(L,o,U,"b"+s,[[1850,0],[1990,70],[2110,0]],2190,14);L.ic.push({x:o+1880,y:392,st:0,t:0,vy:0,oy:392});L.ic.push({x:o+2040,y:392,st:0,t:0,vy:0,oy:392})}
 else{zRunes(L,o,U,"r"+s,[1210,1290,1370,1450],[3,1,2,0,2],1520);hint(L,o+1230,"rune2");
  L.cr.push({x:o+1830,y:U-30,w:30,h:30,vx:0,vy:0,hx:o+1830,hy:U-30});L.pt.push({x:o+2000,y:U,w:64,gate:"p"+s,on:0});gate(L,"p"+s,o+2150,170,U);L.ic.push({x:o+1900,y:392,st:0,t:0,vy:0,oy:392});L.ic.push({x:o+2080,y:392,st:0,t:0,vy:0,oy:392})}
 L.it.push({k:"chest",x:o+480,y:430,got:0,v:30});L.it.push({k:"chest",x:o+860,y:540,got:0,v:40});L.it.push({k:"chest",x:o+2000,y:U,got:0,v:60});hint(L,o+470,"hidden")}

/* The palace: a snowy surface hall with a moat, a secret balcony and a throne room */
function zPalace(L,o,D,v){const s=v?"F":"E",col=v?[120,150,255]:[130,170,255];
 seg(L,o,o+700,{ice:1});seg(L,o+960,o+D,{ice:1});L.wt.push({x1:o+700,x2:o+960});
 plat(L,o+715,GY,70,1);plat(L,o+800,GY,70,1);plat(L,o+885,GY,70,1);hint(L,o+640,"moat");
 L.room.push({x1:o+300,x2:o+D-200,y1:GY-300,y2:GY+40,k:"palace"});L.mood.push([o+240,col,.08,.5]);L.mood.push([o+D-300,col,.08,.5]);L.zn.push({x:o+260,k:"palace",done:0});
 dec(L,"arch",o+120,GY,1.2);dec(L,"tower",o+40,GY,1.1);dec(L,"tower",o+430,GY,.95);
 for(let x=o+350;x<o+D-260;x+=215){if(x>o+660&&x<o+990)continue;dec(L,"col",x,GY,1.1);dec(L,"torch",x+95,GY,1)}
 for(let x=o+420;x<o+D-260;x+=300){if(x>o+660&&x<o+990)continue;dec(L,"banner",x,GY-110,1)}
 dec(L,"statue",o+560,GY,1);dec(L,"statue",o+1760,GY,1.1);dec(L,"throne",o+D-200,GY,1);dec(L,"statue",o+D-330,GY,1);dec(L,"statue",o+D-70,GY,1);
 cpt(L,o+300);cpt(L,o+1050);cpt(L,o+2030);cpt(L,o+D-120);
 foe(L,"ghost",o+450,GY-90,o+300,o+650);foe(L,"ghost",o+830,GY-110,o+720,o+940);foe(L,"wisp",o+560,GY-100,o+330,o+680);foe(L,"wolf",o+1150,GY,o+1000,o+1300);foe(L,"golem",o+1450,GY,o+1300,o+1600);
 if(!v){zRunes(L,o,GY,"r"+s,[1120,1250,1380,1510],[2,0,3,1,2],1650);hint(L,o+1080,"rune2")}
 else{zBraz(L,o,GY,"b"+s,[[1100,0],[1250,70],[1400,0]],1580,14);hint(L,o+1060,"bra")}
 plat(L,o+1700,260,90);plat(L,o+1800,200,90,2,{rx:50,per:3});plat(L,o+1900,140,90);plat(L,o+1960,90,120,1);L.it.push({k:"chest",x:o+2010,y:90,got:0,v:70});
 foe(L,"ghost",o+1850,150,o+1700,o+2000);hint(L,o+1690,"climb");
 zAmb(L,o,GY,2090,2470,[["ghost",2200,90],["wisp",2300,120],["wolf",2350,"g"]],[["golem",2250,"g"],["ghost",2300,100],["ghost",2200,70]]);
 if(!v){zBraz(L,o,GY,"c"+s,[[2530,0],[2610,70],[2690,0]],2780,14)}
 else{L.cr.push({x:o+2510,y:GY-30,w:30,h:30,vx:0,vy:0,hx:o+2510,hy:GY-30});L.pt.push({x:o+2650,y:GY,w:64,gate:"pp"+s,on:0});gate(L,"pp"+s,o+2780,170);hint(L,o+2480,"crate")}
 L.it.push({k:"chest",x:o+D-200,y:GY,got:0,v:50})}

function extendLevel(L,n){
 const ghost=(x,y,a,b)=>foe(L,"ghost",x,y,a,b);
 if(n===0){ghost(1900,230,1700,2100);ghost(5600,200,5450,5900);ghost(8300,230,8100,8500);
  insertZone(L,7040,2900,(L,o,D)=>zPalace(L,o,D,0));insertZone(L,3420,2800,(L,o,D)=>zCrypt(L,o,D,0))}
 else if(n===1){ghost(1400,220,1250,1600);ghost(2600,200,2400,2800);ghost(5200,220,5000,5400);ghost(8800,210,8600,9000);
  insertZone(L,9900,2900,(L,o,D)=>zPalace(L,o,D,1));insertZone(L,7000,2800,(L,o,D)=>zCrypt(L,o,D,1));insertZone(L,3900,3400,(L,o,D)=>zCave(L,o,D,0))}
 else{ghost(2300,200,2100,2500);ghost(6000,200,5850,6200);ghost(9400,200,9250,9600);ghost(12400,200,12150,12600);
  insertZone(L,11760,2900,(L,o,D)=>zPalace(L,o,D,1));insertZone(L,10520,3400,(L,o,D)=>zCave(L,o,D,1));insertZone(L,7000,2800,(L,o,D)=>zCrypt(L,o,D,0))}
 L.mood.sort((a,b)=>a[0]-b[0])}

/* backdrops for dungeons, caves and halls */
const RP={};
function roomPat(k){if(RP[k]!==undefined)return RP[k];const c=document.createElement("canvas");c.width=96;c.height=64;const g=c.getContext("2d");
 g.fillStyle={crypt:"#1a1626",temple:"#10201e",cave:"#1c1822",palace:"#1c2640"}[k]||"#1a1626";g.fillRect(0,0,96,64);
 g.strokeStyle="rgba(0,0,0,.55)";g.lineWidth=2;for(let y=0;y<64;y+=16){g.beginPath();g.moveTo(0,y);g.lineTo(96,y);g.stroke();const off=(y/16)%2?24:0;for(let x=off;x<96;x+=48){g.beginPath();g.moveTo(x,y);g.lineTo(x,y+16);g.stroke()}}
 g.fillStyle="rgba(255,255,255,.04)";for(let i=0;i<14;i++)g.fillRect((i*37)%90,(i*23)%60,5,2);
 return RP[k]=ctx.createPattern(c,"repeat")}
function drawRooms(vx0,vx1){for(const r of L.room){if(r.x2<vx0||r.x1>vx1)continue;const x1=Math.max(r.x1,vx0),x2=Math.min(r.x2,vx1),h=r.y2-r.y1,pal=r.k==="palace";
 ctx.fillStyle=roomPat(r.k);ctx.fillRect(x1,r.y1,x2-x1,h);
 const g=ctx.createLinearGradient(0,r.y1,0,r.y2);g.addColorStop(0,"rgba(0,0,6,.9)");g.addColorStop(.5,"rgba(0,0,6,.45)");g.addColorStop(1,"rgba(0,0,6,.7)");ctx.fillStyle=g;ctx.fillRect(x1,r.y1,x2-x1,h);
 const step=pal?240:200,aw=pal?96:74,ah=pal?250:190;
 for(let ax=Math.floor(x1/step)*step;ax<x2;ax+=step){const cx=ax+step/2,top=r.y2-ah;
  ctx.fillStyle="rgba(0,0,8,.55)";ctx.beginPath();ctx.moveTo(cx-aw/2,r.y2);ctx.lineTo(cx-aw/2,top+aw/2);ctx.arc(cx,top+aw/2,aw/2,Math.PI,0);ctx.lineTo(cx+aw/2,r.y2);ctx.fill();
  if(pal){ctx.fillStyle="rgba(140,190,255,"+(.12+.05*Math.sin(time*.8+ax))+")";ctx.beginPath();ctx.moveTo(cx-aw/2+10,r.y2-60);ctx.lineTo(cx-aw/2+10,top+aw/2+8);ctx.arc(cx,top+aw/2+8,aw/2-10,Math.PI,0);ctx.lineTo(cx+aw/2-10,r.y2-60);ctx.fill()}}
 ctx.fillStyle=r.k==="cave"?"rgba(14,12,20,.95)":"rgba(0,0,0,.75)";ctx.fillRect(x1,r.y1,x2-x1,r.k==="cave"?30:16);
 if(pal){ctx.fillStyle="rgba(216,168,74,.5)";ctx.fillRect(x1,r.y1+16,x2-x1,3)}}}

/* ghosts */
function drawGhost(f){const a=f.solid?.92:.26+.12*Math.sin(time*9+f.x),dir=sgn(P.x-f.x)||1,w=Math.sin(time*3+f.x)*3;ctx.save();ctx.translate(f.x,f.y);ctx.globalAlpha=a;
 glow(ctx,0,0,42,"rgba(150,210,255,.5)","rgba(100,160,255,0)");
 ctx.fillStyle="#cfe0f0";ctx.beginPath();ctx.moveTo(0,-20);ctx.bezierCurveTo(16,-20,18,-2,14,14);ctx.lineTo(10,10+w);ctx.lineTo(6,22);ctx.lineTo(1,12+w);ctx.lineTo(-4,24);ctx.lineTo(-8,11);ctx.lineTo(-14,15);ctx.bezierCurveTo(-18,-2,-16,-20,0,-20);ctx.fill();
 ctx.fillStyle="rgba(255,255,255,.4)";ctx.beginPath();ctx.ellipse(-5,-12,5,7,-.4,0,TAU);ctx.fill();
 ctx.strokeStyle="rgba(205,224,240,.9)";ctx.lineWidth=4;ctx.lineCap="round";ctx.beginPath();ctx.moveTo(dir*12,-2);ctx.lineTo(dir*24,2+w);ctx.moveTo(-dir*12,0);ctx.lineTo(-dir*20,6-w);ctx.stroke();
 ctx.fillStyle="#06080f";ctx.beginPath();ctx.ellipse(-5+dir*2,-8,3.6,5.5,0,0,TAU);ctx.ellipse(6+dir*2,-8,3.6,5.5,0,0,TAU);ctx.fill();
 ctx.beginPath();ctx.ellipse(dir*2,4,4,6+Math.sin(time*5+f.x)*1.5,0,0,TAU);ctx.fill();
 ctx.fillStyle="#ff3a4a";ctx.fillRect(-6+dir*2,-8,2,2);ctx.fillRect(5+dir*2,-8,2,2);
 ctx.restore();ctx.globalAlpha=1}

function startCh(n,cpi){
 ch=n;L=BUILD[n]();extendLevel(L,n);SC.clear();buildBG();foes=[];shots=[];fl.length=0;walls=[];boss=null;arena=null;ambNow=null;got=0;dlg=null;dmgs.length=0;recalc();
 for(const s of L.fo)foes.push(mkFoe(s));
 let x=70,y=GY-40;
 if(cpi>=0&&L.cp[cpi]){const c=L.cp[cpi];x=c.x;y=c.y-40;for(let i=0;i<=cpi;i++)L.cp[i].on=1;fastForward(c.x)}
 SV.ch=n;SV.cp=cpi;resetPlayer(x,y);cam.x=x-Wl*.42;cam.y=y-Hl*.62;
 safeT=0;flT=.5;windNow=0;hudBoss(false);paintHearts();paintFlakes();paintXp();
 $("grnchn").textContent=fmt(tr("chapter"),{n:nf(n+1)})+" · "+tr("cn")[n];
 state="play";closePanel();$("grnhud").hidden=false;if(isOpen)GA.play("gch"+(n+1));
 if(cpi<0)bigToast(tr("cn")[n],fmt(tr("chapter"),{n:nf(n+1)}));
 save()}
function fastForward(x){
 for(const t of L.st)if(t.x<x)t.done=1;
 for(const g of L.gt)if(g.x<x){g.open=1;g.a=0}
 for(const b of L.bp)if(L.gt.some(g=>g.id===b.gate&&g.open))b.done=1;
 for(const r of L.rp)if(L.gt.some(g=>g.id===r.gate&&g.open)){r.done=1;r.st=3}
 for(const p of L.pt)if(L.gt.some(g=>g.id===p.gate&&g.open))p.on=1;
 for(const q of L.br)if(L.bp.some(b=>b.id===q.id&&b.done)){q.lit=1;q.t=99}
 for(const r of L.ru)if(L.rp.some(p=>p.done&&(p.rg||0)===(r.g||0)))r.lit=1;
 for(const i of L.it)if(i.x<x)i.got=1;
 for(const h of L.hn)if(h.x<x)h.done=1;for(const z of L.zn)if(z.x<x)z.done=1;
 for(const a of L.amb)if(a.x2<x){a.st=2}
 for(const n of L.npc)if(n.x<x)n.st=2;
 foes=foes.filter(f=>f.b>x-60);
 for(const c of L.cr)if(c.x<x-40){}
 if(L.boss&&L.boss.x2<x)L.boss.dead=1}
function mkFoe(s){const k=s[0],o={k,x:s[1],y:s[2],a:s[3],b:s[4],dir:1,hp:({wolf:3,wisp:1,golem:6,bat:1,ghost:4})[k]*(1+(SV.lv-1)*.03),t:R()*5,st:0,fl:0,vx:0,cd:1+R()*2,amb:0,y0:s[2],solid:1};
 o.w=k==="wolf"?36:k==="golem"?40:22;o.h=k==="wolf"?22:k==="golem"?48:22;return o}
function fox(f){return f.k==="wolf"||f.k==="golem"?{x:f.x-f.w/2,y:f.y-f.h,w:f.w,h:f.h}:{x:f.x-f.w/2,y:f.y-f.h/2,w:f.w,h:f.h}}

/* ---------- hurt, die ---------- */
function hurt(n,kx){if(P.inv>0||state!=="play"||god)return;P.hp-=n;P.inv=1.3;P.vy=-250;P.vx=(kx||-P.face)*210;P.ground=false;shake=.25;hurtFlash=.3;GA.sfx("ghurt");burst(P.x+10,P.y+16,10,"#ff6b7a",160,300,2.4);paintHearts();if(P.hp<=0)die()}
function die(){state="dead";P.dead=1;GA.stop();GA.sfx("glose");setTimeout(()=>{if(state==="dead")openPanel("dead")},700)}
function pitFall(water){if(state!=="play")return;if(water){burst(P.x+10,GY+60,16,"#bfe4ff",200,300,2.6);GA.sfx("gsplash")}else GA.sfx("ghurt");P.hp-=1;paintHearts();hurtFlash=.3;if(P.hp<=0){die();return}P.x=P.sx;P.y=P.sy;P.vx=P.vy=0;P.inv=1.6;cam.x=P.x-Wl*.42;cam.y=P.y-Hl*.62}

/* ---------- player ---------- */
function fire(){const c=cur();P.cd=ST.cd;P.atk=.2;shots.push({x:P.x+10+P.face*14,y:P.y+15,vx:P.face*440,vy:0,r:6,own:1,dmg:c.dmg*ST.dmg,life:1,k:0,g:0});GA.sfx("gspark")}
function melee(){const c=cur();P.mcd=.36;P.mel=.22;P.atk=.24;GA.sfx("gspark");
 const reach=54,bx=P.face>0?P.x+8:P.x+12-reach,box={x:bx,y:P.y-6,w:reach,h:P.h+12},d=c.dmg*ST.dmg*2.4;let hit=0;
 for(const f of foes){if(f.dead||(f.k==="ghost"&&!f.solid))continue;if(ov(box,fox(f))){foeHit(f,d,P.face);hit=1}}
 if(boss&&!boss.dead){const fx=P.x+10;for(const o of[18,36,54]){if(bossHit({x:fx+P.face*o,y:P.y+20,dmg:d})){hit=1;break}}}
 for(let i=shots.length-1;i>=0;i--){const s=shots[i];if(!s.own&&s.k!==2&&s.x>box.x&&s.x<box.x+box.w&&s.y>box.y&&s.y<box.y+box.h){burst(s.x,s.y,6,"#ff7a8a",110,0,2.2,.3);shots.splice(i,1);hit=1}}
 burst(P.x+10+P.face*34,P.y+20,hit?10:4,hit?"#ff8a9a":"#ffe0e0",hit?170:90,60,2.4,.3);
 if(hit){shake=Math.max(shake,.12);GA.sfx("ghit")}}
function updP(dt){
 const c=cur();let dir=(keys.r?1:0)-(keys.l?1:0);
 const sp=205*c.spd*ST.spd,ice=P.ground&&P.ice;
 let acc=P.ground?(ice?420:2700):1750;if(!dir&&P.ground)acc=ice?150:3000;
 P.vx+=clamp(dir*sp-P.vx,-acc*dt,acc*dt);if(dir)P.face=dir;

 P.coy=P.ground?.11:P.coy-dt;jbuf=keys.jp?.13:jbuf-dt;keys.jp=0;
 if(jbuf>0&&P.coy>0){P.vy=-520*c.jump*ST.jmp;P.ground=false;P.coy=0;jbuf=0;GA.sfx("gjump");burst(P.x+10,P.y+40,4,"#e8f4ff",60,0,2,.3)}
 if(P.vy<0&&!keys.j)P.vy+=2300*dt;
 P.vy=Math.min(P.vy+1500*dt,900);
 // wind
 windNow=0;for(const w of L.wn)if(P.x>w.x1&&P.x<w.x2){const ph=(time%w.per)/w.per;if(ph<w.duty){const e=Math.sin(ph/w.duty*Math.PI);windNow=e;P.vx+=w.a*e*dt*(P.ground?.55:1)}}
 if(P.on&&P.on.t===2){P.x+=P.on.dx;P.y+=P.on.dy}
 const n=Math.max(1,Math.ceil(dt/.0085)),h=dt/n;
 for(let i=0;i<n;i++){moveX(P,P.vx*h,true);moveY(P,P.vy*h)}
 if(P.x<4){P.x=4;P.vx=0}if(P.x>L.W-30){P.x=L.W-30;P.vx=0}
 P.inv-=dt;P.atk-=dt;P.cd-=dt;P.mcd-=dt;P.mel-=dt;if(keys.a&&P.cd<=0&&state==="play")fire();if(keys.m&&P.mcd<=0&&state==="play")melee();
 {const sp0=Math.abs(P.vx);P.mv+=((P.ground?clamp(sp0/150,0,1):P.mv*.9)-P.mv)*Math.min(1,dt*9);
  if(P.ground&&sp0>6){const o=P.ph;P.ph+=sp0*dt*TAU/104;if(P.mv>.35&&Math.floor(P.ph/Math.PI)!==Math.floor(o/Math.PI))GA.sfx("gstep")}}
 // safe spot + pits
 safeT-=dt;if(P.ground&&safeT<=0&&P.on&&P.on.y2!=null&&P.x>P.on.x1+36&&P.x<P.on.x2-36&&P.y<GY+50){safeT=.25;P.sx=P.x;P.sy=P.y}
 if(P.y+P.h>GY+110&&P.y<GY+300&&inWater(P.x+10))pitFall(true);else if(P.y>L.kill)pitFall(false);
 // contact hazards
 for(const s of L.sp){if(P.x+P.w>s.x+3&&P.x<s.x+s.w-3&&P.y+P.h>s.y-12&&P.y+P.h<s.y+8)hurt(1,-P.face)}
}

/* ---------- foes ---------- */
function foeHit(f,dmg,kx){if(f.dead)return;if(f.k==="ghost"&&!f.solid){burst(f.x,f.y,3,"#bfe4ff",60,0,2,.3);return}f.hp-=dmg;f.fl=.14;popDmg(f.x,f.y-(f.k==="wolf"?18:f.k==="golem"?56:24),dmg);f.vx=kx*120;if(f.k==="wolf"||f.k==="golem")f.stun=.25;GA.sfx("ghit");burst(f.x,f.y-(f.k==="wolf"?10:f.k==="golem"?24:0),6,"#d8f0ff",120);
 if(f.hp<=0){f.dead=1;GA.sfx("gkill");burst(f.x,f.y-10,16,f.k==="wisp"?"#8fd8ff":"#e8f4ff",190);dropFlakes(f.x,f.y-20,f.k==="golem"?5:f.k==="wolf"?3:2,f.k==="golem"&&R()<.5)}}
function updFoes(dt){
 for(let i=foes.length-1;i>=0;i--){const f=foes[i];
  if(f.dead){if(f.amb)f.amb=2;foes.splice(i,1);continue}
  if(Math.abs(f.x-P.x)>760&&!f.amb)continue;
  f.t+=dt;f.fl-=dt;f.cd-=dt;const dx=P.x+10-f.x,adx=Math.abs(dx);
  if(f.stun>0){f.stun-=dt;f.x+=f.vx*dt;f.vx*=.9}
  else if(f.k==="wolf"){const near=adx<270&&Math.abs(P.y+P.h-f.y)<70&&f.x>f.a-70&&f.x<f.b+70;
   if(near){if(f.st!==1){f.st=1;GA.sfx("ggrowl")}f.dir=sgn(dx);f.x+=f.dir*165*dt;f.x=clamp(f.x,f.a-70,f.b+70)}else{f.st=0;f.x+=f.dir*52*dt;if(f.x>f.b)f.dir=-1;if(f.x<f.a)f.dir=1}}
  else if(f.k==="golem"){f.x+=f.dir*30*dt;if(f.x>f.b)f.dir=-1;if(f.x<f.a)f.dir=1;
   if(f.wind>0){f.wind-=dt;f.x-=f.dir*30*dt;if(f.wind<=0){shots.push({x:f.x,y:f.y-9,vx:240,vy:0,r:9,own:0,k:2,life:1.1,dmg:1,g:0});shots.push({x:f.x,y:f.y-9,vx:-240,vy:0,r:9,own:0,k:2,life:1.1,dmg:1,g:0});GA.sfx("gslam");shake=.12;f.cd=3}}
   else if(adx<150&&f.cd<=0){f.wind=.6;f.cd=3}}
  else if(f.k==="wisp"){f.x+=f.dir*48*dt;if(f.x>f.b)f.dir=-1;if(f.x<f.a)f.dir=1;f.y=f.y0+Math.sin(f.t*2)*16;
   if(adx<380&&f.cd<=0&&Math.abs(P.y-f.y)<260){const a=Math.atan2(P.y+18-f.y,dx);shots.push({x:f.x,y:f.y,vx:Math.cos(a)*150,vy:Math.sin(a)*150,r:6,own:0,k:1,life:3,dmg:1,g:0});GA.sfx("gbolt");f.cd=2.2+R()}}
  else if(f.k==="ghost"){f.solid=(f.t%6)<3.8?1:0;if(adx<430){const sp=f.solid?58:95;f.x+=clamp(P.x+10-f.x,-1,1)*sp*dt;f.y+=clamp(P.y+8-f.y,-1,1)*sp*.7*dt;f.dir=sgn(dx)||1}else{f.x+=f.dir*30*dt;if(f.x>f.b+120)f.dir=-1;if(f.x<f.a-120)f.dir=1;f.y+=(f.y0-f.y)*dt*.8}f.x=clamp(f.x,f.a-260,f.b+260)}
  else if(f.k==="bat"){const tx=adx<230?P.x+10:f.x+f.dir*40;f.x+=clamp(tx-f.x,-1,1)*(adx<230?115:70)*dt;if(f.x>f.b)f.dir=-1;if(f.x<f.a)f.dir=1;f.y=f.y0+Math.sin(f.t*3)*34+(adx<230?clamp(P.y-f.y0,-30,60)*.4:0)}
  const b=fox(f);if(!f.stun&&P.inv<=0&&(f.k!=="ghost"||f.solid)&&ov(P,b))hurt(1,sgn(P.x-f.x)*1.1)}}

/* ---------- shots ---------- */
function updShots(dt){
 for(let i=shots.length-1;i>=0;i--){const s=shots[i];if(!s)continue;s.life-=dt;s.x+=s.vx*dt;s.y+=s.vy*dt;if(s.g)s.vy+=s.g*dt;let kill=s.life<=0;
  if(!kill){for(let j=0;j<L.gr.length&&!kill;j++){const g=L.gr[j];const gy=g.sl?g.ya+(g.yb-g.ya)*(s.x-g.x1)/(g.x2-g.x1):g.y;if(s.x>g.x1&&s.x<g.x2&&s.y>gy+(s.k===2?3:0)&&s.y<g.y2){if(s.k===2)s.y=gy-s.r*.6;else kill=true}}
   if(s.k===2){const t=groundTop(s.x,s.y-30);if(t<1e8)s.y=t-6}
   for(let j=0;j<L.gt.length&&!kill;j++){const g=L.gt[j];if(!g.open&&s.x>g.x&&s.x<g.x+g.w&&s.y>g.y&&s.y<g.y+g.h)kill=true}
   for(let j=0;j<walls.length&&!kill;j++){const g=walls[j];if(s.x>g.x1&&s.x<g.x2)kill=true}}
  if(!kill&&s.own){
   for(const f of foes){if(f.dead||(f.k==="ghost"&&!f.solid))continue;const b=fox(f);if(s.x>b.x-4&&s.x<b.x+b.w+4&&s.y>b.y-4&&s.y<b.y+b.h+4){foeHit(f,s.dmg,sgn(s.vx));kill=true;break}}
   if(!kill&&boss&&!boss.dead)kill=bossHit(s);
   if(!kill){for(const q of L.br){if(Math.abs(s.x-q.x)<20&&s.y>q.y-60&&s.y<q.y+4){const bp=L.bp.find(b=>b.id===q.id);if(bp&&!bp.done){q.lit=1;q.t=bp.dur;GA.sfx("gfire");burst(q.x,q.y-30,8,"#ffb347",100,-40,2.6);kill=true;break}}}}
   if(!kill){for(let j=0;j<L.ru.length;j++){const r=L.ru[j];if(Math.abs(s.x-r.x)<20&&s.y>r.y-52&&s.y<r.y+2){runeHit(j);kill=true;break}}}}
  else if(!s.own&&P.inv<=0){const dx=s.x-(P.x+10),dy=s.y-(P.y+20);if(Math.abs(dx)<10+s.r&&Math.abs(dy)<20+s.r){hurt(s.dmg,sgn(s.vx)||1);if(s.k!==2)kill=true}}
  if(kill){if(s.own||s.k!==2)burst(s.x,s.y,5,s.own?"#ffd27a":"#bfe4ff",80,0,2.2,.3);if(shots[i]===s)shots.splice(i,1)}}}

/* ---------- puzzles ---------- */
const NOTES=[523,659,784,988];
function runeHit(j){const r=L.ru[j],p=L.rp.find(q=>(q.rg||0)===(r.g||0));if(!p||p.done||p.st!==2)return;
 r.lit=.6;GA.blip(NOTES[r.c],NOTES[r.c],.3,"triangle",.28);
 if(r.c===p.seq[p.i]){p.i++;if(p.i>=p.seq.length){p.done=1;p.st=3;openGate(p.gate);for(const q of L.ru)if((q.g||0)===(r.g||0))q.lit=99;GA.sfx("gsolve")}}
 else{p.st=1;p.sh=0;p.t=1.4;p.i=0;GA.sfx("gwrong")}}
function openGate(id){const g=L.gt.find(q=>q.id===id);if(g&&!g.open){g.open=1;shake=.3;GA.sfx("gdoor");burst(g.x+12,g.y+g.h/2,24,"#cfeeff",200,200,3,.8);toastKey("opened")}}
function updPuzzles(dt){
 for(const q of L.br){if(q.lit&&q.lit!==99){q.t-=dt;if(q.t<=0){const bp=L.bp.find(b=>b.id===q.id);if(bp&&!bp.done)q.lit=0}}}
 for(const bp of L.bp){if(bp.done)continue;let n=0;for(const q of L.br)if(q.id===bp.id&&q.lit)n++;if(n>=bp.n){bp.done=1;for(const q of L.br)if(q.id===bp.id){q.lit=1;q.t=99}GA.sfx("gsolve");openGate(bp.gate)}}
 for(const p of L.rp){if(p.done)continue;const s0=L.ru.find(r=>(r.g||0)===(p.rg||0));
  if(p.st===0){if(s0&&Math.abs(P.x-s0.x)<340&&Math.abs(P.y-s0.y)<220){p.st=1;p.sh=0;p.t=.9}}
  else if(p.st===1){p.t-=dt;if(p.t<=0){if(p.sh<p.seq.length){const st=L.ru.find(r=>(r.g||0)===(p.rg||0)&&r.c===p.seq[p.sh]);st.lit=.55;GA.blip(NOTES[st.c],NOTES[st.c],.35,"triangle",.26);p.sh++;p.t=.72}else{p.st=2;p.i=0}}}}
 for(const r of L.ru)if(r.lit&&r.lit!==99){r.lit-=dt;if(r.lit<0)r.lit=0}
 wdP-=dt;
 for(const p of L.pt){if(p.on)continue;const b={x:p.x,y:p.y-8,w:p.w,h:10};let hit=false;for(const c of L.cr)if(ov(c,b))hit=true;if(hit){p.on=1;GA.sfx("gclick");if(L.pt.filter(q=>q.gate===p.gate).every(q=>q.on))openGate(p.gate)}}
 for(const g of L.gt){if(g.open&&g.a>0)g.a=Math.max(0,g.a-dt*1.4)}
 for(const p of L.pl){
  if(p.t===2){const ox=p.x,oy=p.y;p.x=p.hx+Math.sin(time*6.283/p.per+p.ph)*(p.rx||0);p.y=p.hy+Math.sin(time*6.283/p.per+p.ph)*(p.ry||0);p.dx=p.x-ox;p.dy=p.y-oy}
  else if(p.t===1){if(p.st===0){if(P.on===p){p.st=1;p.tm=.6;GA.sfx("gcrack")}}else if(p.st===1){p.tm-=dt;if(p.tm<=0){p.st=2;p.tm=3.4;burst(p.x+p.w/2,p.y+4,10,"#d6efff",90,260)}}else{p.tm-=dt;if(p.tm<=0&&!(P.x+P.w>p.x&&P.x<p.x+p.w&&P.y+P.h>p.y-6&&P.y<p.y+14)){p.st=0}}}}
 for(const c of L.cr){c.vy=Math.min((c.vy||0)+1500*dt,800);moveY(c,c.vy*dt);if(c.y>L.kill){c.x=c.hx!=null?c.hx:5350;c.y=c.hy!=null?c.hy:GY-30;c.vy=0}}
 for(const ic of L.ic){
  if(ic.st===0){if(Math.abs(P.x+10-ic.x)<34&&P.y>ic.y&&P.y<ic.y+500){ic.st=1;ic.t=.4}}
  else if(ic.st===1){ic.t-=dt;if(ic.t<=0){ic.st=2;ic.vy=0}}
  else if(ic.st===2){ic.vy+=1300*dt;ic.y+=ic.vy*dt;const gt=groundTop(ic.x,ic.y);if(P.inv<=0&&Math.abs(P.x+10-ic.x)<11&&P.y+P.h>ic.y&&P.y<ic.y+26)hurt(1,-P.face);if(ic.y+26>=gt||ic.y>L.kill){ic.st=3;ic.t=4;burst(ic.x,Math.min(ic.y+20,gt),8,"#d6efff",120);GA.sfx("gshatter")}}
  else{ic.t-=dt;if(ic.t<=0){ic.st=0;ic.y=ic.oy}}}
 // checkpoints
 for(let i=0;i<L.cp.length;i++){const c=L.cp[i];if(!c.on&&Math.abs(P.x-c.x)<46&&Math.abs(P.y+P.h-c.y)<90){c.on=1;SV.cp=i;P.hp=Math.min(ST.maxHp,P.hp+2);paintHearts();GA.sfx("gcheck");burst(c.x,c.y-40,16,"#ffe08a",130,-30,2.6,.8);toastKey("cpt");save()}}
 // hints, stories, items
 for(const h of L.hn)if(!h.done&&P.x>h.x){h.done=1;toast(tr("h")[h.k])}
 for(const z of L.zn)if(!z.done&&P.x>z.x){z.done=1;bigToast(tr("zn")[z.k],tr("zone"))}
 for(const t of L.st){if(!t.done&&P.x>t.x&&(t.y==null||P.y>t.y)){t.done=1;openDlg(t.id,()=>{if(t.boss)bossStart();if(t.npc)npcLeave()})}}
 for(const it of L.it){if(it.got)continue;
  if(it.k==="map"&&Math.abs(P.x-it.x)<44){it.got=1;GA.sfx("gsolve");openDlg("c1_house",()=>{showMap()})}
  else if(it.k==="chest"&&Math.abs(P.x+10-it.x)<30&&Math.abs(P.y+P.h-it.y)<30){it.got=1;GA.sfx("gchest");const n=Math.round(it.v/5);for(let i=0;i<n;i++)spawnFlake(it.x+(R()-.5)*30,it.y-30,1,-200-R()*160,(R()-.5)*190);burst(it.x,it.y-20,18,"#ffe38a",170,200,2.8,.8);toast(tr("h").hidden)}}
 // ambush
 for(const a of L.amb){
  if(a.st===0&&P.x>a.trig&&P.x<a.x2){a.st=1;a.w=0;walls.push({x1:a.x1-30,x2:a.x1,id:a},{x1:a.x2,x2:a.x2+30,id:a});shake=.2;GA.play("gboss");lockCam(a.x1,a.x2);spawnWave(a)}
  else if(a.st===1){let alive=0;for(const f of foes)if(f.amb===a&&!f.dead)alive++;
   if(alive===0){a.w++;if(a.w<a.waves.length){spawnWave(a)}else{a.st=2;walls=walls.filter(w=>w.id!==a);arena=null;GA.play("gch"+(ch+1));GA.sfx("gwin");dropFlakes((a.x1+a.x2)/2,GY-100,6,true);toast(tr("done"))}}}}
 for(const n of L.npc)if(n.st===1){n.x+=70*dt;if(n.x>L.npcGo){n.st=2}}
}
function spawnWave(a){for(const s of a.waves[a.w]){const f=mkFoe(s);f.amb=a;foes.push(f)}GA.sfx("gslam")}
function lockCam(x1,x2){arena={x1,x2}}
function npcLeave(){const n=L.npc[0];if(n){n.st=1;L.npcGo=n.x+700}SV.f+=25*FM;got+=25*FM;gainXp(25*FM);paintFlakes();dropFlakes(P.x+30,P.y-10,6,true);P.hp=ST.maxHp;paintHearts();GA.sfx("gsolve")}

/* ---------- bosses ---------- */
const BHP=[18,26,30];
function bossStart(){const B=L.boss;if(!B||B.dead||boss)return;const k=B.k;
 boss={k,x:B.sx,y:GY-110,hp:BHP[k-1]*(1+(SV.lv-1)*.03),max:BHP[k-1]*(1+(SV.lv-1)*.03),st:0,t:1.6,fl:0,dead:0,face:-1,vx:0,B,hi:1,hx:0,hy:GY+40,roots:[],lt:0,oc:1.2,holes:[B.x1+170,(B.x1+B.x2)/2,B.x2-170],open:0};
 if(k===2){boss.x=B.sx;boss.y=GY}
 if(k===3){boss.x=(B.x1+B.x2)/2;boss.t=1.8}
 walls.push({x1:B.x1-30,x2:B.x1,id:B},{x1:B.x2,x2:B.x2+30,id:B});arena={x1:B.x1,x2:B.x2};
 GA.play("gboss");GA.sfx("groar");shake=.45;hudBoss(true,tr("b"+k));setBossBar(1)}
function bossDmg(d){const b=boss;b.hp-=d;b.fl=.12;popDmg(b.k===3?b.hx:b.x,b.k===3?b.hy-34:b.k===2?GY-150:b.y-44,d,1);GA.sfx("ghit");setBossBar(Math.max(0,b.hp/b.max));if(b.hp<=0)bossDie()}
function bossHit(s){const b=boss;
 if(b.k===1){if(Math.abs(s.x-b.x)<34&&Math.abs(s.y-b.y)<56){burst(s.x,s.y,6,"#bfe4ff",120);bossDmg(s.dmg);return true}}
 else if(b.k===2){if(Math.abs(s.x-b.x)<64&&s.y>GY-220&&s.y<GY){if(b.st===3){burst(s.x,s.y,7,"#9dffb4",130);bossDmg(s.dmg)}else{GA.sfx("gclink");b.fl=.06;burst(s.x,s.y,3,"#ffffff",70)}return true}}
 else if(b.st===2&&Math.abs(s.x-b.hx)<34&&s.y>b.hy-40&&s.y<GY+8){burst(s.x,s.y,7,"#bfe4ff",130);bossDmg(s.dmg*(Math.abs(s.y-b.hy)<40?1:.5));return true}
 return false}
function bossDie(){const b=boss;b.dead=1;bossDeadT=2;GA.stop();GA.sfx("gboom");shake=.8;shots.length=0;
 for(const f of foes)if(f.amb===b)f.dead=1;
 const x=b.k===3?b.hx:b.x,y=b.k===2?GY-100:b.k===3?b.hy:b.y;
 burst(x,y,50,"#e8f6ff",320,200,3.5,1.2);burst(x,y,30,b.k===2?"#8cf0a0":"#9fd8ff",240,100,3,1.4);setTimeout(()=>GA.sfx("gwin"),600)}
function endBoss(){const B=L.boss;B.dead=1;walls=walls.filter(w=>w.id!==B);arena=null;hudBoss(false);dropFlakes(B.k===3?(B.x1+B.x2)/2:B.sx,GY-140,14,true);dropFlakes(P.x,GY-140,6,true);
 cpt(L,B.x2-40);L.cp[L.cp.length-1].on=1;SV.cp=L.cp.length-1;P.hp=ST.maxHp;paintHearts();
 openDlg("c"+(ch+1)+"_end",()=>{if(ch===2)finishGame();else{GA.play("gch"+(ch+1));toast(tr("h").move)}});boss=null}
function fan(b,n){const a0=Math.atan2(P.y+18-b.y,P.x+10-b.x);for(let i=0;i<n;i++){const a=a0+(i-(n-1)/2)*.3;shots.push({x:b.x,y:b.y,vx:Math.cos(a)*195,vy:Math.sin(a)*195,r:7,own:0,k:1,life:3.5,dmg:1,g:0})}}
function bossUpdate(dt){
 if(!boss){if(L.boss&&L.boss.dead&&L.end&&ch<2&&P.x>L.end&&state==="play")finishChapter();return}
 const b=boss;b.fl-=dt;
 if(b.dead){bossDeadT-=dt;if(bossDeadT<=0)endBoss();return}
 b.t-=dt;const en=b.hp<b.max*.5,dx=P.x+10-b.x;
 if(b.k===1){b.face=sgn(dx);
  if(b.st===0){const tx=clamp(P.x+(b.x<P.x?-230:230),arena.x1+70,arena.x2-70);b.x+=(tx-b.x)*Math.min(1,dt*1.5);b.y+=((GY-78+Math.sin(time*2)*10)-b.y)*Math.min(1,dt*4);
   if(b.t<=0){const r=R();if(r<.45){b.st=1;b.t=.7}else if(r<.8){b.st=2;b.t=.85}else{b.st=5;b.t=.8}}}
  else if(b.st===1){if(b.t<=0){fan(b,en?5:3);GA.sfx("gshard");b.st=0;b.t=en?1.1:1.8}}
  else if(b.st===2){b.y+=((GY-60)-b.y)*Math.min(1,dt*5);if(b.t<=0){b.st=3;b.vx=sgn(P.x-b.x)*(en?430:360);GA.sfx("groar")}}
  else if(b.st===3){b.y+=((GY-34)-b.y)*Math.min(1,dt*10);b.x+=b.vx*dt;if(b.x<arena.x1+45||b.x>arena.x2-45){b.x=clamp(b.x,arena.x1+45,arena.x2-45);b.st=4;b.t=1.6;GA.sfx("gboom");shake=.3;burst(b.x,GY,14,"#e8f4ff",180)}}
  else if(b.st===4){b.y+=((GY-34)-b.y)*Math.min(1,dt*6);if(b.t<=0){b.st=0;b.t=1.2}}
  else if(b.st===5){if(b.t<=0){let n=0;for(const f of foes)if(f.amb===b&&!f.dead)n++;if(n<2){for(let i=0;i<2;i++){const f=mkFoe(["wisp",b.x+(i?-90:90),GY-120,arena.x1+40,arena.x2-40]);f.amb=b;foes.push(f)}}GA.sfx("gslam");b.st=0;b.t=2}}
  if(b.st!==4&&P.inv<=0&&Math.abs(dx)<34&&Math.abs(P.y+20-b.y)<46)hurt(1,sgn(dx))}
 else if(b.k===2){
  if(b.st===0){if(b.t<=0){const r=R();if(r<.36){b.st=1;b.t=.95;const px=P.x+10;b.roots=[{x:px,a:0},{x:clamp(px-95,arena.x1+30,arena.x2-30),a:0},{x:clamp(px+95,arena.x1+30,arena.x2-30),a:0}];GA.sfx("gcrack")}else if(r<.7){b.st=2;b.t=.95;GA.sfx("ggrowl")}else{b.st=4;b.t=.85;GA.sfx("ggrowl")}}}
  else if(b.st===1){if(b.t<=0&&!b.roots[0].a){for(const r of b.roots)r.a=.6;GA.sfx("gslam");shake=.2}
   if(b.roots[0].a>0){for(const r of b.roots){r.a-=dt;if(P.inv<=0&&Math.abs(P.x+10-r.x)<24&&P.y+P.h>GY-95)hurt(1,sgn(P.x-r.x))}if(b.roots[0].a<=0){b.roots=[];b.st=0;b.t=1.1}}}
  else if(b.st===2){if(b.t<=0){shots.push({x:b.x-30,y:GY-10,vx:-270,vy:0,r:10,own:0,k:2,life:2.6,dmg:1,g:0});shots.push({x:b.x-30,y:GY-10,vx:-200,vy:0,r:10,own:0,k:2,life:2.6,dmg:1,g:0});GA.sfx("gslam");shake=.35;b.st=3;b.t=3}}
  else if(b.st===3){if(b.t<=0){b.st=0;b.t=1}}
  else if(b.st===4){if(b.t<=0){for(let i=0;i<3;i++)shots.push({x:b.x-20,y:GY-175,vx:(P.x-b.x)*(.5+i*.25)*.62,vy:-430,g:820,r:8,own:0,k:3,life:3,dmg:1});GA.sfx("gshard");b.st=0;b.t=1.5}}
  if(P.inv<=0&&Math.abs(dx)<56&&P.y+P.h>GY-200)hurt(1,sgn(dx))}
 else{
  if(b.st===0){b.hy=GY+60;if(b.t<=0){let hi=Math.floor(R()*3);if(R()<.6){let bd=1e9;for(let i=0;i<3;i++){const d=Math.abs(b.holes[i]-P.x);if(d<bd){bd=d;hi=i}}}b.hi=hi;b.hx=b.holes[hi];b.st=1;b.t=en?.75:1.05;GA.sfx("gcrack")}}
  else if(b.st===1){if(b.t<=0){b.st=2;b.t=en?2.8:3.6;b.oc=.8;b.lt=0;b.hy=GY+30;GA.sfx("gboom");shake=.4;burst(b.hx,GY,22,"#cfeeff",260,260,3,.8);GA.sfx("groar");if(P.inv<=0&&Math.abs(P.x+10-b.hx)<50&&P.y+P.h>GY-14){hurt(1,sgn(P.x-b.hx));P.vy=-420}}}
  else if(b.st===2){b.oc-=dt;let ty=GY-120+Math.sin(time*2.4)*10;
   if(b.t<1.5&&b.t>.85){ty=GY-62;b.hx+=clamp(P.x-b.hx,-1,1)*(en?330:270)*dt;b.hx=clamp(b.hx,arena.x1+30,arena.x2-30)}
   b.hy+=(ty-b.hy)*Math.min(1,dt*6);
   if(b.oc<=0&&b.t>1.6){shots.push({x:b.hx,y:b.hy,vx:sgn(P.x-b.hx)*185,vy:-30,r:8,own:0,k:1,life:3,dmg:1,g:0});if(en)shots.push({x:b.hx,y:b.hy,vx:sgn(P.x-b.hx)*130,vy:-140,r:8,own:0,k:1,life:3,dmg:1,g:200});GA.sfx("gbolt");b.oc=en?.95:1.35}
   if(P.inv<=0&&Math.abs(P.x+10-b.hx)<32&&Math.abs(P.y+20-b.hy)<46)hurt(1,sgn(P.x-b.hx));
   if(b.t<=0){b.st=3;b.t=.5}}
  else if(b.st===3){b.hy+=(GY+70-b.hy)*Math.min(1,dt*8);if(b.t<=0){b.st=0;b.t=en?.7:1.2;burst(b.hx,GY,10,"#cfeeff",150);GA.sfx("gsplash")}}}}

/* ---------- finish ---------- */
function finishChapter(){if(state!=="play")return;state="end";GA.stop();GA.sfx("gwin");SV.u=Math.max(SV.u,Math.min(3,ch+2));SV.ch=ch+1;SV.cp=-1;save();setTimeout(()=>openPanel("done"),500)}
function finishGame(){state="end";SV.ch=0;SV.cp=-1;SV.fin=1;save();GA.stop();GA.sfx("gwin");setTimeout(()=>{openPanel("tbc");setTimeout(()=>GA.play("gmenu"),1500)},700)}

/* ---------- main update ---------- */
function updCam(dt){
 let tx=P.x+10+P.face*55-Wl*.42,ty=P.y+20-Hl*.6;
 if(arena){const aw=arena.x2-arena.x1;if(Wl>=aw)tx=(arena.x1+arena.x2)/2-Wl/2;else tx=clamp(tx,arena.x1-20,arena.x2-Wl+20)}
 tx=clamp(tx,-40,Math.max(-40,L.W-Wl+40));ty=clamp(ty,-300,650);
 const k=1-Math.exp(-dt*5.2);cam.x+=(tx-cam.x)*k;cam.y+=(ty-cam.y)*(1-Math.exp(-dt*4.2))}
function update(dt){
 time+=dt;
 if(state==="play"){updPuzzles(dt);updP(dt);updFoes(dt);bossUpdate(dt);updShots(dt)}
 else if(state==="dialog"){for(const p of L.pl)if(p.t===2){p.x=p.hx+Math.sin(time*6.283/p.per+p.ph)*(p.rx||0);p.dx=0;p.dy=0}typeStep(dt)}
 else if(state==="dead"){P.vy=Math.min(P.vy+1500*dt,900);moveY(P,P.vy*dt)}
 else if(state==="end"&&boss&&boss.dead){bossUpdate(dt)}
 if(L.theme===2&&P.x>2800&&state==="play"){lightT-=dt;if(lightT<=0){lightT=6+R()*9;flash=1;thT=.4+R()*.9;boltPts=[];let bx=R()*Wl*.8+Wl*.1;for(let i=0;i<9;i++){boltPts.push(bx,i*36);bx+=(R()-.5)*36}}}
 if(thT>0){thT-=dt;if(thT<=0)GA.sfx("gthunder")}flash=Math.max(0,flash-dt*3.2);
 updFlakes(dt);updParts(dt);updDmgs(dt);updCam(dt);
 shake=Math.max(0,shake-dt);hurtFlash=Math.max(0,hurtFlash-dt);
 if(toastT>0){toastT-=dt;if(toastT<=0)$("grntoast").className="grntoast"}
 saveT-=dt;if(saveT<=0&&saveT>-5){saveT=-10;save()}}

/* ---------- sprite cache ---------- */
const SC=new Map();
function spr(key,w,h,fn,ol){let c=SC.get(key);if(!c){c=document.createElement("canvas");c.width=Math.max(2,Math.ceil(w*KS));c.height=Math.max(2,Math.ceil(h*KS));const g=c.getContext("2d");g.scale(KS,KS);fn(g,w,h,key);if(ol)outline(c,ol);SC.set(key,c)}return c}
function outline(c,col){const t=document.createElement("canvas");t.width=c.width;t.height=c.height;const g=t.getContext("2d"),d=Math.max(1,Math.round(KS*1.1));
 for(const o of[[-d,0],[d,0],[0,-d],[0,d],[-d,-d],[d,d],[-d,d],[d,-d]])g.drawImage(c,o[0],o[1]);
 g.globalCompositeOperation="source-in";g.fillStyle=col;g.fillRect(0,0,t.width,t.height);
 const g2=c.getContext("2d");g2.save();g2.globalCompositeOperation="destination-over";g2.drawImage(t,0,0);g2.restore()}
const poly=(g,pts,fill)=>{g.beginPath();g.moveTo(pts[0],pts[1]);for(let i=2;i<pts.length;i+=2)g.lineTo(pts[i],pts[i+1]);g.closePath();if(fill)g.fillStyle=fill;g.fill()};
const ell=(g,x,y,rx,ry,fill)=>{g.beginPath();g.ellipse(x,y,rx,ry,0,0,TAU);g.fillStyle=fill;g.fill()};
const rr=(g,x,y,w,h,r,fill)=>{g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath();g.fillStyle=fill;g.fill()};
function glow(g,x,y,r,c1,c2){const q=g.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,c1);q.addColorStop(1,c2||"rgba(255,255,255,0)");g.fillStyle=q;g.fillRect(x-r,y-r,r*2,r*2)}
function flakeShape(g,x,y,r,col,lw){g.strokeStyle=col;g.lineWidth=lw;g.lineCap="round";g.beginPath();for(let i=0;i<3;i++){const a=i*Math.PI/3,c=Math.cos(a),s=Math.sin(a);g.moveTo(x-c*r,y-s*r);g.lineTo(x+c*r,y+s*r);for(const k of[-1,1]){const bx=x+c*r*.6*k,by=y+s*r*.6*k;for(const d of[-1,1]){const b=a+d*.9;g.moveTo(bx,by);g.lineTo(bx+Math.cos(b)*r*.3*k,by+Math.sin(b)*r*.3*k)}}}g.stroke()}
const DS={mush:[46,34],stones:[120,72],tower:[92,190],arch:[180,150],rib:[160,112],serac:[120,140],fall:[150,220],rock:[84,46],log:[112,30],house:[124,104],ruin:[112,94],bighouse:[240,156],well:[46,54],pine:[74,196],dpine:[70,160],boat:[150,60],fence:[66,30],lamp:[22,78],sign:[38,48],crys:[36,56],stal:[30,50],col:[28,170],torch:[20,56],grave:[34,46],banner:[34,96],statue:[46,120],throne:[96,120]};
const SP={
house(g,w,h,k){const v=+k.slice(-1),wall=["#1a2240","#20264a","#162640"][v];rr(g,9,h*.42,w-18,h*.58,2,wall);g.fillStyle="rgba(140,180,235,.2)";g.fillRect(w-13,h*.44,4,h*.56);g.fillStyle="rgba(0,0,0,.4)";g.fillRect(9,h*.42,w-18,7);
 poly(g,[0,h*.47,w/2,3,w,h*.47],"#0a0f22");poly(g,[w/2,3,w,h*.47,w-5,h*.47,w/2,12],"rgba(140,180,235,.3)");
 poly(g,[7,h*.45,w/2,13,w-7,h*.45,w-16,h*.4,w/2,20,16,h*.4],"#8da9cf");rr(g,w*.62,0,12,26,1,"#0c1226");rr(g,w*.62-2,-2,16,6,2,"#8da9cf");
 rr(g,w*.4,h*.62,w*.2,h*.38,2,"#060912");glow(g,w*.23,h*.65,34,"rgba(255,185,90,.55)");rr(g,w*.14,h*.55,w*.18,h*.2,2,"#ffd486");g.fillStyle="#2a1a10";g.fillRect(w*.23-1,h*.55,2,h*.2);g.fillRect(w*.14,h*.65-1,w*.18,2);
 rr(g,w*.7,h*.55,w*.16,h*.2,2,v===1?"#0a0e1c":"#ffd486");rr(g,4,h-6,w-8,6,2,"#8da9cf")},
ruin(g,w,h,k){const v=+k.slice(-1),wall=["#171e38","#1b1f38","#141f33"][v];rr(g,9,h*.45,w-18,h*.55,2,wall);g.fillStyle="rgba(140,180,235,.18)";g.fillRect(w-13,h*.47,4,h*.53);
 poly(g,[0,h*.5,w*.34,h*.12,w*.5,h*.3,w*.66,h*.14,w,h*.5],"#080c1c");poly(g,[8,h*.48,w*.34,h*.2,w*.5,h*.34,w*.66,h*.22,w-8,h*.48,w*.5,h*.44],"#7f9bc2");
 g.fillStyle="#04060d";g.fillRect(w*.42,h*.6,w*.16,h*.4);ell(g,w*.2,h*.66,7,9,"#03050b");g.strokeStyle="#0a0f1e";g.lineWidth=3;g.beginPath();g.moveTo(w*.77,h*.3);g.lineTo(w*.78,h*.7);g.moveTo(w*.78,h*.32);g.lineTo(w*.9,h*.46);g.stroke();rr(g,4,h-6,w-8,6,2,"#7f9bc2")},
bighouse(g,w,h){rr(g,10,h*.35,w-20,h*.65,3,"#1a1e36");g.fillStyle="rgba(140,180,235,.2)";g.fillRect(w-24,h*.37,5,h*.63);g.fillStyle="rgba(0,0,0,.4)";g.fillRect(10,h*.35,w-20,8);
 poly(g,[0,h*.4,w*.5,2,w,h*.4],"#090c1c");poly(g,[10,h*.38,w*.5,14,w-10,h*.38,w-30,h*.3,w*.5,26,30,h*.3],"#8aa6cc");
 for(let i=0;i<4;i++){const x=24+i*(w-60)/3;rr(g,x,h*.48,26,32,3,"#05070f");if(i%2===0)glow(g,x+13,h*.48+16,30,"rgba(120,255,200,.45)")}
 rr(g,w*.5-20,h*.6,40,h*.4,4,"#05060c");glow(g,w*.5,h*.8,54,"rgba(110,255,190,.5)");rr(g,w*.5-12,h*.66,24,h*.34,3,"#bfffe1");g.fillStyle="#0f3a2c";g.fillRect(w*.5-1,h*.66,2,h*.34);
 rr(g,w*.5-30,h*.32,60,14,3,"#12162a");rr(g,2,h-7,w-4,7,2,"#8aa6cc")},
well(g,w,h){rr(g,6,h*.55,w-12,h*.45,4,"#252d48");g.fillStyle="#323b5a";for(let i=0;i<3;i++)g.fillRect(8+i*11,h*.6,9,6);ell(g,w/2,h*.56,w/2-6,6,"#0d1a30");ell(g,w/2,h*.56,w/2-10,4,"#5a8ab0");
 g.fillStyle="#0e1224";g.fillRect(8,h*.12,4,h*.45);g.fillRect(w-12,h*.12,4,h*.45);poly(g,[2,h*.16,w/2,0,w-2,h*.16],"#0a0e1e");poly(g,[4,h*.14,w/2,3,w-4,h*.14,w/2,h*.1],"#8da9cf")},
pine(g,w,h,k){const v=+k.slice(-1),T=L?L.theme:0,dk=[["#0a1530","#0c1b3a","#0b1a32"],["#052428","#073238","#042a2e"],["#0a1e38","#0d2646","#0a2240"]][T][v];g.fillStyle="#0a0e18";g.fillRect(w/2-4,h-26,8,26);
 for(let i=0;i<5;i++){const y=h-26-i*(h-50)/5,ww=w*(1-i*.16),th=(h-40)/4.2;poly(g,[w/2-ww/2,y,w/2,y-th,w/2+ww/2,y],dk);poly(g,[w/2,y-th,w/2+ww/2,y,w/2+ww*.2,y],"rgba(120,170,220,.2)");poly(g,[w/2-ww*.3,y-th*.4,w/2,y-th,w/2+ww*.3,y-th*.4,w/2+ww*.16,y-th*.5,w/2,y-th*.72,w/2-ww*.16,y-th*.5],"rgba(150,190,225,.78)")}},
dpine(g,w,h){g.strokeStyle="#080c18";g.lineCap="round";g.lineWidth=7;g.beginPath();g.moveTo(w/2,h);g.lineTo(w/2,h*.2);g.stroke();g.lineWidth=3.5;g.beginPath();for(let i=0;i<5;i++){const y=h*(.3+i*.14),d=i%2?1:-1,L2=w*(.42-i*.04);g.moveTo(w/2,y);g.lineTo(w/2+d*L2,y-14);g.moveTo(w/2+d*L2*.6,y-8);g.lineTo(w/2+d*L2*.8,y-24)}g.stroke();g.strokeStyle="rgba(150,190,230,.55)";g.lineWidth=1.6;g.beginPath();g.moveTo(w/2+2,h*.2);g.lineTo(w/2+2,h*.8);g.stroke()},
boat(g,w,h){poly(g,[4,h*.4,w-4,h*.4,w-26,h-4,26,h-4],"#1a1424");g.fillStyle="#2b2034";g.fillRect(10,h*.4,w-20,6);poly(g,[6,h*.38,w-6,h*.38,w-14,h*.32,14,h*.32],"#9fc0dc");g.fillStyle="#3a6a90";g.fillRect(34,h-14,w-68,8);g.fillStyle="#0c0a14";g.fillRect(w*.48,2,5,h*.4);poly(g,[w*.48+5,4,w*.48+34,h*.3,w*.48+5,h*.3],"#4a5a78")},
fence(g,w,h){g.fillStyle="#12172a";for(let i=0;i<4;i++){g.fillRect(4+i*18,4,5,h-4);poly(g,[4+i*18,4,6.5+i*18,0,9+i*18,4],"#12172a")}g.fillRect(0,10,w,4);g.fillRect(0,20,w,4);g.fillStyle="#7f9bc2";g.fillRect(0,8,w,3);for(let i=0;i<4;i++)g.fillRect(3+i*18,2,7,3)},
lamp(g,w,h){g.fillStyle="#0e1222";g.fillRect(w/2-2,16,4,h-16);glow(g,w/2,12,44,"rgba(255,200,110,.6)");rr(g,w/2-8,4,16,16,3,"#fff0b8");g.fillStyle="#0a0e1c";g.fillRect(w/2-9,2,18,4);g.fillRect(w/2-9,19,18,3)},
sign(g,w,h){g.fillStyle="#12172a";g.fillRect(w/2-2,10,4,h-10);poly(g,[2,6,w-12,6,w-2,15,w-12,24,2,24],"#3a2c3c");g.fillStyle="#9fc0dc";g.fillRect(8,13,w-26,3);poly(g,[w-18,10,w-8,15,w-18,20],"#9fc0dc");g.fillStyle="#7f9bc2";g.fillRect(2,3,w-14,4)},
mush(g,w,h){for(const q of[[w*.28,1,"#38e8d8"],[w*.62,.8,"#c070ff"],[w*.84,.6,"#58f0a0"]]){const x=q[0],s=q[1];g.fillStyle="#cfe4ee";g.fillRect(x-1.6*s,h-14*s,3.2*s,14*s);glow(g,x,h-14*s,17*s,"rgba(120,255,230,.55)","rgba(80,255,200,0)");g.fillStyle=q[2];g.beginPath();g.ellipse(x,h-14*s,8*s,5.5*s,0,Math.PI,TAU);g.fill();g.strokeStyle="#05080f";g.lineWidth=.8;g.stroke();g.fillStyle="rgba(255,255,255,.7)";g.fillRect(x-3*s,h-17.5*s,1.8*s,1.8*s);g.fillRect(x+2*s,h-16*s,1.5*s,1.5*s)}},
stones(g,w,h){for(const q of[[w*.2,.7,26],[w*.5,1,32],[w*.8,.62,24]]){const x=q[0],hh=h*q[1],ww=q[2];poly(g,[x-ww/2,h,x-ww*.4,h-hh,x-ww*.1,h-hh-5,x+ww*.35,h-hh+2,x+ww/2,h],"#161d34");poly(g,[x+ww*.1,h-hh+1,x+ww*.35,h-hh+2,x+ww/2,h,x+ww*.2,h],"rgba(130,170,225,.25)");g.strokeStyle="rgba(120,230,255,.9)";g.lineWidth=1.6;g.lineCap="round";g.beginPath();g.moveTo(x,h-hh*.25);g.lineTo(x,h-hh*.7);g.moveTo(x-5,h-hh*.6);g.lineTo(x+5,h-hh*.5);g.stroke();glow(g,x,h-hh*.5,24,"rgba(110,230,255,.3)","rgba(90,200,255,0)");poly(g,[x-ww*.38,h-hh+1,x-ww*.1,h-hh-4,x+ww*.3,h-hh+3,x,h-hh+5],"#8da9cf")}},
tower(g,w,h){poly(g,[w*.12,h,w*.16,h*.22,w*.3,h*.2,w*.36,h*.1,w*.5,h*.18,w*.62,h*.04,w*.8,h*.2,w*.88,h],"#141a30");poly(g,[w*.62,h*.04,w*.8,h*.2,w*.88,h,w*.74,h],"rgba(130,170,225,.22)");g.fillStyle="#060912";g.fillRect(w*.3,h*.35,w*.12,h*.12);g.fillRect(w*.56,h*.55,w*.1,h*.1);rr(g,w*.4,h*.74,w*.2,h*.26,3,"#05070e");glow(g,w*.36,h*.41,24,"rgba(255,190,100,.5)");g.fillStyle="#ffd486";g.fillRect(w*.33,h*.38,w*.06,h*.06);poly(g,[w*.14,h*.24,w*.32,h*.2,w*.36,h*.12,w*.2,h*.16],"#8da9cf");g.fillStyle="#8da9cf";g.fillRect(w*.1,h-6,w*.8,6)},
arch(g,w,h){g.lineCap="butt";g.strokeStyle="#0d1224";g.lineWidth=20;g.beginPath();g.moveTo(16,h);g.lineTo(16,h*.5);g.arc(w/2,h*.5,w/2-16,Math.PI,0);g.lineTo(w-16,h);g.stroke();g.strokeStyle="rgba(130,170,225,.3)";g.lineWidth=2;g.beginPath();g.moveTo(w-24,h);g.lineTo(w-24,h*.5);g.arc(w/2,h*.5,w/2-24,0,-Math.PI,true);g.stroke();g.fillStyle="#8da9cf";g.beginPath();g.ellipse(w/2,6,26,6,0,0,TAU);g.fill();g.fillRect(4,h-6,24,6);g.fillRect(w-28,h-6,24,6)},
rib(g,w,h){g.lineCap="round";for(let i=0;i<5;i++){const x=14+i*(w-28)/4,hh=h*(.55+.45*Math.sin((i+.5)/5*Math.PI)),dx=(i-2)*10;g.strokeStyle="#05080f";g.lineWidth=7;g.beginPath();g.moveTo(x,h);g.quadraticCurveTo(x+dx-18,h-hh*.9,x+dx+12,h-hh);g.stroke();g.strokeStyle="#aebbd2";g.lineWidth=4;g.stroke();g.strokeStyle="rgba(255,255,255,.5)";g.lineWidth=1;g.stroke()}g.fillStyle="#8da9cf";g.fillRect(0,h-5,w,5)},
serac(g,w,h){glow(g,w/2,h*.55,64,"rgba(110,200,255,.28)","rgba(80,170,255,0)");for(const q of[[w*.28,.62,.26],[w*.55,1,.3],[w*.8,.5,.22]]){const x=q[0],hh=h*q[1],ww=w*q[2];poly(g,[x-ww/2,h,x-ww*.3,h-hh*.7,x-ww*.05,h-hh,x+ww*.3,h-hh*.5,x+ww/2,h],"#2a7ab0");poly(g,[x-ww*.05,h-hh,x+ww*.3,h-hh*.5,x+ww/2,h,x+ww*.1,h],"rgba(190,236,255,.5)");poly(g,[x-ww*.3,h-hh*.7,x-ww*.05,h-hh,x-ww*.1,h-hh*.4],"rgba(255,255,255,.55)")}g.strokeStyle="#05101e";g.lineWidth=1;g.strokeRect(0,0,0,0)},
fall(g,w,h){poly(g,[0,h,6,h*.28,w*.3,h*.16,w*.7,h*.2,w-8,h*.3,w,h],"#0e1528");g.fillStyle="rgba(130,170,225,.2)";g.fillRect(w-18,h*.3,6,h*.7);for(let i=0;i<6;i++){const x=w*.2+i*w*.12,len=h*(.5+((i*37)%5)/10);const q=g.createLinearGradient(0,h*.3,0,h*.3+len);q.addColorStop(0,"rgba(210,245,255,.95)");q.addColorStop(1,"rgba(120,200,255,.35)");g.fillStyle=q;g.beginPath();g.moveTo(x-6,h*.26);g.lineTo(x+6,h*.26);g.lineTo(x+4,h*.3+len);g.lineTo(x,h*.3+len+10);g.lineTo(x-4,h*.3+len);g.closePath();g.fill()}glow(g,w/2,h*.65,70,"rgba(130,210,255,.25)","rgba(100,190,255,0)");g.fillStyle="#8da9cf";g.fillRect(4,h*.15,w-8,6)},
rock(g,w,h){ell(g,w*.35,h*.7,w*.3,h*.36,"#141b30");ell(g,w*.68,h*.78,w*.26,h*.28,"#101628");g.fillStyle="rgba(130,170,225,.25)";g.beginPath();g.ellipse(w*.45,h*.5,w*.1,h*.12,.4,0,TAU);g.fill();g.fillStyle="#8da9cf";g.beginPath();g.ellipse(w*.35,h*.38,w*.24,h*.12,0,Math.PI,TAU);g.fill();g.beginPath();g.ellipse(w*.68,h*.55,w*.2,h*.1,0,Math.PI,TAU);g.fill()},
log(g,w,h){rr(g,2,h*.35,w-8,h*.55,h*.25,"#1c1520");g.fillStyle="#2e2230";g.beginPath();g.ellipse(w-6,h*.62,h*.28,h*.3,0,0,TAU);g.fill();g.strokeStyle="#6a5568";g.lineWidth=1;g.beginPath();g.ellipse(w-6,h*.62,h*.16,h*.18,0,0,TAU);g.stroke();g.fillStyle="#8da9cf";g.fillRect(8,h*.28,w-26,h*.12);g.fillRect(w*.45,h*.2,w*.22,h*.12)},
crys(g,w,h){glow(g,w/2,h*.6,34,"rgba(90,220,255,.35)");poly(g,[w*.1,h,w*.28,h*.3,w*.45,h],"#59d6ff");poly(g,[w*.35,h,w*.55,h*.05,w*.75,h],"#8be8ff");poly(g,[w*.65,h,w*.8,h*.4,w*.95,h],"#3fb7e6");poly(g,[w*.55,h*.05,w*.62,h*.4,w*.5,h],"rgba(255,255,255,.4)")},
stal(g,w,h){poly(g,[0,0,w,0,w*.55,h],"#6d9fc4");poly(g,[w*.2,0,w*.6,0,w*.45,h*.7],"#a9d5ef")},
cp0(g,w,h){g.fillStyle="#3a3a4a";g.fillRect(w/2-2,14,4,h-14);rr(g,w/2-9,2,18,16,3,"#7f93b3");g.fillStyle="#2c2c3c";g.fillRect(w/2-10,0,20,4);ell(g,w/2,h-2,10,3,"#cfe0f5")},
cp1(g,w,h){g.fillStyle="#3a3a4a";g.fillRect(w/2-2,14,4,h-14);glow(g,w/2,10,42,"rgba(255,206,110,.55)");rr(g,w/2-9,2,18,16,3,"#ffe9a8");g.fillStyle="#2c2c3c";g.fillRect(w/2-10,0,20,4);ell(g,w/2,h-2,10,3,"#cfe0f5")},
brazier(g,w,h){poly(g,[w*.2,h*.45,w*.8,h*.45,w*.66,h*.7,w*.34,h*.7],"#4a4a5c");g.fillStyle="#3a3a4a";g.fillRect(w/2-3,h*.7,6,h*.22);g.fillRect(w*.28,h*.92,w*.44,h*.08);ell(g,w/2,h*.45,w*.3,4,"#2a2a36")},
chest0(g,w,h){rr(g,0,h*.3,w,h*.7,3,"#7a4e2d");rr(g,0,h*.1,w,h*.4,6,"#946038");g.fillStyle="#f0c24a";g.fillRect(0,h*.46,w,4);rr(g,w/2-4,h*.4,8,10,2,"#f0c24a");g.fillStyle="#f6faff";g.fillRect(2,h*.1,w-4,3)},
chest1(g,w,h){rr(g,0,h*.4,w,h*.6,3,"#7a4e2d");g.fillStyle="#f0c24a";g.fillRect(0,h*.5,w,3);poly(g,[1,h*.4,w-1,h*.4,w-3,0,3,0],"#946038");glow(g,w/2,h*.4,30,"rgba(255,226,120,.6)");ell(g,w/2,h*.42,w*.34,5,"#ffe98a")},
crate(g,w,h){rr(g,0,0,w,h,2,"#8a5e3a");g.strokeStyle="#4a2e18";g.lineWidth=3;g.strokeRect(2,2,w-4,h-4);g.beginPath();g.moveTo(3,3);g.lineTo(w-3,h-3);g.moveTo(w-3,3);g.lineTo(3,h-3);g.stroke();g.fillStyle="#f6faff";g.fillRect(0,0,w,4)},
door(g,w,h){glow(g,w/2,h*.55,92,"rgba(90,255,170,.45)");g.fillStyle="#2b3f3a";g.beginPath();g.moveTo(8,h);g.lineTo(8,h*.3);g.arc(w/2,h*.3,w/2-8,Math.PI,0);g.lineTo(w-8,h);g.closePath();g.fill();
 g.fillStyle="#58f0a8";g.beginPath();g.moveTo(16,h);g.lineTo(16,h*.32);g.arc(w/2,h*.32,w/2-16,Math.PI,0);g.lineTo(w-16,h);g.closePath();g.fill();
 g.strokeStyle="#0f5a3c";g.lineWidth=3;g.lineCap="round";g.beginPath();g.moveTo(w/2,h*.25);g.lineTo(w/2,h*.62);g.moveTo(w/2,h*.4);g.lineTo(w/2-12,h*.3);g.moveTo(w/2,h*.4);g.lineTo(w/2+12,h*.3);g.moveTo(w/2,h*.52);g.lineTo(w/2-10,h*.44);g.moveTo(w/2,h*.52);g.lineTo(w/2+10,h*.44);g.stroke()},
wolf0(g,w,h){wolfDraw(g,w,h,0)},wolf1(g,w,h){wolfDraw(g,w,h,1)},wolf2(g,w,h){wolfDraw(g,w,h,2)},
golem(g,w,h){ell(g,w/2,h-2,w*.42,4,"rgba(0,0,0,.45)");
 rr(g,w*.2,h*.78,w*.24,h*.22,3,"#17121d");rr(g,w*.56,h*.78,w*.24,h*.22,3,"#17121d");
 rr(g,w*.12,h*.3,w*.76,h*.55,9,"#241c2c");rr(g,w*.2,h*.38,w*.6,h*.42,6,"#30263a");
 g.strokeStyle="#ff5a1c";g.lineWidth=1.7;g.lineCap="round";g.beginPath();g.moveTo(w*.3,h*.42);g.lineTo(w*.4,h*.52);g.lineTo(w*.34,h*.62);g.lineTo(w*.46,h*.74);g.moveTo(w*.7,h*.44);g.lineTo(w*.6,h*.55);g.lineTo(w*.68,h*.66);g.moveTo(w*.5,h*.46);g.lineTo(w*.52,h*.6);g.stroke();
 glow(g,w*.5,h*.58,20,"rgba(255,90,30,.65)","rgba(255,50,0,0)");
 rr(g,-2,h*.26,w*.26,h*.22,7,"#17121d");rr(g,w*.76,h*.26,w*.26,h*.22,7,"#17121d");
 [[.02,.26],[.1,.24],[.78,.24],[.86,.26]].forEach(p=>poly(g,[w*p[0],h*p[1]+2,w*(p[0]+.04),h*(p[1]-.12),w*(p[0]+.08),h*p[1]+2],"#4a3a56"));
 rr(g,0,h*.44,w*.16,h*.4,5,"#201826");rr(g,w*.84,h*.44,w*.16,h*.4,5,"#201826");
 g.fillStyle="#ff5a1c";g.fillRect(w*.04,h*.7,w*.08,2);g.fillRect(w*.88,h*.7,w*.08,2);
 rr(g,w*.26,h*.04,w*.48,h*.3,8,"#2b2234");
 poly(g,[w*.28,h*.12,w*.1,h*-.02,w*.18,h*.2],"#d8cfc0");poly(g,[w*.72,h*.12,w*.9,h*-.02,w*.82,h*.2],"#d8cfc0");
 glow(g,w*.38,h*.2,13,"rgba(255,40,50,.9)","rgba(255,0,0,0)");glow(g,w*.62,h*.2,13,"rgba(255,40,50,.9)","rgba(255,0,0,0)");
 g.fillStyle="#ff3a3a";poly(g,[w*.31,h*.17,w*.45,h*.2,w*.31,h*.23]);poly(g,[w*.69,h*.17,w*.55,h*.2,w*.69,h*.23]);
 g.fillStyle="#0a0710";g.fillRect(w*.34,h*.27,w*.32,h*.045);g.fillStyle="#e8e0d0";for(let i=0;i<5;i++)poly(g,[w*(.35+i*.06),h*.27,w*(.38+i*.06),h*.31,w*(.41+i*.06),h*.27])},
wisp(g,w,h){glow(g,w/2,h/2,w*.62,"rgba(220,30,90,.7)","rgba(110,10,120,0)");
 g.fillStyle="#26102e";g.beginPath();g.moveTo(w*.5,h*.0);g.quadraticCurveTo(w*.92,h*.34,w*.8,h*.6);g.quadraticCurveTo(w*.84,h*.8,w*.68,h*.92);g.quadraticCurveTo(w*.62,h*.84,w*.56,h*1);g.quadraticCurveTo(w*.5,h*.88,w*.42,h*.98);g.quadraticCurveTo(w*.34,h*.84,w*.24,h*.9);g.quadraticCurveTo(w*.18,h*.76,w*.2,h*.6);g.quadraticCurveTo(w*.06,h*.34,w*.5,h*0);g.fill();
 g.fillStyle="rgba(190,30,100,.5)";g.beginPath();g.ellipse(w*.5,h*.42,w*.3,h*.34,0,0,TAU);g.fill();
 ell(g,w*.5,h*.42,w*.21,h*.23,"#d9d0d8");poly(g,[w*.4,h*.6,w*.6,h*.6,w*.56,h*.72,w*.44,h*.72],"#cfc6ce");
 ell(g,w*.41,h*.4,w*.065,h*.085,"#0a0610");ell(g,w*.59,h*.4,w*.065,h*.085,"#0a0610");
 glow(g,w*.41,h*.4,7,"rgba(255,30,60,1)","rgba(255,0,40,0)");glow(g,w*.59,h*.4,7,"rgba(255,30,60,1)","rgba(255,0,40,0)");
 g.fillStyle="#ff4a5a";g.fillRect(w*.395,h*.395,w*.03,h*.03);g.fillRect(w*.575,h*.395,w*.03,h*.03);
 poly(g,[w*.47,h*.5,w*.53,h*.5,w*.5,h*.56],"#0a0610");
 g.strokeStyle="#0a0610";g.lineWidth=.9;g.beginPath();for(let i=0;i<4;i++){g.moveTo(w*(.43+i*.047),h*.62);g.lineTo(w*(.43+i*.047),h*.7)}g.stroke()},
npc(g,w,h){ell(g,w/2,h-2,w*.4,3,"rgba(0,0,0,.2)");poly(g,[w*.12,h,w*.3,h*.3,w*.7,h*.3,w*.88,h],"#4a3f5e");poly(g,[w*.3,h*.3,w*.5,h*.06,w*.7,h*.3],"#3b3150");ell(g,w*.56,h*.22,5,6,"#1a1424");rr(g,w*.15,h*.5,w*.7,5,2,"#7a6a2a");
 g.fillStyle="#3a3a4a";g.fillRect(w*.84,h*.52,2,h*.2);rr(g,w*.78,h*.7,14,14,3,"#fff0b8");glow(g,w*.85,h*.76,34,"rgba(255,226,140,.6)")},
fsm(g,w,h){flakeShape(g,w/2,h/2,w*.42,"#ffffff",1.3)},
fbg(g,w,h){flakeShape(g,w/2,h/2,w*.4,"#fff7d6",2)},
fsmg(g,w,h){glow(g,w/2,h/2,w*.6,"rgba(160,255,230,.55)","rgba(120,255,220,0)");flakeShape(g,w/2,h/2,w*.34,"#eafffb",1.3)},
fbgg(g,w,h){glow(g,w/2,h/2,w*.62,"rgba(150,255,210,.6)","rgba(120,255,200,0)");flakeShape(g,w/2,h/2,w*.36,"#f4fff0",2)},
spark(g,w,h){glow(g,w/2,h/2,w/2,"rgba(255,236,160,1)","rgba(255,170,60,0)");ell(g,w/2,h/2,w*.14,w*.14,"#fff")},
flame(g,w,h){glow(g,w/2,h*.5,w*.5,"rgba(255,170,60,.85)","rgba(255,120,30,0)")}};
for(let c=0;c<4;c++){const col=["#ff7a9a","#7ab8ff","#ffd45a","#8cffb0"][c];
 SP["rune"+c+"0"]=(g,w,h)=>{rr(g,2,6,w-4,h-6,5,"#58637a");rr(g,5,9,w-10,h-14,3,"#6e7b94");g.strokeStyle="#3a4358";g.lineWidth=2;g.beginPath();g.moveTo(w/2,18);g.lineTo(w/2,36);g.moveTo(w/2-6,24);g.lineTo(w/2+6,24);g.stroke();g.fillStyle="#f6faff";g.fillRect(2,4,w-4,4)};
 SP["rune"+c+"1"]=(g,w,h)=>{glow(g,w/2,h*.5,46,col.replace("#","#")+"66");rr(g,2,6,w-4,h-6,5,"#58637a");rr(g,5,9,w-10,h-14,3,"#7a889f");g.strokeStyle=col;g.lineWidth=3;g.lineCap="round";g.beginPath();g.moveTo(w/2,18);g.lineTo(w/2,36);g.moveTo(w/2-6,24);g.lineTo(w/2+6,24);g.stroke();g.fillStyle="#f6faff";g.fillRect(2,4,w-4,4)}}
function wolfDraw(g,w,h,f){const gc="#1d1824",dk="#0a0810";ell(g,w/2,h-2,w*.38,3,"rgba(0,0,0,.4)");
 g.fillStyle=dk;const o=f===1?4:f===2?-3:0;[w*.2,w*.32].forEach(x=>g.fillRect(x+o,h*.62,5,h*.38));[w*.62,w*.74].forEach(x=>g.fillRect(x-o,h*.62,5,h*.38));
 g.fillStyle="#d9d0c4";[w*.2,w*.32,w*.62,w*.74].forEach((x,i)=>{const oo=i<2?o:-o;poly(g,[x+oo,h*.97,x+oo+2.5,h,x+oo+5,h*.97])});
 ell(g,w*.45,h*.5,w*.34,h*.26,gc);ell(g,w*.45,h*.4,w*.3,h*.16,dk);
 for(let i=0;i<5;i++){const x=w*(.2+i*.1);poly(g,[x,h*.36,x+2.6,h*.1+(i%2)*2,x+5.4,h*.34],"#cfc4b6")}
 poly(g,[w*.12,h*.44,0,h*.28+(f?3:0),w*.2,h*.5],gc);
 ell(g,w*.78,h*.36,w*.15,h*.19,gc);poly(g,[w*.86,h*.4,w*1,h*.52,w*.86,h*.6],"#100c16");
 g.fillStyle="#f4eee6";poly(g,[w*.9,h*.55,w*.925,h*(f===2?.8:.7),w*.95,h*.55]);poly(g,[w*.965,h*.53,w*.98,h*(f===2?.74:.66),w*.995,h*.52]);
 g.strokeStyle="#c0182e";g.lineWidth=1;g.beginPath();g.moveTo(w*.86,h*.58);g.lineTo(w*.99,h*.54);g.stroke();
 poly(g,[w*.7,h*.24,w*.74,h*0,w*.8,h*.22],dk);poly(g,[w*.8,h*.24,w*.86,h*.02,w*.88,h*.26],gc);
 g.strokeStyle="rgba(190,60,120,.7)";g.lineWidth=.9;g.beginPath();g.moveTo(w*.18,h*.46);g.quadraticCurveTo(w*.45,h*.2,w*.7,h*.3);g.stroke();
 g.strokeStyle="#7a1830";g.lineWidth=.9;g.beginPath();g.moveTo(w*.5,h*.45);g.lineTo(w*.56,h*.62);g.moveTo(w*.54,h*.44);g.lineTo(w*.6,h*.6);g.stroke();
 glow(g,w*.8,h*.34,9,"rgba(255,30,50,.95)","rgba(255,0,0,0)");g.fillStyle=f===2?"#ff2a2a":"#ff5a3a";g.beginPath();g.ellipse(w*.8,h*.34,2.4,1.2,-.45,0,TAU);g.fill();g.fillStyle="#fff";g.fillRect(w*.8,h*.33,1,.8)}

const SPD={wolf0:[46,28],wolf1:[46,28],wolf2:[46,28],golem:[52,62],wisp:[38,38],npc:[32,56],fsm:[14,14],fbg:[30,30],fsmg:[26,26],fbgg:[50,50],spark:[28,28],flame:[70,70],chest0:[36,28],chest1:[36,34],crate:[30,30],door:[74,116],brazier:[34,42],cp0:[24,60],cp1:[24,60]};
for(let c=0;c<4;c++){SPD["rune"+c+"0"]=[30,56];SPD["rune"+c+"1"]=[30,56]}
const GLC={warm:"255,190,100",cool:"130,210,255",green:"120,255,190",red:"255,100,100",white:"255,255,255",gold:"255,226,130",purple:"190,150,255",pink:"255,122,154",blue:"122,184,255",yel:"255,212,90"};
const GLS={};let lightImg=null;
function gls(k){let c=GLS[k];if(!c){c=document.createElement("canvas");c.width=c.height=96;const g=c.getContext("2d"),q=g.createRadialGradient(48,48,0,48,48,48);q.addColorStop(0,"rgba("+GLC[k]+",1)");q.addColorStop(.3,"rgba("+GLC[k]+",.4)");q.addColorStop(1,"rgba("+GLC[k]+",0)");g.fillStyle=q;g.fillRect(0,0,96,96);GLS[k]=c}return c}
function lightSpr(){if(!lightImg){lightImg=document.createElement("canvas");lightImg.width=lightImg.height=64;const g=lightImg.getContext("2d"),q=g.createRadialGradient(32,32,0,32,32,32);q.addColorStop(0,"rgba(255,255,255,1)");q.addColorStop(.4,"rgba(255,255,255,.75)");q.addColorStop(1,"rgba(255,255,255,0)");g.fillStyle=q;g.fillRect(0,0,64,64)}return lightImg}
const OLK={wolf0:1,wolf1:1,wolf2:1,golem:1,npc:1,chest0:1,chest1:1,crate:1};
function sp(k){const b=SP[k]?k:k.slice(0,-1),d=SPD[k]||DS[k]||DS[b]||SPD[b];return spr(k,d[0],d[1],SP[b],OLK[k]?"#04070f":0)}
SP.col=(g,w,h)=>{const q=g.createLinearGradient(0,0,w,0);q.addColorStop(0,"#9fb4d0");q.addColorStop(.5,"#e8f0fa");q.addColorStop(1,"#6a7e9c");g.fillStyle=q;g.fillRect(3,14,w-6,h-24);rr(g,0,0,w,14,3,"#c5d3e6");rr(g,0,h-12,w,12,3,"#b4c4da");g.strokeStyle="rgba(20,30,50,.5)";g.lineWidth=1;for(let i=1;i<4;i++){g.beginPath();g.moveTo(3+i*(w-6)/4,14);g.lineTo(3+i*(w-6)/4,h-12);g.stroke()}g.fillStyle="rgba(0,0,0,.35)";g.fillRect(w-9,14,6,h-24)};
SP.torch=(g,w,h)=>{g.fillStyle="#2a2430";g.fillRect(w/2-2,24,4,h-24);rr(g,w/2-7,20,14,6,2,"#4a3c46");glow(g,w/2,14,26,"rgba(255,150,60,.7)","rgba(255,100,20,0)");g.fillStyle="#ff8a2c";g.beginPath();g.moveTo(w/2-5,22);g.quadraticCurveTo(w/2-7,8,w/2,0);g.quadraticCurveTo(w/2+7,8,w/2+5,22);g.fill();g.fillStyle="#ffe08a";g.beginPath();g.moveTo(w/2-2.5,22);g.quadraticCurveTo(w/2-3,12,w/2,7);g.quadraticCurveTo(w/2+3,12,w/2+2.5,22);g.fill()};
SP.grave=(g,w,h)=>{g.fillStyle="#5a5a6c";g.beginPath();g.moveTo(3,h);g.lineTo(3,16);g.quadraticCurveTo(w/2,-6,w-3,16);g.lineTo(w-3,h);g.fill();g.fillStyle="#7a7a90";g.fillRect(w/2-1.5,12,3,16);g.fillRect(w/2-6,17,12,3);g.fillStyle="rgba(0,0,0,.3)";g.fillRect(w-9,16,6,h-16)};
SP.banner=(g,w,h)=>{g.fillStyle="#6a1a2a";g.fillRect(2,0,w-4,h-14);poly(g,[2,h-14,w/2,h,w-2,h-14],"#6a1a2a");g.strokeStyle="#d8a84a";g.lineWidth=1.6;g.strokeRect(5,4,w-10,h-24);g.fillStyle="#d8a84a";g.beginPath();g.moveTo(w/2,18);g.lineTo(w/2+7,34);g.lineTo(w/2,50);g.lineTo(w/2-7,34);g.closePath();g.fill()};
SP.statue=(g,w,h)=>{g.fillStyle="#4a4e62";g.fillRect(2,h-12,w-4,12);rr(g,w/2-10,40,20,h-52,5,"#5a5f78");g.beginPath();g.arc(w/2,32,8,0,TAU);g.fillStyle="#6a708a";g.fill();poly(g,[w/2-14,46,w/2-20,h-22,w/2-8,h-22],"#4a4e62");g.fillStyle="#8a90a8";g.fillRect(w/2+10,20,3,h-34);poly(g,[w/2+8,20,w/2+11.5,6,w/2+15,20],"#aab0c8");glow(g,w/2+2,32,8,"rgba(255,60,70,.8)","rgba(255,0,0,0)")};
SP.throne=(g,w,h)=>{rr(g,10,30,w-20,h-30,6,"#2a2036");rr(g,22,6,w-44,h-20,8,"#3a2c4a");g.fillStyle="#d8a84a";g.fillRect(22,6,w-44,5);rr(g,4,h-44,22,44,5,"#241a30");rr(g,w-26,h-44,22,44,5,"#241a30");poly(g,[w/2-12,6,w/2,-6,w/2+12,6],"#d8a84a")};
SP.bolt=(g,w,h)=>{glow(g,w/2,h/2,w/2,"rgba(255,60,100,1)","rgba(150,20,120,0)");ell(g,w/2,h/2,w*.16,w*.16,"#ffd0d8")};SPD.bolt=[26,26];
SP.cone=(g,w,h)=>{glow(g,w/2,h/2,w/2,"rgba(170,255,150,.95)","rgba(60,200,80,0)");ell(g,w/2,h/2,w*.2,w*.24,"#4a7a2c")};SPD.cone=[28,28];
/* ---------- the girl ---------- */
const OLN="#05080f";
function limb(g,pts,w,col){g.strokeStyle=OLN;g.lineWidth=w+1.7;g.beginPath();g.moveTo(pts[0],pts[1]);for(let i=2;i<pts.length;i+=2)g.lineTo(pts[i],pts[i+1]);g.stroke();g.strokeStyle=col;g.lineWidth=w;g.stroke()}
function shade(c,k){const n=parseInt(c.slice(1),16),r=clamp(((n>>16)&255)*k,0,255)|0,gg=clamp(((n>>8)&255)*k,0,255)|0,b=clamp((n&255)*k,0,255)|0;return"rgb("+r+","+gg+","+b+")"}
function rgba(c,a){const n=parseInt(c.slice(1),16);return"rgba("+((n>>16)&255)+","+((n>>8)&255)+","+(n&255)+","+a+")"}
function drawGirl(g,x,by,face,s,c,o,st){
 st=st||{};const t=st.t||0,ph=st.ph||0,mv=st.mv||0,air=!!st.air,vy=st.vy||0,atk=st.atk>0,vx=st.vx||0;
 g.save();g.translate(x,by);g.scale(face*s*.95,s*.95);g.lineJoin="round";g.lineCap="round";
 const breath=Math.sin(t*1.7)*.35*(1-mv),A=.56*mv,K=1.0*mv,hipY=-26,L1=12,L2=11;
 const lg=p=>{let th,k;if(air){th=p?(vy<0?.85:.4):(vy<0?-.3:-.15);k=p?(vy<0?1.4:.6):(vy<0?.5:.25)}else{const a=ph+p*Math.PI;th=A*Math.sin(a);k=K*(.1+.9*Math.max(0,Math.cos(a)))}
  const kx=Math.sin(th)*L1,ky=Math.cos(th)*L1,ts=th-k;return{kx,ky,ax:kx+Math.sin(ts)*L2,ay:ky+Math.cos(ts)*L2,ts}};
 const F=lg(0),B=lg(1);
 g.translate(0,air?-1:-3-(hipY+Math.max(F.ay,B.ay)));
 const lean=.12+.08*mv+(atk?.08:0),Sx=Math.sin(lean)*17,Sy=hipY-Math.cos(lean)*17+breath+(mv<.2&&!air?1.1:0),hx=Sx+2.4,hy=Sy-8.8;
 const legC="#16161f",legB="#0c0c13";
 const boot=(l,col)=>{const fa=clamp(-l.ts*.45,-.45,.45);g.save();g.translate(l.ax,hipY+l.ay);g.rotate(fa);
  rr(g,-3.2,-2.6,12.4,7.4,2.6,col);g.strokeStyle=OLN;g.lineWidth=1.2;g.stroke();
  rr(g,6.2,-.4,3.8,4.6,1.8,o.trim);g.stroke();
  g.fillStyle="#000";g.fillRect(-3.2,3.8,12.4,1.6);
  rr(g,-3.2,-6.2,6.8,4.2,1.4,"#2a2a36");g.stroke();
  g.fillStyle=o.trim;g.fillRect(-2.2,-5.2,4.8,1.1);
  g.fillStyle="rgba(255,255,255,.35)";g.fillRect(1.2,-1.2,1.1,1.1);g.fillRect(3.4,-.8,1.1,1.1);g.restore()};
 const leg=(l,col,bc,front)=>{limb(g,[0,hipY,l.kx,hipY+l.ky],4.8,col);limb(g,[l.kx,hipY+l.ky,l.ax,hipY+l.ay],4,col);
  if(front){g.fillStyle=c.skin;g.beginPath();g.ellipse(l.kx+.4,hipY+l.ky-.4,1.5,2,0,0,TAU);g.fill()}
  boot(l,bc)};
 const arm=front=>{let ua,e;const gd=front?(.45+.55*(1-mv)):(.2+.5*(1-mv));
  if(front&&atk){ua=1.5;e=.05}else if(air){ua=front?1.2:-.9;e=.35}else{ua=(front?-1:1)*1.1*A*Math.sin(ph)+gd*(front?1:.7);e=.25+.5*Math.max(0,ua)+gd*(front?.9:.8)}
  const sx=Sx-(front?0:1.4),sy=Sy+1.6,ex=sx+Math.sin(ua)*8.6,ey=sy+Math.cos(ua)*8.6,a2=ua+e,wx=ex+Math.sin(a2)*8,wy=ey+Math.cos(a2)*8,col=front?o.coat:shade(o.coat,.7),sk=front?c.skin:shade(c.skin,.82);
  return{ex,ey,wx,wy,sx,sy,draw(){limb(g,[sx,sy,ex,ey],4.2,col);limb(g,[ex,ey,wx,wy],3.4,sk);
   g.strokeStyle=front?o.trim:shade(o.trim,.7);g.lineWidth=3.6;g.lineCap="butt";g.beginPath();g.moveTo(wx-Math.sin(a2)*4.6,wy-Math.cos(a2)*4.6);g.lineTo(wx-Math.sin(a2)*2.2,wy-Math.cos(a2)*2.2);g.stroke();g.lineCap="round";
   const fx=wx+Math.sin(a2)*1.8,fy=wy+Math.cos(a2)*1.8;g.fillStyle=front?"#14141c":"#0d0d14";g.beginPath();g.arc(fx,fy,2.7,0,TAU);g.fill();g.strokeStyle=OLN;g.lineWidth=.9;g.stroke();
   g.fillStyle=o.trim;g.beginPath();g.arc(fx+Math.sin(a2)*1.2,fy+Math.cos(a2)*1.2,.8,0,TAU);g.fill()}}};
 const aB=arm(false),aF=arm(true);
 // hair behind
 const sway=clamp(-vx*.018,-3.2,3.2)+Math.sin(t*2.6)*.5,hc=c.hair;
 g.fillStyle=hc;g.strokeStyle=OLN;g.lineWidth=1;
 if(c.hs===0){g.beginPath();g.ellipse(hx-1.2,hy-.4,5.8,6.2,0,0,TAU);g.fill();g.beginPath();g.moveTo(hx-3,hy-5);g.bezierCurveTo(hx-12+sway,hy-9,hx-15+sway*2,hy+4,hx-12+sway*2.4,hy+14+Math.sin(t*4+ph)*1.5);g.bezierCurveTo(hx-11+sway*1.7,hy+9,hx-7.5,hy+3,hx-3,hy-1);g.closePath();g.fill();g.stroke()}
 else if(c.hs===1){g.beginPath();g.moveTo(hx+3,hy-6);g.bezierCurveTo(hx-9,hy-8,hx-11+sway,hy+6,hx-9+sway*1.8,hy+16);g.quadraticCurveTo(hx-5+sway*1.4,hy+19,hx-2,hy+11);g.lineTo(hx+2,hy+2);g.closePath();g.fill();g.stroke()}
 else{g.beginPath();g.ellipse(hx-1,hy-.2,5.9,6.3,0,0,TAU);g.fill();for(let i=0;i<6;i++){const k=i/5,bx=hx-4-k*5+sway*k*2.2+Math.sin(t*3+i*.7)*.5*k,by2=hy+3+k*21;g.beginPath();g.ellipse(bx,by2,2.9-k*.9,2.4,0,0,TAU);g.fill();g.stroke()}g.fillStyle=c.acc;g.beginPath();g.arc(hx-9+sway*2.2,hy+24,1.8,0,TAU);g.fill()}
 // legs, back arm
 leg(B,legB,"#0a0a10",false);aB.draw();leg(F,legC,"#101018",true);
 // jacket
 const sw1=Math.sin(ph)*1.8*mv-vx*.012,wx0=Sx*.5,hemY=-17.5;
 g.fillStyle=o.coat;g.strokeStyle=OLN;g.lineWidth=1.2;g.beginPath();g.moveTo(Sx-3.9,Sy+.6);g.bezierCurveTo(wx0-5.2,-36,wx0-5,-31,wx0-6+sw1*.4,-24);g.quadraticCurveTo(wx0-8+sw1,-21,wx0-8+sw1*1.3,hemY);g.quadraticCurveTo(wx0+sw1*.6,hemY+2.4,wx0+9.4+sw1,hemY-.5);g.quadraticCurveTo(wx0+7,-20,wx0+4.8,-27);g.bezierCurveTo(wx0+5,-33,Sx+4,-37,Sx+3.4,Sy);g.closePath();g.fill();g.stroke();
 g.fillStyle="rgba(0,0,0,.28)";g.beginPath();g.moveTo(Sx-3.9,Sy+.6);g.bezierCurveTo(wx0-5.2,-36,wx0-5,-31,wx0-6+sw1*.4,-24);g.quadraticCurveTo(wx0-8+sw1,-21,wx0-8+sw1*1.3,hemY);g.lineTo(wx0-2,hemY+1);g.quadraticCurveTo(wx0-1,-26,Sx-1,Sy+1);g.closePath();g.fill();
 // torn hem
 for(let i=0;i<4;i++)poly(g,[wx0-7.4+i*4.1+sw1,hemY+1,wx0-5.4+i*4.1+sw1,hemY+4.4+(i%2),wx0-3.4+i*4.1+sw1,hemY+1],o.coat);
 g.strokeStyle=o.trim;g.lineWidth=1.4;g.beginPath();g.moveTo(Sx+2.6,Sy+1);g.quadraticCurveTo(wx0+4.4,-29,wx0+6.8+sw1*.6,hemY-1);g.stroke();
 g.beginPath();g.moveTo(Sx-1,Sy+2);g.quadraticCurveTo(wx0-1,-30,wx0-3+sw1*.5,hemY-.5);g.stroke();
 // belt + chain
 g.fillStyle="#08080e";g.fillRect(wx0-5.4,-30.6,11,2.3);g.fillStyle=o.trim;g.fillRect(wx0+.8,-30.9,3,2.9);
 g.strokeStyle="rgba(205,210,225,.85)";g.lineWidth=.8;g.beginPath();g.moveTo(wx0-3.6,-28.4);g.quadraticCurveTo(wx0-8.5+sw1,-22+Math.sin(t*5+ph)*1.4,wx0-9+sw1*1.3,-25);g.stroke();
 // shoulder spikes
 for(let i=0;i<3;i++){const px=Sx-3.4+i*2.6;g.strokeStyle=OLN;g.lineWidth=.7;poly(g,[px-1.2,Sy-.8,px,Sy-5.4-i*.5,px+1.2,Sy-.8],o.trim);g.stroke()}
 // scarf tail + popped collar
 g.strokeStyle=OLN;g.lineWidth=4.2;g.beginPath();g.moveTo(Sx-2,Sy-1.5);g.bezierCurveTo(Sx-6,Sy-1+Math.sin(t*6+ph)*1.2,Sx-9-Math.abs(vx)*.015,Sy+1+Math.sin(t*5)*1.6,Sx-11-Math.abs(vx)*.03,Sy+5+Math.sin(t*4.4+1)*2);g.stroke();g.strokeStyle=o.scarf;g.lineWidth=2.6;g.stroke();
 g.strokeStyle=OLN;g.lineWidth=1.1;poly(g,[Sx-4.8,Sy-.6,Sx-3.4,Sy-7,Sx-.6,Sy-4,Sx+1.6,Sy-7.8,Sx+4.8,Sy-.6],o.coat);g.stroke();
 g.strokeStyle=o.trim;g.lineWidth=.9;g.beginPath();g.moveTo(Sx-3.4,Sy-6.4);g.lineTo(Sx-.6,Sy-3.6);g.lineTo(Sx+1.6,Sy-7.2);g.stroke();
 // neck + head
 g.fillStyle=shade(c.skin,.86);g.fillRect(Sx-1.2,Sy-6.4,3.6,4);
 g.fillStyle=c.skin;g.strokeStyle=OLN;g.lineWidth=1.1;g.beginPath();g.ellipse(hx,hy,4.9,5.5,0,0,TAU);g.fill();g.stroke();
 g.beginPath();g.moveTo(hx+4.7,hy-.4);g.quadraticCurveTo(hx+5.9,hy+.5,hx+5.1,hy+1.6);g.lineTo(hx+4.6,hy+1.4);g.fillStyle=c.skin;g.fill();g.stroke();
 // eye (sharp), liner, angry brow
 g.fillStyle="#fff";g.beginPath();g.ellipse(hx+2.5,hy-.6,1.55,1,.12,0,TAU);g.fill();g.fillStyle=c.eye||"#3a2a22";g.beginPath();g.arc(hx+3,hy-.6,.9,0,TAU);g.fill();g.fillStyle="#05080f";g.beginPath();g.arc(hx+3.1,hy-.6,.45,0,TAU);g.fill();
 g.strokeStyle="#05080f";g.lineWidth=1.1;g.beginPath();g.moveTo(hx+.7,hy-1.5);g.quadraticCurveTo(hx+2.6,hy-2.1,hx+4.3,hy-1.2);g.stroke();g.beginPath();g.moveTo(hx+.6,hy-1.2);g.lineTo(hx-.5,hy-2);g.stroke();
 g.strokeStyle=shade(c.hair,.65);g.lineWidth=1.25;g.beginPath();g.moveTo(hx+.5,hy-4);g.lineTo(hx+4.5,hy-2.3);g.stroke();
 g.strokeStyle=o.trim;g.lineWidth=.9;g.beginPath();g.moveTo(hx+1.6,hy+.9);g.lineTo(hx+3.8,hy+1.5);g.stroke();
 g.strokeStyle="#a01828";g.lineWidth=.8;g.beginPath();g.moveTo(hx+.1,hy+.1);g.lineTo(hx+1.2,hy+2.7);g.stroke();g.strokeStyle="rgba(255,235,225,.85)";g.lineWidth=.5;g.beginPath();g.moveTo(hx-.1,hy+1);g.lineTo(hx+1.3,hy+.9);g.stroke();
 g.strokeStyle="#6a1424";g.lineWidth=.9;g.beginPath();g.moveTo(hx+1.9,hy+3.4);g.lineTo(hx+4.2,hy+2.9);g.stroke();g.fillStyle="#fff";g.fillRect(hx+2.7,hy+3.05,1.3,.7);
 // fringe
 g.fillStyle=hc;g.strokeStyle=OLN;g.lineWidth=.9;g.beginPath();g.moveTo(hx-4.9,hy+1);g.bezierCurveTo(hx-5.6,hy-7.2,hx+1,hy-7.6,hx+4.2,hy-5.4);g.quadraticCurveTo(hx+5.2,hy-3.8,hx+4.4,hy-2.2);g.quadraticCurveTo(hx+2,hy-4.8,hx-.6,hy-4.4);g.quadraticCurveTo(hx-3,hy-3.8,hx-3.6,hy+.6);g.closePath();g.fill();g.stroke();
 g.fillStyle="rgba(255,255,255,.16)";g.beginPath();g.ellipse(hx-.4,hy-5.4,2.6,.9,-.2,0,TAU);g.fill();
 // headgear
 const H=o.hat;
 if(H===0){g.strokeStyle=OLN;g.lineWidth=3.9;g.beginPath();g.moveTo(hx-5,hy-2.4);g.quadraticCurveTo(hx,hy-5.2,hx+4.9,hy-3);g.stroke();g.strokeStyle=o.hc;g.lineWidth=2.7;g.stroke();
  g.fillStyle=o.hc;g.strokeStyle=OLN;g.lineWidth=.9;g.beginPath();g.moveTo(hx-5,hy-3);g.quadraticCurveTo(hx-9+sway,hy-1+Math.sin(t*7)*1.5,hx-14+sway*2,hy-3+Math.sin(t*6+1)*2.6);g.lineTo(hx-12+sway*2,hy+.4+Math.sin(t*6)*2);g.quadraticCurveTo(hx-8+sway,hy+1,hx-5,hy-1);g.closePath();g.fill();g.stroke()}
 else if(H===1){g.strokeStyle=OLN;g.lineWidth=3.2;g.beginPath();g.moveTo(hx-5.2,hy-3.2);g.quadraticCurveTo(hx,hy-6.2,hx+4.8,hy-3.6);g.stroke();g.strokeStyle="#3a2a1a";g.lineWidth=2.2;g.stroke();
  for(const gx of[hx-.2,hx+3.2]){g.fillStyle=o.hc;g.strokeStyle=OLN;g.lineWidth=.8;g.beginPath();g.arc(gx,hy-4.8,2.2,0,TAU);g.fill();g.stroke();g.fillStyle="rgba(140,230,255,.9)";g.beginPath();g.arc(gx,hy-4.8,1.2,0,TAU);g.fill()}}
 else if(H===2){g.fillStyle=o.hc;g.strokeStyle=OLN;g.lineWidth=.9;
  g.beginPath();g.moveTo(hx-3.6,hy-4.4);g.quadraticCurveTo(hx-8,hy-9,hx-5.6,hy-14);g.quadraticCurveTo(hx-3.4,hy-9,hx-1,hy-5.6);g.closePath();g.fill();g.stroke();
  g.beginPath();g.moveTo(hx+.8,hy-5.2);g.quadraticCurveTo(hx+.2,hy-10,hx+3.8,hy-14);g.quadraticCurveTo(hx+4.4,hy-9,hx+3.6,hy-4.6);g.closePath();g.fill();g.stroke();glow(g,hx-1,hy-8,8,"rgba(120,220,255,.35)","rgba(100,200,255,0)")}
 else if(H===3){rr(g,hx-.6,hy-2.6,6.3,3.2,1.4,"#0a0a14");g.strokeStyle=OLN;g.lineWidth=.9;g.stroke();glow(g,hx+2.6,hy-1,9,rgba(o.hc,.55),rgba(o.hc,0));g.fillStyle=o.hc;g.fillRect(hx+.2,hy-1.6,5,1.1);
  g.strokeStyle=OLN;g.lineWidth=2.4;g.beginPath();g.moveTo(hx-5,hy-1.6);g.lineTo(hx-.6,hy-1.6);g.stroke();g.strokeStyle=o.hc;g.lineWidth=1;g.stroke()}
 else if(H===4){g.fillStyle=o.hc;g.strokeStyle=OLN;g.lineWidth=.9;for(let i=0;i<5;i++){const px=hx-4.2+i*2.3;poly(g,[px-1.4,hy-4.2,px+.2,hy-9.4-(i===2?3:i%2?0:1.4),px+1.6,hy-4.4],o.hc);g.stroke()}
  g.fillStyle=o.trim;g.beginPath();g.arc(hx-1,hy+2.8,1.1,0,TAU);g.fill()}
 else{g.fillStyle=o.hc;g.strokeStyle=OLN;g.lineWidth=1;g.beginPath();g.arc(hx-.6,hy-.6,6.5,Math.PI*.85,Math.PI*2.15);g.lineTo(hx+5,hy+5.6);g.lineTo(hx-5.6,hy+5.4);g.closePath();g.fill();g.stroke();poly(g,[hx-4,hy-5.6,hx-3.6,hy-11,hx,hy-6.2],o.hc);poly(g,[hx+1,hy-6.4,hx+5,hy-11,hx+5.8,hy-4.6],o.hc);
  g.fillStyle="#07060c";g.beginPath();g.ellipse(hx+.9,hy+.3,4.2,4.7,0,0,TAU);g.fill();
  g.fillStyle="#1a1a24";g.beginPath();g.moveTo(hx-2.4,hy+.8);g.lineTo(hx+4.9,hy+.4);g.lineTo(hx+4.2,hy+4.8);g.lineTo(hx-2,hy+4.6);g.closePath();g.fill();g.strokeStyle=o.trim;g.lineWidth=.8;g.beginPath();g.moveTo(hx-1,hy+2);g.lineTo(hx+3.8,hy+1.8);g.moveTo(hx-1,hy+3.4);g.lineTo(hx+3.4,hy+3.2);g.stroke();
  glow(g,hx+3,hy-.7,6,"rgba(255,50,70,.8)","rgba(255,0,40,0)");g.fillStyle="#ff4a5a";g.beginPath();g.ellipse(hx+2.8,hy-.7,1.5,.8,.1,0,TAU);g.fill()}
 aF.draw();
 if(atk){glow(g,aF.wx+4,aF.wy,15,"rgba(255,90,110,.95)","rgba(255,40,60,0)")}
 g.restore()}

/* ---------- night palette, backgrounds ---------- */
let cloudT=null,flash=0,boltPts=null,thT=0,lightT=8,snM=1,aurT=null;
let bgFar=null,bgL2=null,bgL3=null,fogT=null,raysT=null,fgB=null,fgT=null,vig=null,sn=[],lm=null,lmg=null,lw=8,lh=8,mt=[];
const mkc=(w,h)=>{const c=document.createElement("canvas");c.width=Math.ceil(w*KS);c.height=Math.ceil(h*KS);return c};
function mulberry(a){return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const PAL=[
{sky:["#010208","#07091c","#26163c"],far:"#150f2c",l2:"#0b0a1e",l3:"#04040e",haze:"96,70,150",dark:"2,2,10",da:.68,gb:"#0c0f20",gc:"#6c7a96",gd:"#03040c",rim:"150,120,200"},
{sky:["#000304","#031418","#0a3a36"],far:"#062a2a",l2:"#041c20",l3:"#020c10",haze:"40,170,150",dark:"0,6,9",da:.72,gb:"#050f12",gc:"#5f8f88",gd:"#010608",rim:"120,220,190"},
{sky:["#02050f","#0a1a3c","#2f6490"],far:"#1a3560",l2:"#102548",l3:"#071530",haze:"110,170,230",dark:"2,8,22",da:.62,gb:"#0a2036",gc:"#8fb8d0",gd:"#020b18",rim:"150,210,250"}];
function wrapDraw(x,w,fn,TW){fn(x);if(x+w>TW)fn(x-TW);if(x<0)fn(x+TW)}
function __scn(){}

function moonDraw(g,th,TW){
 const cf=[{x:720,y:175,r:64,c1:"#ffd9c8",c2:"#c8344e",h:"255,80,90"},{x:250,y:150,r:44,c1:"#d8fff0",c2:"#2fa890",h:"80,255,200"},{x:640,y:190,r:58,c1:"#ffffff",c2:"#8fbfe8",h:"170,215,255"}][th];
 glow(g,cf.x,cf.y,cf.r*4.4,"rgba("+cf.h+",.30)","rgba("+cf.h+",0)");glow(g,cf.x,cf.y,cf.r*2.3,"rgba("+cf.h+",.38)","rgba("+cf.h+",0)");
 const q=g.createRadialGradient(cf.x-cf.r*.3,cf.y-cf.r*.3,cf.r*.1,cf.x,cf.y,cf.r);q.addColorStop(0,cf.c1);q.addColorStop(1,cf.c2);g.fillStyle=q;g.beginPath();g.arc(cf.x,cf.y,cf.r,0,TAU);g.fill();
 g.fillStyle="rgba(50,10,30,.22)";[[-.3,-.1,.2],[.25,.2,.26],[.1,-.38,.12],[-.2,.35,.15],[.45,-.15,.1]].forEach(k=>{g.beginPath();g.arc(cf.x+k[0]*cf.r,cf.y+k[1]*cf.r,k[2]*cf.r,0,TAU);g.fill()});
 g.strokeStyle="rgba("+cf.h+",.18)";g.lineWidth=1.2;g.beginPath();g.arc(cf.x,cf.y,cf.r*1.5,0,TAU);g.stroke();g.beginPath();g.arc(cf.x,cf.y,cf.r*2.1,0,TAU);g.stroke()}
function sceneryFar(g,th,TW,r){
 if(th===0){
  const castle=(x,b,s)=>{const col="#080614",rim="rgba(255,120,110,.4)";
   glow(g,x,b-90*s,140*s,"rgba(255,110,60,.18)","rgba(255,90,40,0)");
   poly(g,[x-130*s,b+80,x-82*s,b-10*s,x-40*s,b-52*s,x+24*s,b-60*s,x+86*s,b-24*s,x+140*s,b+80],col);
   const cb=b-56*s;g.fillStyle=col;g.fillRect(x-56*s,cb-74*s,112*s,80*s);
   [[-70,104,18],[-34,158,13],[6,128,16],[44,184,13],[78,96,13]].forEach(t=>{const tx=x+t[0]*s,hh=t[1]*s,tw=t[2]*s;g.fillStyle=col;g.fillRect(tx-tw/2,cb-hh,tw,hh+6*s);poly(g,[tx-tw*.78,cb-hh,tx,cb-hh-tw*3.4,tx+tw*.78,cb-hh],col);g.fillStyle=rim;g.fillRect(tx+tw/2-1.4*s,cb-hh,1.4*s,hh)});
   g.fillStyle="rgba(255,176,80,.95)";for(let i=0;i<18;i++)g.fillRect(x+(-52+r()*104)*s,cb-(8+r()*170)*s,2.2*s,3.6*s)};
  castle(260,650,1.5);castle(830,665,.85);
  for(let i=0;i<8;i++)deadSil(g,30+i*125+r()*60,690,60+r()*80,"#07050f");
 }else if(th===1){
  const col="#020b0b";
  const gt=(x,b,s)=>{g.fillStyle=col;g.strokeStyle=col;g.lineCap="round";
   poly(g,[x-70*s,b+10,x-36*s,b-120*s,x-24*s,b-300*s,x+24*s,b-300*s,x+40*s,b-130*s,x+78*s,b+10],col);
   for(const d of[-1,1]){g.lineWidth=18*s;g.beginPath();g.moveTo(x+d*14*s,b-290*s);g.quadraticCurveTo(x+d*110*s,b-330*s,x+d*190*s,b-300*s-d*10*s);g.stroke();g.lineWidth=9*s;g.beginPath();g.moveTo(x+d*120*s,b-318*s);g.quadraticCurveTo(x+d*150*s,b-380*s,x+d*210*s,b-396*s);g.stroke()}
   g.fillStyle=col;for(let i=0;i<16;i++){g.beginPath();g.ellipse(x+(r()-.5)*400*s,b-(300+r()*90)*s,(40+r()*50)*s,(18+r()*24)*s,0,0,TAU);g.fill()}
   glow(g,x,b-150*s,110*s,"rgba(80,255,210,.2)","rgba(60,255,200,0)");
   g.strokeStyle="rgba(120,255,225,.95)";g.lineWidth=1.7*s;for(let i=0;i<7;i++){const yy=b-(50+i*36)*s;g.beginPath();g.moveTo(x-9*s,yy);g.lineTo(x+4*s,yy-11*s);g.lineTo(x+11*s,yy+4*s);g.stroke()}
   for(let i=0;i<10;i++){const lx=x+(r()-.5)*340*s,ly=b-(170+r()*170)*s;glow(g,lx,ly,18*s,"rgba(255,210,120,.85)","rgba(255,180,60,0)")}};
  gt(230,700,1.25);gt(800,705,.9);
  for(let i=0;i<9;i++){const x=i*115+r()*50,h=140+r()*120;pineSil(g,x,700,h,h*.5,"#020a0a")}
 }else{
  const col="#061428";
  const cl=(x,w,h)=>{poly(g,[x,740,x+w*.08,740-h*.6,x+w*.2,740-h*.62,x+w*.3,740-h,x+w*.45,740-h*.7,x+w*.6,740-h*.9,x+w*.78,740-h*.5,x+w,740],col);
   const q=g.createLinearGradient(0,740-h,0,740);q.addColorStop(0,"rgba(150,220,255,.3)");q.addColorStop(1,"rgba(150,220,255,0)");g.fillStyle=q;g.fillRect(x,740-h,w,h);
   g.strokeStyle="rgba(120,235,255,.75)";g.lineWidth=1.3;g.beginPath();for(let i=0;i<5;i++){let cx=x+w*(.15+r()*.7),cy=740-h*(.15+r()*.55);g.moveTo(cx,cy);for(let k=0;k<4;k++){cx+=(r()-.5)*26;cy+=10+r()*18;g.lineTo(cx,cy)}}g.stroke()};
  cl(-40,430,320);cl(500,520,380);
  [[640,520,.9],[694,580,1.2],[752,500,.8],[804,470,.7]].forEach(sp=>{const x=sp[0],hh=sp[1],s=sp[2];poly(g,[x-16*s,700,x-6*s,700-hh*.7,x,700-hh,x+6*s,700-hh*.7,x+16*s,700],"#0a2040");poly(g,[x,700-hh,x+6*s,700-hh*.7,x+16*s,700,x+4*s,700],"rgba(160,230,255,.35)");glow(g,x,700-hh*.5,40*s,"rgba(110,230,255,.22)","rgba(90,210,255,0)")});
  const wf=g.createLinearGradient(0,380,0,740);wf.addColorStop(0,"rgba(190,245,255,.55)");wf.addColorStop(1,"rgba(120,210,255,.05)");g.fillStyle=wf;g.fillRect(190,420,16,320);g.fillRect(212,440,8,300);
  glow(g,200,600,90,"rgba(120,220,255,.25)","rgba(100,200,255,0)");
 }}
function mkClouds(TW,th,p){
 cloudT=mkc(TW,260);const c2=cloudT.getContext("2d");c2.scale(KS,KS);const q=mulberry(77+th);
 for(let i=0;i<22;i++){const x=q()*TW,y=40+q()*170,rx=90+q()*150,ry=16+q()*26,off=[0,1,2,3].map(k=>[(k-1.5)*rx*.38,(q()-.5)*ry*.6]);
  const f=xx=>{for(const o of off){const cx=xx+o[0],cy=y+o[1],gg=c2.createRadialGradient(cx,cy,0,cx,cy,rx*.6);gg.addColorStop(0,"rgba("+p.dark+",.66)");gg.addColorStop(1,"rgba("+p.dark+",0)");c2.save();c2.translate(0,cy);c2.scale(1,ry/(rx*.6));c2.translate(0,-cy);c2.fillStyle=gg;c2.fillRect(cx-rx,cy-rx,rx*2,rx*2);c2.restore()}};
  wrapDraw(x,rx*2,f,TW)}}

function pineSil(g,x,base,h,w,col){g.fillStyle=col;for(let i=0;i<4;i++){const y=base-h*.12-i*h*.22,ww=w*(1-i*.2);poly(g,[x-ww/2,y,x,y-h*.34,x+ww/2,y],col)}g.fillRect(x-2,base-h*.14,4,h*.14)}
function deadSil(g,x,base,h,col){g.strokeStyle=col;g.lineCap="round";g.lineWidth=Math.max(3,h*.05);g.beginPath();g.moveTo(x,base);g.lineTo(x,base-h);g.stroke();g.lineWidth=Math.max(1.6,h*.022);g.beginPath();for(let i=0;i<5;i++){const y=base-h*(.35+i*.12),d=i%2?1:-1;g.moveTo(x,y);g.lineTo(x+d*h*.22,y-h*.1);g.moveTo(x+d*h*.12,y-h*.05);g.lineTo(x+d*h*.18,y-h*.18)}g.stroke()}
function ruinSil(g,x,base,w,h,col,rg,warm){g.fillStyle=col;g.beginPath();g.moveTo(x,base);g.lineTo(x,base-h*.7);g.lineTo(x+w*.2,base-h*.78);g.lineTo(x+w*.35,base-h);g.lineTo(x+w*.5,base-h*.72);g.lineTo(x+w*.7,base-h*.9);g.lineTo(x+w,base-h*.6);g.lineTo(x+w,base);g.closePath();g.fill();
 if(warm){g.fillStyle="rgba(255,196,110,.85)";g.fillRect(x+w*.28,base-h*.5,5,7)}}
function buildBG(){
 const th=L?L.theme:0,TW=960,p=PAL[th],r=mulberry(11+th*7);
 bgFar=mkc(TW,760);let g=bgFar.getContext("2d");g.scale(KS,KS);
 const sg=g.createLinearGradient(0,0,0,760);sg.addColorStop(0,p.sky[0]);sg.addColorStop(.6,p.sky[1]);sg.addColorStop(1,p.sky[2]);g.fillStyle=sg;g.fillRect(0,0,TW,760);
 g.fillStyle="#fff";for(let i=0;i<130;i++){g.globalAlpha=.2+r()*.65;const s=.8+r()*1.5;g.fillRect(r()*TW,r()*470,s,s)}g.globalAlpha=1;
 moonDraw(g,th,TW);
 
 const mtn=(base,amp,col,ph,k1)=>{g.fillStyle=col;g.beginPath();g.moveTo(0,760);for(let x=0;x<=TW;x+=8){const t=x/TW*TAU;g.lineTo(x,base-amp*(.5+.5*Math.sin(t*k1+ph))-amp*.4*Math.abs(Math.sin(t*k1*2+ph*2))-amp*.16*Math.sin(t*k1*5+ph*3))}g.lineTo(TW,760);g.closePath();g.fill()};
 mtn(660,170,p.far,1,2);const hz=g.createLinearGradient(0,540,0,760);hz.addColorStop(0,"rgba("+p.haze+",0)");hz.addColorStop(1,"rgba("+p.haze+",.4)");g.fillStyle=hz;g.fillRect(0,540,TW,220);sceneryFar(g,th,TW,mulberry(401+th*13));mtn(722,100,p.l2,3,3);
 aurT=mkc(TW,420);{const ga=aurT.getContext("2d");ga.scale(KS,KS);const cols=[["90,255,190","110,190,255","170,130,255"],["80,255,190","90,230,255","120,160,255"],["150,120,255","110,255,200","90,200,255"]][th],amp=th===0?.12:.26;
 for(let k=0;k<3;k++){const gg=ga.createLinearGradient(0,40+k*38,0,330+k*38);gg.addColorStop(0,"rgba("+cols[k]+",0)");gg.addColorStop(.5,"rgba("+cols[k]+","+amp+")");gg.addColorStop(1,"rgba("+cols[k]+",0)");ga.fillStyle=gg;ga.beginPath();ga.moveTo(0,360+k*38);for(let x=0;x<=TW;x+=14)ga.lineTo(x,190+k*38+Math.sin(x/TW*TAU*2+k*2)*50+Math.sin(x/TW*TAU*5+k)*18);ga.lineTo(TW,360+k*38);ga.closePath();ga.fill()}}
mkClouds(TW,th,p);
 // mid layer
 bgL2=mkc(TW,340);g=bgL2.getContext("2d");g.scale(KS,KS);let q=mulberry(31+th*5);
 if(th===0){for(let i=0;i<9;i++){const x=i*108+q()*40,w=48+q()*40,h=80+q()*70;wrapDraw(x,w,xx=>ruinSil(g,xx,340,w,h,p.l2,0,q()<.4),TW)}for(let i=0;i<14;i++){const x=q()*TW;wrapDraw(x,60,xx=>pineSil(g,xx,340,70+q()*60,34,p.l2),TW)}}
 else if(th===1){for(let i=0;i<14;i++){const x=q()*TW,h=150+q()*140;wrapDraw(x,90,xx=>deadSil(g,xx,340,h,p.l2),TW)}for(let i=0;i<20;i++){const x=q()*TW,h=120+q()*110;wrapDraw(x,90,xx=>pineSil(g,xx,340,h,h*.46,p.l2),TW)}}
 else{for(let i=0;i<12;i++){const x=q()*TW,h=60+q()*150,w=26+q()*40;wrapDraw(x,w*2,xx=>{poly(g,[xx,340,xx+w*.3,340-h,xx+w*.55,340-h*.55,xx+w,340-h*.8,xx+w*1.3,340],p.l2)},TW)}}
 const hz2=g.createLinearGradient(0,60,0,340);hz2.addColorStop(0,"rgba("+p.haze+",0)");hz2.addColorStop(1,"rgba("+p.haze+",.22)");g.fillStyle=hz2;g.fillRect(0,60,TW,280);
 // near layer
 bgL3=mkc(TW,300);g=bgL3.getContext("2d");g.scale(KS,KS);q=mulberry(57+th*9);
 if(th===0){for(let i=0;i<36;i++){const x=q()*TW,h=90+q()*100;wrapDraw(x,90,xx=>pineSil(g,xx,300,h,h*.46,p.l3),TW)}for(let i=0;i<5;i++){const x=40+i*190+q()*50;wrapDraw(x,70,xx=>{g.fillStyle=p.l3;g.fillRect(xx,236,50,64);poly(g,[xx-6,238,xx+25,206,xx+56,238],p.l3);g.fillStyle="rgba(255,196,110,.9)";g.fillRect(xx+12,252,8,10)},TW)}}
 else if(th===1){for(let i=0;i<44;i++){const x=q()*TW,h=130+q()*130;wrapDraw(x,100,xx=>pineSil(g,xx,300,h,h*.5,p.l3),TW)}for(let i=0;i<46;i++){g.fillStyle="rgba(150,255,230,"+(.25+q()*.55)+")";const s=1+q()*1.6;g.fillRect(q()*TW,100+q()*190,s,s)}}
 else{g.fillStyle=p.l3;g.beginPath();g.moveTo(0,300);for(let x=0;x<=TW;x+=10){const t=x/TW*TAU;g.lineTo(x,250-12*Math.sin(t*4)-7*Math.sin(t*9))}g.lineTo(TW,300);g.fill();for(let i=0;i<7;i++){const x=q()*TW,h=40+q()*80;wrapDraw(x,60,xx=>{poly(g,[xx,300,xx+h*.3,300-h,xx+h*.6,300-h*.5,xx+h*.9,300],p.l3)},TW)}wrapDraw(250,60,xx=>{g.fillStyle=p.l3;g.fillRect(xx,170,4,100);poly(g,[xx+4,176,xx+44,230,xx+4,230],p.l3)},TW)}
 // fog band
 fogT=mkc(TW,180);g=fogT.getContext("2d");g.scale(KS,KS);q=mulberry(5+th);
 for(let i=0;i<16;i++){const x=q()*TW,y=70+q()*80,rx=90+q()*120,ry=18+q()*28;const f=(xx)=>{const gg=g.createRadialGradient(xx,y,0,xx,y,rx);gg.addColorStop(0,"rgba("+p.haze+",.36)");gg.addColorStop(1,"rgba("+p.haze+",0)");g.save();g.translate(0,y);g.scale(1,ry/rx);g.translate(0,-y);g.fillStyle=gg;g.fillRect(xx-rx,y-rx,rx*2,rx*2);g.restore()};wrapDraw(x,rx*2,f,TW)}
 // light shafts
 raysT=mkc(TW,420);g=raysT.getContext("2d");g.scale(KS,KS);
 for(let i=0;i<5;i++){const x=80+i*190+r()*60,w=26+r()*30,gg=g.createLinearGradient(0,0,0,420);gg.addColorStop(0,"rgba("+p.haze+",.28)");gg.addColorStop(1,"rgba("+p.haze+",0)");g.fillStyle=gg;g.beginPath();g.moveTo(x,0);g.lineTo(x+w,0);g.lineTo(x+w+150,420);g.lineTo(x+110,420);g.closePath();g.fill()}
 // foreground silhouettes
 fgB=mkc(TW,120);g=fgB.getContext("2d");g.scale(KS,KS);q=mulberry(91+th);g.fillStyle="#02050b";
 for(let i=0;i<46;i++){const x=q()*TW,h=18+q()*66,w=3+q()*5;wrapDraw(x,40,xx=>{poly(g,[xx-w,120,xx,120-h,xx+w,120],"#02050b")},TW)}
 for(let i=0;i<6;i++){const x=q()*TW,w=40+q()*60,h=22+q()*30;wrapDraw(x,w,xx=>{g.beginPath();g.ellipse(xx+w/2,122,w/2,h,0,Math.PI,TAU);g.fill()},TW)}
 if(th!==2){for(let i=0;i<3;i++){const x=q()*TW,h=100+q()*20;wrapDraw(x,60,xx=>pineSil(g,xx,126,h,h*.55,"#02050b"),TW)}}
 fgT=mkc(TW,90);g=fgT.getContext("2d");g.scale(KS,KS);q=mulberry(133+th);g.fillStyle="#02050b";g.strokeStyle="#02050b";g.lineCap="round";
 for(let i=0;i<9;i++){const x=q()*TW,h=26+q()*44;wrapDraw(x,60,xx=>{g.lineWidth=2.5;g.beginPath();g.moveTo(xx,-4);g.quadraticCurveTo(xx+14,h*.5,xx+q()*20-6,h);g.stroke();poly(g,[xx-8,-4,xx+8,-4,xx+q()*10,h*.5],"#02050b")},TW)}
 const vc=mkc(Wl,Hl),vg=vc.getContext("2d");vg.scale(KS,KS);const vq=vg.createRadialGradient(Wl/2,Hl/2,Math.min(Wl,Hl)*.2,Wl/2,Hl/2,Math.max(Wl,Hl)*.74);vq.addColorStop(0,"rgba(0,0,10,0)");vq.addColorStop(1,"rgba(0,0,8,.92)");vg.fillStyle=vq;vg.fillRect(0,0,Wl,Hl);vig=vc;
 lw=Math.max(8,Math.ceil(Wl/4));lh=Math.max(8,Math.ceil(Hl/4));lm=document.createElement("canvas");lm.width=lw;lm.height=lh;lmg=lm.getContext("2d");lightSpr();
 sn.length=0;for(let i=0;i<190;i++)sn.push({x:R(),y:R(),s:1+R()*1.8,v:.05+R()*.09,p:R()*6,g:i%5===0});
 mt.length=0;for(let i=0;i<40;i++)mt.push({x:R(),y:R(),v:.01+R()*.03,p:R()*6,s:10+R()*14})}
function tile(img,par,yb,th,cx,dr){const TW=960;let x=-(((cx*par+(dr||0))%TW)+TW)%TW;for(;x<Wl;x+=TW)ctx.drawImage(img,x,yb,TW,th)}
function skyFx(){
 const th=L.theme;
 if(th===0){const ph=time%50;if(ph<22){ctx.strokeStyle="#02040a";ctx.lineWidth=1.5;ctx.lineCap="round";ctx.beginPath();for(let i=0;i<6;i++){const x=ph*(Wl+240)/22-120+i*26-(i%2)*10,y=Hl*.14+i*7+Math.sin(ph*1.6+i)*6,f=Math.sin(time*9+i*1.3)*4;ctx.moveTo(x-6,y-f);ctx.quadraticCurveTo(x-3,y-2.6-f*.4,x,y);ctx.quadraticCurveTo(x+3,y-2.6-f*.4,x+6,y-f)}ctx.stroke()}}
 if(time%23<.9){const q=(time%23)/.9;ctx.strokeStyle="rgba(235,245,255,"+(1-q)*.85+")";ctx.lineWidth=1.5;ctx.beginPath();const sx=Wl*(.15+(((time/23)|0)*.37%.6))+q*140,sy=Hl*.06+q*70;ctx.moveTo(sx,sy);ctx.lineTo(sx-34,sy-15);ctx.stroke()}
 if(flash>.4&&boltPts){ctx.strokeStyle="rgba(235,246,255,"+flash+")";ctx.lineWidth=2.2;ctx.beginPath();ctx.moveTo(boltPts[0],boltPts[1]);for(let i=2;i<boltPts.length;i+=2)ctx.lineTo(boltPts[i],boltPts[i+1]);ctx.stroke()}}
function drawBG(cx,cy){
 tile(bgFar,.05,GY+60-cy*.9-760,760,cx);ctx.globalAlpha=.9;tile(cloudT,.07,GY+60-cy*.9-760+90,260,cx,time*6);ctx.globalAlpha=1;
 ctx.globalCompositeOperation="lighter";ctx.globalAlpha=(L.theme===0?.5:.85)*(.72+.28*Math.sin(time*.45));tile(aurT,.03,-cy*.15-10+Math.sin(time*.3)*8,420,cx,time*5);
 ctx.globalAlpha=.55;tile(raysT,.3,-cy*.12-30,420,cx);ctx.globalAlpha=1;ctx.globalCompositeOperation="source-over";
 skyFx();
 tile(bgL2,.16,GY+24-cy-340,340,cx);ctx.globalAlpha=.9;tile(fogT,.22,GY-40-cy-110,180,cx,time*9);ctx.globalAlpha=1;
 tile(bgL3,.38,GY+8-cy-300,300,cx)}
const MD={t:[0,0,0],a:0,da:.5};
function moodAt(x){const m=L.mood;if(!m||!m.length){MD.a=0;MD.da=PAL[L.theme].da;MD.t[0]=MD.t[1]=MD.t[2]=0;return MD}
 let i=0;while(i<m.length-1&&x>m[i+1][0])i++;const a=m[i],b=m[Math.min(i+1,m.length-1)],k=a===b?0:clamp((x-a[0])/(b[0]-a[0]),0,1),e=k*k*(3-2*k);
 for(let c=0;c<3;c++)MD.t[c]=lerp(a[1][c],b[1][c],e);MD.a=lerp(a[2],b[2],e);MD.da=lerp(a[3],b[3],e);return MD}

/* ---------- ground tiles ---------- */
const GT=256,GH=96;
function groundTile(kind){const p=PAL[L?L.theme:0];
 return spr("gt"+kind+(L?L.theme:0),GT,GH,(g)=>{const r=mulberry(7+kind*13),ice=kind===1,cave=kind===2;
  const body=cave?"#0e1a2e":ice?"#0e3052":p.gb,deep=cave?"#070d18":ice?"#061a30":p.gd,cap=cave?"#31527e":ice?"#6fa8c6":p.gc;
  const bg=g.createLinearGradient(0,8,0,GH);bg.addColorStop(0,body);bg.addColorStop(1,deep);g.fillStyle=bg;g.fillRect(0,8,GT,GH-8);
  if(!cave){const e=x=>8-2.4*Math.sin(x/GT*TAU*3)-1.5*Math.sin(x/GT*TAU*7+1);
   g.fillStyle=cap;g.beginPath();g.moveTo(0,e(0));for(let x=0;x<=GT;x+=4)g.lineTo(x,e(x));for(let x=GT;x>=0;x-=4)g.lineTo(x,e(x)+(ice?5:6.5)+2*Math.sin(x/GT*TAU*5+2));g.closePath();g.fill();
   g.strokeStyle="rgba(255,255,255,.85)";g.lineWidth=1.2;g.beginPath();g.moveTo(0,e(0));for(let x=0;x<=GT;x+=4)g.lineTo(x,e(x));g.stroke();
   g.strokeStyle=ice?"rgba(190,240,255,.7)":"rgba(170,205,230,.6)";g.lineWidth=1.1;g.lineCap="round";g.beginPath();for(let i=0;i<16;i++){const x=(i*16+r()*10)%GT,h=3+r()*6;g.moveTo(x,e(x));g.lineTo(x+(r()-.5)*3,e(x)-h)}g.stroke()}
  else{g.fillStyle=cap;g.fillRect(0,7,GT,3)}
  for(let i=0;i<9;i++){const x=r()*GT,y=22+r()*60,rx=4+r()*9,ry=2.5+r()*4;ell(g,x,y,rx,ry,ice?"rgba(120,200,240,.16)":"rgba(70,100,150,.22)");ell(g,x-1,y-ry*.5,rx*.7,ry*.4,"rgba(200,230,255,.12)")}
  if(ice){g.strokeStyle="rgba(140,220,255,.32)";g.lineWidth=1;g.beginPath();for(let i=0;i<4;i++){const x=30+i*60+r()*20;g.moveTo(x,16);g.lineTo(x+8,34);g.lineTo(x-4,52);g.lineTo(x+6,70)}g.stroke()}
  g.fillStyle="#fff";for(let i=0;i<10;i++){g.globalAlpha=.25+r()*.5;g.fillRect(r()*GT,14+r()*70,1.2,1.2)}g.globalAlpha=1})}
function strip(img,x1,x2,y,h,hh){let t=Math.floor(x1/GT)*GT;for(;t<x2;t+=GT){const a=Math.max(x1,t),b=Math.min(x2,t+GT);if(b<=a)continue;ctx.drawImage(img,(a-t)*KS,0,(b-a)*KS,hh*KS,a,y,b-a,hh)}}
function drawGround(cx,cy,vx0,vx1){
 const bottom=cy+Hl+30,p=PAL[L.theme];
 for(const s of L.gr){if(s.x2<vx0||s.x1>vx1)continue;
  if(s.sl){const ic=s.ice;ctx.fillStyle=ic?"#0b2a48":p.gb;ctx.beginPath();ctx.moveTo(s.x1,s.ya);ctx.lineTo(s.x2,s.yb);ctx.lineTo(s.x2,bottom);ctx.lineTo(s.x1,bottom);ctx.closePath();ctx.fill();
   ctx.strokeStyle=ic?"#6fa8c6":p.gc;ctx.lineWidth=6;ctx.lineCap="butt";ctx.beginPath();ctx.moveTo(s.x1,s.ya+2);ctx.lineTo(s.x2,s.yb+2);ctx.stroke();ctx.strokeStyle="rgba(255,255,255,.85)";ctx.lineWidth=1.3;ctx.beginPath();ctx.moveTo(s.x1,s.ya-.6);ctx.lineTo(s.x2,s.yb-.6);ctx.stroke();continue}
  const x1=Math.max(s.x1,vx0),x2=Math.min(s.x2,vx1),top=s.y,bot=Math.min(s.y2,bottom);if(bot<=top)continue;
  const kind=top>=620?2:s.ice?1:0,img=groundTile(kind),hh=Math.min(GH,bot-top+8);
  strip(img,x1,x2,top-8,hh,hh);
  if(bot>top+88){ctx.fillStyle=kind===2?"#070d18":kind===1?"#061a30":p.gd;ctx.fillRect(x1,top+88,x2-x1,bot-top-88)}
  if(s.y2<1000&&bot>=s.y2){ctx.fillStyle="#256a98";ctx.fillRect(x1,s.y2-6,x2-x1,6);ctx.fillStyle="rgba(190,240,255,.5)";ctx.fillRect(x1,s.y2-6,x2-x1,1.4)}}}
function drawWater(cx,cy,vx0,vx1){
 for(const q of L.wt){if(q.x2<vx0||q.x1>vx1)continue;const x1=Math.max(q.x1,vx0),x2=Math.min(q.x2,vx1),b=cy+Hl+30;
  ctx.fillStyle="#04182c";ctx.fillRect(x1,GY+16,x2-x1,b-GY-16);ctx.fillStyle="#0a3556";ctx.fillRect(x1,GY+16,x2-x1,26);ctx.fillStyle="#02101e";ctx.fillRect(x1,GY+120,x2-x1,b);
  ctx.strokeStyle="rgba(150,215,250,.6)";ctx.lineWidth=1.4;ctx.beginPath();for(let k=0;k<3;k++){const y=GY+22+k*18;ctx.moveTo(x1,y);for(let x=x1;x<=x2;x+=22)ctx.lineTo(x,y+Math.sin(x*.05+time*2+k)*2.2)}ctx.stroke()}}
function drawPlats(vx0,vx1){
 for(const p of L.pl){if(p.st===2||p.x+p.w<vx0||p.x>vx1)continue;let x=p.x,y=p.y;
  if(p.t===1){if(p.st===1)x+=Math.sin(time*70)*1.4;ctx.fillStyle="#1d5f8a";ctx.fillRect(x,y,p.w,12);ctx.fillStyle="#bfeafc";ctx.fillRect(x,y,p.w,4);ctx.fillStyle="rgba(255,255,255,.55)";ctx.fillRect(x,y,p.w,1.4);ctx.strokeStyle="rgba(10,40,70,.8)";ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(x+p.w*.3,y);ctx.lineTo(x+p.w*.4,y+7);ctx.lineTo(x+p.w*.34,y+12);ctx.moveTo(x+p.w*.7,y);ctx.lineTo(x+p.w*.62,y+8);ctx.stroke();if(p.st===1){ctx.fillStyle="rgba(255,110,110,.35)";ctx.fillRect(x,y,p.w,12)}}
  else if(p.t===2){ctx.fillStyle="#1a5580";ctx.fillRect(x,y+3,p.w,13);ctx.fillStyle="#bfeafc";ctx.fillRect(x-3,y,p.w+6,5);ctx.fillStyle="rgba(255,255,255,.6)";ctx.fillRect(x-3,y,p.w+6,1.4)}
  else if(p.deck){ctx.fillStyle="#2b2034";ctx.fillRect(x,y,p.w,6);ctx.fillStyle="#9fc0dc";ctx.fillRect(x,y-2,p.w,3)}
  else{ctx.fillStyle=L.theme===2?"#1a5580":"#2a2240";ctx.fillRect(x,y,p.w,10);ctx.fillStyle="rgba(0,0,0,.35)";ctx.fillRect(x,y+7,p.w,3);ctx.fillStyle="#8fa6c0";ctx.fillRect(x-2,y-3,p.w+4,4);ctx.fillStyle="rgba(255,255,255,.7)";ctx.fillRect(x-2,y-3,p.w+4,1.2)}}}
function drawDeco(vx0,vx1,late){
 for(const d of L.dec){const k=d.k;if(late!==(k==="crys"||k==="stal"))continue;
  if(k==="foot"){if(d.x<vx0||d.x>vx1)continue;ctx.globalAlpha=.45+.45*Math.sin(time*2.2+d.x*.02);ctx.fillStyle="#9fe0ff";const o=d.f?-5:0;ctx.beginPath();ctx.ellipse(d.x,GY-3-o*.4,6,2.8,0,0,TAU);ctx.fill();ctx.globalAlpha=1;continue}
  const key=(k==="house"||k==="ruin"||k==="pine")?k+d.v:k,dd=DS[k];if(!dd)continue;const w=dd[0]*d.s,h=dd[1]*d.s;
  if(d.x+w/2<vx0||d.x-w/2>vx1)continue;const img=sp(key);
  if(k==="stal")ctx.drawImage(img,d.x-w/2,d.y,w,h);
  else if(d.f){ctx.save();ctx.translate(d.x,0);ctx.scale(-1,1);ctx.drawImage(img,-w/2,d.y-h+(k==="crys"?0:2),w,h);ctx.restore()}
  else if(k==="pine"||k==="dpine"||k==="mush"){const sw=Math.sin(time*.8+d.x*.013)*.02*(1+windNow*2.4+(snM>1.8?1.5:0));ctx.save();ctx.translate(d.x,d.y);ctx.transform(1,0,sw,1,0,0);ctx.drawImage(img,-w/2,-h+2,w,h);ctx.restore()}
  else ctx.drawImage(img,d.x-w/2,d.y-h+(k==="crys"?0:2),w,h)}}
function drawObjs(vx0,vx1){
 for(const c of L.cp){if(c.x<vx0||c.x>vx1)continue;ctx.drawImage(sp("cp"+c.on),c.x-12,c.y-60,24,60)}
 for(const p of L.pt){if(p.x+p.w<vx0||p.x>vx1)continue;ctx.fillStyle=p.on?"#6fffb0":"#6f80a8";ctx.fillRect(p.x,p.y-3,p.w,3);ctx.fillStyle="#2a3250";ctx.fillRect(p.x-3,p.y-1,p.w+6,3)}
 for(const q of L.br){if(q.x<vx0-30||q.x>vx1+30)continue;ctx.drawImage(sp("brazier"),q.x-17,q.y-42,34,42);
  if(q.lit){const f=Math.sin(time*13+q.x)*.14;ctx.fillStyle="#ff8a2c";ctx.beginPath();ctx.moveTo(q.x-9,q.y-40);ctx.quadraticCurveTo(q.x-12,q.y-60,q.x+f*14,q.y-72-f*10);ctx.quadraticCurveTo(q.x+12,q.y-58,q.x+9,q.y-40);ctx.fill();ctx.fillStyle="#ffe08a";ctx.beginPath();ctx.moveTo(q.x-5,q.y-40);ctx.quadraticCurveTo(q.x-5,q.y-54,q.x,q.y-60);ctx.quadraticCurveTo(q.x+6,q.y-52,q.x+5,q.y-40);ctx.fill();
   if(q.t<90){const bp=L.bp.find(b=>b.id===q.id);if(bp&&!bp.done){ctx.fillStyle="rgba(0,0,0,.55)";ctx.fillRect(q.x-14,q.y-92,28,4);ctx.fillStyle=q.t<4?"#ff7a7a":"#ffd27a";ctx.fillRect(q.x-14,q.y-92,28*clamp(q.t/bp.dur,0,1),4)}}}}
 for(const r of L.ru){if(r.x<vx0-30||r.x>vx1+30)continue;ctx.drawImage(sp("rune"+r.c+(r.lit?1:0)),r.x-15,r.y-56,30,56)}
 for(const g of L.gt){if(g.a<=0||g.x<vx0-40||g.x>vx1)continue;const a=g.a;ctx.globalAlpha=.94*a;ctx.fillStyle="#3f9fd0";ctx.fillRect(g.x,g.y,g.w,g.h);ctx.fillStyle="#d4f4ff";ctx.fillRect(g.x+3,g.y,6,g.h);ctx.strokeStyle="rgba(255,255,255,.8)";ctx.lineWidth=1.2;ctx.beginPath();for(let y=g.y+18;y<g.y+g.h;y+=34){ctx.moveTo(g.x,y);ctx.lineTo(g.x+g.w,y-14)}ctx.stroke();ctx.fillStyle="#f4fcff";ctx.fillRect(g.x-3,g.y-4,g.w+6,6);ctx.globalAlpha=1}
 for(const s of L.sp){if(s.x+s.w<vx0||s.x>vx1)continue;ctx.fillStyle="#cdeefc";ctx.beginPath();const n=Math.floor(s.w/12);for(let i=0;i<n;i++){const x=s.x+i*s.w/n,w=s.w/n;ctx.moveTo(x,s.y);ctx.lineTo(x+w/2,s.y-17);ctx.lineTo(x+w,s.y)}ctx.fill();ctx.strokeStyle="#04101e";ctx.lineWidth=1.3;ctx.stroke()}
 for(const ic of L.ic){if(ic.st===3||Math.abs(ic.x-cam.x-Wl/2)>Wl)continue;const sh=ic.st===1?Math.sin(time*80)*1.5:0;ctx.fillStyle="#cdeefc";ctx.beginPath();ctx.moveTo(ic.x-6+sh,ic.y);ctx.lineTo(ic.x+6+sh,ic.y);ctx.lineTo(ic.x,ic.y+30);ctx.fill();ctx.strokeStyle="#04101e";ctx.lineWidth=1.2;ctx.stroke();ctx.fillStyle="#fff";ctx.beginPath();ctx.moveTo(ic.x-3+sh,ic.y);ctx.lineTo(ic.x+sh,ic.y);ctx.lineTo(ic.x-1,ic.y+20);ctx.fill()}
 for(const c of L.cr){ctx.drawImage(sp("crate"),c.x,c.y,30,30)}
 for(const it of L.it){if(it.x<vx0||it.x>vx1)continue;
  if(it.k==="chest")ctx.drawImage(sp("chest"+it.got),it.x-18,it.y-(it.got?34:28),36,it.got?34:28);
  else if(it.k==="door"&&L.boss&&L.boss.dead){ctx.drawImage(sp("door"),it.x-37,it.y-116,74,116)}
  else if(it.k==="map"&&!it.got){const y=it.y-30+Math.sin(time*3)*4;ctx.fillStyle="#e8d29a";ctx.save();ctx.translate(it.x,y);ctx.rotate(-.2);ctx.fillRect(-12,-9,24,18);ctx.strokeStyle="#6a4018";ctx.lineWidth=1.4;ctx.strokeRect(-12,-9,24,18);ctx.beginPath();ctx.moveTo(-8,3);ctx.lineTo(-2,-3);ctx.lineTo(3,2);ctx.lineTo(8,-5);ctx.stroke();ctx.restore()}}
 for(const n of L.npc){if(n.st===2)continue;ctx.save();ctx.translate(n.x,0);if(n.st!==1)ctx.scale(P.x<n.x?-1:1,1);ctx.drawImage(sp("npc"),-16,n.y-56,32,56);ctx.restore()}}
function drawFoes(vx0,vx1){
 for(const f of foes){if(f.dead||f.x<vx0-60||f.x>vx1+60)continue;if(f.fl>0&&((time*30)|0)%2)continue;
  if(f.k==="wolf"){const fr=f.st===1?2:(f.stun>0?0:((f.t*7)|0)%2);ctx.save();ctx.translate(f.x,f.y);if(f.dir<0)ctx.scale(-1,1);ctx.drawImage(sp("wolf"+fr),-23,-28,46,28);ctx.restore()}
  else if(f.k==="golem"){const sh=f.wind>0?Math.sin(time*60)*1.8:0;ctx.drawImage(sp("golem"),f.x-26+sh,f.y-62,52,62);if(f.wind>0){ctx.strokeStyle="rgba(255,120,120,"+(.4+.4*Math.sin(time*30))+")";ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(f.x,f.y-2,50,6,0,0,TAU);ctx.stroke()}}
  else if(f.k==="ghost")drawGhost(f);
  else if(f.k==="wisp"){const s=1+Math.sin(f.t*6)*.07;ctx.drawImage(sp("wisp"),f.x-19*s,f.y-19*s,38*s,38*s)}
  else{const fl=Math.sin(time*16+f.x)*9;ctx.save();ctx.translate(f.x,f.y);
  ctx.fillStyle="#1c0f2c";ctx.strokeStyle="#0a0510";ctx.lineWidth=1.2;
  for(const sd of[-1,1]){ctx.fillStyle="#1c0f2c";ctx.beginPath();ctx.moveTo(sd*4,-2);ctx.quadraticCurveTo(sd*18,-14-fl,sd*30,-8-fl*1.4);ctx.lineTo(sd*24,-3-fl*.5);ctx.lineTo(sd*27,3-fl*.3);ctx.lineTo(sd*18,1);ctx.lineTo(sd*18,8);ctx.lineTo(sd*10,4);ctx.lineTo(sd*4,8);ctx.closePath();ctx.fill();ctx.stroke();ctx.strokeStyle="rgba(200,50,120,.65)";ctx.beginPath();ctx.moveTo(sd*4,-2);ctx.quadraticCurveTo(sd*18,-14-fl,sd*30,-8-fl*1.4);ctx.stroke();ctx.strokeStyle="#0a0510"}
  ctx.fillStyle="#2a1840";ctx.beginPath();ctx.ellipse(0,1,7,8,0,0,TAU);ctx.fill();ctx.stroke();
  poly(ctx,[-6,-4,-8,-14,-2,-6],"#2a1840");poly(ctx,[6,-4,8,-14,2,-6],"#2a1840");
  glow(ctx,-3,-1,8,"rgba(255,40,60,.95)","rgba(255,0,0,0)");glow(ctx,3,-1,8,"rgba(255,40,60,.95)","rgba(255,0,0,0)");
  ctx.fillStyle="#ff4a5a";ctx.fillRect(-4.6,-2,3,2);ctx.fillRect(1.6,-2,3,2);
  poly(ctx,[-3,5,-2,9.5,-1,5],"#fff");poly(ctx,[1,5,2,9.5,3,5],"#fff");ctx.restore()}
}}
function drawBoss(){
 if(!boss)return;const b=boss,fl=b.fl>0&&((time*30)|0)%2;
 if(b.k===1){const x=b.x,y=b.y,f=b.face||1;ctx.save();ctx.translate(x,y);ctx.globalAlpha=b.dead?Math.max(0,bossDeadT/2):1;
  const tele=b.st===2||b.st===1;glow(ctx,0,0,80,tele?"rgba(255,90,90,.45)":"rgba(190,40,120,.38)","rgba(100,120,255,0)");
  ctx.fillStyle=fl?"#ffffff":"#1c1030";ctx.beginPath();ctx.moveTo(-24,-10);ctx.quadraticCurveTo(-30,20,-26,38);for(let i=0;i<5;i++)ctx.lineTo(-26+i*13,38+(i%2?-10:6)+Math.sin(time*6+i)*3);ctx.quadraticCurveTo(30,20,24,-10);ctx.quadraticCurveTo(0,-38,-24,-10);ctx.fill();
  ctx.fillStyle=fl?"#fff":"#2e1a4c";ctx.beginPath();ctx.ellipse(0,-14,17,19,0,0,TAU);ctx.fill();poly(ctx,[-12,-28,-23,-54,-6,-32],"#d8cdbf");poly(ctx,[12,-28,23,-54,6,-32],"#d8cdbf");ctx.fillStyle="#0a0e24";ctx.beginPath();ctx.ellipse(f*3,-12,11,13,0,0,TAU);ctx.fill();
  ctx.fillStyle=tele?"#ff5a5a":"#ff2a4a";ctx.fillRect(f*3-7,-16,5,4);ctx.fillRect(f*3+3,-16,5,4);
  ctx.strokeStyle="rgba(170,60,120,.85)";ctx.lineWidth=4;ctx.lineCap="round";ctx.beginPath();ctx.moveTo(-18,0);ctx.lineTo(-38,8+Math.sin(time*4)*5);ctx.moveTo(18,0);ctx.lineTo(38,8+Math.cos(time*4)*5);ctx.stroke();ctx.restore()}
 else if(b.k===2){const x=b.x,y=GY,lean=b.st===3?12:0,tele=b.st===2||b.st===4;ctx.save();ctx.translate(x,y);ctx.globalAlpha=b.dead?Math.max(0,bossDeadT/2):1;
  const col=fl?"#ffffff":"#2a1c16",dk=fl?"#fff":"#1a110d";
  ctx.fillStyle=col;ctx.beginPath();ctx.moveTo(-58,0);ctx.lineTo(-40,-170+lean);ctx.lineTo(40,-170+lean);ctx.lineTo(58,0);ctx.closePath();ctx.fill();ctx.strokeStyle=dk;ctx.lineWidth=3;ctx.beginPath();for(let i=-30;i<=30;i+=20){ctx.moveTo(i,0);ctx.lineTo(i*.7,-150)}ctx.stroke();
  ctx.lineCap="round";ctx.lineWidth=16;ctx.strokeStyle=col;const up=tele?-1:0;ctx.beginPath();ctx.moveTo(-40,-130);ctx.lineTo(-90,-110+up*70);ctx.lineTo(-104,-80+up*80);ctx.moveTo(40,-130);ctx.lineTo(84,-100);ctx.lineTo(96,-60);ctx.stroke();
  for(let i=0;i<4;i++){const w=96-i*18,yy=-150-i*38+lean;poly(ctx,[-w/2,yy,0,yy-52,w/2,yy],i%2?"#0a1612":"#08120f");poly(ctx,[-w*.3,yy-14,0,yy-52,w*.3,yy-14],"#e8f4ff")}
  const eye=b.st===3?"#ff4a4a":(tele?"#ff9a3a":"#ff3030");glow(ctx,-16,-146+lean,16,"rgba(255,60,50,.7)");glow(ctx,16,-146+lean,16,"rgba(255,60,50,.7)");ctx.fillStyle=eye;ctx.beginPath();ctx.ellipse(-16,-146+lean,7,5,0,0,TAU);ctx.ellipse(16,-146+lean,7,5,0,0,TAU);ctx.fill();ctx.fillStyle="#1b120e";ctx.beginPath();ctx.ellipse(0,-124+lean,14,8+(tele?5:0),0,0,TAU);ctx.fill();
  const pulse=b.st===3?.7+.3*Math.sin(time*10):.18;glow(ctx,0,-90,34,"rgba(255,90,70,"+pulse+")","rgba(255,40,40,0)");ctx.fillStyle="rgba(255,120,100,"+(b.st===3?.95:.4)+")";ctx.beginPath();ctx.arc(0,-90,b.st===3?13:8,0,TAU);ctx.fill();ctx.restore();
  for(const r of b.roots){if(r.a>0){ctx.fillStyle="#6a4a35";ctx.beginPath();ctx.moveTo(r.x-18,GY);ctx.lineTo(r.x-4,GY-96*Math.min(1,r.a*5+.2));ctx.lineTo(r.x+4,GY-80);ctx.lineTo(r.x+18,GY);ctx.fill()}else{ctx.strokeStyle="rgba(255,100,90,"+(.5+.4*Math.sin(time*30))+")";ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(r.x-20,GY-2);ctx.lineTo(r.x+20,GY-2);ctx.moveTo(r.x,GY-8);ctx.lineTo(r.x,GY-70);ctx.stroke()}}}
 else{for(let i=0;i<3;i++){const hx=b.holes[i],act=(b.st===1&&b.hi===i);ctx.strokeStyle=act?"rgba(255,120,110,"+(.5+.5*Math.sin(time*26))+")":"rgba(190,232,255,.5)";ctx.lineWidth=act?3:2;ctx.beginPath();ctx.ellipse(hx,GY+1,act?46:40,6,0,0,TAU);ctx.stroke();if(act){ctx.fillStyle="rgba(255,120,110,.2)";ctx.fill()}}
  if(b.st>=2&&b.hy<GY+50){const hx=b.hx,hy=b.hy,f=sgn(P.x-hx);ctx.save();ctx.globalAlpha=b.dead?Math.max(0,bossDeadT/2):1;ctx.lineCap="round";ctx.strokeStyle=fl?"#fff":"#1c2244";ctx.lineWidth=42;ctx.beginPath();ctx.moveTo(hx,GY+30);ctx.quadraticCurveTo(hx-f*14+Math.sin(time*3)*8,(GY+hy)/2,hx,hy+6);ctx.stroke();ctx.strokeStyle=fl?"#fff":"#33306a";ctx.lineWidth=30;ctx.stroke();ctx.fillStyle="rgba(210,240,250,.55)";for(let i=1;i<5;i++){const t=i/5;ctx.beginPath();ctx.ellipse(hx,hy+(GY+20-hy)*t,12,3,0,0,TAU);ctx.fill()}
   ctx.fillStyle=fl?"#fff":"#262452";ctx.beginPath();ctx.ellipse(hx,hy,26,20,0,0,TAU);ctx.fill();ctx.beginPath();ctx.ellipse(hx+f*16,hy+6,18,11,0,0,TAU);ctx.fillStyle=fl?"#fff":"#33306a";ctx.fill();
   poly(ctx,[hx-12,hy-16,hx-4,hy-34,hx+2,hy-16],"#d6f0fb");poly(ctx,[hx-2,hy-18,hx+8,hy-36,hx+12,hy-16],"#d6f0fb");ctx.fillStyle="#ff2a2a";ctx.beginPath();ctx.ellipse(hx+f*8,hy-5,5,6,0,0,TAU);ctx.fill();ctx.fillStyle="#150a0a";ctx.fillRect(hx+f*8-1,hy-9,2,8);ctx.fillStyle="#fff";poly(ctx,[hx+f*14,hy+10,hx+f*18,hy+19,hx+f*22,hy+10],"#fff");ctx.restore()}}}
function drawShots(vx0,vx1){
 for(const s of shots){if(s.x<vx0||s.x>vx1)continue;
  if(s.own){ctx.drawImage(sp("spark"),s.x-14,s.y-14,28,28)}
  else if(s.k===2){ctx.fillStyle="#bfe8ff";ctx.beginPath();ctx.moveTo(s.x-12*sgn(s.vx),s.y+6);ctx.lineTo(s.x+4*sgn(s.vx),s.y-14);ctx.lineTo(s.x+12*sgn(s.vx),s.y+6);ctx.closePath();ctx.fill();ctx.strokeStyle="#5aa8d6";ctx.lineWidth=2;ctx.stroke()}
  else ctx.drawImage(sp(s.k===3?"cone":"bolt"),s.x-13,s.y-13,26,26)}}
function drawFlakes(vx0,vx1){const g=true;for(const f of fl){if(f.x<vx0-20||f.x>vx1+20)continue;const a=f.land&&f.age>6?clamp((7.5-f.age)/1.5,0,1):1;if(a<1)ctx.globalAlpha=a;
  const s=sp(f.big?(g?"fbgg":"fbg"):(g?"fsmg":"fsm")),d=SPD[f.big?(g?"fbgg":"fbg"):(g?"fsmg":"fsm")];ctx.drawImage(s,f.x-d[0]/2,f.y-d[1]/2,d[0],d[1]);if(a<1)ctx.globalAlpha=1}}
function drawParts(){for(let i=0;i<PC;i++){const p=parts[i];if(!p.on)continue;ctx.globalAlpha=clamp(p.l/p.m*1.4,0,1);ctx.fillStyle=p.c;ctx.fillRect(p.x-p.s/2,p.y-p.s/2,p.s,p.s)}ctx.globalAlpha=1}
function drawPlayer(){const c=cur(),o=OUT[SV.w[c.id].e];if(P.ground&&!P.dead){ctx.fillStyle="rgba(0,0,0,.4)";ctx.beginPath();ctx.ellipse(P.x+10,P.y+P.h,12,3,0,0,TAU);ctx.fill()}if(P.inv>0&&state==="play"&&((time*18)|0)%2)return;
 ctx.save();if(P.dead){ctx.translate(P.x+10,P.y+P.h);ctx.rotate(P.face*1.45);ctx.translate(-(P.x+10),-(P.y+P.h))}
 drawGirl(ctx,P.x+10,P.y+P.h,P.face,1,c,o,{ph:P.ph,mv:P.mv,air:!P.ground,vy:P.vy,atk:Math.max(P.atk,P.mel||0),t:time,vx:P.vx});ctx.restore();
 if(P.mel>0){const k=1-P.mel/.22;ctx.save();ctx.translate(P.x+10+P.face*18,P.y+22);ctx.scale(P.face,1);ctx.globalCompositeOperation="lighter";ctx.lineCap="round";ctx.strokeStyle="rgba(255,70,100,"+(1-k)+")";ctx.lineWidth=8*(1-k)+2;ctx.beginPath();ctx.arc(0,0,30+k*12,-1.1+k*.5,1.1+k*.5);ctx.stroke();ctx.strokeStyle="rgba(255,235,235,"+(1-k)+")";ctx.lineWidth=2.4;ctx.stroke();ctx.restore()}}
function drawDmgs(){if(!dmgs.length)return;ctx.textAlign="center";ctx.lineJoin="round";for(const q of dmgs){const a=clamp(q.t/.4,0,1);ctx.globalAlpha=a;ctx.font="900 "+((q.big?20:15)|0)+"px system-ui,sans-serif";ctx.lineWidth=3.4;ctx.strokeStyle="rgba(10,0,6,.95)";ctx.strokeText(q.txt,q.x,q.y);ctx.fillStyle=q.big?"#ffd84a":"#ff6a6a";ctx.fillText(q.txt,q.x,q.y)}ctx.globalAlpha=1}


/* ---------- lighting ---------- */
let _cx=0,_cy=0,_f=.25,LM=0;
function emit(x,y,rh,ah,gk,rg,ag){
 if(LM===0){lmg.globalAlpha=ah;const s=rh*_f;lmg.drawImage(lightImg,(x-_cx)*_f-s,(y-_cy)*_f-s,s*2,s*2)}
 else if(gk){ctx.globalAlpha=ag;ctx.drawImage(gls(gk),x-rg,y-rg,rg*2,rg*2)}}
function lights(vx0,vx1){
 const th=L.theme,RN=["pink","blue","yel","green"];
 if(state!=="dead")emit(P.x+10,P.y+18,215,.95,"warm",58,.26);else emit(P.x+10,P.y+30,90,.6,null,0,0);
 for(const q of L.br){if(q.x<vx0-200||q.x>vx1+200)continue;if(q.lit){const f=1+Math.sin(time*13+q.x)*.05;emit(q.x,q.y-40,200*f,.95,"warm",150*f,.62)}else emit(q.x,q.y-34,34,.28,"warm",20,.12)}
 for(const d of L.dec){if(d.x<vx0-220||d.x>vx1+220)continue;const k=d.k;
  if(k==="lamp")emit(d.x,d.y-64,160,.9,"warm",120,.55);
  else if(k==="house"&&d.v!==1)emit(d.x-DS.house[0]*d.s*.27,d.y-DS.house[1]*d.s*.35,120,.65,"warm",78,.5);
  else if(k==="bighouse")emit(d.x,d.y-34,240,.9,"green",140,.5);
  else if(k==="crys")emit(d.x,d.y-d.s*28,120,.85,"cool",86,.55)
  else if(k==="torch")emit(d.x,d.y-40*d.s,150,.85+Math.sin(time*11+d.x)*.06,"warm",110,.6)
  else if(k==="mush")emit(d.x,d.y-12*d.s,80,.75,"green",56,.6)
  else if(k==="stones")emit(d.x,d.y-DS.stones[1]*d.s*.5,120,.8,"cool",80,.5)
  else if(k==="tower")emit(d.x-DS.tower[0]*d.s*.12,d.y-DS.tower[1]*d.s*.6,110,.6,"warm",60,.45)
  else if(k==="serac")emit(d.x,d.y-60*d.s,110,.65,"cool",76,.35)
  else if(k==="fall")emit(d.x,d.y-90*d.s,130,.6,"cool",90,.3)}
 for(const c of L.cp){if(c.x<vx0-200||c.x>vx1+200)continue;if(c.on)emit(c.x,c.y-48,160,.92,"warm",115,.58);else emit(c.x,c.y-48,64,.32,"cool",34,.22)}
 for(const f of foes){if(f.dead||f.x<vx0-120||f.x>vx1+120)continue;
  if(f.k==="wisp")emit(f.x,f.y,120,.8,"red",74,.8);else if(f.k==="golem")emit(f.x,f.y-34,90,.6,"red",54,.5);else if(f.k==="wolf")emit(f.x+(f.dir||1)*16,f.y-18,50,.4,"red",18,.95);else if(f.k==="ghost")emit(f.x,f.y,110,.75,"cool",72,.55);else emit(f.x,f.y,40,.3,"red",14,.8)}
 for(const s of shots){if(s.x<vx0-80||s.x>vx1+80)continue;if(s.own)emit(s.x,s.y,110,.95,"gold",46,.95);else emit(s.x,s.y,76,.7,s.k===3?"green":"red",36,.85)}
 for(const f of fl){if(f.x<vx0-60||f.x>vx1+60)continue;if(f.big)emit(f.x,f.y,58,.75,th===1?"green":"gold",34,.7);else emit(f.x,f.y,30,.5,"white",17,.55)}
 for(const r of L.ru){if(r.x<vx0-120||r.x>vx1+120)continue;if(r.lit)emit(r.x,r.y-28,110,.92,RN[r.c],74,.75);else emit(r.x,r.y-28,38,.22,null,0,0)}
 for(const it of L.it){if(it.x<vx0-250||it.x>vx1+250)continue;
  if(it.k==="chest"){if(it.got)emit(it.x,it.y-22,120,.9,"gold",74,.7);else emit(it.x,it.y-16,56,.5,"gold",30,.38)}
  else if(it.k==="door"&&L.boss&&L.boss.dead)emit(it.x,it.y-60,280,1,"green",190,.62);
  else if(it.k==="map"&&!it.got)emit(it.x,it.y-30,110,.85,"gold",64,.65)}
 for(const g of L.gt){if(g.open||g.x<vx0-120||g.x>vx1+120)continue;emit(g.x+12,g.y+g.h/2,84,.55,"cool",64,.32)}
 for(const p of L.pt){if(p.x<vx0-120||p.x>vx1+120)continue;if(p.on)emit(p.x+p.w/2,p.y-10,66,.55,"green",46,.5)}
 for(const n of L.npc){if(n.st===2)continue;emit(n.x+(P.x<n.x?-12:12),n.y-18,180,.92,"warm",92,.6)}
 if(boss&&!boss.dead){const b=boss;
  if(b.k===1)emit(b.x,b.y,280,1,b.st===1||b.st===2?"red":"blue",120,.5);
  else if(b.k===2){emit(b.x,GY-130,310,.92,"green",130,.4);if(b.st===3)emit(b.x,GY-90,170,1,"green",110,.85)}
  else{if(b.st>=2)emit(b.hx,b.hy,250,1,"cool",110,.5);if(b.st===1)emit(b.hx,GY,130,.8,"red",90,.6)}}}
function lightPass(){
 const p=PAL[L.theme];lmg.globalCompositeOperation="source-over";lmg.globalAlpha=1;lmg.clearRect(0,0,lw,lh);
 const md=moodAt(P.x);lmg.fillStyle="rgba("+p.dark+","+(Math.min(.9,md.da+.22)*(1-flash*.5))+")";lmg.fillRect(0,0,lw,lh);
 for(const c of L.cave){lmg.fillStyle="rgba(2,6,16,.45)";lmg.fillRect((c.x1-_cx)*_f,(c.y1-_cy)*_f,(c.x2-c.x1)*_f,lh*4)}
 lmg.globalCompositeOperation="destination-out";LM=0;lights(_cx-70,_cx+Wl+70);lmg.globalAlpha=1;
 ctx.imageSmoothingEnabled=true;ctx.drawImage(lm,0,0,Wl,Hl)}

/* ---------- frame ---------- */
function draw(){
 ctx.setTransform(1,0,0,1,0,0);ctx.fillStyle="#02050c";ctx.fillRect(0,0,cv.width,cv.height);ctx.setTransform(KS,0,0,KS,0,0);
 let cx=cam.x,cy=cam.y;if(shake>0){cx+=(R()-.5)*shake*16;cy+=(R()-.5)*shake*11}
 cx=Math.round(cx*KS)/KS;cy=Math.round(cy*KS)/KS;_cx=cx;_cy=cy;_f=lw/Wl;
 drawBG(cx,cy);
 const vx0=cx-70,vx1=cx+Wl+70;
 ctx.save();ctx.translate(-cx,-cy);
 drawRooms(vx0,vx1);drawDeco(vx0,vx1,false);drawWater(cx,cy,vx0,vx1);drawGround(cx,cy,vx0,vx1);drawPlats(vx0,vx1);
 for(const c of L.cave){ctx.fillStyle="rgba(3,9,24,.4)";ctx.fillRect(c.x1,c.y1,c.x2-c.x1,1700)}
 drawDeco(vx0,vx1,true);drawObjs(vx0,vx1);drawFoes(vx0,vx1);drawBoss();drawPlayer();drawShots(vx0,vx1);drawFlakes(vx0,vx1);drawParts();drawDmgs();
 ctx.restore();
 ctx.globalAlpha=.75;tile(fogT,.8,GY-34-cy-120,180,cx,time*26);ctx.globalAlpha=1;
 if(flash>0){ctx.fillStyle="rgba(205,225,255,"+flash*.26+")";ctx.fillRect(0,0,Wl,Hl)}
 lightPass();
 if(MD.a>0){ctx.globalCompositeOperation="lighter";ctx.fillStyle="rgba("+(MD.t[0]|0)+","+(MD.t[1]|0)+","+(MD.t[2]|0)+","+MD.a+")";ctx.fillRect(0,0,Wl,Hl);ctx.globalCompositeOperation="source-over"}
 ctx.save();ctx.translate(-cx,-cy);ctx.globalCompositeOperation="lighter";LM=1;lights(vx0,vx1);ctx.restore();ctx.globalCompositeOperation="source-over";ctx.globalAlpha=1;
 tile(fgB,1.35,Hl-120,120,cx);tile(fgT,1.2,0,90,cx);
 let wz=0;for(const w of L.wn)if(P.x>w.x1-200&&P.x<w.x2+100)wz=1;
 const stm=wz?.06+windNow*.16:0;
 if(stm>0){ctx.fillStyle="rgba(170,200,245,"+stm+")";ctx.fillRect(0,0,Wl,Hl);if(windNow>.05){ctx.strokeStyle="rgba(220,235,255,"+(.2+windNow*.3)+")";ctx.lineWidth=1.3;ctx.beginPath();for(let i=0;i<16;i++){const x=((i*131+time*(520+i*30))%(Wl+240))-120,y=(i*67+time*40)%Hl;ctx.moveTo(x,y);ctx.lineTo(x+48,y+5)}ctx.stroke()}}
 let snT=1;for(const z of (L.snz||[]))if(P.x>z[0]&&P.x<z[1])snT=z[2];if(wz)snT=Math.max(snT,2.6);snM+=(snT-snM)*Math.min(1,dtA*1.4);
 const wv=windNow*140+16+(snM>1.6?70:0),nS=Math.min(sn.length,Math.round(70*Math.min(1,qual/1.2)*snM));ctx.fillStyle="rgba(235,244,255,.85)";
 for(let i=0;i<nS;i++){const p=sn[i];p.y+=p.v*dtA*(.7+.5*snM);p.x+=(wv/Wl+Math.sin(time+p.p)*.02)*dtA*.9;if(p.y>1.02){p.y=-.02;p.x=R()}if(p.x>1.02)p.x=-.02;ctx.fillRect(p.x*Wl,p.y*Hl,p.s,p.s)}
 ctx.globalCompositeOperation="lighter";const mg=gls(L.theme===1?"green":L.theme===0?"red":"cool");
 const nM=Math.min(mt.length,Math.round(30*(L.theme===1?1.3:1)));for(let i=0;i<nM;i++){const p=mt[i];p.y-=p.v*dtA;p.x+=Math.sin(time*.6+p.p)*.012*dtA;if(p.y<-.05){p.y=1.05;p.x=R()}ctx.globalAlpha=.22+.2*Math.sin(time*1.4+p.p);ctx.drawImage(mg,p.x*Wl-p.s,p.y*Hl-p.s,p.s*2,p.s*2)}
 ctx.globalCompositeOperation="source-over";ctx.globalAlpha=1;
 if(vig)ctx.drawImage(vig,0,0,Wl,Hl);
 if(hurtFlash>0){ctx.fillStyle="rgba(255,50,70,"+hurtFlash*.7+")";ctx.fillRect(0,0,Wl,Hl)}}

/* ---------- HUD ---------- */
S.en.opened="The way is open!";S.fa.opened="راه باز شد!";
const heart=on=>'<svg viewBox="0 0 24 28" class="grnh'+(on?"":" off")+'"><path d="M12 1C6 1 2.6 5.2 2.6 11c0 6.6 3.8 12 9.4 16 5.6-4 9.4-9.4 9.4-16C21.400 5.200 18 1 12 1z"/><path class="ey" d="M6.500 11c2.600-.2 4.400 1.200 5 3-2.600.4-4.800-.4-5-3zM17.500 11c-2.600-.2-4.400 1.200-5 3 2.600.4 4.800-.4 5-3z"/></svg>';
function paintHearts(){const n=P?P.hp:ST.maxHp,m=ST.maxHp,k=n+"/"+m;if(k===lastHearts)return;lastHearts=k;let h="";for(let i=0;i<m;i++)h+=heart(i<n);const e=$("grnhearts");e.classList.toggle("sm",m>8);e.innerHTML=h}
function paintFlakes(){$("grnfn").textContent=nf(SV.f)}
function hudBoss(show,name){$("grnboss").hidden=!show;if(name)$("grnbn").textContent=name}
function setBossBar(r){$("grnbf").style.transform="scaleX("+r+")"}
function toast(m){const e=$("grntoast");e.textContent=m;e.className="grntoast on";toastT=3.2}
function toastKey(k){toast(tr(k))}
let banT=0;
function bigToast(t,sub){const e=$("grnbanner");e.innerHTML="<small>"+sub+"</small><b>"+t+"</b>";e.className="grnbanner";void e.offsetWidth;e.className="grnbanner on";clearTimeout(banT);banT=setTimeout(()=>{e.className="grnbanner"},3600)}

/* ---------- dialogue ---------- */
let dlgFull="";
function openDlg(id,after){const lines=(S[lang].dl&&S[lang].dl[id])||S.en.dl[id];if(!lines){if(after)after();return}
 dlg={lines,i:0,after};state="dialog";keys.l=keys.r=keys.a=keys.j=0;$("grndlg").hidden=false;syncUI();showLine()}
function showLine(){const l=dlg.lines[dlg.i],sp=l[0],nm=sp==="n"?"":fmt((S[lang].spk&&S[lang].spk[sp])||S.en.spk[sp],{who:nameOf(cur())});
 $("grndn").textContent=nm;$("grndn").hidden=!nm;$("grndt").className=sp==="n"?"nar":"";dlgFull=l[1];txtN=0;$("grndt").textContent="";$("grndh").hidden=true}
function typeStep(dt){if(!dlg)return;if(txtN<dlgFull.length){const o=txtN|0;txtN=Math.min(dlgFull.length,txtN+dt*(lang==="fa"?40:55));if((txtN|0)!==o)$("grndt").textContent=dlgFull.slice(0,txtN|0)}else if($("grndh").hidden)$("grndh").hidden=false}
function advDlg(){if(!dlg)return;if(txtN<dlgFull.length){txtN=dlgFull.length;$("grndt").textContent=dlgFull;return}
 GA.sfx("gclick");dlg.i++;if(dlg.i>=dlg.lines.length){const a=dlg.after;dlg=null;$("grndlg").hidden=true;state="play";syncUI();if(a)a()}else showLine()}
function showMap(){openPanel("map")}

/* ---------- panels ---------- */
let panelKind="",backTo="main",storeChar="jumanah",storeSel=0,storeMsg="",resumeAfter="play";
const btn=(a,t,c,v)=>'<button class="btn '+(c||"")+'" data-a="'+a+'"'+(v!=null?' data-v="'+v+'"':"")+">"+t+"</button>";
const hasProg=()=>SV.ch>0||SV.cp>=0;
const statsHTML=()=>{const s=ST,mx=SV.lv>=100,need=mx?1:lvCost(SV.lv),p=mx?1:SV.xp/need,T=(a,b)=>'<div><span>'+a+'</span><b>'+b+'</b></div>';
 return '<div class="grnstats"><div class="grnlvl"><span>'+tr("lvl")+'</span><b>'+nf(SV.lv)+'<small>/'+nf(100)+'</small></b></div><span class="grnxpb"><i style="width:'+(p*100)+'%"></i></span><small>'+(mx?"MAX":nf(SV.xp)+" / "+nf(need)+" ❄")+'</small><div class="grnsg">'+T(tr("dmgl"),nf(Math.round(s.dmg*10)))+T(tr("hearts"),nf(s.maxHp))+T(tr("spdl"),"+"+nf(Math.round((s.spd-1)*100))+"%")+T(tr("frl"),nf(Math.round(.3/s.cd*100))+"%")+'</div></div>'};
const bal=()=>'<div class="grnbal"><svg viewBox="0 0 24 24" class="grnfi"><path d="M12 2v20M4 7l16 10M20 7L4 17"/></svg><b>'+nf(SV.f)+"</b> <span>"+tr("flakes")+"</span></div>";
function panelHTML(k){
 if(k==="main")return '<div class="gpanel grnp"><canvas id="grnprev" class="grnprev"></canvas><h3>'+tr("title")+"</h3><p>"+tr("tag")+"</p>"+bal()+statsHTML()+(hasProg()?btn("cont",tr("cont"),"primary"):"")+btn("new",tr("play"),hasProg()?"":"primary")+btn("chap",tr("chapters"))+btn("store",tr("store"))+btn("how",tr("how"))+btn("exit",tr("exit"))+"</div>";
 if(k==="pause")return '<div class="gpanel grnp"><h3>'+tr("paused")+"</h3>"+bal()+statsHTML()+btn("resume",tr("resume"),"primary")+btn("restartch",tr("restartch"))+btn("store",tr("store"))+btn("main",tr("main"))+"</div>";
 if(k==="how")return '<div class="gpanel grnp"><h3>'+tr("how")+'</h3><ol class="rl">'+tr("how_l").map(x=>"<li>"+x+"</li>").join("")+"</ol>"+btn("back",tr("back"),"primary")+"</div>";
 if(k==="chap"){let h='<div class="gpanel grnp"><h3>'+tr("chapters")+"</h3>";for(let i=0;i<3;i++){const ok=i<SV.u;h+='<button class="grnch'+(ok?"":" lock")+'" data-a="'+(ok?"go":"lockd")+'" data-v="'+i+'"><b>'+fmt(tr("chapter"),{n:nf(i+1)})+" · "+tr("cn")[i]+"</b><span>"+(ok?tr("cd")[i]:tr("locked"))+"</span></button>"}return h+btn("back",tr("back"))+"</div>"}
 if(k==="store"){const c=CHARS.find(x=>x.id===storeChar),w=SV.w[c.id],o=OUT[storeSel],owned=w.o.includes(storeSel),eq=w.e===storeSel;
  let h='<div class="gpanel grnp grnst">'+bal()+'<div class="grntabs">'+CHARS.map(x=>'<button class="grntab'+(x.id===c.id?" on":"")+'" data-a="tab" data-v="'+x.id+'">'+nameOf(x)+"</button>").join("")+'</div><canvas id="grnprev" class="grnprev"></canvas><p class="grnperk">'+tr("perk_"+c.id)+'</p><div class="grnouts">';
  OUT.forEach((q,i)=>{const ow=w.o.includes(i);h+='<button class="grnout'+(i===storeSel?" sel":"")+'" data-a="out" data-v="'+i+'"><i style="background:linear-gradient(135deg,'+q.coat+" 58%,"+q.trim+')"></i><span>'+tr("on")[i]+"</span><em>"+(w.e===i?"✓ "+tr("worn"):ow?tr("owned"):"❄ "+nf(q.p))+"</em></button>"});
  h+="</div>"+(storeMsg?'<p class="grnerr">'+storeMsg+"</p>":"");
  h+=eq?'<button class="btn" disabled>'+tr("worn")+"</button>":owned?btn("wear",tr("wear"),"primary"):btn("buy",tr("buy")+" · ❄ "+nf(o.p),"primary");
  return h+btn("back",tr("back"))+"</div>"}
 if(k==="dead")return '<div class="gpanel grnp"><h3>'+tr("dead")+"</h3><p>"+tr("dead2")+"</p>"+btn("retry",tr("retry"),"primary")+btn("main",tr("main"))+"</div>";
 if(k==="done")return '<div class="gpanel grnp"><h3>'+tr("done")+"</h3><p>"+tr("cn")[ch]+"</p>"+'<div class="grnbal"><b>+'+nf(got)+"</b> <span>"+tr("got")+"</span></div>"+statsHTML()+(ch<2?btn("next",tr("next"),"primary"):"")+btn("main",tr("again"))+"</div>";
 if(k==="tbc")return '<div class="gpanel grnp grntbc"><h2>'+tr("tbc")+"</h2><p>"+tr("tbcs")+"</p>"+btn("main",tr("again"),"primary")+"</div>";
 if(k==="map")return '<div class="gpanel grnp grnmap"><h3>'+tr("mapfound")+'</h3><svg viewBox="0 0 300 180" class="grnmapsvg"><rect x="4" y="4" width="292" height="172" rx="10" fill="#e9d6a4" stroke="#8a5a2a" stroke-width="3"/><path d="M30 140 C70 120 90 150 120 120 S170 70 200 90 S250 50 270 36" fill="none" stroke="#a0522d" stroke-width="3" stroke-dasharray="7 6" stroke-linecap="round"/><g fill="#6d4a2a"><path d="M26 146l8-16 8 16z"/></g><g fill="#2f7a4f"><path d="M104 128l8-18 8 18zM116 126l8-18 8 18z"/></g><path d="M178 100c10-8 24-6 30 2" stroke="#4a86b8" stroke-width="5" fill="none"/><rect x="170" y="98" width="46" height="14" rx="7" fill="#9fd4f0" opacity=".8"/><circle cx="270" cy="36" r="12" fill="#58f0a8"/><path d="M270 30v12M265 34l5 4 5-4" stroke="#0f5a3c" stroke-width="2" fill="none"/></svg>'+btn("okmap",tr("ok"),"primary")+"</div>";
 return ""}
function openPanel(k){releaseAll();
 if(k!=="map"||state!=="menu"){if(state==="play"||state==="dialog")state="menu"}
 panelKind=k;const o=$("grnov");o.innerHTML=panelHTML(k);o.hidden=false;o.scrollTop=0;syncUI();
 if(k==="main"||k==="store")startPrev();else stopPrev()}
function closePanel(){panelKind="";$("grnov").hidden=true;stopPrev();syncUI()}
function syncUI(){const showHud=L&&state!=="idle"&&!(["main","chap","how"].includes(panelKind)||(panelKind==="store"&&backTo==="main"));
 $("grnhud").hidden=!showHud;$("grnpad").hidden=!(state==="play");page.classList.toggle("playing",state!=="menu"&&state!=="idle"&&!panelKind)}
function toMain(){state="menu";dlg=null;$("grndlg").hidden=true;hudBoss(false);GA.play("gmenu");backTo="main";openPanel("main")}
let prevRaf=0;
function stopPrev(){cancelAnimationFrame(prevRaf);prevRaf=0}
function startPrev(){stopPrev();const c=$("grnprev");if(!c)return;const d=Math.min(2,window.devicePixelRatio||1),w=c.clientWidth||150,h=c.clientHeight||190;c.width=w*d;c.height=h*d;const g=c.getContext("2d");
 const loop=t=>{if(!c.isConnected)return;prevRaf=requestAnimationFrame(loop);const tt=t/1000;g.setTransform(d,0,0,d,0,0);
  const q=g.createLinearGradient(0,0,0,h);q.addColorStop(0,"#16264f");q.addColorStop(1,"#4a68a8");g.fillStyle=q;g.fillRect(0,0,w,h);
  g.fillStyle="#fff";for(let i=0;i<14;i++){g.globalAlpha=.4+.4*Math.sin(tt+i);g.fillRect((i*53)%w,(i*37+tt*10*(1+i%3))%h,1.6,1.6)}g.globalAlpha=1;
  g.fillStyle="#e8f1ff";g.fillRect(0,h-26,w,26);g.fillStyle="#fff";g.fillRect(0,h-26,w,4);
  const ci=panelKind==="store"?CHARS.find(x=>x.id===storeChar):cur(),oi=panelKind==="store"?storeSel:SV.w[ci.id].e;
  drawGirl(g,w/2,h-22,1,Math.min(3.1,h/62),ci,OUT[oi],{t:tt,ph:0,mv:0})};
 prevRaf=requestAnimationFrame(loop)}
function act(a,v){
 switch(a){
 case"cont":enterFS();startCh(SV.ch,SV.cp);break;
 case"new":enterFS();startCh(0,-1);break;
 case"chap":backTo=state==="menu"&&panelKind==="pause"?"pause":"main";openPanel("chap");break;
 case"go":if(+v<SV.u){enterFS();startCh(+v,-1)}break;
 case"lockd":GA.sfx("gdeny");break;
 case"store":backTo=panelKind==="pause"?"pause":"main";storeChar=SV.c;storeSel=SV.w[SV.c].e;storeMsg="";openPanel("store");break;
 case"how":backTo=panelKind==="pause"?"pause":"main";openPanel("how");break;
 case"back":storeMsg="";openPanel(backTo);break;
 case"exit":window.leaveGame();break;
 case"resume":closePanel();state="play";syncUI();GA.play(boss&&!boss.dead?"gboss":(ambNow||L.amb.some(x=>x.st===1))?"gboss":"gch"+(ch+1));break;
 case"restartch":startCh(ch,-1);break;
 case"retry":enterFS();startCh(ch,SV.cp);break;
 case"main":save();toMain();break;
 case"next":enterFS();startCh(ch+1,-1);break;
 case"tab":storeChar=v;SV.c=v;storeSel=SV.w[v].e;storeMsg="";save();openPanel("store");break;
 case"out":storeSel=+v;storeMsg="";openPanel("store");break;
 case"wear":SV.w[storeChar].e=storeSel;GA.sfx("gbuy");save();openPanel("store");break;
 case"buy":{const q=OUT[storeSel];if(SV.f>=q.p){SV.f-=q.p;SV.w[storeChar].o.push(storeSel);SV.w[storeChar].e=storeSel;storeMsg="";GA.sfx("gbuy");paintFlakes();save()}else{storeMsg=tr("need");GA.sfx("gdeny")}openPanel("store");break}
 case"okmap":closePanel();state="play";syncUI();break}}
$("grnov").addEventListener("click",e=>{const b=e.target.closest("[data-a]");if(b&&!b.disabled)act(b.dataset.a,b.dataset.v)});

/* ---------- input ---------- */
const KM={ArrowLeft:"l",KeyA:"l",ArrowRight:"r",KeyD:"r",ArrowUp:"j",KeyW:"j",Space:"j",KeyJ:"a",KeyX:"a",KeyZ:"a",KeyK:"m",KeyL:"m",KeyC:"m"};
function setKey(k,v){if(k==="j"&&v&&!keys.j)keys.jp=1;keys[k]=v}
addEventListener("keydown",e=>{if(!isOpen||e.ctrlKey||e.metaKey||e.altKey)return;
 if(e.code==="Escape"||e.code==="KeyP"){e.preventDefault();if(state==="play")openPanel("pause");else if(panelKind==="pause")act("resume");return}
 if(state==="dialog"){if(e.code==="Enter"||e.code==="Space"||e.code==="KeyE"){e.preventDefault();advDlg()}return}
 const k=KM[e.code];if(k&&state==="play"){e.preventDefault();setKey(k,1)}});
addEventListener("keyup",e=>{const k=KM[e.code];if(k)keys[k]=0});
$("grndlg").addEventListener("pointerdown",e=>{e.preventDefault();advDlg()});
let jSrc=0;function setJ(bit,on){const was=jSrc;if(on)jSrc|=bit;else jSrc&=~bit;if(jSrc&&!was)keys.jp=1;keys.j=jSrc?1:0}
const buzz=n=>{try{navigator.vibrate&&navigator.vibrate(n)}catch(_){}};
const joy=$("grnjoy"),jk=$("grnjk");let jid=null;
function joyAt(e){const r=joy.getBoundingClientRect(),R0=r.width/2;let dx=e.clientX-(r.left+R0),dy=e.clientY-(r.top+R0);if(page.classList.contains("rot")){const t=dx;dx=dy;dy=-t}const m=R0*.6,d=Math.hypot(dx,dy);if(d>m){dx*=m/d;dy*=m/d}
 jk.style.transform="translate("+dx+"px,"+dy+"px)";
 const dz=R0*.14;keys.l=dx<-dz?1:0;keys.r=dx>dz?1:0;setJ(1,dy<-R0*.3)}
function joyEnd(){jid=null;jk.style.transform="";keys.l=keys.r=0;setJ(1,0);joy.classList.remove("on")}
joy.addEventListener("pointerdown",e=>{e.preventDefault();if(state!=="play"||jid!==null)return;jid=e.pointerId;try{joy.setPointerCapture(jid)}catch(_){}joy.classList.add("on");buzz(8);joyAt(e)});
joy.addEventListener("pointermove",e=>{if(e.pointerId===jid){e.preventDefault();joyAt(e)}});
for(const ev of["pointerup","pointercancel","lostpointercapture"])joy.addEventListener(ev,e=>{if(e.pointerId===jid||ev==="lostpointercapture")joyEnd()});
joy.addEventListener("contextmenu",e=>e.preventDefault());
page.querySelectorAll(".grnb").forEach(b=>{const k=b.dataset.k;
 const on=e=>{e.preventDefault();if(state!=="play")return;try{b.setPointerCapture(e.pointerId)}catch(_){}buzz(k==="m"?18:10);if(k==="j")setJ(2,1);else keys[k]=1;b.classList.add("on")};
 const off=e=>{if(k==="j")setJ(2,0);else keys[k]=0;b.classList.remove("on")};
 b.addEventListener("pointerdown",on);b.addEventListener("pointerup",off);b.addEventListener("pointercancel",off);b.addEventListener("lostpointercapture",off);b.addEventListener("contextmenu",e=>e.preventDefault())});
function releaseAll(){keys.l=keys.r=keys.a=keys.m=0;jSrc=0;keys.j=0;jid=null;if(jk)jk.style.transform="";page.querySelectorAll(".grnb.on,.grnjoy.on").forEach(x=>x.classList.remove("on"))}
/* full screen */
const fsEl=()=>document.fullscreenElement||document.webkitFullscreenElement;
function enterFS(){const el=document.documentElement,f=el.requestFullscreen||el.webkitRequestFullscreen;
 const lock=()=>{try{screen.orientation&&screen.orientation.lock&&screen.orientation.lock("landscape").then(applyRot,()=>{})}catch(_){}};
 if(f&&!fsEl()){try{const p=f.call(el,{navigationUI:"hide"});if(p&&p.then)p.then(lock,()=>{});else lock()}catch(_){}}else lock();applyRot()}
function applyRot(){const on=isOpen&&matchMedia("(orientation:portrait)").matches;page.classList.toggle("rot",on);if(isOpen)setTimeout(resize,60)}
window.addEventListener("orientationchange",()=>setTimeout(applyRot,120));window.addEventListener("resize",()=>{if(isOpen)applyRot()});
function exitFS(){try{if(fsEl()){const f=document.exitFullscreen||document.webkitExitFullscreen;if(f){const p=f.call(document);if(p&&p.catch)p.catch(()=>{})}}}catch(_){}}
const _fsc=()=>{if(isOpen)setTimeout(resize,150)};document.addEventListener("fullscreenchange",_fsc);document.addEventListener("webkitfullscreenchange",_fsc);
$("grnmenu").onclick=()=>{if(state==="play")openPanel("pause");else if(panelKind==="pause")act("resume");else if(state!=="idle"&&panelKind!=="main"&&state!=="end"&&state!=="dead")toMain()};
$("grnfs").onclick=()=>{if(fsEl())exitFS();else enterFS()};
$("grnrestart").onclick=()=>{if(L&&(state==="play"||state==="dead"||panelKind==="pause"))startCh(ch,SV.cp)};
GA.ui(page.querySelector(".gtop"),$("grnrestart"));

/* ---------- size, loop ---------- */
function resize(){W=Math.max(220,gmain.clientWidth|0);H=Math.max(200,gmain.clientHeight|0);dpr=Math.min(window.devicePixelRatio||1,qual);
 sc=H/H0;if(W/sc<520)sc=Math.max(W/520,.5);sc=Math.min(sc,2.4);Wl=W/sc;Hl=H/sc;KS=sc*dpr;cv.width=Math.ceil(W*dpr);cv.height=Math.ceil(H*dpr);SC.clear();buildBG()}
if(window.ResizeObserver)new ResizeObserver(()=>{if(isOpen)resize()}).observe(gmain);else addEventListener("resize",()=>{if(isOpen)resize()});
let accT=0,accN=0;
function frame(ts){raf=requestAnimationFrame(frame);if(!isOpen)return;let dt=(ts-last)/1000;last=ts;if(!(dt>0))dt=1/60;if(dt>.1)dt=.1;dtA=dt;
 accT+=dt;if(++accN>=120){const av=accT/accN;accT=accN=0;if(av>.026&&qual>.8){qual=Math.max(.75,qual-.35);resize()}}
 if(state==="menu"||state==="idle")time+=dt;else{let a=dt;while(a>0){const h=Math.min(a,1/30);update(h);a-=h}}
 draw()}
document.addEventListener("visibilitychange",()=>{if(document.hidden&&isOpen&&state==="play")openPanel("pause")});

/* ---------- open / close ---------- */
function open(){isOpen=true;enterFS();page.addEventListener("pointerdown",enterFS,{once:true,capture:true});resize();last=performance.now();
 if(!L){L=BUILD[Math.min(SV.ch,2)]();SC.clear();buildBG();resetPlayer(300,GY-40);cam.x=100;cam.y=0;foes=[]}
 state="menu";toMain();paintFlakes();paintHearts();paintXp();paintLabels();if(!raf)raf=requestAnimationFrame(frame)}
function close(){isOpen=false;cancelAnimationFrame(raf);raf=0;stopPrev();GA.stop();releaseAll();exitFS();page.classList.remove("playing","rot");try{screen.orientation&&screen.orientation.unlock&&screen.orientation.unlock()}catch(_){}save()}
function relang(){const r=page.querySelector(".gtop b");if(r)r.textContent=T[lang].gm10;if(!L)return;
 if(state!=="idle"&&ch>=0)$("grnchn").textContent=fmt(tr("chapter"),{n:nf(ch+1)})+" · "+tr("cn")[ch];
 if(panelKind)$("grnov").innerHTML=panelHTML(panelKind);if(panelKind==="main"||panelKind==="store")startPrev();paintFlakes();
 if(boss)$("grnbn").textContent=tr("b"+boss.k);paintLabels();paintXp();if(dlg)showLine()}
window.greenGame={open,close,relang};
})();

// ===== full-screen games: #game-ludo and #game-ship =====
(function(){
  const G={"#game-ludo":["ludopage","ludoGame"],"#game-ship":["shippage","shipGame"],"#game-quest":["questpage","questGame"],"#game-green":["grnpage","greenGame"]};
  let cur=null;
  function route(){
    const next=G[location.hash]||null;
    if(cur&&cur!==next){window[cur[1]].close();document.getElementById(cur[0]).classList.remove("open");if(!document.querySelector(".page.open"))document.body.style.overflow=""}
    if(next&&cur!==next){document.getElementById(next[0]).classList.add("open");document.body.style.overflow="hidden";window[next[1]].open()}
    cur=next;
  }
  window.leaveGame=()=>{if(history.state&&history.state.inApp)return history.back();try{history.replaceState(null,"",location.pathname+location.search)}catch(e){}route()};
  addEventListener("hashchange",route);
  const prev=setLang;setLang=function(l){prev(l);window.ludoGame.relang();window.shipGame.relang();window.questGame.relang();window.greenGame.relang();GA.paint()};
  setLang(lang);
  route();
})();
addEventListener("popstate",()=>{if(/^#game-(goal|mem|word|seq|pk)$/.test(location.hash))return;const o=id=>document.getElementById(id).classList.contains("open");if(o("game")&&window.__closeGoal)window.__closeGoal();if(o("gm2")&&window.__closeAll)window.__closeAll()});
(function(){const m=document.getElementById("welcome");if(!m)return;
const close=()=>{m.classList.remove("open");document.body.style.overflow=""};
document.getElementById("wlx").onclick=close;document.getElementById("wlgo").onclick=close;
m.addEventListener("click",e=>{if(e.target===m)close()});
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&m.classList.contains("open"))close()});
let seen=null;try{seen=sessionStorage.getItem("wl1")}catch(e){}
if(!seen&&!location.hash)setTimeout(()=>{if(document.querySelector(".page.open,.modal.open"))return;paintWelcome();m.classList.add("open");document.body.style.overflow="hidden";try{sessionStorage.setItem("wl1","1")}catch(e){}},500)})();
// ===== menu (left drawer): Games hub shortcut =====
(function(){const g=document.getElementById("drGames");if(!g)return;
 g.addEventListener("click",e=>{e.preventDefault();const o=document.getElementById("gopen");if(o)setTimeout(()=>o.click(),60)})})();
