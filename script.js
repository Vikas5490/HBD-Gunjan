// ==========================================
// GUNJAN BIRTHDAY SURPRISE
// FINAL JAVASCRIPT
// ==========================================


// 1. ELEMENTS

const screens = document.querySelectorAll(".screen");

const music = document.getElementById("birthdayMusic");
const musicToggle = document.getElementById("musicToggle");

const giftButton = document.getElementById("openGift");

const balloons = document.querySelectorAll(".balloon");

const balloonNext = document.getElementById("balloonNext");

const blowButton = document.getElementById("blowCandle");
const flame = document.getElementById("flame");
const cakeResult = document.getElementById("cakeResult");
const cakeNext = document.getElementById("cakeNext");

const restartButton = document.getElementById("restart");


// ==========================================
// 2. BACKGROUND FLOATING HEARTS
// ==========================================

function createBackgroundHeart() {

    const container = document.getElementById("backgroundHearts");

    if (!container) return;

    const heart = document.createElement("span");

    heart.className = "floating-heart";

    const symbols = ["♡", "♥", "✦", "❤"];

    heart.textContent =
        symbols[Math.floor(Math.random() * symbols.length)];

    heart.style.left = Math.random() * 100 + "vw";

    heart.style.fontSize = (12 + Math.random() * 18) + "px";

    const duration = 8 + Math.random() * 8;

    heart.style.animationDuration = duration + "s";

    container.appendChild(heart);

    setTimeout(function () {
        heart.remove();
    }, duration * 1000);

}


// Hearts continuously appear

createBackgroundHeart();

const heartInterval = setInterval(createBackgroundHeart, 650);


// ==========================================
// 3. MUSIC SYSTEM
// ==========================================

let musicPlaying = false;

async function startMusic() {

    if (!music) return;

    try {

        await music.play();

        musicPlaying = true;

        if (musicToggle) {
            musicToggle.innerHTML = "♫ <span>Music On</span>";
        }

    } catch (error) {

        console.log("Music could not start:", error);

        if (musicToggle) {
            musicToggle.innerHTML = "♫ <span>Tap for Music</span>";
        }

    }

}


function stopMusic() {

    if (!music) return;

    music.pause();

    musicPlaying = false;

    if (musicToggle) {
        musicToggle.innerHTML = "♫ <span>Music Off</span>";
    }

}


if (musicToggle) {

    musicToggle.addEventListener("click", function () {

        if (music && music.paused) {
            startMusic();
        } else {
            stopMusic();
        }

    });

}


// ==========================================
// 4. GIFT OPENING
// ==========================================

let giftOpened = false;

if (giftButton) {

    giftButton.addEventListener("click", function () {

        if (giftOpened) return;

        giftOpened = true;

        startMusic();

        giftButton.classList.add("open");

        createGiftSparkles();

        setTimeout(function () {

            showScreen("wishScreen");

        }, 1600);

    });

}


// Gift opening sparkles

function createGiftSparkles() {

    const symbols = ["✦", "♡", "✨", "♥", "💗"];

    for (let i = 0; i < 30; i++) {

        const sparkle = document.createElement("span");

        sparkle.textContent =
            symbols[Math.floor(Math.random() * symbols.length)];

        sparkle.style.position = "fixed";

        sparkle.style.left = "50%";

        sparkle.style.top = "55%";

        sparkle.style.zIndex = "999";

        sparkle.style.pointerEvents = "none";

        sparkle.style.color = "#e879a6";

        sparkle.style.fontSize = (12 + Math.random() * 20) + "px";

        document.body.appendChild(sparkle);

        const angle = Math.random() * Math.PI * 2;

        const distance = 80 + Math.random() * 160;

        sparkle.animate([

            {
                transform: "translate(0, 0) scale(0.5)",
                opacity: 1
            },

            {
                transform:
                    "translate(" +
                    Math.cos(angle) * distance + "px, " +
                    Math.sin(angle) * distance + "px) scale(1.3)",

                opacity: 0
            }

        ], {

            duration: 1300 + Math.random() * 500,

            easing: "cubic-bezier(.2,.7,.3,1)"

        });

        setTimeout(function () {
            sparkle.remove();
        }, 2000);

    }

}


// ==========================================
// 5. SCREEN NAVIGATION
// ==========================================

function showScreen(screenId) {

    // Remove balloon messages whenever leaving the balloon screen

    if (screenId !== "balloonScreen") {

        balloons.forEach(function (balloon) {

            const message = balloon.querySelector(".balloon-message");

            if (message) {

                message.classList.add("hidden");

                message.style = "";

                message.getAnimations().forEach(function (animation) {
                    animation.cancel();
                });

                balloon.appendChild(message);

            }

        });

    }

    screens.forEach(function (screen) {

        screen.classList.remove("active");

    });

    const nextScreen = document.getElementById(screenId);

    if (nextScreen) {

        nextScreen.classList.add("active");

    }

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

}


// All next buttons

document.querySelectorAll("[data-next]").forEach(function (button) {

    button.addEventListener("click", function () {

        const target = button.getAttribute("data-next");

        showScreen(target);

    });

});


// ==========================================
// 6. BALLOON POP SYSTEM
// ==========================================

let poppedBalloons = 0;


balloons.forEach(function (balloon) {

    balloon.addEventListener("click", function () {

        if (balloon.classList.contains("popped")) return;

        poppedBalloons++;

        const rect = balloon.getBoundingClientRect();

        const message = balloon.querySelector(".balloon-message");

        // Reveal message only after balloon pop

        if (message) {

            message.textContent = balloon.dataset.message;

            message.classList.remove("hidden");

            // Move message outside balloon
            // so it remains visible after balloon disappears

            message.style.position = "fixed";

            message.style.left =
                (rect.left + rect.width / 2) + "px";

            message.style.top =
                (rect.top + rect.height / 2) + "px";

            message.style.width = "auto";

            message.style.zIndex = "1000";

            message.style.pointerEvents = "none";

            message.style.opacity = "1";

            message.style.transform = "translate(-50%, -50%)";

            message.style.fontSize = "22px";

            message.style.whiteSpace = "nowrap";

            message.style.animation = "none";

            document.body.appendChild(message);

            message.animate([

                {
                    opacity: 0,
                    transform: "translate(-50%, -30%) scale(.6)"
                },

                {
                    opacity: 1,
                    transform: "translate(-50%, -50%) scale(1.15)"
                },

                {
                    opacity: 1,
                    transform: "translate(-50%, -50%) scale(1)"
                }

            ], {

                duration: 700,

                easing: "ease-out",

                fill: "forwards"

            });

        }

        // Pop balloon

        balloon.classList.add("popped");

        // Small sparkle burst

        createBalloonSparkles(rect);

        // All balloons popped

        if (poppedBalloons === balloons.length) {

            setTimeout(function () {

                if (balloonNext) {
                    balloonNext.classList.remove("hidden");
                }

            }, 900);

        }

    });

});


// Balloon sparkles

function createBalloonSparkles(rect) {

    const symbols = ["✦", "✨", "♡", "♥"];

    for (let i = 0; i < 14; i++) {

        const sparkle = document.createElement("span");

        sparkle.textContent =
            symbols[Math.floor(Math.random() * symbols.length)];

        sparkle.style.position = "fixed";

        sparkle.style.left =
            (rect.left + rect.width / 2) + "px";

        sparkle.style.top =
            (rect.top + rect.height / 2) + "px";

        sparkle.style.color = "#e879a6";

        sparkle.style.fontSize = "17px";

        sparkle.style.zIndex = "999";

        sparkle.style.pointerEvents = "none";

        document.body.appendChild(sparkle);

        const angle = Math.random() * Math.PI * 2;

        const distance = 35 + Math.random() * 75;

        sparkle.animate([

            {
                transform: "translate(0,0) scale(.5)",
                opacity: 1
            },

            {
                transform:
                    "translate(" +
                    Math.cos(angle) * distance + "px," +
                    Math.sin(angle) * distance + "px) scale(1.2)",

                opacity: 0
            }

        ], {

            duration: 800,

            easing: "ease-out"

        });

        setTimeout(function () {
            sparkle.remove();
        }, 900);

    }

}


// ==========================================
// 7. CAKE CANDLE
// ==========================================

let cakeBlown = false;

if (blowButton) {

    blowButton.addEventListener("click", function () {

        if (cakeBlown) return;

        cakeBlown = true;

        if (flame) {
            flame.classList.add("out");
        }

        blowButton.classList.add("hidden");

        if (cakeResult) {
            cakeResult.classList.remove("hidden");
        }

        if (cakeNext) {
            cakeNext.classList.remove("hidden");
        }

        startFireworks();

    });

}


// ==========================================
// 8. FIREWORKS CELEBRATION
// ==========================================

let fireworksRunning = false;

function startFireworks() {

    if (fireworksRunning) return;

    fireworksRunning = true;

    const duration = 6500;

    const startTime = Date.now();

    const interval = setInterval(function () {

        createFireworkBurst();

        if (Date.now() - startTime > duration) {

            clearInterval(interval);

            fireworksRunning = false;

        }

    }, 450);

    createCelebrationHearts();

}


// One firework burst

function createFireworkBurst() {

    const x = 10 + Math.random() * 80;

    const y = 15 + Math.random() * 55;

    const colors = [
        "#ff75a8",
        "#ffc857",
        "#c99bff",
        "#ffffff",
        "#ff9e80",
        "#f5b8d5"
    ];

    const color = colors[
        Math.floor(Math.random() * colors.length)
    ];

    for (let i = 0; i < 28; i++) {

        const particle = document.createElement("span");

        particle.className = "celebration-sparkle";

        particle.textContent = Math.random() > 0.5 ? "✦" : "•";

        particle.style.left = x + "vw";

        particle.style.top = y + "vh";

        particle.style.color = color;

        particle.style.fontSize =
            (10 + Math.random() * 13) + "px";

        const angle = Math.random() * Math.PI * 2;

        const distance = 45 + Math.random() * 110;

        particle.style.setProperty(
            "--move-x",
            Math.cos(angle) * distance + "px"
        );

        particle.style.setProperty(
            "--move-y",
            Math.sin(angle) * distance + "px"
        );

        document.body.appendChild(particle);

        setTimeout(function () {
            particle.remove();
        }, 1900);

    }

}


// Celebration hearts

function createCelebrationHearts() {

    const symbols = ["♡", "♥", "💗", "✨", "✦"];

    for (let i = 0; i < 45; i++) {

        const heart = document.createElement("span");

        heart.textContent =
            symbols[Math.floor(Math.random() * symbols.length)];

        heart.style.position = "fixed";

        heart.style.left = Math.random() * 100 + "vw";

        heart.style.top = "-30px";

        heart.style.fontSize = (15 + Math.random() * 22) + "px";

        heart.style.color = "#e879a6";

        heart.style.zIndex = "1000";

        heart.style.pointerEvents = "none";

        document.body.appendChild(heart);

        heart.animate([

            {
                transform: "translateY(0) rotate(0deg)",
                opacity: 1
            },

            {
                transform:
                    "translateY(" +
                    (window.innerHeight + 100) +
                    "px) rotate(360deg)",

                opacity: 0
            }

        ], {

            duration: 3000 + Math.random() * 2000,

            easing: "ease-in"

        });

        setTimeout(function () {
            heart.remove();
        }, 5500);

    }

}


// ==========================================
// 9. PHOTO LOADING CHECK
// ==========================================

document.querySelectorAll(".polaroid img").forEach(function (img) {

    img.addEventListener("error", function () {

        console.error("Photo not found:", img.src);

    });

    img.addEventListener("load", function () {

        console.log("Photo loaded:", img.src);

    });

});


// ==========================================
// 10. RESTART WEBSITE
// ==========================================

if (restartButton) {

    restartButton.addEventListener("click", function () {

        // Reset gift

        giftOpened = false;

        if (giftButton) {
            giftButton.classList.remove("open");
        }

        // Reset balloons

        poppedBalloons = 0;

        balloons.forEach(function (balloon) {

            balloon.classList.remove("popped");

            const message = balloon.querySelector(".balloon-message");

            if (message) {

                message.classList.add("hidden");

                message.style = "";

                balloon.appendChild(message);

            }

        });

        // Hide next button

        if (balloonNext) {
            balloonNext.classList.add("hidden");
        }

        // Reset cake

        cakeBlown = false;

        if (flame) {
            flame.classList.remove("out");
        }

        if (blowButton) {
            blowButton.classList.remove("hidden");
        }

        if (cakeResult) {
            cakeResult.classList.add("hidden");
        }

        if (cakeNext) {
            cakeNext.classList.add("hidden");
        }

        // Return to first screen

        showScreen("giftScreen");

    });

}


// ==========================================
// 11. WEBSITE READY
// ==========================================

console.log("Gunjan Birthday Surprise Ready! ❤️");
