// 太虛幻境：第五回判詞與創意解讀
const dreamRecords = [
['林黛玉','可嘆停機德，堪憐詠絮才。玉帶林中掛，金簪雪裡埋。','與寶釵共用判詞。才情與真情並不能使她逃離家族與婚姻的限制。'],
['薛寶釵','可嘆停機德，堪憐詠絮才。玉帶林中掛，金簪雪裡埋。','與黛玉共用判詞。符合社會期待的女性，也未必能得到幸福。'],
['賈元春','二十年來辨是非，榴花開處照宮闈。三春爭及初春景，虎兕相逢大夢歸。','宮廷榮耀背後，是親情與個人自由的犧牲。'],
['賈探春','才自精明志自高，生於末世運偏消。清明涕送江邊望，千里東風一夢遙。','有改革能力與志向，仍難以掌握自己的未來。'],
['史湘雲','富貴又何為，襁褓之間父母違。展眼吊斜暉，湘江水逝楚雲飛。','開朗不代表沒有傷痛，富貴也無法保證安穩。'],
['妙玉','欲潔何曾潔，云空未必空。可憐金玉質，終陷淖泥中。','追求清潔與精神獨立，仍難逃外在環境的束縛。'],
['賈迎春','子系中山狼，得志便猖狂。金閨花柳質，一載赴黃粱。','婚姻中的暴力與權力不對等，使她失去選擇。'],
['賈惜春','勘破三春景不長，緇衣頓改昔年妝。可憐繡戶侯門女，獨臥青燈古佛旁。','看見家族衰敗後，她選擇遠離世俗。'],
['王熙鳳','凡鳥偏從末世來，都知愛慕此生才。一從二令三人木，哭向金陵事更哀。','管理才華與權力無法挽救衰敗中的家族。'],
['巧姐','勢敗休云貴，家亡莫論親。偶因濟劉氏，巧得遇恩人。','真正的援助不一定來自富貴或血緣，也可能來自昔日善意。'],
['李紈','桃李春風結子完，到頭誰似一盆蘭。如冰水好空相妒，枉與他人作笑談。','以子女成就衡量女性一生，值得重新思考。'],
['秦可卿','情天情海幻情身，情既相逢必主淫。漫言不肖皆榮出，造釁開端實在寧。','判詞涉及家族衰敗與道德評價，不宜將責任簡化為單一女性。']
];
let dreamUnlocked=false;
try{dreamUnlocked=localStorage.getItem('redDreamUnlocked')==='1'}catch{}
function dreamCheck(){
 let count=0;try{count=typeof peopleSaved!=='undefined'?peopleSaved.length:JSON.parse(localStorage.getItem('redPeopleSaved')||'[]').length}catch{}
 if(count>=3&&!dreamUnlocked){dreamUnlocked=true;try{localStorage.setItem('redDreamUnlocked','1')}catch{}}
 const n=document.getElementById('dream-notice');if(n)n.hidden=!dreamUnlocked;
}
function openDream(){dreamCheck();if(!dreamUnlocked)return;openScreen('dream');renderDream();}
function renderDream(){document.getElementById('dream-content').innerHTML=`<div class="dream-orb">夢</div><h2>十二金釵・命運檔案</h2><p>假作真時真亦假，無為有處有還無。</p><p class="dream-note">第五回正冊判詞｜點擊人物閱讀。黛玉與寶釵共用一首判詞；不同版本文字可能略異。</p><div class="dream-grid">${dreamRecords.map((r,i)=>`<button onclick="showDreamRecord(${i})"><small>命運檔案 ${String(i+1).padStart(2,'0')}</small><strong>${r[0]}</strong></button>`).join('')}</div><button class="dream-end" onclick="dreamEnding()">走出夢境 →</button>`;}
function showDreamRecord(i){const r=dreamRecords[i];document.getElementById('dream-content').innerHTML=`<button class="dream-back" onclick="renderDream()">❮ 返回命運檔案</button><div class="dream-orb">${r[0].slice(-1)}</div><h2>${r[0]}</h2><div class="dream-poem">${r[1].replace(/。/g,'。<br>')}</div><h3>現代觀點・創意解讀</h3><p>${r[2]}</p><p class="dream-note">原著來源：《紅樓夢》第五回。解讀為本作品的個人詮釋。</p>`;document.getElementById('dream').scrollTop=0;}
function dreamEnding(){document.getElementById('dream-content').innerHTML=`<div class="dream-orb">醒</div><h2>夢醒之後</h2><p>如果大觀園能上網，她們或許能分享日常、尋找工作、交朋友，甚至為自己發聲。</p><p>然而科技能改變溝通方式，卻不一定能消除性別、家族與階級的限制。</p><p>願我們不只看見她們的命運，也看見每一位女性的才華、選擇與心聲。</p><p class="dream-note">《一不小心滑入紅樓——假如大觀園能上網？！》<br>文學創意改編・完</p><button class="dream-end" onclick="openScreen('home')">返回手機主畫面</button><button class="dream-back" onclick="renderDream()">重新閱讀命運檔案</button>`;document.getElementById('dream').scrollTop=0;}
// 確保通知存在於手機主畫面，並持續同步收藏狀態
function ensureDreamNotice(){
 const home=document.getElementById('home');
 if(!home)return;
 let n=document.getElementById('dream-notice');
 if(!n){
  n=document.createElement('button');
  n.id='dream-notice';n.type='button';n.hidden=true;
  n.innerHTML='<small>☾ 未知系統通知・現在</small><strong>來自太虛幻境的訊息</strong><span>你已看過她們的日常，是否也想知道她們的命運？</span>';
 }
 if(n.parentElement!==home)home.prepend(n);
 n.onclick=openDream;
 dreamCheck();
}
document.addEventListener('click',()=>setTimeout(ensureDreamNotice,0));
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',ensureDreamNotice);
else ensureDreamNotice();
setInterval(ensureDreamNotice,500);
