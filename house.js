
// ========================================
// 大觀園房屋資料
// ========================================

const houseProperties = [

    {
        id: 1,
        name: "瀟湘館",
        resident: "林黛玉",
        type: "文人雅居",
        price: 28000,
        icon: "🎋",
        color: "#dce5d5",
        image: "images/house-1.svg",
        layout: "獨立庭院",
        environment: "竹林環繞",
        lifestyle: "閱讀、寫作",
        tags: ["竹林環繞", "清幽雅致", "獨立庭院"],

        description:
            "翠竹環繞，環境清幽，院內景致富有詩意，適合喜愛閱讀、寫作及獨處的住戶。\n\n" +
            "瀟湘館的幽靜與竹林意象，呼應林黛玉細膩、敏感且富有文學才華的性格。",

        recommendation:
            "推薦給喜歡安靜、文學創作，以及重視私人空間的住戶。",

        chapter: "第十七、二十三回",

        source:
            "大觀園景物題詠，以及林黛玉入住瀟湘館的相關情節。",

        user: "daiyu"
    },

    {
        id: 2,
        name: "蘅蕪苑",
        resident: "薛寶釵",
        type: "簡約住宅",
        price: 32000,
        icon: "🌿",
        color: "#e8e4ce",
        image: "images/house-2.svg",
        layout: "獨立院落",
        environment: "香草奇石",
        lifestyle: "閱讀、靜思",
        tags: ["香草庭院", "低調簡約", "自然景觀"],

        description:
            "院中奇石與香草相互搭配，室內陳設素雅，呈現低調而沉穩的居住風格。\n\n" +
            "蘅蕪苑的空間特色，可與薛寶釵端莊、理性及克制的處世方式相互對照。",

        recommendation:
            "推薦給重視生活品質、喜歡簡約設計及低調風格的住戶。",

        chapter: "第十七、四十回",

        source:
            "蘅蕪苑的園林景物，以及賈母等人參觀寶釵住處的情節。",

        user: "baochai"
    },

    {
        id: 3,
        name: "怡紅院",
        resident: "賈寶玉",
        type: "豪華庭院",
        price: 45000,
        icon: "🌺",
        color: "#efdbd5",
        image: "images/house-3.svg",
        layout: "大型庭院",
        environment: "海棠、芭蕉",
        lifestyle: "賞花、交流",
        tags: ["精緻裝潢", "花木扶疏", "熱門物件"],

        description:
            "院中海棠與芭蕉相映，景致豐富，室內陳設精緻，兼具生活與藝術情趣。\n\n" +
            "怡紅院的華美與活潑，可呼應賈寶玉對美、情感與自由生活的追求。",

        recommendation:
            "推薦給喜歡藝術、熱鬧交流及精緻生活的住戶。",

        chapter: "第十七、二十三回",

        source:
            "怡紅院景物題詠，以及賈寶玉入住大觀園的情節。",

        user: "baoyu"
    },

    {
        id: 4,
        name: "稻香村",
        resident: "李紈",
        type: "田園住宅",
        price: 18000,
        icon: "🌾",
        color: "#e9dfc8",
        image: "images/house-4.svg",
        layout: "田園院落",
        environment: "農村景觀",
        lifestyle: "清靜生活",
        tags: ["田園風格", "自然採光", "遠離喧囂"],

        description:
            "以鄉村田園景觀為特色，具有樸實而寧靜的生活氛圍，與園中其他華麗院落形成對比。\n\n" +
            "這種空間特色，可與李紈較為平靜、節制的生活方式相互連結。",

        recommendation:
            "推薦給喜愛自然、田園風格及簡單生活的住戶。",

        chapter: "第十七、二十三回",

        source:
            "大觀園中的田園景觀，以及李紈入住稻香村的相關情節。",

        user: null
    },

    {
        id: 5,
        name: "秋爽齋",
        resident: "賈探春",
        type: "文人雅居",
        price: 35000,
        icon: "📚",
        color: "#dce4e8",
        image: "images/house-5.svg",
        layout: "開放式空間",
        environment: "寬敞書房",
        lifestyle: "書畫、創作",
        tags: ["寬敞明亮", "書房空間", "適合創作"],

        description:
            "室內空間開闊，兼具閱讀、書畫與交流功能，呈現不同於一般閨房的空間特色。\n\n" +
            "秋爽齋的開闊格局，可與賈探春具有主見、行動力及管理才能的性格相互對照。",

        recommendation:
            "推薦給喜歡創作、規劃工作，以及需要寬敞活動空間的住戶。",

        chapter: "第四十回",

        source:
            "賈母等人遊覽大觀園時，對探春住處及室內陳設的描寫。",

        user: "tanchun"
    },

    {
        id: 6,
        name: "櫳翠庵",
        resident: "妙玉",
        type: "清修住宅",
        price: 22000,
        icon: "🍵",
        color: "#e2dce8",
        image: "images/house-6.svg",
        layout: "清修院落",
        environment: "清幽寧靜",
        lifestyle: "品茶、清修",
        tags: ["清靜環境", "茶文化", "遠離人群"],

        description:
            "大觀園中的清修場所，具有安靜而獨立的空間特色，並與妙玉的品茶活動密切相關。\n\n" +
            "此處的清幽與疏離感，也能與妙玉清高、重視潔淨及獨特品味的性格相互連結。",

        recommendation:
            "推薦給喜愛品茶、獨處及安靜生活的住戶。",

        chapter: "第四十一回",

        source:
            "賈母等人前往櫳翠庵，以及妙玉招待眾人品茶的情節。",

        user: null
    }

];


// ========================================
// 收藏資料儲存
// ========================================

let favoriteHouses = [];

try {

    favoriteHouses = JSON.parse(
        localStorage.getItem("redFavoriteHouses")
    ) || [];

} catch {

    favoriteHouses = [];

}

let currentHouseType = "全部";
let currentHouseId = null;
let houseFavoritesOnly = false;


function saveHouseStorage() {

    try {

        localStorage.setItem(
            "redFavoriteHouses",
            JSON.stringify(favoriteHouses)
        );

    } catch {

        console.warn("房屋收藏儲存失敗");

    }

}


// ========================================
// 房屋分類
// ========================================

const houseTypes = [
    "全部",
    "文人雅居",
    "簡約住宅",
    "豪華庭院",
    "田園住宅",
    "清修住宅"
];


function renderHouseFilters() {

    const container =
        document.getElementById("house-filters");

    container.innerHTML = houseTypes.map(type => `

        <button
            class="${currentHouseType === type ? "selected" : ""}"
            onclick="changeHouseType('${type}')">${type}</button>

    `).join("");

}


function changeHouseType(type) {

    currentHouseType = type;
    houseFavoritesOnly = false;

    renderHouseFilters();
    renderHouseList();

}


// ========================================
// 房屋圖片
// ========================================

function createHouseImage(house) {

    if (house.image) {

        return `

            <div class="house-image">

                <img src="${house.image}"
                     alt="${house.name}">

            </div>

        `;

    }

    return `

        <div class="house-image"
             style="background:${house.color}">

            <span>${house.icon}</span>
            <strong>${house.name}</strong>

        </div>

    `;

}


// ========================================
// 房屋特色標籤
// ========================================

function createHouseTags(house) {

    return `

        <div class="house-tags">

            ${house.tags.map(tag =>
                `<span>${tag}</span>`
            ).join("")}

        </div>

    `;

}


// ========================================
// 產生房屋卡片
// ========================================

function createHouseCard(house) {

    const saved =
        favoriteHouses.includes(house.id);

    return `

        <article class="house-card">

            <div class="house-card-image">

                <div style="height:100%"
                     onclick="openHouseDetail(${house.id})">

                    ${createHouseImage(house)}

                </div>

                <span class="house-image-label">
                    ${house.type}
                </span>

                <button
                    class="house-favorite ${saved ? "active" : ""}"
                    onclick="toggleHouseFavorite(${house.id})"
                    aria-label="收藏${house.name}">

                    ${saved ? "♥" : "♡"}

                </button>

            </div>

            <div class="house-card-content"
                 onclick="openHouseDetail(${house.id})">

                <h3>${house.name}</h3>

                <div class="house-card-price">

                    ${house.price.toLocaleString()}

                    <small>文／月</small>

                </div>

                <div class="house-card-meta">
                    原住戶：${house.resident}・${house.layout}
                </div>

                ${createHouseTags(house)}

            </div>

        </article>

    `;

}


// ========================================
// 搜尋、篩選及排序
// ========================================

function renderHouseList() {

    const search =
        document.getElementById("house-search-input")
        .value.trim().toLowerCase();

    const sort =
        document.getElementById("house-sort").value;

    let properties = [...houseProperties];

    // 收藏篩選

    if (houseFavoritesOnly) {

        properties = properties.filter(
            h => favoriteHouses.includes(h.id)
        );

    }

    // 類型篩選

    if (currentHouseType !== "全部") {

        properties = properties.filter(
            h => h.type === currentHouseType
        );

    }

    // 關鍵字搜尋

    if (search) {

        properties = properties.filter(h => {

            const text = [

                h.name,
                h.resident,
                h.type,
                h.environment,
                h.lifestyle,
                ...h.tags

            ].join(" ").toLowerCase();

            return text.includes(search);

        });

    }

    // 租金排序

    if (sort === "low") {

        properties.sort(
            (a, b) => a.price - b.price
        );

    }

    if (sort === "high") {

        properties.sort(
            (a, b) => b.price - a.price
        );

    }

    // 顯示搜尋結果數量

    document.getElementById("house-result-count")
        .textContent =

        (houseFavoritesOnly ? "我的收藏・" : "") +
        "共 " + properties.length + " 間物件";

    const feed =
        document.getElementById("house-feed");

    if (!properties.length) {

        feed.innerHTML =
            '<div class="house-empty">目前沒有符合條件的物件</div>';

        return;

    }

    feed.innerHTML =
        properties.map(createHouseCard).join("");

}


// ========================================
// 開啟房屋詳細資料
// ========================================

function openHouseDetail(id, resetScroll = true) {

    const house = houseProperties.find(
        h => h.id === id
    );

    if (!house) return;

    currentHouseId = id;

    const saved =
        favoriteHouses.includes(id);

    document.getElementById("house-list-view")
        .hidden = true;

    const detail =
        document.getElementById("house-detail-view");

    detail.hidden = false;

    detail.innerHTML = `

        <button class="house-back"
                onclick="closeHouseDetail()">

            ❮ 返回物件列表

        </button>

        <div class="house-detail-cover">

            ${createHouseImage(house)}

        </div>

        <h1 class="house-detail-name">
            ${house.name}
        </h1>

        <div class="house-detail-price">

            ${house.price.toLocaleString()}

            <small>文／月</small>

        </div>

        <p class="house-detail-meta">
            大觀園・${house.type}<br>
            原住戶：${house.resident}
        </p>

        ${createHouseTags(house)}

        <div class="house-detail-section">

            <h3>物件基本資料</h3>

            <div class="house-specs">

                <div class="house-spec">
                    <small>房屋格局</small>
                    <strong>${house.layout}</strong>
                </div>

                <div class="house-spec">
                    <small>居住環境</small>
                    <strong>${house.environment}</strong>
                </div>

                <div class="house-spec">
                    <small>生活風格</small>
                    <strong>${house.lifestyle}</strong>
                </div>

                <div class="house-spec">
                    <small>原著住戶</small>
                    <strong>${house.resident}</strong>
                </div>

            </div>

        </div>

        <div class="house-detail-section">

            <h3>物件介紹</h3>

            <div class="house-description">${house.description}</div>

        </div>

        <div class="house-detail-section">

            <h3>推薦入住對象</h3>

            <div class="house-description">${house.recommendation}</div>

        </div>

        <div class="house-detail-section">

            <h3>原著故事來源</h3>

            <div class="house-source">

                <strong>《紅樓夢》${house.chapter}</strong>

                <p>${house.source}</p>

                <small>
                    本物件為文學創意改編，
                    租金、房屋分類及推薦對象皆為虛構設定。
                </small>

            </div>

        </div>

        <div class="house-detail-section">

            <h3>專屬房仲</h3>

            <div class="house-agent">

                <div class="house-agent-avatar">鳳</div>

                <div>
                    <strong>王熙鳳</strong>
                    <p>大觀園首席房仲</p>
                    <p>賈府營運管理者</p>
                </div>

            </div>

        </div>

        <div class="house-detail-actions">

            <button
                class="house-save-btn ${saved ? "active" : ""}"
                onclick="toggleHouseFavorite(${id})">

                ${saved ? "♥ 已收藏物件" : "♡ 收藏物件"}

            </button>

            <button class="house-contact-btn"
                    onclick="contactHouseAgent(${id})">

                💬 聯絡房仲王熙鳳

            </button>

            ${house.user ? `

                <button class="house-thread-btn"
                        onclick="visitHouseResident('${house.user}')">

                    @ 查看原住戶的 Threads

                </button>

            ` : ""}

        </div>

    `;

    if (resetScroll) {

        document.getElementById("house")
            .scrollTop = 0;

    }

}


// ========================================
// 返回物件列表
// ========================================

function closeHouseDetail() {

    currentHouseId = null;

    document.getElementById("house-list-view")
        .hidden = false;

    document.getElementById("house-detail-view")
        .hidden = true;

    renderHouseList();

    document.getElementById("house")
        .scrollTop = 0;

}


// ========================================
// 收藏及取消收藏
// ========================================

function toggleHouseFavorite(id) {

    if (favoriteHouses.includes(id)) {

        favoriteHouses = favoriteHouses.filter(
            x => x !== id
        );

    } else {

        favoriteHouses.push(id);

    }

    saveHouseStorage();

    if (currentHouseId !== null) {

        openHouseDetail(currentHouseId, false);

    } else {

        renderHouseList();

    }

}


// ========================================
// 首頁
// ========================================

function showAllHouses() {

    houseFavoritesOnly = false;
    currentHouseType = "全部";

    document.getElementById("house-search-input")
        .value = "";

    document.getElementById("house-sort")
        .value = "default";

    renderHouseFilters();

    closeHouseDetail();

}


// ========================================
// 低價物件
// ========================================

function showCheapHouses() {

    houseFavoritesOnly = false;
    currentHouseType = "全部";

    document.getElementById("house-search-input")
        .value = "";

    document.getElementById("house-sort")
        .value = "low";

    renderHouseFilters();

    closeHouseDetail();

}


// ========================================
// 我的收藏
// ========================================

function showFavoriteHouses() {

    houseFavoritesOnly = true;
    currentHouseType = "全部";

    document.getElementById("house-search-input")
        .value = "";

    renderHouseFilters();

    closeHouseDetail();

}


// ========================================
// 聯絡房仲王熙鳳
// ========================================

function contactHouseAgent(id) {

    const house = houseProperties.find(
        h => h.id === id
    );

    if (!house) return;

    openPrivateChat("feng");

    const input =
        document.getElementById("chat-message-input");

    input.value =
        "您好，我想詢問" + house.name +
        "，租金是每月" +
        house.price.toLocaleString() + "文嗎？";

    input.focus();

}


// ========================================
// 查看原住戶 Threads
// ========================================

function visitHouseResident(userKey) {

    openScreen("threads");

    showThreadProfile(userKey);

}


// ========================================
// 初始化
// ========================================

renderHouseFilters();

renderHouseList();
