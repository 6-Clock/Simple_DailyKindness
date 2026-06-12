"use strict";
const KINDNESS_ACTS = [
    "Call a friend you haven't spoken to in a while",
    "Leave a kind note for a neighbor",
    "Hold the door open for everyone you meet today",
    "Give a genuine compliment to a stranger",
    "Donate unused items to a local charity or shelter",
    "Buy a coffee for the person behind you in line",
    "Send a heartfelt thank-you message to someone who helped you",
    "Smile warmly at everyone you make eye contact with",
    "Help a coworker with something they're struggling with",
    "Leave a positive review for a small local business",
    "Check in on an elderly neighbor or relative",
    "Pick up litter you see on your walk today",
    "Offer your seat to someone on public transit",
    "Write a heartfelt message to a parent or family member",
    "Cook or bake something to share with those around you",
    "Forgive someone who has wronged you — even just in your heart",
    "Let someone merge in front of you in traffic",
    "Send flowers or a small gift to someone 'just because'",
    "Listen fully to a friend without interrupting or advising",
    "Share a book or resource that changed your life",
    "Help someone carry something heavy",
    "Spend extra time with someone who seems lonely",
    "Tip generously at a restaurant or café today",
    "Post something kind about someone you admire publicly",
    "Plant something — a seed, a flower, a small herb",
    "Offer to help a friend who has kids or a busy schedule",
    "Give someone your full, undivided attention for 10 minutes",
    "Say a sincere 'thank you' to a service worker today",
    "Make a small donation to a cause you believe in",
    "Tell three people something specific you appreciate about them",
    "Let a friend vent without offering advice — just listen and nod",
    "Teach someone a skill you know that they want to learn",
    "Recommend a friend for an opportunity they deserve",
    "Leave an encouraging sticky note where a stranger will find it",
    "Reach out to someone who lost someone recently — just to say you care",
];
const STREAK_MESSAGES = {
    0: "Start your streak today!",
    1: "Day one — great start!",
    3: "3 days strong! 🌱",
    7: "One full week! 🌿",
    14: "Two weeks of kindness!",
    30: "A whole month! 🏆",
};
function getStreakMessage(streak) {
    const milestones = Object.keys(STREAK_MESSAGES).map(Number).sort((a, b) => b - a);
    for (const m of milestones) {
        if (streak >= m)
            return STREAK_MESSAGES[m];
    }
    return `${streak} days going!`;
}
function getTodayString() {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}
function getYesterdayString() {
    const d = new Date();
    d.setDate(d.getDate() - 1);
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}
function formatDate(dateStr) {
    const [year, month, day] = dateStr.split("-").map(Number);
    return new Date(year, month - 1, day).toLocaleDateString("en-US", {
        weekday: "long",
        month: "long",
        day: "numeric",
    });
}
function initApp() {
    const today = getTodayString();
    const storedDate = localStorage.getItem("kag_date");
    if (storedDate !== today) {
        const lastDoneDate = localStorage.getItem("kag_lastDoneDate");
        const yesterday = getYesterdayString();
        // Missed a day — reset streak
        if (lastDoneDate && lastDoneDate !== yesterday) {
            localStorage.setItem("kag_streak", "0");
        }
        const randomIndex = Math.floor(Math.random() * KINDNESS_ACTS.length);
        localStorage.setItem("kag_date", today);
        localStorage.setItem("kag_actIndex", String(randomIndex));
        localStorage.setItem("kag_doneToday", "false");
    }
    renderApp();
}
function renderApp() {
    const today = getTodayString();
    const actIndex = Number(localStorage.getItem("kag_actIndex") ?? "0");
    const doneToday = localStorage.getItem("kag_doneToday") === "true";
    const streak = Number(localStorage.getItem("kag_streak") ?? "0");
    const actText = document.getElementById("actText");
    const dateLabel = document.getElementById("dateLabel");
    const streakCount = document.getElementById("streakCount");
    const streakMsg = document.getElementById("streakMsg");
    const streakIcon = document.getElementById("streakIcon");
    const doneBtn = document.getElementById("doneBtn");
    const doneMessage = document.getElementById("doneMessage");
    const actCard = document.getElementById("actCard");
    const doneBtnText = doneBtn.querySelector(".done-text");
    actText.textContent = KINDNESS_ACTS[actIndex] ?? "Be kind today.";
    dateLabel.textContent = formatDate(today);
    streakCount.textContent = String(streak);
    streakMsg.textContent = getStreakMessage(streak);
    streakIcon.textContent = streak >= 7 ? "🏆" : streak >= 3 ? "🔥" : "🌱";
    if (doneToday) {
        doneBtn.disabled = true;
        doneBtnText.textContent = "Completed!";
        doneMessage.classList.add("visible");
        actCard.classList.add("done-state");
    }
    else {
        doneBtn.disabled = false;
        doneBtnText.textContent = "Done!";
        doneMessage.classList.remove("visible");
        actCard.classList.remove("done-state");
    }
}
function launchConfetti() {
    const container = document.getElementById("confettiContainer");
    const colors = ["#16a34a", "#4ade80", "#facc15", "#fb923c", "#60a5fa", "#f472b6", "#a78bfa"];
    for (let i = 0; i < 50; i++) {
        const piece = document.createElement("div");
        piece.className = "confetti-piece";
        piece.style.left = `${Math.random() * 100}%`;
        piece.style.top = `-${Math.random() * 20}px`;
        piece.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        piece.style.width = `${6 + Math.random() * 8}px`;
        piece.style.height = `${6 + Math.random() * 8}px`;
        piece.style.borderRadius = Math.random() > 0.5 ? "50%" : "2px";
        const duration = 1.5 + Math.random() * 1.5;
        piece.style.animationDuration = `${duration}s`;
        piece.style.animationDelay = `${Math.random() * 0.4}s`;
        container.appendChild(piece);
        setTimeout(() => piece.remove(), (duration + 0.5) * 1000);
    }
}
function handleDone() {
    if (localStorage.getItem("kag_doneToday") === "true")
        return;
    const today = getTodayString();
    const yesterday = getYesterdayString();
    const lastDoneDate = localStorage.getItem("kag_lastDoneDate");
    let streak = Number(localStorage.getItem("kag_streak") ?? "0");
    streak = lastDoneDate === yesterday ? streak + 1 : 1;
    localStorage.setItem("kag_streak", String(streak));
    localStorage.setItem("kag_lastDoneDate", today);
    localStorage.setItem("kag_doneToday", "true");
    launchConfetti();
    const streakCard = document.getElementById("streakCard");
    streakCard.classList.remove("pop");
    void streakCard.offsetWidth; // reflow to restart animation
    streakCard.classList.add("pop");
    renderApp();
}
document.addEventListener("DOMContentLoaded", () => {
    initApp();
    const doneBtn = document.getElementById("doneBtn");
    doneBtn.addEventListener("click", handleDone);
});
