// 人物圖鑑：現代改編與原著情節分開呈現
const peopleExtras = [
 ['daiyu','瀟湘妃子','瀟湘館','落花、詩冊','第二十七回','黛玉葬花，借落花抒發身世與生命感受。','賈寶玉、薛寶釵'],
 ['baochai','蘅蕪君','蘅蕪苑','金鎖、冷香丸','第八回','寶玉探望寶釵，兩人的佩物銘文引出金玉之說。','林黛玉、賈寶玉'],
 ['feng','鳳辣子','賈府','帳冊','第十三、十四回','協理寧國府，展現管理才能與權威。','賈探春、劉姥姥'],
 ['baoyu','怡紅公子','怡紅院','通靈寶玉','第三回','寶黛初見，寶玉因黛玉無玉而摔玉。','林黛玉、薛寶釵'],
 ['tanchun','蕉下客','秋爽齋','詩冊、帳冊','第五十六回','探春理家，提出園中資源管理改革。','王熙鳳、李紈'],
 ['xiangyun','枕霞舊友','史府／大觀園客居','芍藥、詩冊','第六十二回','湘雲醉眠芍藥裀，展現率真自在的一面。','林黛玉、薛寶釵'],
 ['grandma','大觀園訪客','鄉村','農家物產','第四十回','劉姥姥遊園，以幽默與眾人互動。','王熙鳳、賈寶玉'],
 ['miaoyu','檻外人','櫳翠庵','茶具、清茶','第四十一回','妙玉招待眾人品茶，呈現對器物與茶水的講究。','林黛玉、薛寶釵'],
 ['liwan','稻香老農','稻香村','詩冊','第三十七回','李紈主持海棠詩社，參與作品評議。','賈探春、史湘雲'],
 ['yuanchun','賢德妃','皇宮','鳳冠、宮門','第十八回','元妃省親，榮耀之中流露對家人的思念。','賈寶玉、王熙鳳']
];
const peopleCatalog = peopleExtras.map(([key,alias,home,symbol,chapter,story,relations])=>({key,alias,home,symbol,chapter,story,relations,...threadUsers[key],job:jobCandidates.find(p=>p.user===key)}));
let peopleSaved=[];
try { const data=JSON.parse(localStorage.getItem('redPeopleSaved')); if(Array.isArray(data)) peopleSaved=data.filter(k=>peopleCatalog.some(p=>p.key===k)); } catch {}
let peopleTab='全部', peopleCurrent=null;
const peopleEl=id=>document.getElementById(id);
function switchPeopleTab(tab){peopleTab=tab;peopleCurrent=null;peopleEl('people-list-view').hidden=false;peopleEl('people-detail-view').hidden=true;peopleEl('people-search-input').value='';renderPeople();peopleEl('people').scrollTop=0;}
function renderPeople(){
 peopleEl('people-progress-text').textContent=`已收藏 ${peopleSaved.length} / ${peopleCatalog.length} 位人物`;
 peopleEl('people-progress-bar').style.width=`${peopleSaved.length/peopleCatalog.length*100}%`;
 peopleEl('people-tabs').innerHTML=['全部','收藏'].map(t=>`<button class="${t===peopleTab?'selected':''}" onclick="switchPeopleTab('${t}')">${t==='全部'?'全部人物':'我的收藏'}</button>`).join('');
 const q=peopleEl('people-search-input').value.trim().toLowerCase();
 const list=peopleCatalog.filter(p=>(peopleTab!=='收藏'||peopleSaved.includes(p.key))&&[p.realName,p.alias,p.home,p.symbol].join(' ').toLowerCase().includes(q));
 peopleEl('people-count').textContent=`共 ${list.length} 位人物`;
 peopleEl('people-grid').innerHTML=list.map(p=>`<article class="people-card" onclick="openPeopleDetail('${p.key}')"><div class="people-card-art" style="background:${p.color}"><small>NO. ${String(peopleCatalog.indexOf(p)+1).padStart(2,'0')}</small><span class="people-seal"><img src="images/${p.key}.svg" alt="${p.realName}"></span><span>${p.alias}</span></div><div class="people-card-info"><strong>${p.realName}</strong><button type="button" class="people-heart ${peopleSaved.includes(p.key)?'active':''}" aria-label="${peopleSaved.includes(p.key)?'取消收藏':'收藏'}${p.realName}" aria-pressed="${peopleSaved.includes(p.key)}" onclick="event.stopPropagation();togglePeopleSave('${p.key}')">${peopleSaved.includes(p.key)?'♥':'♡'}</button><small>${p.home}</small></div></article>`).join('')||'<p class="people-empty">目前沒有符合條件的人物</p>';
}
function openPeopleDetail(key,reset=true){
 const p=peopleCatalog.find(x=>x.key===key);if(!p)return;peopleCurrent=key;
 peopleEl('people-list-view').hidden=true;const d=peopleEl('people-detail-view');d.hidden=false;
 const related=peopleCatalog.filter(x=>p.relations.includes(x.realName));
 d.innerHTML=`<button class="people-back" onclick="closePeopleDetail()">❮ 返回人物圖鑑</button><div class="people-profile" style="background:${p.color}"><span class="people-seal"><img src="images/${p.key}.svg" alt="${p.realName}"></span><h1>${p.realName}</h1><p>${p.alias}</p></div><div class="people-section"><h3>人物特質</h3><p>${p.job?.personality||'端莊持重、思念家人'}</p><h3>居住地點</h3><p>${p.home}</p><h3>代表物品與意象</h3><p>${p.symbol}</p></div><div class="people-section"><h3>原著故事｜${p.chapter}</h3><p>${p.story}</p><small>以上為原著情節摘要，非原文引句。</small></div><div class="people-section"><h3>相關人物</h3><div class="people-related">${related.map(x=>`<button onclick="openPeopleDetail('${x.key}')">${x.realName} →</button>`).join('')}</div></div><div class="people-actions"><button onclick="togglePeopleSave('${key}')">${peopleSaved.includes(key)?'♥ 已收藏人物':'♡ 收藏人物'}</button><button onclick="peopleGo('${key}','threads')">@ 查看 Threads</button><button onclick="peopleGo('${key}','chat')">💬 私人聊天室</button>${p.job?`<button onclick="peopleGo('${key}','jobs')">查看職業履歷</button>`:''}${['瀟湘館','蘅蕪苑','怡紅院','秋爽齋','稻香村','櫳翠庵'].includes(p.home)?`<button onclick="peopleGo('${key}','house')">前往大觀園好房網</button>`:''}</div><p class="people-note">社群帳號、職業與聊天內容均為文學創意改編。</p>`;
 if(reset)peopleEl('people').scrollTop=0;
}
function closePeopleDetail(){peopleCurrent=null;peopleEl('people-detail-view').hidden=true;peopleEl('people-list-view').hidden=false;renderPeople();peopleEl('people').scrollTop=0;}
function togglePeopleSave(key){peopleSaved=peopleSaved.includes(key)?peopleSaved.filter(k=>k!==key):[...peopleSaved,key];try{localStorage.setItem('redPeopleSaved',JSON.stringify(peopleSaved));}catch{}renderPeople();if(peopleCurrent)openPeopleDetail(peopleCurrent,false);}
function peopleGo(key,app){const p=peopleCatalog.find(x=>x.key===key);if(!p)return;if(app==='threads'){openScreen('threads');showThreadProfile(key);}else if(app==='chat'){openScreen('chat');openPrivateChat(key);}else if(app==='jobs'&&p.job){openScreen('jobs');openCandidateDetail(p.job.id);}else if(app==='house'){openScreen('house');}}
switchPeopleTab('全部');
