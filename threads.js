
// ========================================
// 紅樓 Threads 人物資料
// ========================================

const threadUsers = {

    daiyu: {
        name: "瀟湘館詩人",
        realName: "林黛玉",
        avatar: "黛",
        color: "#879b82",
        bio: "住在瀟湘館｜寫詩、讀書、偶爾發牢騷。\n不喜歡熱鬧，但喜歡真心。",
        followers: 1280
    },

    baoyu: {
        name: "怡紅院男子",
        realName: "賈寶玉",
        avatar: "玉",
        color: "#bd7777",
        bio: "怡紅院住戶｜不想考試｜喜歡詩詞與自由。",
        followers: 1680
    },

    baochai: {
        name: "冷香日記",
        realName: "薛寶釵",
        avatar: "釵",
        color: "#b69a65",
        bio: "蘅蕪苑｜閱讀與生活｜凡事留有餘地。",
        followers: 1860
    },

    feng: {
        name: "鳳姐不加班",
        realName: "王熙鳳",
        avatar: "鳳",
        color: "#a54c4e",
        bio: "賈府營運管理者｜人事、財務、採購。\n工作訊息請一次說完。",
        followers: 3680
    },

    grandma: {
        name: "姥姥的鄉村日常",
        realName: "劉姥姥",
        avatar: "姥",
        color: "#9b805d",
        bio: "鄉村生活紀錄｜豪宅開箱｜人生經驗分享。",
        followers: 5680
    },

    xiangyun: {
        name: "湘雲今天也很快樂",
        realName: "史湘雲",
        avatar: "雲",
        color: "#7897ad",
        bio: "喜歡交朋友、寫詩與自由自在的生活。",
        followers: 1688
    },

    tanchun: {
        name: "探春改革中",
        realName: "賈探春",
        avatar: "探",
        color: "#947b9d",
        bio: "詩社籌辦者｜管理與改革｜行動派。",
        followers: 1580
    },

    yuanchun: {
        name: "元春的宮中日記",
        realName: "賈元春",
        avatar: "元",
        color: "#b58a45",
        bio: "身在宮中，心念家人。",
        followers: 12800
    },

    miaoyu: {
        name: "櫳翠庵茶事", realName: "妙玉", avatar: "妙",
        color: "#8b9e91", bio: "茶文化｜器物鑑賞｜清靜自在。", followers: 960
    },
    liwan: {
        name: "稻香村詩社日記", realName: "李紈", avatar: "紈",
        color: "#a68e83", bio: "海棠詩社｜文學教育｜日常紀錄。", followers: 1080
    }

};


// ========================================
// 紅樓 Threads 貼文資料
// ========================================

const threadPosts = [

    {
        id: 1,
        user: "daiyu",
        time: "2 小時",
        text: "有些人收到禮物是驚喜，有些人收到的卻是別人挑剩下的。\n\n原來最後收到，也可以叫作壓軸出場。",
        tag: "#宮花事件",
        likes: 128,
        reposts: 18,
        comments: [
            ["賈寶玉", "妹妹若喜歡，我再尋些花來。"],
            ["薛寶釵", "妹妹別多心了。"],
            ["林黛玉", "我不過隨口一說，怎麼大家都當真了？"]
        ]
    },

    {
        id: 2,
        user: "feng",
        time: "3 小時",
        text: "家族企業真的不要隨便進。\n\n人事、財務、採購、活動企劃全部都是我，還有人問我為什麼脾氣不好。",
        tag: "#賈府職場日常",
        likes: 386,
        reposts: 56,
        comments: [
            ["平兒", "奶奶今日已經忙了一整天了。"],
            ["賈寶玉", "辛苦鳳姐姐了。"]
        ]
    },

    {
        id: 3,
        user: "baochai",
        time: "5 小時",
        text: "與人相處，有時候不必急著證明自己是對的。\n\n留一點餘地給別人，也是留一點餘地給自己。",
        tag: "#人際關係",
        likes: 256,
        reposts: 23,
        comments: [
            ["史湘雲", "寶姐姐又來分享人生智慧了！"]
        ]
    },

    {
        id: 4,
        user: "grandma",
        time: "6 小時",
        text: "第一次來大觀園作客，原來光是走路就能走到迷路。\n\n下次有人想看豪宅開箱嗎？",
        tag: "#大觀園開箱",
        likes: 2086,
        reposts: 186,
        comments: [
            ["史湘雲", "敲碗第二集！"],
            ["王熙鳳", "下次來之前先通知我。"]
        ]
    },

    {
        id: 5,
        user: "baoyu",
        time: "7 小時",
        text: "為什麼人生一定要考試、讀書、追求功名？\n\n我只是想和大家一起寫詩、賞花，這樣不好嗎？",
        tag: "#人生選擇",
        likes: 568,
        reposts: 68,
        comments: [
            ["林黛玉", "你倒是想得自在。"],
            ["王熙鳳", "這篇最好不要讓你父親看到。"]
        ]
    },

    {
        id: 6,
        user: "tanchun",
        time: "8 小時",
        text: "大觀園海棠詩社正式招募成員！\n\n不限創作風格，歡迎喜歡詩詞的朋友加入。",
        tag: "#海棠詩社",
        likes: 486,
        reposts: 39,
        comments: [
            ["林黛玉", "算我一個。"],
            ["史湘雲", "怎麼可以沒有我！"],
            ["薛寶釵", "這個主意很好。"]
        ]
    },

    {
        id: 7,
        user: "yuanchun",
        time: "昨天",
        text: "大家都說能夠回家省親是一件值得高興的事。\n\n只是短短相聚之後，又要回到宮中。原來有些自由，比榮華富貴更加難得。",
        tag: "#元妃省親",
        likes: 3680,
        reposts: 286,
        comments: [
            ["賈母", "孩子，家裡的人都惦記著妳。"],
            ["王熙鳳", "大家都盼著妳回來。"]
        ]
    },

    {
        id: 8,
        user: "xiangyun",
        time: "昨天",
        text: "今日份快樂：寫詩、聊天、賞花。\n\n人生已經有這麼多煩惱了，能開心的時候就開心吧！",
        tag: "#大觀園日常",
        likes: 888,
        reposts: 66,
        comments: [
            ["林黛玉", "倒是妳最自在。"]
        ]
    },
    {
        id: 9, user: "miaoyu", time: "昨天",
        text: "喝茶不只講究茶葉，水與器具也不能馬虎。\n\n今日櫳翠庵茶席，謝絕喧鬧。",
        tag: "#櫳翠庵茶事", likes: 186, reposts: 12,
        comments: [["薛寶釵", "改日再向妳請教茶事。"]]
    },
    {
        id: 10, user: "liwan", time: "昨天",
        text: "海棠詩社本週作品徵集中。\n\n請各位準時交稿，別又讓我催了。",
        tag: "#海棠詩社", likes: 218, reposts: 16,
        comments: [["史湘雲", "這就去寫！"], ["賈探春", "辛苦社長了。"]]
    }

];


// ========================================
// 免費本機資料儲存
// ========================================

function readThreadStorage(key, fallback) {
    try {
        return JSON.parse(
            localStorage.getItem(key)
        ) ?? fallback;
    } catch {
        return fallback;
    }
}

let threadLikes =
    readThreadStorage("redLikes", []);

let threadReposts =
    readThreadStorage("redReposts", []);

let threadComments =
    readThreadStorage("redComments", {});

let threadFollowing =
    readThreadStorage("redFollowing", []);

let openedComments = new Set();

let currentFeed = "all";
let currentProfile = null;

function saveThreadStorage() {

    try {
        localStorage.setItem(
            "redLikes",
            JSON.stringify(threadLikes)
        );

        localStorage.setItem(
            "redReposts",
            JSON.stringify(threadReposts)
        );

        localStorage.setItem(
            "redComments",
            JSON.stringify(threadComments)
        );

        localStorage.setItem(
            "redFollowing",
            JSON.stringify(threadFollowing)
        );
    } catch {
        console.warn("本機儲存目前無法使用");
    }

}


// ========================================
// 防止輸入內容破壞 HTML
// ========================================

function escapeThreadHTML(text) {

    return String(text)
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;")
        .replaceAll("'", "&#39;");

}


// ========================================
// SVG 功能圖示
// ========================================

const threadIcons = {

    heart: `
        <svg viewBox="0 0 24 24">
            <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0l-1 1-1-1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8z"/>
        </svg>
    `,

    comment: `
        <svg viewBox="0 0 24 24">
            <path d="M21 11.5a8.5 8.5 0 0 1-8.5 8.5 9 9 0 0 1-4-.9L3 21l1.9-5.5a9 9 0 0 1-.9-4A8.5 8.5 0 0 1 12.5 3 8.5 8.5 0 0 1 21 11.5z"/>
        </svg>
    `,

    repost: `
        <svg viewBox="0 0 24 24">
            <path d="M4 8h15l-4-4M20 16H5l4 4M20 8v4M4 16v-4"/>
        </svg>
    `

};


// ========================================
// 產生貼文 HTML
// ========================================

function createThreadPost(post) {

    const user = threadUsers[post.user];

    const isLiked =
        threadLikes.includes(post.id);

    const isReposted =
        threadReposts.includes(post.id);

    const allComments = [
        ...post.comments,
        ...(threadComments[post.id] || [])
    ];

    const commentHTML = allComments.map(c => `
        <div class="comment">
            <strong>${escapeThreadHTML(c[0])}</strong>
            <p>${escapeThreadHTML(c[1])}</p>
        </div>
    `).join("");

    return `

        <article class="thread-post">

            <button class="thread-avatar"
                    style="background:${user.color}"
                    onclick="showThreadProfile('${post.user}')"
                    aria-label="${user.realName}的個人檔案">

                ${portraitMarkup(user.realName,user.avatar)}

            </button>

            <div class="thread-body">

                <div class="thread-user">

                    <span class="thread-name"
                          onclick="showThreadProfile('${post.user}')">

                        ${user.name}

                    </span>

                    <span class="thread-time">
                        ${post.time}
                    </span>

                </div>

                <div class="thread-account">
                    @${post.user}
                </div>

                <div class="thread-text">${escapeThreadHTML(post.text)}</div>

                <div class="thread-tag">
                    ${post.tag}
                </div>

                <div class="thread-actions">

                    <button
                        class="${isLiked ? "liked" : ""}"
                        onclick="toggleThreadLike(${post.id})"
                        aria-label="按讚"
                        aria-pressed="${isLiked}">

                        ${threadIcons.heart}
                        ${post.likes + (isLiked ? 1 : 0)}

                    </button>

                    <button
                        onclick="toggleThreadComments(${post.id})"
                        aria-label="查看留言">

                        ${threadIcons.comment}
                        ${allComments.length}

                    </button>

                    <button
                        class="${isReposted ? "reposted" : ""}"
                        onclick="toggleThreadRepost(${post.id})"
                        aria-label="轉發"
                        aria-pressed="${isReposted}">

                        ${threadIcons.repost}
                        ${post.reposts + (isReposted ? 1 : 0)}

                    </button>

                </div>

                <div class="thread-comments"
                     id="comments-${post.id}"
                     ${openedComments.has(post.id) ? "" : "hidden"}>

                    ${commentHTML}

                    <form class="comment-form"
                          onsubmit="addThreadComment(event, ${post.id})">

                        <input id="input-${post.id}"
                               maxlength="200"
                               placeholder="回覆貼文……"
                               required>

                        <button type="submit">
                            送出
                        </button>

                    </form>

                </div>

            </div>

        </article>

    `;

}


// ========================================
// 顯示動態消息
// ========================================

function renderThreads() {

    let posts = [...threadPosts];

    if (currentFeed === "hot") {

        posts.sort((a, b) => b.likes - a.likes);

    }

    if (currentProfile) {

        posts = posts.filter(
            p => p.user === currentProfile
        );

    }

    const feed =
        document.getElementById("threads-feed");

    feed.innerHTML =

        (currentProfile
            ? createThreadProfile(currentProfile)
            : "") +

        posts.map(createThreadPost).join("");

}


// ========================================
// 按讚
// ========================================

function toggleThreadLike(id) {

    if (threadLikes.includes(id)) {

        threadLikes =
            threadLikes.filter(x => x !== id);

    } else {

        threadLikes.push(id);

    }

    saveThreadStorage();
    renderThreads();

}


// ========================================
// 轉發
// ========================================

function toggleThreadRepost(id) {

    if (threadReposts.includes(id)) {

        threadReposts =
            threadReposts.filter(x => x !== id);

    } else {

        threadReposts.push(id);

    }

    saveThreadStorage();
    renderThreads();

}


// ========================================
// 展開或關閉留言
// ========================================

function toggleThreadComments(id) {

    if (openedComments.has(id)) {

        openedComments.delete(id);

    } else {

        openedComments.add(id);

    }

    const box =
        document.getElementById("comments-" + id);

    box.hidden = !openedComments.has(id);

}


// ========================================
// 新增留言
// ========================================

function addThreadComment(event, id) {

    event.preventDefault();

    const input =
        document.getElementById("input-" + id);

    const message = input.value.trim();

    if (!message) return;

    if (!threadComments[id]) {

        threadComments[id] = [];

    }

    threadComments[id].push([
        "紅樓訪客",
        message
    ]);

    openedComments.add(id);

    saveThreadStorage();
    renderThreads();

}


// ========================================
// 切換推薦及熱門貼文
// ========================================

function changeFeed(type) {

    currentFeed = type;
    currentProfile = null;

    document.getElementById("tab-all")
        .classList.toggle(
            "selected", type === "all"
        );

    document.getElementById("tab-hot")
        .classList.toggle(
            "selected", type === "hot"
        );

    renderThreads();

    document.getElementById("threads")
        .scrollTop = 0;

}


// ========================================
// 人物個人檔案
// ========================================

function createThreadProfile(key) {

    const user = threadUsers[key];

    const followed =
        threadFollowing.includes(key);

    return `

        <div class="thread-profile">

            <div class="profile-top">

                <div>

                    <h2>${user.name}</h2>

                    <p>@${key}</p>

                </div>

                <div class="thread-avatar"
                     style="background:${user.color}">

                    ${portraitMarkup(user.realName,user.avatar)}

                </div>

            </div>

            <p class="profile-bio">

                ${escapeThreadHTML(user.bio)
                    .replaceAll("\n", "<br>")}

            </p>

            <p class="profile-followers">

                ${user.followers + (followed ? 1 : 0)}
                位追蹤者

            </p>

            <div class="profile-buttons">

                <button class="follow-btn"
                        onclick="toggleThreadFollow('${key}')">

                    ${followed ? "追蹤中" : "追蹤"}

                </button>

                <button onclick="openPrivateChat('${key}')">

    傳送訊息

</button>

            </div>

            <div class="profile-buttons">

                <button onclick="changeFeed('all')">

                    返回動態消息

                </button>

            </div>

        </div>

    `;

}


function showThreadProfile(key) {

    if (!threadUsers[key]) return;

    currentProfile = key;

    renderThreads();

    document.getElementById("threads")
        .scrollTop = 0;

}


function toggleThreadFollow(key) {

    if (threadFollowing.includes(key)) {

        threadFollowing =
            threadFollowing.filter(x => x !== key);

    } else {

        threadFollowing.push(key);

    }

    saveThreadStorage();
    renderThreads();

}


// ========================================
// 選單功能
// ========================================

function showThreadsMenu() {

    const menu =
        document.getElementById("threads-menu");

    menu.hidden = !menu.hidden;

}


// ========================================
// 初始化
// ========================================

renderThreads();
