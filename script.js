
// 切換手機頁面

function openScreen(screenId) {

    const target =
        document.getElementById(screenId);

    if (!target) return;

    const screens =
        document.querySelectorAll(".screen");

    screens.forEach(function(screen) {

        screen.classList.remove("active");

    });

    target.classList.add("active");

    target.scrollTop = 0;

    // 進入聊天室時顯示列表

    if (
        screenId === "chat" &&
        typeof closeChatRoom === "function"
    ) {

        closeChatRoom();

    }

}


// 顯示即時時間

function updateClock() {

    const now = new Date();

    const hours = String(
        now.getHours()
    ).padStart(2, "0");

    const minutes = String(
        now.getMinutes()
    ).padStart(2, "0");

    document.getElementById("clock").textContent =
        hours + ":" + minutes;

}


updateClock();

setInterval(updateClock, 1000);
