/* ===== Game audio: generated sound effects + one music track per game, with mute toggles ===== */
const GA=(()=>{
const ld=k=>{try{return localStorage.getItem(k)}catch(e){return null}},sv=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}};
let ac,mg,sg,nb,bus,cur="",timer=0,step=0,next=0,mOn=ld("ga_m")!=="0",sOn=ld("ga_s")!=="0";
const P=s=>s.split(" ").map(x=>x==="."?null:+x),B=a=>a.flatMap(n=>[n,null,null,null,n,null,null,null]),BP=a=>a.flatMap(n=>Array(8).fill(n));
const TR={
goal:{bpm:138,r:60,lw:"square",lv:.07,bw:"triangle",bv:.2,d:1,g:.5,l:P("0 . 4 . 7 . 4 . 9 . 7 . 4 . 2 . 5 . 9 . 12 . 9 . 7 . 4 . 7 . 2 ."),b:B([-12,-15,-7,-5])},
mem:{bpm:84,r:67,lw:"sine",lv:.12,bw:"sine",bv:.16,d:0,g:.5,l:P("0 . 4 . 7 . 12 . 9 . 7 . 4 . 2 . 4 . 7 . 9 . 7 . 4 . 2 . 0 . . ."),b:B([-12,-15,-19,-12])},
word:{bpm:112,r:62,lw:"triangle",lv:.13,bw:"sine",bv:.16,d:0,g:.5,l:P("0 . 2 . 4 . 7 . 4 . 2 . 0 . -3 . 2 . 4 . 7 . 9 . 7 . 4 . 2 . 0 ."),b:B([-12,-15,-17,-12])},
seq:{bpm:72,r:57,lw:"sine",lv:.1,bw:"sine",bv:.14,d:0,g:.3,l:P("0 . . . 7 . . . 4 . . . 12 . . . 9 . . . 7 . . . 4 . . . 2 . . ."),b:B([-12,-9,-5,-7])},
pk:{bpm:126,r:55,lw:"sawtooth",lv:.05,bw:"triangle",bv:.22,d:1,g:.5,l:P("7 . 7 . 10 . 7 . 5 . 5 . 8 . 5 . 7 . 7 . 10 . 12 . 11 . 14 . 11 . 7 ."),b:B([-12,-16,-9,-17])},
ludo:{bpm:118,r:60,lw:"triangle",lv:.12,bw:"triangle",bv:.2,d:0,g:.5,l:P("0 . 4 . 7 . 4 . 5 . 9 . 12 . 9 . 7 . 11 . 14 . 11 . 12 . 7 . 4 . 0 ."),b:B([-12,-7,-5,-12])},
ship:{bpm:148,r:57,lw:"sawtooth",lv:.045,bw:"square",bv:.07,d:1,g:.5,p:1,l:P("0 . 3 . 7 . 3 . 0 . 3 . 8 . 7 . 12 . 10 . 7 . 3 . 5 . 7 . 8 . 7 ."),b:BP([-12,-12,-9,-7])}};
const FX={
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
level:[[0,600,600,.1,"square",.1],[.1,800,800,.1,"square",.1],[.2,1000,1000,.2,"square",.1]]};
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
ex_t:"Explore",ex_s:"Choose a category to get started.",cat_tools:"Tools",cat_tools_d:"Date & time and a calculator.",cat_games:"Games",cat_games_d:"Quick games to play and enjoy.",cat_market:"Market",cat_market_d:"Subscriptions and services you can buy.",nav_home:"Home",d_bio:"Teaching English, exploring tech, cheering for football and always up for a good movie.",d_mail:"Email me",g_menu:"Games",g_t:"Goal Rush",g_s:"Tap the ball as many times as you can in 20 seconds!",g_hi:"Ready?",g_score:"Score",g_time:"Time",g_best:"Best",g_play:"Play",g_again:"Play again",g_over:"Time’s up! You scored {n}",hint:"Tap to open the menu",nav_test:"English Test",h_t:"Choose a game",gm1:"Goal Rush",gm2:"Memory Match",gm3:"Word Scramble",gm4:"Pattern Memory",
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
ex_t:"کشف کن",ex_s:"یه دسته‌بندی انتخاب کن تا شروع کنیم.",cat_tools:"ابزارها",cat_tools_d:"تاریخ و زمان و ماشین حساب.",cat_games:"بازی‌ها",cat_games_d:"بازی‌های سریع برای سرگرمی.",cat_market:"فروشگاه",cat_market_d:"اشتراک‌ها و خدماتی که می‌تونی بخری.",nav_home:"خانه",d_bio:"درس می‌دم، با تکنولوژی ور می‌رم، فوتبال می‌بینم و همیشه آماده‌ی یه فیلم خوبم.",d_mail:"بهم ایمیل بزن",g_menu:"بازی‌ها",g_t:"توپ رو بزن!",g_s:"تو ۲۰ ثانیه تا می‌تونی روی توپ بزن!",g_hi:"آماده‌ای؟",g_score:"امتیاز",g_time:"زمان",g_best:"رکورد",g_play:"شروع",g_again:"دوباره",g_over:"وقت تموم شد! امتیازت: {n}",hint:"بزن منو باز شه",nav_test:"آزمون انگلیسی",h_t:"یه بازی انتخاب کن",gm1:"توپ رو بزن",gm2:"جور کردن کارت‌ها",gm3:"کلمه‌های درهم",gm4:"حافظه الگو",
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
const WLFACE="data:image/jpeg;base64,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";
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
document.querySelectorAll(".hubb").forEach(b=>b.onclick=()=>{hub.classList.remove("open");const g=b.dataset.g;if(g!=="ludo"&&g!=="ship"){try{history.pushState({inApp:1},"","#game-"+g)}catch(e){}}
  if(g==="ludo"||g==="ship"){document.body.style.overflow="";location.hash="game-"+g}else if(g==="goal")window.openGoal();else{gm2.classList.add("open");document.body.style.overflow="hidden";({mem,word,seq,pk})[g]()}});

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
Object.assign(T.en,{learn_t:"Learn English for free",learn_d:"Level test, grammar, vocabulary and reading.",bt_t:"Football Bet",bt_cat_d:"Bet your $100 on live matches. Just for fun!",bt_s:"Pick a match, pick a result and watch the odds move.",bt_note:"Play money only. Odds change with the score and the clock.",bt_matches:"Matches",bt_bal:"Balance",bt_live:"LIVE",bt_soon:"Starts in {t}",bt_ft:"Full time",bt_watch:"Watch",bt_draw:"Draw",bt_place:"Place bet",bt_all:"All in",bt_mybets:"My bets",bt_won:"Won",bt_lost:"Lost",bt_pend:"Pending",bt_nomoney:"Not enough balance",bt_min:"Minimum bet is $1",bt_win:"Win {x}",bt_gift_t:"You’re out of money!",bt_gift_d:"Here’s $5 on us. Spend it wisely.",bt_gift_b:"Claim $5",bt_goal:"GOAL!",bt_ko:"Kick-off",bt_ht:"Half time",bt_ev:"Match events",bt_ph:"Amount ($)"});
Object.assign(T.fa,{learn_t:"آموزش رایگان انگلیسی",learn_d:"آزمون سطح، گرامر، لغات و خوندن.",bt_t:"پیش‌بینی فوتبال",bt_cat_d:"با ۱۰۰ دلار روی بازی‌های زنده شرط ببند. فقط برای سرگرمی!",bt_s:"یه بازی انتخاب کن، یه نتیجه رو بزن و ضریب‌ها رو دنبال کن.",bt_note:"فقط پول بازی. ضریب‌ها با نتیجه و زمان عوض می‌شن.",bt_matches:"بازی‌ها",bt_bal:"موجودی",bt_live:"زنده",bt_soon:"شروع تا {t}",bt_ft:"پایان بازی",bt_watch:"تماشا",bt_draw:"مساوی",bt_place:"ثبت شرط",bt_all:"همه",bt_mybets:"شرط‌های من",bt_won:"برد",bt_lost:"باخت",bt_pend:"در انتظار",bt_nomoney:"موجودی کافی نیست",bt_min:"حداقل شرط ۱ دلاره",bt_win:"برد: {x}",bt_gift_t:"پولت تموم شد!",bt_gift_d:"۵ دلار هدیه از طرف ما. با فکر خرجش کن.",bt_gift_b:"دریافت ۵ دلار",bt_goal:"گل!",bt_ko:"شروع بازی",bt_ht:"پایان نیمه اول",bt_ev:"رویدادهای بازی",bt_ph:"مبلغ ($)"});
const TEAMS=[["Manchester City",93,"#6cabdd"],["Real Madrid",92,"#f2f2f2"],["Bayern Munich",91,"#dc052d"],["Barcelona",90,"#a50044"],["Liverpool",90,"#c8102e"],["Arsenal",89,"#ef0107"],["PSG",88,"#004170"],["Inter Milan",87,"#0b4ea2"],["Atlético Madrid",85,"#cb3524"],["Borussia Dortmund",83,"#fde100"],["Chelsea",83,"#034694"],["Juventus",82,"#333333"],["AC Milan",82,"#fb090b"],["Napoli",81,"#12a0d7"],["Manchester United",80,"#da291c"],["Tottenham",80,"#132257"],["Benfica",78,"#e30613"],["Porto",77,"#003f8a"],["Ajax",76,"#d2122e"],["Galatasaray",74,"#fdb913"],["Lyon",73,"#1a3f8f"],["Valencia",70,"#f58220"],["Bournemouth",68,"#da291c"],["Persepolis",66,"#d71920"],["Esteghlal",66,"#1e5bc6"]];
const CASH_UNTIL=60,CASH_FEE=.05; // cash out is open up to this match minute
const SPM=1.5; // real seconds per match minute (set to 60 for a true 90-minute clock)
const fm=c=>"$"+(c/100).toFixed(2),mmss=t=>{t=Math.max(0,Math.ceil(t));return Math.floor(t/60)+":"+String(t%60).padStart(2,"0")};
Object.assign(T.en,{bt_s:"Pick a match, pick a result and watch the odds move.",bt_vtab:"Matches",bt_rtab:"Real games",bt_htab:"History",bt_vnote:"Simulated matches. Play money only. Odds change with the score and the clock.",bt_rnote:"Real matches from top leagues. Play money only. Bets settle automatically when the match ends.",bt_open:"Open bets",bt_cash:"Cash out {x}",bt_cancel:"Cancel · refund {x}",bt_cashed:"Cashed out",bt_hs_net:"Net",bt_f_all:"All",bt_clear:"Clear history",bt_hist_empty:"No finished bets yet.",bt_virtual:"Virtual",bt_real:"Real",bt_loading:"Loading real matches…",bt_rfail:"Couldn’t load real matches. Check your connection and try again.",bt_retry:"Retry",bt_rnone:"No matches in the next few days."});
Object.assign(T.fa,{bt_s:"یه بازی انتخاب کن، یه نتیجه رو بزن و ضریب‌ها رو دنبال کن.",bt_vtab:"بازی‌ها",bt_rtab:"بازی‌های واقعی",bt_htab:"تاریخچه",bt_vnote:"بازی‌های شبیه‌سازی‌شده. فقط پول بازی. ضریب‌ها با نتیجه و زمان عوض می‌شن.",bt_rnote:"بازی‌های واقعی از لیگ‌های معتبر. فقط پول بازی. بعد از پایان بازی نتیجه خودکار حساب می‌شه.",bt_open:"پیش‌بینی‌های باز",bt_cash:"برداشت زودهنگام {x}",bt_cancel:"لغو · بازگشت {x}",bt_cashed:"برداشت زودهنگام",bt_hs_net:"سود/زیان",bt_f_all:"همه",bt_clear:"پاک کردن تاریخچه",bt_hist_empty:"هنوز پیش‌بینی تمام‌شده‌ای نداری.",bt_virtual:"مجازی",bt_real:"واقعی",bt_loading:"در حال دریافت بازی‌های واقعی…",bt_rfail:"بازی‌های واقعی دریافت نشد. اینترنتت رو چک کن و دوباره امتحان کن.",bt_retry:"تلاش دوباره",bt_rnone:"تو چند روز آینده بازی‌ای نیست."});
Object.assign(T.en,{bt_vnote:"Simulated matches. Play money only. Odds change with the score and the clock. Cash out is open until minute 60.",bt_more:"More options",bt_btts:"Both teams score",bt_dc:"{t} wins or draws",bt_win:"{s} × {o} = {x}",bt_ret:"To return {x}",bt_closed:"Cash out closed",bt_lockres:"You bet on the match result, so all other options in this match are locked.",bt_lockalt:"Win and draw bets are locked because you chose another option in this match.",bt_cancelled:"Cancelled"});
Object.assign(T.fa,{bt_vnote:"بازی‌های شبیه‌سازی‌شده. فقط پول بازی. ضریب‌ها با نتیجه و زمان عوض می‌شن. برداشت زودهنگام تا دقیقه‌ی ۶۰ بازه.",bt_more:"گزینه‌های بیشتر",bt_btts:"هر دو تیم گل می‌زنن",bt_dc:"{t} می‌بره یا مساوی",bt_win:"⁦{s} × {o} = {x}⁩",bt_ret:"دریافتی در صورت برد: \u2066{x}\u2069",bt_closed:"برداشت زودهنگام بسته شد",bt_lockres:"روی نتیجه‌ی بازی شرط بستی، پس بقیه‌ی گزینه‌های این بازی قفل شدن.",bt_lockalt:"چون گزینه‌ی دیگه‌ای رو انتخاب کردی، شرط روی برد و مساوی این بازی قفل شده.",bt_cancelled:"لغو شد"});
Object.assign(T.en,{bt_yours:"Your odds",bt_ret:"Win:\u00a0{x} · Lose:\u00a0−\u2060{s}",bt_cash:"Cash out now {x}"});
Object.assign(T.fa,{bt_yours:"ضریب تو",bt_ret:"اگه ببری: ⁦{x}⁩ · اگه ببازی: ⁦−{s}⁩"});
const LGS=[["eng.1","Premier League","لیگ برتر انگلیس"],["esp.1","La Liga","لالیگا"],["ger.1","Bundesliga","بوندس‌لیگا"],["ita.1","Serie A","سری آ"],["fra.1","Ligue 1","لیگ ۱ فرانسه"],["uefa.champions","Champions League","لیگ قهرمانان اروپا"],["uefa.europa","Europa League","لیگ اروپا"],["irn.1","Persian Gulf Pro League","لیگ برتر ایران"]];
const lgName=s=>{const g=LGS.find(x=>x[0]===s);return g?(lang==="fa"?g[2]:g[1]):s};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const loc=()=>lang==="fa"?"fa-IR":"en-GB";
let bal=10000,bets=[],M=[],R=[],uid=0,bseq=0,watching=null,raf=0,started=false,tab="v",hf="all",rlg="all",rstate="idle",rbusy=false,rsig="",csig="";
try{const v=localStorage.getItem("bt_bal");if(v!==null&&!isNaN(+v))bal=Math.max(0,Math.round(+v))}catch(e){}
try{const s=JSON.parse(localStorage.getItem("bt_bets")||"[]");if(Array.isArray(s))bets=s.filter(b=>b&&b.id&&b.stake>0)}catch(e){}
bets.forEach(b=>{if(b.st==="p"&&b.kind==="r"){b.st="c";b.ret=b.stake;b.tf=Date.now();bal+=b.stake}});
// virtual bets are refunded on reload (the match is gone); real pending bets and all history are kept
const save=()=>{try{
 localStorage.setItem("bt_bal",String(bal+bets.reduce((a,b)=>a+(b.st==="p"&&b.kind==="v"?b.stake:0),0)));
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
const pick=b=>label(b.k,b.h,b.a);
const payout=(stake,od)=>Math.round(stake*Math.round(od*100)/100);
const isWin=(k,[h,a])=>k===0?h>a:k===1?h===a:k===2?a>h:k==="bt"?h>0&&a>0:k==="hd"?h>=a:a>=h;
// cash out value = possible return ÷ current odds (what the bet is worth now), minus a 5% fee
const cashVal=b=>{const m=findM(b);if(!m)return null;if(m.s==="u")return b.stake;
 if(m.s!=="l"||m.min>CASH_UNTIL)return null;
 return Math.floor(payout(b.stake,b.od)/m.od[b.k]*(1-CASH_FEE))};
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
function mk(live){const used=M.flatMap(x=>[x.h.n,x.a.n]),R=()=>TEAMS[Math.floor(Math.random()*TEAMS.length)];let a,b;
 do{a=R()}while(used.includes(a[0]));do{b=R()}while(b===a||used.includes(b[0]));
 const d=(a[1]-b[1])/100,m={kind:"v",id:"v"+Date.now().toString(36)+"-"+(++uid),taken:{},h:{n:a[0],c:a[2]},a:{n:b[0],c:b[2]},sc:[0,0],t:0,min:0,s:"u",cd:15+Math.random()*50,ft:0,ev:[],uis:[]};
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
 return{el,up(){const l=L();let s=m.s==="l"?"● "+l.bt_live:m.s==="f"?l.bt_ft:"";if(m.kind==="r")s=(s?s+" · ":"")+lgName(m.lg);
  st.className="btst "+m.s;st.textContent=s;
  ck.textContent=m.s==="l"?m.min+"′":m.s==="u"?(m.kind==="r"?koStr(m):f(l.bt_soon,{t:mmss(m.cd)})):"90′";
  sc.textContent=m.s==="u"?"– : –":m.sc[0]+" - "+m.sc[1]}}}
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
    return '<div class="btbet '+b.st+'"><div><b>'+esc(pick(b))+'</b><small>'+esc(b.h)+' – '+esc(b.a)+(b.fs?" ("+b.fs+")":"")+' · '+(b.kind==="r"?l.bt_real:l.bt_virtual)+'</small></div><div class="btbr"><span>'+fm(b.stake)+' @ '+b.od.toFixed(2)+' · '+new Date(b.tf||b.ts).toLocaleDateString(loc(),{day:"numeric",month:"short"})+'</span><em>'+t+'</em></div></div>'}).join("")
   :'<p class="btnote">'+l.bt_hist_empty+'</p>')
  +(all.length?'<button type="button" class="btn btclr" data-clr="1">'+l.bt_clear+'</button>':"")}
$("bthist").addEventListener("click",e=>{const x=e.target.closest("[data-f]");if(x){hf=x.dataset.f;return renderHist()}
 if(e.target.closest("[data-clr]")){bets=bets.filter(b=>b.st==="p");save();renderHist()}});
function card(m){const el=document.createElement("div");el.className="btcard";
 const h=head(m),b=betui(m),pl=plist(x=>x.kind===m.kind&&x.mid===m.id);
 el.append(h.el,b.el,pl.el);m.uis.push(h,b,pl);
 if(m.kind==="v"){const w=document.createElement("button");w.type="button";w.className="btn btwatch";w.onclick=()=>watch(m);el.append(w);m.uis.push({up(){w.textContent="▶ "+L().bt_watch}})}
 m.card=el;m.uis.forEach(u=>u.up());return el}
function scene(cv,m){const W=640,H=400,x=cv.getContext("2d"),
 F=[[.05,.5],[.22,.14],[.22,.38],[.22,.62],[.22,.86],[.45,.25],[.45,.5],[.45,.75],[.68,.2],[.68,.5],[.68,.8]],
 P=[0,1].map(s=>F.map(([a,b])=>{const bx=(s?1-a:a)*W,by=b*H;return{bx,by,x:bx,y:by}})),B={x:W/2,y:H/2,tx:W/2,ty:H/2};
 let go=0,gs=0,gt="",time=0,nt=0;
 function goal(s){gs=s;go=1.8;B.tx=s?12:W-12;B.ty=H/2+(Math.random()-.5)*50;gt=L().bt_goal+" "+(s?m.a.n:m.h.n)}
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
 plists.forEach(p=>p.up())}
let last=Date.now();
setInterval(()=>{const now=Date.now(),dt=Math.min(1,(now-last)/1000);last=now;if(started&&$("betpage").classList.contains("open"))tick(dt)},250);

plist(b=>b.kind==="v",1);$("btv-open").append(plists[plists.length-1].el);

function setTab(t){tab=t;["v","h"].forEach(k=>{$("bt-"+k).hidden=k!==t});
 document.querySelectorAll("#bttabs button").forEach(b=>b.classList.toggle("on",b.dataset.tab===t));
 if(t==="h")renderHist();refresh()}
$("bttabs").addEventListener("click",e=>{const b=e.target.closest("[data-tab]");if(b)setTab(b.dataset.tab)});
$("betopen").addEventListener("click",()=>{
 if(!started){started=true;for(let i=0;i<7;i++)M.push(mk(i<4));$("btlist").append(...M.map(card))}
 paintBal();refresh();last=Date.now();$("betpage").classList.add("open");document.body.style.overflow="hidden";chk()});
$("bback").onclick=()=>{unwatch();$("betpage").classList.remove("open")};
document.addEventListener("keydown",e=>{if(e.key!=="Escape")return;if($("watchpage").classList.contains("open"))unwatch();else if($("betpage").classList.contains("open"))$("bback").click()});
const prev=setLang;setLang=function(l){prev(l);paintBal();refresh()};
paintBal();
})();
// ===== full-screen games: #game-ludo and #game-ship =====
(function(){
  const G={"#game-ludo":["ludopage","ludoGame"],"#game-ship":["shippage","shipGame"]};
  let cur=null;
  function route(){
    const next=G[location.hash]||null;
    if(cur&&cur!==next){window[cur[1]].close();document.getElementById(cur[0]).classList.remove("open");if(!document.querySelector(".page.open"))document.body.style.overflow=""}
    if(next&&cur!==next){document.getElementById(next[0]).classList.add("open");document.body.style.overflow="hidden";window[next[1]].open()}
    cur=next;
  }
  window.leaveGame=()=>{if(history.state&&history.state.inApp)return history.back();try{history.replaceState(null,"",location.pathname+location.search)}catch(e){}route()};
  addEventListener("hashchange",route);
  const prev=setLang;setLang=function(l){prev(l);window.ludoGame.relang();window.shipGame.relang();GA.paint()};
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
