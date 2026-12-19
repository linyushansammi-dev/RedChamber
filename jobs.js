
// ========================================
// 金釵人才銀行：人物資料
// ========================================

const jobCandidates = [

    {
        id: 1,
        name: "王熙鳳",
        avatar: "鳳",
        color: "#a54c4e",
        image: "images/feng.svg",
        position: "企業營運總監 COO",
        category: "管理經營",
        salary: 85000,
        skills: ["財務管理", "領導統御", "危機處理"],
        personality: "精明、果斷、善於管理",

        introduction:
            "管理一座賈府可比管理一間公司麻煩多了。只要薪資合理，我有信心處理任何營運問題。\n\n" +
            "擅長人員調度、資源分配及財務管理。工作效率高，但拒絕無薪加班。",

        experience: [
            ["賈府行政管理者", "負責家族日常營運、人員安排及財務事務。"],
            ["寧國府專案管理", "協理寧國府喪事，展現組織與執行能力。"]
        ],

        chapter: "第十三、十四回",
        source: "王熙鳳協理寧國府的相關情節。",
        user: "feng",
        chat: "feng"
    },

    {
        id: 2,
        name: "林黛玉",
        avatar: "黛",
        color: "#779785",
        image: "images/daiyu.svg",
        position: "作家／文學編輯",
        category: "文學藝術",
        salary: 42000,
        skills: ["詩詞創作", "文字編輯", "文學鑑賞"],
        personality: "細膩、敏銳、富有才情",

        introduction:
            "擅長文字創作與詩詞鑑賞，希望找到尊重創作自由的工作。\n\n" +
            "可接受遠端工作，不喜歡沒有意義的應酬。比起華麗的包裝，更重視文字背後的真實情感。",

        experience: [
            ["海棠詩社成員", "參與詩詞創作及文學交流。"],
            ["獨立文學創作者", "透過詩詞表達個人情感與生命感受。"]
        ],

        chapter: "第二十七、三十七、三十八回",
        source: "黛玉葬花、海棠詩社及菊花詩等情節。",
        user: "daiyu",
        chat: "daiyu"
    },

    {
        id: 3,
        name: "薛寶釵",
        avatar: "釵",
        color: "#b69b65",
        image: "images/baochai.svg",
        position: "品牌公關經理",
        category: "行銷公關",
        salary: 65000,
        skills: ["人際溝通", "品牌經營", "公共關係"],
        personality: "理性、穩重、善於協調",

        introduction:
            "善於觀察不同對象的需求，重視溝通方式及團隊合作。\n\n" +
            "希望運用自身的協調能力，建立良好的品牌形象與人際關係。",

        experience: [
            ["大觀園社群協調者", "善於與不同性格的人相處。"],
            ["海棠詩社成員", "參與文學創作及團體交流。"]
        ],

        chapter: "第五、三十七、四十二回",
        source: "寶釵的處世方式、詩社活動及勸導黛玉的情節。",
        user: "baochai",
        chat: "baochai"
    },

    {
        id: 4,
        name: "賈探春",
        avatar: "探",
        color: "#62869b",
        image: "images/tanchun.svg",
        position: "企業改革顧問",
        category: "管理經營",
        salary: 75000,
        skills: ["制度改革", "資源分配", "營運規劃"],
        personality: "獨立、有主見、具行動力",

        introduction:
            "希望透過制度改革與資源整合，改善組織的營運效率。\n\n" +
            "不希望能力受到出身或性別限制，願意接受具有挑戰性的管理工作。",

        experience: [
            ["賈府代理管理者", "參與家族管理並提出資源改革措施。"],
            ["海棠詩社發起人", "規劃文學社群及團體活動。"]
        ],

        chapter: "第三十七、五十六回",
        source: "探春創立詩社及理家改革的相關情節。",
        user: "tanchun",
        chat: "tanchun"
    },

    {
        id: 5,
        name: "劉姥姥",
        avatar: "劉",
        color: "#a28c70",
        image: "images/grandma.svg",
        position: "生活型 YouTuber",
        category: "影音創作",
        salary: 38000,
        skills: ["生活分享", "幽默表達", "故事敘述"],
        personality: "務實、幽默、適應力強",

        introduction:
            "別看我沒讀過多少書，說起生活故事，我可是有一籮筐呢！\n\n" +
            "擅長分享鄉村生活與豪宅參觀心得。歡迎各大品牌邀約合作，報酬可以商量。",

        experience: [
            ["大觀園生活體驗者", "以幽默及真實反應與眾人交流。"],
            ["鄉村生活經營者", "具備豐富生活經驗及應變能力。"]
        ],

        chapter: "第六、三十九、四十回",
        source: "劉姥姥初進榮國府及遊覽大觀園的情節。",
        user: "grandma",
        chat: "grandma"
    },

    {
        id: 6,
        name: "史湘雲",
        avatar: "湘",
        color: "#8e85ae",
        image: "images/xiangyun.svg",
        position: "活動企劃／社群經營",
        category: "行銷公關",
        salary: 45000,
        skills: ["活動設計", "社群經營", "團隊合作"],
        personality: "豪爽、活潑、樂於交流",

        introduction:
            "喜歡熱鬧與創意，擅長讓團隊活動充滿活力。\n\n" +
            "希望工作環境自由、有趣，最好能夠經常舉辦聚會與創作活動。",

        experience: [
            ["海棠詩社成員", "積極參與詩詞創作與團體活動。"],
            ["螃蟹宴活動參與者", "參與園中聚會及詩詞交流。"]
        ],

        chapter: "第三十七、三十八回",
        source: "湘雲參與詩社及螃蟹宴的情節。",
        user: "xiangyun",
        chat: "xiangyun"
    },

    {
        id: 7,
        name: "妙玉",
        avatar: "妙",
        color: "#8b9e91",
        image: "images/miaoyu.svg",
        position: "茶文化策展人",
        category: "文學藝術",
        salary: 48000,
        skills: ["茶文化", "藝術鑑賞", "展覽策劃"],
        personality: "清高、獨立、重視品味",

        introduction:
            "重視文化品味與細節，希望讓更多人認識茶文化。\n\n" +
            "對工作環境及器具品質有一定要求，不接受過度商業化的文化活動。",

        experience: [
            ["櫳翠庵茶事主持者", "熟悉茶具、茶水及品茶文化。"],
            ["文化藝術愛好者", "重視器物的美感及文化內涵。"]
        ],

        chapter: "第四十一回",
        source: "妙玉於櫳翠庵招待眾人品茶的情節。",
        user: "miaoyu",
        chat: "miaoyu"
    },

    {
        id: 8,
        name: "李紈",
        avatar: "紈",
        color: "#a68e83",
        image: "images/liwan.svg",
        position: "文學教育工作者",
        category: "教育文化",
        salary: 45000,
        skills: ["文學教育", "活動指導", "行政協調"],
        personality: "沉穩、節制、善於指導",

        introduction:
            "希望透過文學教育陪伴學生學習與成長。\n\n" +
            "擅長團體活動指導，重視秩序與公平，期望穩定且具有教育意義的工作。",

        experience: [
            ["海棠詩社社長", "主持詩社活動及作品評議。"],
            ["家庭教育者", "承擔家庭照顧與子女教育責任。"]
        ],

        chapter: "第四、三十七回",
        source: "李紈的家庭背景及主持海棠詩社的情節。",
        user: "liwan",
        chat: "liwan"
    },

    {
        id: 9,
        name: "賈寶玉",
        avatar: "玉",
        color: "#b97e81",
        image: "images/baoyu.svg",
        position: "藝文創作者",
        category: "文學藝術",
        salary: 40000,
        skills: ["詩詞創作", "藝術鑑賞", "創意思考"],
        personality: "重視情感、自由、富有創意",

        introduction:
            "不喜歡制式工作，希望能在藝術與文學中自由創作。\n\n" +
            "不考慮以功名為主要目標的職業，工作內容有趣比職位名稱更重要。",

        experience: [
            ["大觀園景物題詠者", "參與園林景物命名及文學創作。"],
            ["海棠詩社成員", "參與園中詩詞及藝術交流。"]
        ],

        chapter: "第十七、三十七回",
        source: "寶玉參與大觀園題詠及詩社活動的情節。",
        user: "baoyu",
        chat: "baoyu"
    }

];


// ========================================
// 模擬職缺
// ========================================

const jobVacancies = [

    {
        id: 1,
        company: "賈府集團",
        title: "營運管理專員",
        salary: "45,000－65,000",
        description: "負責行政管理、財務協調及人員安排。",
        skills: ["管理能力", "財務規劃"],
        candidates: [1, 4]
    },

    {
        id: 2,
        company: "海棠詩社",
        title: "文學編輯",
        salary: "38,000－48,000",
        description: "負責詩詞編輯、文學創作及社群文章。",
        skills: ["文字創作", "文學鑑賞"],
        candidates: [2, 8, 9]
    },

    {
        id: 3,
        company: "大觀園好房網",
        title: "社群行銷企劃",
        salary: "40,000－50,000",
        description: "負責房屋介紹、社群經營及品牌宣傳。",
        skills: ["社群經營", "人際溝通"],
        candidates: [3, 5, 6]
    },

    {
        id: 4,
        company: "櫳翠庵文化工作室",
        title: "茶文化策展助理",
        salary: "35,000－45,000",
        description: "協助茶文化活動、展覽及器物介紹。",
        skills: ["茶文化", "展覽策劃"],
        candidates: [7]
    }

];


// ========================================
// 儲存資料
// ========================================

function readJobsStorage(key) {

    try {
        const data = JSON.parse(localStorage.getItem(key));
        return Array.isArray(data) ? data : [];
    } catch {
        return [];
    }

}

let favoriteCandidates =
    readJobsStorage("redFavoriteCandidates");

let jobInterviews =
    readJobsStorage("redJobInterviews");

let currentJobsTab = "人才";
let currentCandidateId = null;
let matchedCandidateIds = null;


function saveJobsStorage() {

    try {

        localStorage.setItem(
            "redFavoriteCandidates",
            JSON.stringify(favoriteCandidates)
        );

        localStorage.setItem(
            "redJobInterviews",
            JSON.stringify(jobInterviews)
        );

    } catch {

        console.warn("人才銀行資料儲存失敗");

    }

}


// ========================================
// 分頁切換
// ========================================

function renderJobsTabs() {

    const tabs = [
        ["人才", "找人才"],
        ["職缺", "找工作"],
        ["收藏", "收藏"],
        ["面試", "面試紀錄"]
    ];

    document.getElementById("jobs-tabs").innerHTML =
        tabs.map(([value, label]) => `

            <button
                class="${currentJobsTab === value ? "selected" : ""}"
                onclick="switchJobsTab('${value}')">${label}</button>

        `).join("");

}


function switchJobsTab(tab) {

    currentJobsTab = tab;
    currentCandidateId = null;
    matchedCandidateIds = null;

    document.getElementById("jobs-search-input").value = "";

    document.getElementById("jobs-category").value = "全部";

    document.getElementById("jobs-list-view").hidden = false;

    document.getElementById("jobs-detail-view").hidden = true;

    document.getElementById("jobs-search-area").hidden =
        tab === "職缺" || tab === "面試";

    renderJobsTabs();
    renderJobsList();

    document.getElementById("jobs").scrollTop = 0;

}


// ========================================
// 人物頭像
// ========================================

function createJobsAvatar(person) {

    return `

        <div class="jobs-avatar"
             style="background:${person.color}">${person.image
                ? `<img src="${person.image}" alt="${person.name}">`
                : person.avatar}</div>

    `;

}


// ========================================
// 技能標籤
// ========================================

function createJobsSkills(skills) {

    return `

        <div class="jobs-skills">

            ${skills.map(skill =>
                `<span>${skill}</span>`
            ).join("")}

        </div>

    `;

}


// ========================================
// 人才卡片
// ========================================

function createCandidateCard(person) {

    const saved = favoriteCandidates.includes(person.id);

    return `

        <article class="jobs-card">

            <div class="jobs-card-top">

                ${createJobsAvatar(person)}

                <div class="jobs-card-info">
                    <h3>${person.name}</h3>
                    <p>${person.position}</p>
                </div>

                <button
                    class="jobs-heart ${saved ? "active" : ""}"
                    onclick="toggleCandidateFavorite(${person.id})"
                    aria-label="收藏${person.name}">${saved ? "♥" : "♡"}</button>

            </div>

            ${createJobsSkills(person.skills)}

            <div class="jobs-salary">

                <small>期望月薪</small>

                ${person.salary.toLocaleString()}

                <small>文／月</small>

            </div>

            <button class="jobs-view-btn"
                    onclick="openCandidateDetail(${person.id})">

                查看完整履歷

            </button>

        </article>

    `;

}


// ========================================
// 職缺卡片
// ========================================

function createVacancyCard(job) {

    return `

        <article class="jobs-card jobs-vacancy">

            <div class="jobs-company">${job.company}</div>

            <h3>${job.title}</h3>

            <div class="jobs-salary">
                ${job.salary}
                <small>文／月</small>
            </div>

            <p>${job.description}</p>

            ${createJobsSkills(job.skills)}

            <button class="jobs-view-btn"
                    onclick="matchJobCandidates(${job.id})">

                查看推薦人才

            </button>

        </article>

    `;

}


// ========================================
// 顯示人才列表
// ========================================

function renderJobsList() {

    const feed =
        document.getElementById("jobs-feed");

    const count =
        document.getElementById("jobs-result-count");

    if (currentJobsTab === "職缺") {

        count.textContent =
            "共 " + jobVacancies.length + " 個模擬職缺";

        feed.innerHTML =
            jobVacancies.map(createVacancyCard).join("");

        return;

    }

    if (currentJobsTab === "面試") {

        renderJobInterviews();

        return;

    }

    const search =
        document.getElementById("jobs-search-input")
        .value.trim().toLowerCase();

    const category =
        document.getElementById("jobs-category").value;

    let candidates = [...jobCandidates];

    if (currentJobsTab === "收藏") {

        candidates = candidates.filter(
            p => favoriteCandidates.includes(p.id)
        );

    }

    if (matchedCandidateIds !== null) {

        candidates = candidates.filter(
            p => matchedCandidateIds.includes(p.id)
        );

    }

    if (category !== "全部") {

        candidates = candidates.filter(
            p => p.category === category
        );

    }

    if (search) {

        candidates = candidates.filter(p =>

            [
                p.name,
                p.position,
                p.category,
                p.personality,
                ...p.skills
            ].join(" ").toLowerCase().includes(search)

        );

    }

    count.textContent =
        (matchedCandidateIds !== null ? "職缺推薦・" : "") +
        "共 " + candidates.length + " 位人才";

    feed.innerHTML = candidates.length

        ? candidates.map(createCandidateCard).join("")

        : '<div class="jobs-empty">目前沒有符合條件的人才</div>';

}


// ========================================
// 職缺推薦人才
// ========================================

function matchJobCandidates(id) {

    const job = jobVacancies.find(j => j.id === id);

    if (!job) return;

    switchJobsTab("人才");

    matchedCandidateIds = job.candidates;

    renderJobsList();

}


// ========================================
// 開啟完整履歷
// ========================================

function openCandidateDetail(id, resetScroll = true) {

    const person = jobCandidates.find(p => p.id === id);

    if (!person) return;

    currentCandidateId = id;

    const saved =
        favoriteCandidates.includes(id);

    const invited =
        jobInterviews.some(item => item.id === id);

    document.getElementById("jobs-list-view").hidden = true;

    const detail =
        document.getElementById("jobs-detail-view");

    detail.hidden = false;

    detail.innerHTML = `

        <button class="jobs-back"
                onclick="closeCandidateDetail()">

            ❮ 返回人才列表

        </button>

        <div class="jobs-profile">

            ${createJobsAvatar(person)}

            <h1>${person.name}</h1>

            <p>${person.position}</p>

            <small>${person.category}</small>

        </div>

        <div class="jobs-detail-section">

            <h3>個人特質</h3>

            <div class="jobs-description">${person.personality}</div>

        </div>

        <div class="jobs-detail-section">

            <h3>專業技能</h3>

            ${createJobsSkills(person.skills)}

        </div>

        <div class="jobs-detail-section">

            <h3>期望薪資</h3>

            <div class="jobs-salary">
                ${person.salary.toLocaleString()}
                <small>文／月</small>
            </div>

        </div>

        <div class="jobs-detail-section">

            <h3>自我介紹</h3>

            <div class="jobs-description">${person.introduction}</div>

        </div>

        <div class="jobs-detail-section">

            <h3>相關經歷</h3>

            ${person.experience.map(exp => `

                <div class="jobs-experience">

                    <strong>${exp[0]}</strong>

                    <p>${exp[1]}</p>

                </div>

            `).join("")}

        </div>

        <div class="jobs-detail-section">

            <h3>原著故事來源</h3>

            <div class="jobs-source">

                <strong>《紅樓夢》${person.chapter}</strong>

                <p>${person.source}</p>

                <small>
                    本履歷為現代職業形式的文學創意改編，
                    職稱、薪資、自我介紹皆為虛構設定。
                </small>

            </div>

        </div>

        <div class="jobs-actions">

            <button
                class="jobs-save-btn ${saved ? "active" : ""}"
                onclick="toggleCandidateFavorite(${id})">${saved ? "♥ 已收藏履歷" : "♡ 收藏履歷"}</button>

            <button class="jobs-interview-btn"
                    onclick="inviteCandidate(${id})">${invited ? "✓ 已建立面試邀請" : "✉ 邀請面試"}</button>

            ${person.user ? `

                <button class="jobs-thread-btn"
                        onclick="visitCandidateThreads(${id})">

                    @ 查看人物 Threads

                </button>

            ` : ""}

            ${person.chat ? `

                <button class="jobs-chat-btn"
                        onclick="contactCandidate(${id})">

                    💬 聯絡應徵者

                </button>

            ` : ""}

        </div>

    `;

    if (resetScroll) {

        document.getElementById("jobs").scrollTop = 0;

    }

}


// ========================================
// 返回人才列表
// ========================================

function closeCandidateDetail() {

    currentCandidateId = null;

    document.getElementById("jobs-list-view").hidden = false;

    document.getElementById("jobs-detail-view").hidden = true;

    renderJobsList();

    document.getElementById("jobs").scrollTop = 0;

}


// ========================================
// 收藏人才
// ========================================

function toggleCandidateFavorite(id) {

    if (favoriteCandidates.includes(id)) {

        favoriteCandidates = favoriteCandidates.filter(
            x => x !== id
        );

    } else {

        favoriteCandidates.push(id);

    }

    saveJobsStorage();

    if (currentCandidateId !== null) {

        openCandidateDetail(currentCandidateId, false);

    } else {

        renderJobsList();

    }

}


// ========================================
// 邀請面試
// ========================================

function inviteCandidate(id) {

    const person = jobCandidates.find(p => p.id === id);

    if (!person) return;

    if (jobInterviews.some(item => item.id === id)) {

        redToast("你已經建立過這位人才的面試邀請。");

        return;

    }

    jobInterviews.push({

        id: id,

        date: new Date().toLocaleDateString("zh-TW"),

        status: "待回覆"

    });

    saveJobsStorage();

    redToast("已建立" + person.name + "的模擬面試邀請！");

    openCandidateDetail(id, false);

}


// ========================================
// 面試紀錄
// ========================================

function renderJobInterviews() {

    document.getElementById("jobs-result-count").textContent =
        "共 " + jobInterviews.length + " 筆面試紀錄";

    const feed = document.getElementById("jobs-feed");

    if (!jobInterviews.length) {

        feed.innerHTML =
            '<div class="jobs-empty">目前沒有面試邀請</div>';

        return;

    }

    feed.innerHTML = jobInterviews.map(item => {

        const person = jobCandidates.find(
            p => p.id === item.id
        );

        if (!person) return "";

        return `

            <article class="jobs-card">

                <div class="jobs-card-top">

                    ${createJobsAvatar(person)}

                    <div class="jobs-card-info">

                        <h3>${person.name}</h3>

                        <p>${person.position}</p>

                    </div>

                </div>

                <p class="jobs-company">邀請日期：${item.date}</p>

                <span class="jobs-interview-status">
                    ${item.status}
                </span>

                <p class="jobs-company">
                    此為本機模擬面試邀請。
                </p>

                <button class="jobs-view-btn"
                        onclick="openCandidateDetail(${person.id})">

                    查看履歷

                </button>

                <button class="jobs-cancel-btn"
                        onclick="cancelJobInterview(${person.id})">

                    取消邀請

                </button>

            </article>

        `;

    }).join("");

}


function cancelJobInterview(id) {

    if (!confirm("確定取消這筆面試邀請？")) return;

    jobInterviews = jobInterviews.filter(
        item => item.id !== id
    );

    saveJobsStorage();

    renderJobInterviews();

}


// ========================================
// 串聯 Threads
// ========================================

function visitCandidateThreads(id) {

    const person = jobCandidates.find(p => p.id === id);

    if (!person || !person.user) return;

    if (typeof showThreadProfile !== "function") {

        redToast("目前無法開啟人物 Threads。");

        return;

    }

    openScreen("threads");

    showThreadProfile(person.user);

}


// ========================================
// 串聯私人聊天室
// ========================================

function contactCandidate(id) {

    const person = jobCandidates.find(p => p.id === id);

    if (!person || !person.chat) return;

    if (typeof openPrivateChat !== "function") {

        redToast("目前無法開啟私人聊天室。");

        return;

    }

    openScreen("chat");

    openPrivateChat(person.chat);

    const input =
        document.getElementById("chat-message-input");

    if (input) {

        input.value =
            "您好，" + person.name +
            "，我們對您的" + person.position +
            "履歷很感興趣，想邀請您參加面試。";

        input.focus();

    }

}


// ========================================
// 初始化
// ========================================

switchJobsTab("人才");
