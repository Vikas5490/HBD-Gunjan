// ==========================================
// GUNJAN BIRTHDAY SURPRISE
// COMPLETE JAVASCRIPT
// ==========================================


// ==========================================
// 1. ELEMENTS
// ==========================================

const screens = document.querySelectorAll(".screen");

const music = document.getElementById("birthdayMusic");
const musicToggle = document.getElementById("musicToggle");

const giftButton = document.getElementById("openGift");

const balloons = document.querySelectorAll(".balloon");
const balloonNext = document.getElementById("balloonNext");
const balloonStatus = document.getElementById("balloonStatus");

const blowButton = document.getElementById("blowCandle");
const flame = document.getElementById("flame");
const cakeResult = document.getElementById("cakeResult");
const cakeNext = document.getElementById("cakeNext");

const restartButton = document.getElementById("restart");


// ==========================================
// 2. BACKGROUND FLOATING HEARTS
// ==========================================

function createBackgroundHeart() {

    const container = document.querySelector(".ambient-hearts");

    if (!container) return;

    const heart = document.createElement("span");

    heart.className = "floating-heart";

    const symbols = ["♡", "♥", "✦", "❤"];

    heart.textContent =
        symbols[Math.floor(Math.random() * symbols.length)];

    heart.style.left = Math.random() * 100 + "vw";

    heart.style.fontSize =
        (12 + Math.random() * 18) + "px";

    const duration = 8 + Math.random() * 8;

    heart.style.animationDuration = duration + "s";

    container.appendChild(heart);

    setTimeout(function () {
        heart.remove();
    }, duration * 1000);

}


// Start floating hearts

createBackgroundHeart();

setInterval(createBackgroundHeart, 650);


// ==========================================
// 3. MUSIC SYSTEM
// ==========================================

async function startMusic() {

    if (!music) return;

    try {

        await music.play();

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

    if (musicToggle) {
        musicToggle.innerHTML = "♫ <span>Music Off</span>";
    }

}


if (musicToggle) {

    musicToggle.addEventListener("click", function () {

        if (music.paused) {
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

        // Start music after user interaction

        startMusic();

        // Open gift box

        giftButton.classList.add("open");

        // Create sparkles

        createGiftSparkles();

        // Open birthday wish screen

        setTimeout(function () {

            showScreen("wishScreen");

        }, 1600);

    });

}


// Gift sparkles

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
        sparkle.style.fontSize =
            (12 + Math.random() * 20) + "px";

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
// 5. BALLOON LABEL MANAGEMENT
// ==========================================

// Save original balloon labels.
// These labels will temporarily move outside
// the balloon when the balloon is popped.

const balloonLabels = [];

balloons.forEach(function (balloon) {

    balloonLabels.push({

        balloon: balloon,

        label: balloon.querySelector("span"),

        originalText: balloon.dataset.word

    });

});


// Clear all floating balloon messages

function clearBalloonMessages() {

    balloonLabels.forEach(function (item) {

        if (!item.label) return;

        // Stop any running animation

        item.label.getAnimations().forEach(function (animation) {

            animation.cancel();

        });

        // Put label back inside original balloon

        item.balloon.appendChild(item.label);

        // Restore original balloon text

        item.label.textContent = item.originalText;

        // Remove temporary styles

        item.label.removeAttribute("style");

    });

}


// ==========================================
// 6. SCREEN NAVIGATION
// ==========================================

function showScreen(screenId) {

    // Remove balloon messages when leaving
    // the balloon screen

    if (screenId !== "balloonScreen") {

        clearBalloonMessages();

    }

    // Hide all screens

    screens.forEach(function (screen) {

        screen.classList.remove("active");

    });

    // Show selected screen

    const nextScreen = document.getElementById(screenId);

    if (nextScreen) {

        nextScreen.classList.add("active");

    }

    // Scroll to top

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

}


// All buttons having data-next attribute

document.querySelectorAll("[data-next]").forEach(function (button) {

    button.addEventListener("click", function () {

        const target = button.getAttribute("data-next");

        showScreen(target);

    });

});


// ==========================================
// 7. BALLOON POP SYSTEM
// ==========================================

let poppedBalloons = 0;


balloons.forEach(function (balloon) {

    balloon.addEventListener("click", function () {

        // Prevent popping the same balloon twice

        if (balloon.classList.contains("popped")) return;

        // Increase counter

        poppedBalloons++;

        // Update counter text

        if (balloonStatus) {

            balloonStatus.textContent =
                poppedBalloons + " / " +
                balloons.length + " balloons popped";

        }

        // Get balloon position before pop

        const rect = balloon.getBoundingClientRect();

        // Get existing text span

        const label = balloon.querySelector("span");

        // Get text from HTML data-word

        const messageText = balloon.dataset.word;

        // Show message outside balloon

        if (label && messageText) {

            label.textContent = messageText;

            label.style.position = "fixed";

            label.style.left =
                (rect.left + rect.width / 2) + "px";

            label.style.top =
                (rect.top + rect.height / 2) + "px";

            label.style.width = "auto";

            label.style.height = "auto";

            label.style.zIndex = "1000";

            label.style.pointerEvents = "none";

            label.style.color = "#bd6389";

            label.style.fontFamily =
                "'Playfair Display', serif";

            label.style.fontSize =
                window.innerWidth <= 380 ? "12px" :
                window.innerWidth <= 700 ? "14px" : "21px";

            label.style.fontWeight = "700";

            label.style.letterSpacing = "1px";

            label.style.whiteSpace = "nowrap";

            label.style.transform = "translate(-50%, -50%)";

            label.style.textAlign = "center";

            // Move message outside the balloon

            document.body.appendChild(label);

            // Animate message

            label.animate([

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

        // Pop balloon animation

        balloon.classList.add("popped");

        // Create sparkle burst

        createBalloonSparkles(rect);

        // Show Next Step only after all balloons pop

        if (poppedBalloons === balloons.length) {

            setTimeout(function () {

                if (balloonNext) {

                    balloonNext.classList.remove("hidden");

                }

            }, 900);

        }

    });

});


// ==========================================
// 8. BALLOON SPARKLES
// ==========================================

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
// 9. CAKE CANDLE
// ==========================================

let cakeBlown = false;

if (blowButton) {

    blowButton.addEventListener("click", function () {

        if (cakeBlown) return;

        cakeBlown = true;

        // Turn off flame

        if (flame) {

            flame.classList.add("out");

        }

        // Hide candle button

        blowButton.classList.add("hidden");

        // Show birthday wish

        if (cakeResult) {

            cakeResult.classList.remove("hidden");

        }

        // Show next button

        if (cakeNext) {

            cakeNext.classList.remove("hidden");

        }

        // Start celebration

        startFireworks();

    });

}


// ==========================================
// 10. FIREWORKS CELEBRATION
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


// Create one firework burst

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

    const color =
        colors[Math.floor(Math.random() * colors.length)];

    for (let i = 0; i < 28; i++) {

        const particle = document.createElement("span");

        particle.className = "celebration-sparkle";

        particle.textContent =
            Math.random() > 0.5 ? "✦" : "•";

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

        heart.style.fontSize =
            (15 + Math.random() * 22) + "px";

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
// 11. PHOTO LOADING CHECK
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
// 12. RESTART WEBSITE
// ==========================================

if (restartButton) {

    restartButton.addEventListener("click", function () {

        // Reset gift

        giftOpened = false;

        if (giftButton) {

            giftButton.classList.remove("open");

        }

        // Clear floating balloon messages

        clearBalloonMessages();

        // Reset balloon count

        poppedBalloons = 0;

        // Reset each balloon

        balloons.forEach(function (balloon) {

            balloon.classList.remove("popped");

        });

        // Reset balloon status

        if (balloonStatus) {

            balloonStatus.textContent =
                "0 / " + balloons.length + " balloons popped";

        }

        // Hide balloon Next Step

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
// 13. WEBSITE READY
// ==========================================

console.log("Gunjan Birthday Surprise Ready! ❤️");
