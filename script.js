```javascript
// ======================================
// GUNJAN BIRTHDAY SURPRISE WEBSITE
// Main JavaScript
// ======================================


// 1. SELECT ALL SCREENS

const screens = document.querySelectorAll(".screen");

const music = document.getElementById("birthdayMusic");

const musicToggle = document.getElementById("musicToggle");


// ======================================
// 2. SCREEN NAVIGATION
// ======================================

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


// ======================================
// 3. BACKGROUND MUSIC
// ======================================

function startMusic() {

    music.play()

        .then(() => {

            musicToggle.innerHTML = "♫ Music On";

        })

        .catch(() => {

            musicToggle.innerHTML = "♫ Tap for Music";

        });

}


// Music ON / OFF button

musicToggle.addEventListener("click", () => {

    if (music.paused) {

        startMusic();

    } else {

        music.pause();

        musicToggle.innerHTML = "♫ Music Off";

    }

});


// ======================================
// 4. GIFT BOX OPEN ANIMATION
// ======================================

const giftButton = document.getElementById("openGift");

giftButton.addEventListener("click", () => {

    giftButton.classList.add("open");

    // Start birthday music

    startMusic();

    // Open next screen after gift animation

    setTimeout(() => {

        showScreen("wishScreen");

    }, 950);

});


// ======================================
// 5. NEXT BUTTON NAVIGATION
// ======================================

document.querySelectorAll("[data-next]").forEach(button => {

    button.addEventListener("click", () => {

        const targetScreen = button.getAttribute("data-next");

        showScreen(targetScreen);

    });

});


// ======================================
// 6. FOUR BALLOON POP ANIMATION
// ======================================

const balloons = document.querySelectorAll(".balloon");

const balloonStatus = document.querySelector(".balloon-status");

const balloonNext = document.getElementById("balloonNext");

let poppedBalloons = 0;


balloons.forEach(balloon => {

    balloon.addEventListener("click", () => {

        // Prevent double clicking

        if (balloon.classList.contains("popped")) {

            return;

        }

        // Pop animation

        balloon.classList.add("popped");

        poppedBalloons++;


        // Update counter

        balloonStatus.textContent =
            `${poppedBalloons} / 4 balloons popped`;


        // All balloons popped

        if (poppedBalloons === 4) {

            balloonStatus.textContent =
                "A LITTLE SURPRISE FOR YOU! ♥";

            balloonNext.classList.remove("hidden");

        }

    });

});


// ======================================
// 7. BLOW THE BIRTHDAY CANDLE
// ======================================

const blowButton = document.getElementById("blowCandle");

const flame = document.getElementById("flame");

const cakeResult = document.getElementById("cakeResult");

const cakeNext = document.getElementById("cakeNext");


blowButton.addEventListener("click", () => {

    // Extinguish candle

    flame.classList.add("out");


    // Hide blow button

    blowButton.classList.add("hidden");


    // Show birthday wish

    cakeResult.classList.remove("hidden");


    // Show next button

    cakeNext.classList.remove("hidden");


    // Start heart celebration

    confettiHearts();

});


// ======================================
// 8. HEARTS AND CONFETTI ANIMATION
// ======================================

function confettiHearts() {

    const symbols = ["♡", "♥", "✦", "✨"];

    for (let i = 0; i < 24; i++) {

        const heart = document.createElement("span");

        heart.textContent =
            symbols[i % symbols.length];


        heart.style.position = "fixed";

        heart.style.zIndex = "10";

        heart.style.left =
            Math.random() * 100 + "vw";

        heart.style.top = "-25px";

        heart.style.color = "#e879a6";

        heart.style.fontSize =
            (14 + Math.random() * 18) + "px";

        heart.style.pointerEvents = "none";

        heart.style.transition =
            "transform 2.8s ease-in, opacity 2.8s ease-in";


        document.body.appendChild(heart);


        // Start falling animation

        requestAnimationFrame(() => {

            heart.style.transform =
                `translateY(${75 + Math.random() * 25}vh)
                 rotate(${Math.random() * 300}deg)`;

            heart.style.opacity = "0";

        });


        // Remove after animation

        setTimeout(() => {

            heart.remove();

        }, 3000);

    }

}


// ======================================
// 9. RESTART WEBSITE
// ======================================

const restartButton = document.getElementById("restart");


restartButton.addEventListener("click", () => {

    // Reset balloons

    poppedBalloons = 0;

    balloons.forEach(balloon => {

        balloon.classList.remove("popped");

    });


    balloonStatus.textContent =
        "0 / 4 balloons popped";


    balloonNext.classList.add("hidden");


    // Reset cake candle

    flame.classList.remove("out");


    blowButton.classList.remove("hidden");


    cakeResult.classList.add("hidden");


    cakeNext.classList.add("hidden");


    // Return to starting screen

    showScreen("giftScreen");

});


// ======================================
// WEBSITE READY ❤️
// ======================================

console.log("Gunjan Birthday Surprise Website Ready ❤️");
```
