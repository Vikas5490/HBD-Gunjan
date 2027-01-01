// ==========================================
// GUNJAN BIRTHDAY SURPRISE WEBSITE
// FINAL JAVASCRIPT
// ==========================================


// 1. GET WEBSITE ELEMENTS

const screens = document.querySelectorAll(".screen");

const music = document.getElementById("birthdayMusic");

const musicToggle = document.getElementById("musicToggle");

const giftButton = document.getElementById("openGift");


// ==========================================
// 2. MUSIC SYSTEM
// ==========================================

let musicPlaying = false;


// Start music

async function startMusic() {

    try {

        await music.play();

        musicPlaying = true;

        musicToggle.innerHTML = "♫ <span>Music On</span>";

    }

    catch (error) {

        console.log("Music could not start:", error);

        musicToggle.innerHTML = "♫ <span>Tap for Music</span>";

    }

}


// Stop music

function stopMusic() {

    music.pause();

    musicPlaying = false;

    musicToggle.innerHTML = "♫ <span>Music Off</span>";

}


// Music button

musicToggle.addEventListener("click", async () => {

    if (music.paused) {

        await startMusic();

    }

    else {

        stopMusic();

    }

});


// ==========================================
// 3. FIRST WEBSITE CLICK
// ==========================================

let giftOpened = false;

giftButton.addEventListener("click", async () => {

    if (giftOpened) return;

    giftOpened = true;


    // Start music immediately after user interaction

    startMusic();


    // Open gift box

    giftButton.classList.add("open");


    // Create opening sparkles

    createSparkles();


    // Show birthday message after animation

    setTimeout(() => {

        showScreen("wishScreen");

    }, 1400);

});


// ==========================================
// 4. SCREEN NAVIGATION
// ==========================================

function showScreen(screenId) {

    screens.forEach(screen => {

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


// All Next buttons

document.querySelectorAll("[data-next]").forEach(button => {

    button.addEventListener("click", () => {

        const target = button.getAttribute("data-next");

        showScreen(target);

    });

});


// ==========================================
// 5. GIFT OPENING SPARKLES
// ==========================================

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


        requestAnimationFrame(() => {

            sparkle.style.transition =
                "all 1.2s ease-out";

            sparkle.style.transform = `
                translate(
                    ${Math.cos(angle) * distance}px,
                    ${Math.sin(angle) * distance}px
                )
            `;

            sparkle.style.opacity = "0";

        });


        setTimeout(() => {

            sparkle.remove();

        }, 1300);

    }

}


// ==========================================
// 6. FOUR BALLOONS
// ==========================================

const balloons = document.querySelectorAll(".balloon");

const balloonStatus = document.getElementById("balloonStatus");

const balloonNext = document.getElementById("balloonNext");


let poppedBalloons = 0;


balloons.forEach(balloon => {

    balloon.addEventListener("click", () => {


        // Already popped?

        if (balloon.classList.contains("popped")) {

            return;

        }


        // Pop balloon

        balloon.classList.add("popped");


        poppedBalloons++;


        // Update counter

        balloonStatus.textContent =
            `${poppedBalloons} / 4 balloons popped`;


        // Small pop sound-like visual effect

        createBalloonSparkle(balloon);


        // All balloons popped

        if (poppedBalloons === 4) {

            balloonStatus.textContent =
                "A LITTLE SURPRISE FOR YOU! ♥";


            setTimeout(() => {

                balloonNext.classList.remove("hidden");

            }, 450);

        }

    });

});


// Balloon sparkle effect

function createBalloonSparkle(balloon) {

    const rect = balloon.getBoundingClientRect();


    for (let i = 0; i < 8; i++) {

        const sparkle = document.createElement("span");

        sparkle.textContent = "✦";

        sparkle.style.position = "fixed";

        sparkle.style.left =
            rect.left + rect.width / 2 + "px";

        sparkle.style.top =
            rect.top + rect.height / 2 + "px";

        sparkle.style.color = "#e879a6";

        sparkle.style.zIndex = "100";

        sparkle.style.pointerEvents = "none";


        document.body.appendChild(sparkle);


        requestAnimationFrame(() => {

            sparkle.style.transition = "all .6s ease";

            sparkle.style.transform = `
                translate(
                    ${(Math.random() - .5) * 100}px,
                    ${(Math.random() - .5) * 100}px
                )
            `;

            sparkle.style.opacity = "0";

        });


        setTimeout(() => sparkle.remove(), 700);

    }

}


// ==========================================
// 7. BIRTHDAY CAKE CANDLE
// ==========================================

const blowButton = document.getElementById("blowCandle");

const flame = document.getElementById("flame");

const cakeResult = document.getElementById("cakeResult");

const cakeNext = document.getElementById("cakeNext");


blowButton.addEventListener("click", () => {


    // Candle goes off

    flame.classList.add("out");


    // Hide button

    blowButton.classList.add("hidden");


    // Show wish message

    cakeResult.classList.remove("hidden");


    // Show next button

    cakeNext.classList.remove("hidden");


    // Celebration

    createCelebration();

});


// ==========================================
// 8. HEARTS AND CONFETTI
// ==========================================

function createCelebration() {

    const symbols = ["♡", "♥", "✦", "✨", "💗"];


    for (let i = 0; i < 35; i++) {

        const element = document.createElement("span");


        element.textContent =
            symbols[Math.floor(Math.random() * symbols.length)];


        element.style.position = "fixed";

        element.style.left =
            Math.random() * 100 + "vw";

        element.style.top = "-30px";

        element.style.zIndex = "100";

        element.style.pointerEvents = "none";

        element.style.color = "#e879a6";

        element.style.fontSize =
            (15 + Math.random() * 20) + "px";


        document.body.appendChild(element);


        requestAnimationFrame(() => {

            element.style.transition =
                `transform ${2 + Math.random() * 2}s ease-in,
                 opacity 3s ease-in`;


            element.style.transform = `
                translateY(${window.innerHeight + 100}px)
                rotate(${Math.random() * 360}deg)
            `;

            element.style.opacity = "0";

        });


        setTimeout(() => {

            element.remove();

        }, 4000);

    }

}


// ==========================================
// 9. RESTART WEBSITE
// ==========================================

const restartButton = document.getElementById("restart");


restartButton.addEventListener("click", () => {


    // Reset gift

    giftOpened = false;

    giftButton.classList.remove("open");


    // Reset balloons

    poppedBalloons = 0;


    balloons.forEach(balloon => {

        balloon.classList.remove("popped");

    });


    balloonStatus.textContent =
        "0 / 4 balloons popped";


    balloonNext.classList.add("hidden");


    // Reset cake

    flame.classList.remove("out");

    blowButton.classList.remove("hidden");

    cakeResult.classList.add("hidden");

    cakeNext.classList.add("hidden");


    // Go back to first screen

    showScreen("giftScreen");


    // Music continues playing

});


// ==========================================
// 10. WEBSITE READY
// ==========================================

console.log(
    "Gunjan Birthday Surprise Website Ready! ❤️"
);
