
// ========================================
// 聊天人物設定
// ========================================

const chatPeople = {

    "賈母": { avatar: "母", color: "#987b61" },
    "王熙鳳": { avatar: "鳳", color: "#a54c4e" },
    "林黛玉": { avatar: "黛", color: "#879b82" },
    "賈寶玉": { avatar: "玉", color: "#bd7777" },
    "薛寶釵": { avatar: "釵", color: "#b69a65" },
    "史湘雲": { avatar: "雲", color: "#7897ad" },
    "賈探春": { avatar: "探", color: "#947b9d" },
    "賈元春": { avatar: "元", color: "#b58a45" },
    "劉姥姥": { avatar: "姥", color: "#9b805d" },
    "平兒": { avatar: "平", color: "#8b9c83" },
    "襲人": { avatar: "襲", color: "#ba9b9e" },
    "妙玉": { avatar: "妙", color: "#8b9e91" },
    "李紈": { avatar: "紈", color: "#a68e83" }

};


// ========================================
// 五個主要聊天室
// ========================================

const chatRooms = {

    family: {

        name: "賈府大家庭",
        avatar: "賈",
        color: "#a34e51",
        members: "家族群組・8 位人物",
        unread: 3,

        description:
            "元妃省親前夕，賈府家族成員正在討論各項準備工作。",

        messages: [

            ["賈母", "明日元春回來，大家都準備好了嗎？", "08:30"],

            ["王熙鳳", "園子、人員、宴席都安排好了。", "08:32"],

            ["賈寶玉", "我負責什麼？", "08:33"],

            ["林黛玉", "你負責不要添亂。", "08:34"],

            ["薛寶釵", "寶兄弟可以協助題詩。", "08:35"],

            ["賈元春", "大家不必太過鋪張，我只是想回家看看。", "08:38"],

            ["王熙鳳", "@所有人 收到請回覆，不要只已讀！", "08:40"]

        ],

        quick: [
            "收到！",
            "省親要準備什麼？",
            "鳳姐辛苦了"
        ]

    },


    girls: {

        name: "大觀園女子限定",
        avatar: "花",
        color: "#a68caa",
        members: "好友群組・4 位人物",
        unread: 2,

        description:
            "大觀園女子分享日常生活，並討論成立海棠詩社。",

        messages: [

            ["賈探春", "我想成立一個詩社，有人要加入嗎？", "14:00"],

            ["史湘雲", "算我一個！怎麼可以沒有我？", "14:01"],

            ["薛寶釵", "這個主意很好，大家可以互相切磋。", "14:02"],

            ["林黛玉", "既然如此，我也參加。", "14:05"],

            ["史湘雲", "黛玉妳剛才不是說沒心情嗎？", "14:06"],

            ["林黛玉", "寫詩和聊天又不是一回事。", "14:07"]

        ],

        quick: [
            "我想加入詩社",
            "今天有什麼活動？",
            "大家都住在哪裡？"
        ]

    },


    work: {

        name: "賈府員工抱怨群",
        avatar: "工",
        color: "#b09566",
        members: "工作群組・3 位人物",
        unread: 1,

        description:
            "賈府工作人員的私下聊天群組，但主管似乎也在裡面。",

        messages: [

            ["平兒", "今日又忙到現在。", "22:10"],

            ["襲人", "大家辛苦了。", "22:12"],

            ["平兒", "明日還有一大堆事情要處理。", "22:13"],

            ["王熙鳳", "你們是不是忘了我也在這個群組？", "22:15"],

            ["平兒", "……", "22:16"],

            ["襲人", "奶奶晚安。", "22:16"]

        ],

        quick: [
            "今天可以下班了嗎？",
            "有加班費嗎？",
            "我想找工作"
        ]

    },


    love: {

        name: "寶玉與黛玉",
        avatar: "玉",
        color: "#bd7777",
        members: "私人對話・故事紀錄",
        unread: 0,

        description:
            "以寶玉與黛玉的情感互動為靈感，改編成現代私人訊息。",

        messages: [

            ["林黛玉", "你今日怎麼都沒回我訊息？", "22:32"],

            ["賈寶玉", "妳不是說沒事嗎？", "22:33"],

            ["林黛玉", "嗯，沒事。", "22:34"],

            ["賈寶玉", "那就好，早點睡。", "22:35"],

            ["林黛玉", "……", "22:36"]

        ],

        quick: [
            "寶玉你再想想",
            "黛玉妳還好嗎？",
            "你們不要吵架"
        ]

    },


    residents: {

        name: "大觀園住戶群",
        avatar: "園",
        color: "#789b83",
        members: "公開群組・歡迎新住戶",
        unread: 1,

        description:
            "大觀園住戶交流平台，使用者可以在這裡自由與人物互動。",

        messages: [

            ["王熙鳳", "歡迎新住戶加入大觀園。", "09:00"],

            ["王熙鳳", "先說好，群組裡不准只已讀不回。", "09:01"],

            ["賈寶玉", "別怕，鳳姐姐平常就是這樣。", "09:02"],

            ["林黛玉", "又來了一個看熱鬧的。", "09:03"],

            ["劉姥姥", "這個群組怎麼用？有人可以教教我嗎？", "09:05"]

        ],

        quick: [
            "我想找房子",
            "這裡有什麼八卦？",
            "有工作機會嗎？"
        ]

    }

};


// ========================================
// 本機資料儲存
// ========================================

function readChatStorage(key, fallback) {

    try {

        return JSON.parse(
            localStorage.getItem(key)
        ) ?? fallback;

    } catch {

        return fallback;

    }

}


let chatHistory =
    readChatStorage("redChatHistory", {});

let chatReadRooms =
    readChatStorage("redChatReadRooms", []);

let activeChatRoom = null;

let chatPending = {};


function saveChatStorage() {

    try {

        localStorage.setItem(
            "redChatHistory",
            JSON.stringify(chatHistory)
        );

        localStorage.setItem(
            "redChatReadRooms",
            JSON.stringify(chatReadRooms)
        );

    } catch {

        console.warn("聊天室本機儲存失敗");

    }

}


// ========================================
// 安全處理輸入文字
// ========================================

function escapeChatHTML(text) {

    return String(text)

        .replaceAll("&", "&amp;")

        .replaceAll("<", "&lt;")

        .replaceAll(">", "&gt;")

        .replaceAll('"', "&quot;")

        .replaceAll("'", "&#39;");

}


// ========================================
// 取得目前時間
// ========================================

function getChatTime() {

    const now = new Date();

    return String(now.getHours()).padStart(2, "0")
        + ":"
        + String(now.getMinutes()).padStart(2, "0");

}


// ========================================
// 取得聊天室完整訊息
// ========================================

function getRoomMessages(key) {

    return [

        ...chatRooms[key].messages,

        ...(chatHistory[key] || [])

    ];

}


// ========================================
// 顯示聊天室列表
// ========================================

function renderChatList() {

    const list =
        document.getElementById("chat-room-list");

    const search =
        document.getElementById("chat-search-input")
        .value.trim().toLowerCase();

    const keys = Object.keys(chatRooms).filter(key => {

        return chatRooms[key].name
            .toLowerCase().includes(search);

    });

    if (!keys.length) {

        list.innerHTML =
            '<div class="chat-empty">找不到聊天室</div>';

        return;

    }

    list.innerHTML = keys.map(key => {

        const room = chatRooms[key];

        const messages = getRoomMessages(key);

        const last =
            messages[messages.length - 1];

        const unread =
            chatReadRooms.includes(key)
                ? 0
                : room.unread;

        return `

            <button class="chat-room-item"
                    onclick="openChatRoom('${key}')">

                <div class="chat-room-avatar"
                     style="background:${room.color}">

                    ${room.avatar}

                </div>

                <div class="chat-room-preview">

                    <strong>${room.name}</strong>

                    <p>
                        ${escapeChatHTML(last[0])}：
                        ${escapeChatHTML(last[1])}
                    </p>

                </div>

                <div class="chat-room-meta">

                    <small>${last[2]}</small>

                    ${unread > 0 ? `

                        <span class="chat-unread">
                            ${unread}
                        </span>

                    ` : ""}

                </div>

            </button>

        `;

    }).join("");

}


// ========================================
// 開啟聊天室
// ========================================

function openChatRoom(key) {

    if (!chatRooms[key]) return;

    activeChatRoom = key;

    const room = chatRooms[key];

    if (!chatReadRooms.includes(key)) {

        chatReadRooms.push(key);

    }

    saveChatStorage();

    document.getElementById("chat-list-view")
        .hidden = true;

    document.getElementById("chat-conversation-view")
        .hidden = false;

    document.getElementById("chat-room-name")
        .textContent = room.name;

    document.getElementById("chat-room-members")
        .textContent = room.members;

    document.getElementById("chat-info-panel")
        .hidden = true;

    document.getElementById("chat-message-input")
        .value = "";

    document.getElementById("chat-typing")
        .hidden = !chatPending[key];

    renderChatMessages();

    renderQuickReplies();

    updateChatBadge();

}


// ========================================
// 返回聊天室列表
// ========================================

function closeChatRoom() {

    activeChatRoom = null;

    document.getElementById("chat-list-view")
        .hidden = false;

    document.getElementById("chat-conversation-view")
        .hidden = true;

    renderChatList();

    updateChatBadge();

}


// ========================================
// 顯示聊天訊息
// ========================================

function renderChatMessages() {

    if (!activeChatRoom) return;

    const messages =
        getRoomMessages(activeChatRoom);

    const container =
        document.getElementById("chat-messages");

    let html = `

        <div class="chat-date">
            <span>今日</span>
        </div>

    `;

    if (activeChatRoom === "love") {

        html += `

            <div class="chat-system">
                以下為寶黛私人對話的創意重現
            </div>

        `;

    }

    messages.forEach(msg => {

        const [name, text, time] = msg;

        if (name === "你") {

            html += `

                <div class="chat-message mine">

                    <div class="chat-message-content">

                        <div class="chat-bubble">${escapeChatHTML(text)}</div>

                        <div class="chat-message-time">
                            已讀 ${time}
                        </div>

                    </div>

                </div>

            `;

        } else {

            const person = chatPeople[name] || {

                avatar: name.slice(-1),
                color: "#8d9c91"

            };

            html += `

                <div class="chat-message">

                    <div class="chat-message-avatar"
                         style="background:${person.color}">

                        ${portraitMarkup(name,person.avatar)}

                    </div>

                    <div class="chat-message-content">

                        <div class="chat-sender">

                            ${escapeChatHTML(name)}

                        </div>

                        <div class="chat-bubble">${escapeChatHTML(text)}</div>

                        <div class="chat-message-time">

                            ${time}

                        </div>

                    </div>

                </div>

            `;

        }

    });

    container.innerHTML = html;

    container.scrollTop = container.scrollHeight;

}


// ========================================
// 顯示快速回覆按鈕
// ========================================

function renderQuickReplies() {

    const container =
        document.getElementById("chat-quick-replies");

    container.replaceChildren();

    chatRooms[activeChatRoom].quick.forEach(text => {

        const button =
            document.createElement("button");

        button.textContent = text;

        button.onclick = () => {

            submitChatText(text);

        };

        container.appendChild(button);

    });

}


// ========================================
// 傳送訊息
// ========================================

function sendChatMessage(event) {

    event.preventDefault();

    const input =
        document.getElementById("chat-message-input");

    const text = input.value.trim();

    if (!text) return;

    submitChatText(text);

    input.value = "";

}


function submitChatText(text) {

    if (!activeChatRoom || !text.trim()) return;

    const roomKey = activeChatRoom;

    if (!chatHistory[roomKey]) {

        chatHistory[roomKey] = [];

    }

    chatHistory[roomKey].push([

        "你",
        text.trim(),
        getChatTime()

    ]);

    saveChatStorage();

    renderChatMessages();

    // 顯示正在輸入

    chatPending[roomKey] =
        (chatPending[roomKey] || 0) + 1;

    document.getElementById("chat-typing")
        .hidden = false;

    // 模擬人物思考後回覆

    setTimeout(() => {

        const reply =
            generateChatReply(roomKey, text);

        chatHistory[roomKey].push([

            reply[0],
            reply[1],
            getChatTime()

        ]);

        chatPending[roomKey]--;

        saveChatStorage();

        if (activeChatRoom === roomKey) {

            document.getElementById("chat-typing")
                .hidden = !chatPending[roomKey];

            renderChatMessages();

        }

        renderChatList();

    }, 1000);

}


// ========================================
// 人物自動回覆邏輯
// ========================================

function generateChatReply(room, text) {

    // 私人聊天室

    if (room.startsWith("dm_")) {

        const person = chatRooms[room].person;

        return generatePrivateReply(person, text);

    }

    // 賈府大家庭

    if (room === "family") {

        if (/省親|元春|準備/.test(text)) {

            return [
                "王熙鳳",
                "明日元妃省親，園內各處都得仔細安排，可不能出差錯。"
            ];

        }

        if (/辛苦|謝謝/.test(text)) {

            return [
                "王熙鳳",
                "總算有人知道我辛苦了。"
            ];

        }

        return [
            "賈母",
            "大家和和氣氣的，比什麼都重要。"
        ];

    }

    // 大觀園女子限定

    if (room === "girls") {

        if (/詩|加入/.test(text)) {

            return [
                "賈探春",
                "歡迎加入海棠詩社！下次活動記得帶上自己的作品。"
            ];

        }

        if (/房|住/.test(text)) {

            return [
                "薛寶釵",
                "不妨去大觀園好房網看看，各處院落都有不同特色。"
            ];

        }

        return [
            "史湘雲",
            "有趣！改日大家一起聚聚。"
        ];

    }

    // 賈府員工抱怨群

    if (room === "work") {

        if (/加班費|薪水|薪資/.test(text)) {

            return [
                "王熙鳳",
                "加班費？先把今日的帳冊交上來再說。"
            ];

        }

        if (/工作|應徵/.test(text)) {

            return [
                "王熙鳳",
                "正好缺人，去金釵人才銀行看看職缺吧。"
            ];

        }

        if (/下班|休息/.test(text)) {

            return [
                "平兒",
                "事情做完就早些休息吧，明日還有得忙呢。"
            ];

        }

        return [
            "襲人",
            "大家都不容易，還是互相體諒些吧。"
        ];

    }

    // 寶黛對話

    if (room === "love") {

        if (/黛玉/.test(text)) {

            return [
                "林黛玉",
                "我哪裡有什麼事，不過是你們多心罷了。"
            ];

        }

        if (/寶玉/.test(text)) {

            return [
                "賈寶玉",
                "我原是一片好心，怎麼又惹妹妹生氣了？"
            ];

        }

        return [
            "賈寶玉",
            "有話慢慢說，可別再生氣了。"
        ];

    }

    // 大觀園住戶群

    if (/房|租|住哪/.test(text)) {

        return [
            "王熙鳳",
            "找房請去大觀園好房網，各處院落都有介紹。"
        ];

    }

    if (/工作|應徵/.test(text)) {

        return [
            "王熙鳳",
            "金釵人才銀行正好有不少人才資訊，你可以去看看。"
        ];

    }

    if (/八卦|新聞|熱搜/.test(text)) {

        return [
            "史湘雲",
            "快去看今日的 Threads，宮花事件又被大家翻出來討論了！"
        ];

    }

    if (/寶玉/.test(text)) {

        return [
            "林黛玉",
            "怎麼一進來就找他？"
        ];

    }

    if (/詩|文學/.test(text)) {

        return [
            "賈探春",
            "海棠詩社正在招募成員，歡迎參加。"
        ];

    }

    if (/你好|哈囉|嗨|您好/.test(text)) {

        return [
            "賈寶玉",
            "你好！歡迎來到大觀園，有空來怡紅院坐坐。"
        ];

    }

    return [
        "劉姥姥",
        "如今這網路真是有意思，什麼話都能在這兒說。"
    ];

}


// ========================================
// 私人聊天室人物回覆
// ========================================


// ========================================
// 私人聊天室：人物自動回覆
// ========================================

function generatePrivateReply(person, text) {

    // 金釵人才銀行：面試專用回覆

    if (/面試|履歷|應徵|錄取/.test(text)) {

        const interviewReplies = {

            "王熙鳳":
                "面試自然可以，不過薪水、年終和工作內容得先談清楚。我可不做賠本的買賣。",

            "林黛玉":
                "多謝您的賞識。只是想先問問，貴公司是否尊重創作自由？若日日都要應酬，我怕是不適合。",

            "薛寶釵":
                "感謝您的邀請，若方便的話，還請提供詳細的職務內容與面試時間。",

            "賈寶玉":
                "面試？若是與詩詞、藝術有關，我倒是很有興趣。可別又是叫我讀那些功名文章。",

            "賈探春":
                "若能讓我發揮管理與改革的能力，我很樂意接受這份挑戰。",

            "劉姥姥":
                "哎呀！我這老婆子也有人請去工作？不知道這工錢怎麼算呀？",

            "史湘雲":
                "好呀！只要工作有趣，大家相處得來，我自然願意去看看。",

            "妙玉":
                "若是與茶文化相關的工作，倒可以考慮。不過我對環境與器具可是有要求的。",

            "李紈":
                "多謝您的邀請，若能從事文學教育相關工作，我自然願意考慮。"

        };

        if (interviewReplies[person]) {

            return [
                person,
                interviewReplies[person]
            ];

        }

    }

    // 林黛玉

    if (person === "林黛玉") {

        if (/詩|寫作/.test(text)) {

            return [
                person,
                "詩詞貴在真情，不妨將你心中所想寫下來。"
            ];

        }

        if (/寶玉/.test(text)) {

            return [
                person,
                "他的事，你怎麼倒來問我？"
            ];

        }

        return [
            person,
            "難得有人願意聽我說話。"
        ];

    }

    // 王熙鳳

    if (person === "王熙鳳") {

        // 詢問折扣

        if (/便宜|折扣|殺價|議價/.test(text)) {

            return [
                person,
                "你倒是會算帳！不過這園子的維護費可不少，租金已經很公道了。"
            ];

        }

        // 判斷詢問哪一間房屋

        if (typeof houseProperties !== "undefined") {

            const house = houseProperties.find(
                h => text.includes(h.name)
            );

            if (house) {

                return [
                    person,
                    house.name +
                    "可是園裡的好地方！每月租金" +
                    house.price.toLocaleString() +
                    "文，環境是" +
                    house.environment +
                    "。若真想入住，可得先說好，租金不能拖欠。"
                ];

            }

        }

        // 詢問租金

        if (/租金|房子|租屋|看房|入住/.test(text)) {

            return [
                person,
                "園裡目前有六間物件，去大觀園好房網挑一挑，選好了再來找我。"
            ];

        }

        // 詢問工作

        if (/工作|薪水/.test(text)) {

            return [
                person,
                "有本事自然有你的位置，先讓我看看你的能力。"
            ];

        }

        return [
            person,
            "有什麼事就直說吧，我還有一堆帳冊沒看。"
        ];

    }

    // 薛寶釵

    if (person === "薛寶釵") {

        return [
            person,
            "凡事不必太過著急，仔細想想總會有辦法的。"
        ];

    }

    // 賈寶玉

    if (person === "賈寶玉") {

        return [
            person,
            "有空來怡紅院，我們一同賞花寫詩。"
        ];

    }

    // 劉姥姥

    if (person === "劉姥姥") {

        return [
            person,
            "這新鮮玩意兒我還不大會用，你慢慢教我。"
        ];

    }

    // 賈探春

    if (person === "賈探春") {

        return [
            person,
            "既然有想法，不如實際做做看。"
        ];

    }

    // 史湘雲

    if (person === "史湘雲") {

        return [
            person,
            "何必想得那麼複雜，開心些不好嗎？"
        ];

    }

    // 妙玉

    if (person === "妙玉") {

        return [
            person,
            "若有閒情，不妨來櫳翠庵品一盞清茶。"
        ];

    }

    // 李紈

    if (person === "李紈") {

        return [
            person,
            "若對詩詞有興趣，歡迎來海棠詩社與大家交流。"
        ];

    }

    // 預設回覆

    return [
        person,
        "謝謝你的關心，難得有人願意與我聊聊。"
    ];

}



// ========================================
// 從 Threads 開啟私人聊天室
// ========================================

function openPrivateChat(userKey) {

    const user = threadUsers[userKey];

    if (!user) return;

    const roomKey = "dm_" + userKey;

    if (!chatRooms[roomKey]) {

        chatRooms[roomKey] = {

            name: user.realName,
            avatar: user.avatar,
            color: user.color,
            person: user.realName,
            members: "私人聊天室",
            unread: 0,

            description:
                "與" + user.realName + "進行私人對話。",

            messages: [

                [
                    user.realName,
                    "你好，有什麼事想與我說嗎？",
                    getChatTime()
                ]

            ],

            quick: [
                "你好！",
                "可以介紹一下自己嗎？",
                "最近過得好嗎？"
            ]

        };

    }

    // 記錄已建立的私人聊天室

    try {

        const privateRooms =
            readChatStorage("redPrivateRooms", []);

        if (!privateRooms.includes(userKey)) {

            privateRooms.push(userKey);

            localStorage.setItem(
                "redPrivateRooms",
                JSON.stringify(privateRooms)
            );

        }

    } catch {

        console.warn("私人聊天室儲存失敗");

    }

    openScreen("chat");

    openChatRoom(roomKey);

}


// ========================================
// 還原私人聊天室
// ========================================

function restorePrivateRooms() {

    const keys =
        readChatStorage("redPrivateRooms", []);

    keys.forEach(key => {

        const user = threadUsers[key];

        if (!user) return;

        chatRooms["dm_" + key] = {

            name: user.realName,
            avatar: user.avatar,
            color: user.color,
            person: user.realName,
            members: "私人聊天室",
            unread: 0,

            description:
                "與" + user.realName + "進行私人對話。",

            messages: [

                [
                    user.realName,
                    "你好，有什麼事想與我說嗎？",
                    "09:00"
                ]

            ],

            quick: [
                "你好！",
                "可以介紹一下自己嗎？",
                "最近過得好嗎？"
            ]

        };

    });

}


// ========================================
// 聊天室資訊
// ========================================

function showChatInfo() {

    if (!activeChatRoom) return;

    const room = chatRooms[activeChatRoom];

    const panel =
        document.getElementById("chat-info-panel");

    panel.hidden = !panel.hidden;

    panel.innerHTML = `

        <strong>${room.name}</strong>

        <p>${room.description}</p>

        <p>本聊天室為紅樓夢創意改編。</p>

        <button onclick="resetCurrentChat()">
            清除我的聊天紀錄
        </button>

    `;

}


// ========================================
// 清除目前聊天室互動紀錄
// ========================================

function resetCurrentChat() {

    if (!activeChatRoom) return;

    if (chatPending[activeChatRoom]) {

        redToast("請等待人物回覆完成後再清除。");

        return;

    }

    const confirmed = confirm(
        "確定要清除你在這個聊天室的訊息嗎？"
    );

    if (!confirmed) return;

    delete chatHistory[activeChatRoom];

    saveChatStorage();

    renderChatMessages();

    renderChatList();

}


// ========================================
// 更新手機主畫面未讀數量
// ========================================

function updateChatBadge() {

    const total = Object.keys(chatRooms)

        .filter(key => !chatReadRooms.includes(key))

        .reduce((sum, key) => {

            return sum + chatRooms[key].unread;

        }, 0);

    const badge =
        document.querySelector(".chat-icon .badge");

    if (badge) {

        badge.textContent = total;

        badge.style.display =
            total > 0 ? "flex" : "none";

    }

    const notification =
        document.querySelector("#home .notification");

    if (notification) {

        notification.style.display =
            total > 0 ? "" : "none";

    }

}


// ========================================
// 初始化
// ========================================

restorePrivateRooms();

renderChatList();

updateChatBadge();
