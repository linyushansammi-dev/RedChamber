
// ========================================
// 紅樓新聞資料
// ========================================

const newsArticles = [

    {
        id: 1,
        category: "焦點",
        title: "元妃省親盛大登場！大觀園正式亮相",
        time: "10 分鐘前",
        views: 28680,
        icon: "🏮",
        color: "#ead2bc",
        image: "",

        summary:
            "賈府斥資興建大觀園，迎接元妃返家省親，盛況引發各界關注。",

        body:
            "為迎接元妃返家省親，賈府特別興建大觀園。園內亭臺樓閣、山水景致一應俱全，展現賈府的財力與地位。\n\n" +
            "然而，盛大的團聚背後，元春也流露出對宮中生活與親情分離的感慨。對外界而言，成為貴妃象徵榮耀；對元春而言，能夠與家人自由相聚，卻是一件難得的事情。\n\n" +
            "這場盛事也讓人重新思考，身分與地位的提升，是否必然代表幸福？",

        chapter: "第十七、十八回",

        source:
            "大觀園的興建、園中景物題詠，以及元妃返家省親的情節。",

        threadId: 7,
        chatRoom: "family"
    },

    {
        id: 2,
        category: "社會",
        title: "宮花分送掀論戰！最後收到就是不受重視？",
        time: "30 分鐘前",
        views: 16820,
        icon: "🌸",
        color: "#f0dce0",
        image: "",

        summary:
            "一場看似普通的送花事件，意外引發網友對人情世故的討論。",

        body:
            "周瑞家的奉命分送宮花，林黛玉最後收到宮花後，對分送順序提出質疑。\n\n" +
            "事件經過現代社群平台的轉述，引發不同立場的討論。部分網友認為送禮順序不必過度解讀，另一部分則認為，細節可能反映一個人在群體中的地位與受到重視的程度。\n\n" +
            "這場討論也讓人思考，敏感究竟是一種缺點，還是一種察覺人際關係的能力？",

        chapter: "第七回",

        source:
            "周瑞家的分送宮花，林黛玉對自己最後收到宮花的反應。",

        threadId: 1,
        chatRoom: "residents"
    },

    {
        id: 3,
        category: "娛樂",
        title: "金玉良緣登上熱搜！寶玉與寶釵引發討論",
        time: "1 小時前",
        views: 22860,
        icon: "🔐",
        color: "#efe3c4",
        image: "",

        summary:
            "通靈寶玉與金鎖上的文字相互呼應，引起外界對兩人關係的聯想。",

        body:
            "薛寶釵的金鎖與賈寶玉的通靈寶玉，其銘文形成呼應，成為金玉良緣的重要象徵。\n\n" +
            "在現代網路情境中，這樣的巧合很可能被網友解讀成命中注定的關係，甚至形成熱門配對話題。\n\n" +
            "然而，外界認為合適的婚姻，是否就是當事人真正想要的感情？個人選擇與家族期待之間的矛盾，也成為值得討論的問題。",

        chapter: "第八回",

        source:
            "寶玉探望寶釵，兩人的通靈寶玉與金鎖銘文相互呼應。",

        threadId: 5,
        chatRoom: "love"
    },

    {
        id: 4,
        category: "生活",
        title: "劉姥姥遊大觀園，豪宅開箱意外爆紅",
        time: "2 小時前",
        views: 56820,
        icon: "🏡",
        color: "#dce5ce",
        image: "",

        summary:
            "鄉村生活創作者走進大觀園，真實反應引發熱烈迴響。",

        body:
            "劉姥姥受邀遊覽大觀園，園內的建築、陳設與飲食，讓她感受到與鄉村生活截然不同的世界。\n\n" +
            "若將這段故事改編為現代短影音，劉姥姥可能成為以真實反應與幽默風格聞名的生活創作者。\n\n" +
            "她的視角除了帶來趣味，也讓讀者重新看見賈府奢華生活背後的階層差距。",

        chapter: "第三十九、四十回",

        source:
            "劉姥姥再次進入賈府，並與眾人遊覽大觀園。",

        threadId: 4,
        chatRoom: "residents"
    },

    {
        id: 5,
        category: "文化",
        title: "海棠詩社正式成立！大觀園文藝活動開跑",
        time: "3 小時前",
        views: 12860,
        icon: "📜",
        color: "#dce4e8",
        image: "",

        summary:
            "探春發起詩社活動，邀請園中人物共同進行文學創作。",

        body:
            "賈探春倡議成立詩社，讓大觀園中的人物能夠透過詩詞交流彼此的想法。\n\n" +
            "詩社活動不僅展現林黛玉、薛寶釵等人的文學才華，也反映不同人物的性格、情感與價值觀。\n\n" +
            "如果海棠詩社存在於現代，或許會成為結合線上創作、作品分享與文學討論的社群平台。",

        chapter: "第三十七回",

        source:
            "賈探春倡議成立海棠詩社，眾人共同參與詩詞創作。",

        threadId: 6,
        chatRoom: "girls"
    },

    {
        id: 6,
        category: "財經",
        title: "賈府營運壓力浮現，探春推動管理改革",
        time: "4 小時前",
        views: 18680,
        icon: "📊",
        color: "#e5dce9",
        image: "",

        summary:
            "家族企業面臨管理挑戰，探春提出新的資源管理方式。",

        body:
            "賈府龐大的家族規模，使日常支出、人員管理與資源分配成為重要問題。\n\n" +
            "探春參與管理期間，提出節省開支及改善園中資源管理的措施，展現出她的組織能力與改革精神。\n\n" +
            "若以現代企業管理的角度來看，探春具有營運改善與資源整合的潛力，也讓人看見古代女性在有限環境中的管理才能。",

        chapter: "第五十六回",

        source:
            "探春理家，改善園中資源管理與開支的相關情節。",

        threadId: 2,
        chatRoom: "work"
    }

];


// ========================================
// 收藏資料儲存
// ========================================

let savedNews = [];

try {

    savedNews = JSON.parse(
        localStorage.getItem("redSavedNews")
    ) || [];

} catch {

    savedNews = [];

}

let currentNewsCategory = "全部";
let currentNewsId = null;


function saveNewsStorage() {

    try {

        localStorage.setItem(
            "redSavedNews",
            JSON.stringify(savedNews)
        );

    } catch {

        console.warn("新聞收藏儲存失敗");

    }

}


// ========================================
// 新聞分類
// ========================================

const newsCategories = [
    "全部",
    "焦點",
    "社會",
    "娛樂",
    "生活",
    "文化",
    "財經"
];


function renderNewsCategories() {

    const container =
        document.getElementById("news-categories");

    container.innerHTML = newsCategories.map(c => `

        <button
            class="${currentNewsCategory === c ? "selected" : ""}"
            onclick="changeNewsCategory('${c}')">

            ${c}

        </button>

    `).join("");

}


// ========================================
// 產生新聞圖片
// ========================================

function createNewsImage(article, className) {

    if (article.image) {

        return `
            <div class="${className}"
                 style="background:${article.color}">

                <img src="${article.image}"
                     alt="${article.title}">

            </div>
        `;

    }

    return `
        <div class="${className}"
             style="background:${article.color}">${article.icon}</div>
    `;

}


// ========================================
// 產生新聞列表卡片
// ========================================

function createNewsCard(article, rank = null) {

    return `

        <button class="news-card"
                onclick="openNewsArticle(${article.id})">

            ${rank !== null ? `
                <span class="news-rank">${rank}</span>
            ` : ""}

            <div class="news-card-content">

                <div class="news-meta">
                    ${article.category}・${article.time}
                </div>

                <h3>${article.title}</h3>

                <p>${article.summary}</p>

            </div>

            ${createNewsImage(article, "news-thumbnail")}

        </button>

    `;

}


// ========================================
// 顯示新聞列表
// ========================================

function renderNewsList() {

    let articles = [...newsArticles];

    let heading = "";

    if (currentNewsCategory === "收藏") {

        articles = articles.filter(
            a => savedNews.includes(a.id)
        );

        heading =
            '<h2 class="news-list-title">我的收藏</h2>';

    } else if (currentNewsCategory === "熱門") {

        articles.sort(
            (a, b) => b.views - a.views
        );

        heading =
            '<h2 class="news-list-title">今日熱門新聞</h2>';

    } else if (currentNewsCategory !== "全部") {

        articles = articles.filter(
            a => a.category === currentNewsCategory
        );

    }

    const feed =
        document.getElementById("news-feed");

    if (!articles.length) {

        feed.innerHTML = heading +
            '<div class="news-empty">目前沒有新聞</div>';

        return;

    }

    feed.innerHTML = heading +

        articles.map((a, index) =>

            createNewsCard(
                a,
                currentNewsCategory === "熱門"
                    ? index + 1
                    : null
            )

        ).join("");

}


// ========================================
// 切換新聞分類
// ========================================

function changeNewsCategory(category) {

    currentNewsCategory = category;
    currentNewsId = null;

    document.getElementById("news-list-view")
        .hidden = false;

    document.getElementById("news-detail-view")
        .hidden = true;

    renderNewsCategories();

    renderNewsList();

    document.getElementById("news")
        .scrollTop = 0;

}


function showSavedNews() {

    changeNewsCategory("收藏");

}


function showTrendingNews() {

    changeNewsCategory("熱門");

}


// ========================================
// 開啟完整新聞
// ========================================

function openNewsArticle(id) {

    const article = newsArticles.find(
        a => a.id === id
    );

    if (!article) return;

    currentNewsId = id;

    const isSaved =
        savedNews.includes(id);

    document.getElementById("news-list-view")
        .hidden = true;

    const detail =
        document.getElementById("news-detail-view");

    detail.hidden = false;

    detail.innerHTML = `

        <button class="news-back"
                onclick="closeNewsArticle()">

            ❮ 返回新聞列表

        </button>

        <div class="news-meta">
            ${article.category}・${article.time}
        </div>

        <h1 class="news-detail-title">
            ${article.title}
        </h1>

        <div class="news-author">
            紅樓新聞編輯部・${article.views.toLocaleString()} 次閱讀
        </div>

        ${createNewsImage(article, "news-cover")}

        <p class="news-summary">${article.summary}</p>

        <div class="news-body">${article.body}</div>

        <div class="news-source">

            <strong>原著故事來源</strong>

            <p>《紅樓夢》${article.chapter}</p>

            <p>${article.source}</p>

            <small>
                本文為現代新聞形式的創意改編，
                並非原著引文或真實新聞。
            </small>

        </div>

        <div class="news-actions">

            <button id="news-save-button"
                    class="${isSaved ? "saved" : ""}"
                    onclick="toggleSaveNews(${id})">

                ${isSaved ? "★ 已收藏新聞" : "☆ 收藏新聞"}

            </button>

            <button class="threads-link"
                    onclick="openRelatedThread(${article.threadId})">

                @ 前往 Threads 查看網友討論

            </button>

            <button class="chat-link"
                    onclick="openRelatedChat('${article.chatRoom}')">

                💬 前往相關聊天室

            </button>

        </div>

    `;

    document.getElementById("news")
        .scrollTop = 0;

}


// ========================================
// 返回新聞列表
// ========================================

function closeNewsArticle() {

    changeNewsCategory(currentNewsCategory);

}


// ========================================
// 收藏與取消收藏
// ========================================

function toggleSaveNews(id) {

    if (savedNews.includes(id)) {

        savedNews = savedNews.filter(
            x => x !== id
        );

    } else {

        savedNews.push(id);

    }

    saveNewsStorage();

    const button =
        document.getElementById("news-save-button");

    const isSaved =
        savedNews.includes(id);

    button.textContent = isSaved
        ? "★ 已收藏新聞"
        : "☆ 收藏新聞";

    button.classList.toggle(
        "saved", isSaved
    );

}


// ========================================
// 串聯 Threads
// ========================================

function openRelatedThread(id) {

    const post = threadPosts.find(
        p => p.id === id
    );

    if (!post) return;

    openScreen("threads");

    showThreadProfile(post.user);

    openedComments.add(id);

    renderThreads();

}


// ========================================
// 串聯聊天室
// ========================================

function openRelatedChat(roomKey) {

    openScreen("chat");

    openChatRoom(roomKey);

}


// ========================================
// 初始化
// ========================================

renderNewsCategories();

renderNewsList();
