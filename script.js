// ==========================================
// GUNJAN BIRTHDAY SURPRISE - FIXED JAVASCRIPT
// ==========================================

const screens = document.querySelectorAll(".screen");
const music = document.getElementById("birthdayMusic");
const musicToggle = document.getElementById("musicToggle");
const giftButton = document.getElementById("openGift");


// 1. MUSIC SYSTEM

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


// 2. GIFT OPENING

let giftOpened = false;

if (giftButton) {
    giftButton.addEventListener("click", function () {

        if (giftOpened) return;

        giftOpened = true;

        startMusic();

        giftButton.classList.add("open");

        createSparkles();

        setTimeout(function () {
            showScreen("wishScreen");
        }, 1400);

    });
}


// 3. SCREEN NAVIGATION

function showScreen(screenId) {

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

document.querySelectorAll("[data-next]").forEach(function (button) {

    button.addEventListener("click", function () {

        const target = button.getAttribute("data-next");

        showScreen(target);

    });

});


// 4. GIFT SPARKLES

function createSparkles() {

    const symbols = ["✦", "♡", "✨", "♥"];

    for (let i = 0; i < 18; i++) {

        const sparkle = document.createElement("span");

        sparkle.textContent =
            symbols[Math.floor(Math.random() * symbols.length)];

        sparkle.style.position = "fixed";
        sparkle.style.left = "50%";
        sparkle.style.top = "50%";
        sparkle.style.zIndex = "100";
        sparkle.style.pointerEvents = "none";
        sparkle.style.color = "#e879a6";
        sparkle.style.fontSize = "20px";

        document.body.appendChild(sparkle);

        const angle = Math.random() * Math.PI * 2;
        const distance = 70 + Math.random() * 140;

        requestAnimationFrame(function () {

            sparkle.style.transition = "all 1.2s ease-out";

            sparkle.style.transform =
                "translate(" +
                (Math.cos(angle) * distance) + "px, " +
                (Math.sin(angle) * distance) + "px)";

            sparkle.style.opacity = "0";

        });

        setTimeout(function () {
            sparkle.remove();
        }, 1300);

    }
}


// 5. BALLOONS

const balloons = document.querySelectorAll(".balloon");
const balloonStatus = document.getElementById("balloonStatus");
const balloonNext = document.getElementById("balloonNext");

let poppedBalloons = 0;

balloons.forEach(function (balloon) {

    balloon.addEventListener("click", function () {

        if (balloon.classList.contains("popped")) return;

        balloon.classList.add("popped");

        poppedBalloons++;

        if (balloonStatus) {
            balloonStatus.textContent =
                poppedBalloons + " / 4 balloons popped";
        }

        createBalloonSparkle(balloon);

        if (poppedBalloons === 4) {

            if (balloonStatus) {
                balloonStatus.textContent =
                    "A LITTLE SURPRISE FOR YOU! ♥";
            }

            setTimeout(function () {
                if (balloonNext) {
                    balloonNext.classList.remove("hidden");
                }
            }, 450);

        }

    });

});


// BALLOON SPARKLES

function createBalloonSparkle(balloon) {

    const rect = balloon.getBoundingClientRect();

    for (let i = 0; i < 8; i++) {

        const sparkle = document.createElement("span");

        sparkle.textContent = "✦";
        sparkle.style.position = "fixed";
        sparkle.style.left = (rect.left + rect.width / 2) + "px";
        sparkle.style.top = (rect.top + rect.height / 2) + "px";
        sparkle.style.color = "#e879a6";
        sparkle.style.zIndex = "100";
        sparkle.style.pointerEvents = "none";

        document.body.appendChild(sparkle);

        const moveX = (Math.random() - 0.5) * 100;
        const moveY = (Math.random() - 0.5) * 100;

        requestAnimationFrame(function () {

            sparkle.style.transition = "all .6s ease";

            sparkle.style.transform =
                "translate(" + moveX + "px, " + moveY + "px)";

            sparkle.style.opacity = "0";

        });

        setTimeout(function () {
            sparkle.remove();
        }, 700);

    }

}


// 6. CAKE CANDLE

const blowButton = document.getElementById("blowCandle");
const flame = document.getElementById("flame");
const cakeResult = document.getElementById("cakeResult");
const cakeNext = document.getElementById("cakeNext");

if (blowButton) {

    blowButton.addEventListener("click", function () {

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

        createCelebration();

    });

}


// 7. CELEBRATION

function createCelebration() {

    const symbols = ["♡", "♥", "✦", "✨", "💗"];

    for (let i = 0; i < 35; i++) {

        const element = document.createElement("span");

        element.textContent =
            symbols[Math.floor(Math.random() * symbols.length)];

        element.style.position = "fixed";
        element.style.left = (Math.random() * 100) + "vw";
        element.style.top = "-30px";
        element.style.zIndex = "100";
        element.style.pointerEvents = "none";
        element.style.color = "#e879a6";
        element.style.fontSize = (15 + Math.random() * 20) + "px";

        document.body.appendChild(element);

        const duration = 2 + Math.random() * 2;
        const rotation = Math.random() * 360;

        requestAnimationFrame(function () {

            element.style.transition =
                "transform " + duration + "s ease-in, opacity 3s ease-in";

            element.style.transform =
                "translateY(" + (window.innerHeight + 100) + "px) rotate(" +
                rotation + "deg)";

            element.style.opacity = "0";

        });

        setTimeout(function () {
            element.remove();
        }, 4000);

    }

}


// 8. RESTART WEBSITE

const restartButton = document.getElementById("restart");

if (restartButton) {

    restartButton.addEventListener("click", function () {

        giftOpened = false;

        if (giftButton) {
            giftButton.classList.remove("open");
        }

        poppedBalloons = 0;

        balloons.forEach(function (balloon) {
            balloon.classList.remove("popped");
        });

        if (balloonStatus) {
            balloonStatus.textContent = "0 / 4 balloons popped";
        }

        if (balloonNext) {
            balloonNext.classList.add("hidden");
        }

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

        showScreen("giftScreen");

    });

}


// 9. WEBSITE READY

console.log("Gunjan Birthday Surprise Website Ready! ❤️");
