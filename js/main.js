
/* =================================
   SCREEN ELEMENTS
================================= */

const startButton = document.getElementById("startButton");

const welcomeScreen = document.getElementById("welcomeScreen");

const giftScreen = document.getElementById("giftScreen");

const gift2Screen = document.getElementById("gift2Screen");

const gift3Placeholder =
    document.getElementById("gift3Placeholder");


/* =================================
   GIFT 1 ELEMENTS
================================= */

const giftBox = document.getElementById("giftBox");

const clickInstruction =
    document.getElementById("clickInstruction");

const giftDescription =
    document.getElementById("giftDescription");

const revealedMessage =
    document.getElementById("revealedMessage");

const continueButton =
    document.getElementById("continueButton");


/* =================================
   GIFT 2 ELEMENTS
================================= */

const envelope = document.getElementById("envelope");

const waxSeal = document.getElementById("waxSeal");

const letterInstruction =
    document.getElementById("letterInstruction");

const loveLetter = document.getElementById("loveLetter");

const typedMessage = document.getElementById("typedMessage");

const letterSignature =
    document.getElementById("letterSignature");

const letterContinueButton =
    document.getElementById("letterContinueButton");


/* =================================
   GIFT 1 - OPENING
================================= */

startButton.addEventListener("click", () => {

    // Start background music
    const music = document.getElementById("anniversaryMusic");

    if (music) {
        music.volume = 0.5;

        music.play().catch(error => {
            console.log("Music playback failed:", error);
        });
    }

    // Move to Gift 1
    welcomeScreen.classList.add("hidden");
    giftScreen.classList.remove("hidden");

});


/* =================================
   GIFT 1 - OPEN GIFT BOX
================================= */

let giftOpened = false;

function openGift() {

    if (giftOpened) return;

    giftOpened = true;

    giftBox.classList.add("opened");

    clickInstruction.style.opacity = "0";

    giftDescription.textContent =
        "A little happiness is waiting inside...";

    createGiftConfetti();

    setTimeout(() => {

        clickInstruction.classList.add("hidden");

        revealedMessage.classList.remove("hidden");

        giftDescription.textContent =
            "A little message, filled with lots of love.";

        revealedMessage.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

    }, 1100);

}

giftBox.addEventListener("click", openGift);

giftBox.addEventListener("keydown", (event) => {

    if (event.key === "Enter" || event.key === " ") {

        event.preventDefault();

        openGift();

    }

});


/* =================================
   CONFETTI EFFECT
================================= */

function createGiftConfetti() {

    const colors = [
        "#f7df9c",
        "#d6ad63",
        "#ffffff",
        "#e7a0a7",
        "#ffcf70"
    ];

    for (let i = 0; i < 75; i++) {

        const confetti = document.createElement("span");

        confetti.classList.add("confetti-piece");

        confetti.style.background =
            colors[Math.floor(Math.random() * colors.length)];

        confetti.style.setProperty(
            "--move-x",
            (Math.random() - 0.5) * 600 + "px"
        );

        confetti.style.setProperty(
            "--move-y",
            (Math.random() - 0.5) * 650 + "px"
        );

        confetti.style.animationDelay =
            Math.random() * 0.3 + "s";

        document.body.appendChild(confetti);

        setTimeout(() => {
            confetti.remove();
        }, 2300);

    }

}


/* =================================
   GIFT 1 -> GIFT 2
================================= */

continueButton.addEventListener("click", () => {

    giftScreen.classList.add("hidden");

    gift2Screen.classList.remove("hidden");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


/* =================================
   GIFT 2 - LETTER CONTENT
================================= */

const letterText =

`A beautiful relationship is not built in a single day.

It is created through countless little moments,
through understanding, patience, laughter,
and standing beside each other through every season of life.

Bhaiya and Bhabisa,

May you always find comfort in each other's presence,
strength in each other's support,
and happiness in the simplest moments you share.

May every new year bring you more reasons to smile,
more memories to treasure,
and more dreams to achieve together.

Always keep choosing each other,
today, tomorrow, and forever.

Because the most beautiful part of life
is having someone special to share it with.`;


/* =================================
   TYPEWRITER EFFECT
================================= */

let typingTimer = null;

function startTypewriter() {

    let index = 0;

    typedMessage.textContent = "";

    typedMessage.classList.add("typing");

    letterSignature.classList.add("hidden");

    letterContinueButton.classList.add("hidden");

    function typeCharacter() {

        if (index < letterText.length) {

            typedMessage.textContent += letterText.charAt(index);

            index++;

            // Slightly slower for natural reading
            typingTimer = setTimeout(typeCharacter, 32);

        } else {

            typedMessage.classList.remove("typing");

            letterSignature.classList.remove("hidden");

            setTimeout(() => {

                letterContinueButton.classList.remove("hidden");

                letterContinueButton.scrollIntoView({
                    behavior: "smooth",
                    block: "center"
                });

            }, 800);

        }

    }

    typeCharacter();

}


/* =================================
   GIFT 2 - OPEN ENVELOPE
================================= */

let letterOpened = false;

function openLetter() {

    if (letterOpened) return;

    letterOpened = true;

    envelope.classList.add("opened");

    letterInstruction.style.opacity = "0";

    // Show letter after envelope opens
    setTimeout(() => {

        letterInstruction.classList.add("hidden");

        loveLetter.classList.remove("hidden");

        startTypewriter();

        loveLetter.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

    }, 1400);

}

waxSeal.addEventListener("click", openLetter);


/* =================================
   GIFT 2 -> GIFT 3
================================= */

letterContinueButton.addEventListener("click", () => {

    gift2Screen.classList.add("hidden");

    gift3Placeholder.classList.remove("hidden");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});




/* =================================
   GIFT 3 - ELEMENTS
================================= */

const blessingHeartButton =
    document.getElementById("blessingHeartButton");

const blessingInstruction =
    document.getElementById("blessingInstruction");

const blessingCounter =
    document.getElementById("blessingCounter");

const blessingCard =
    document.getElementById("blessingCard");

const blessingNumber =
    document.getElementById("blessingNumber");

const blessingText =
    document.getElementById("blessingText");

const finalBlessing =
    document.getElementById("finalBlessing");

const gift4Button =
    document.getElementById("gift4Button");

const gift4Placeholder =
    document.getElementById("gift4Placeholder");


/* =================================
   FOUR BEAUTIFUL BLESSINGS
================================= */

const blessings = [

    "May your love grow stronger with every passing year.",

    "May happiness always find its way into your home.",

    "May God bless you with good health and endless togetherness.",

    "May every dream you share become a beautiful reality."

];

let currentBlessing = 0;


/* =================================
   REVEAL NEXT BLESSING
================================= */

blessingHeartButton.addEventListener("click", () => {

    // Stop after all four blessings
    if (currentBlessing >= blessings.length) return;

    // Update blessing count
    currentBlessing++;

    blessingCounter.textContent =
        `BLESSINGS DISCOVERED: ${currentBlessing} / 4`;

    // Update blessing content
    blessingNumber.textContent =
        `BLESSING ${currentBlessing}`;

    blessingText.textContent =
        blessings[currentBlessing - 1];

    // Restart card animation
    blessingCard.classList.remove("hidden");

    blessingCard.style.animation = "none";

    void blessingCard.offsetWidth;

    blessingCard.style.animation =
        "blessingReveal 0.8s ease both";

    // Change instruction
    if (currentBlessing < blessings.length) {

        blessingInstruction.textContent =
            "✨ One more beautiful blessing awaits you...";

    } else {

        blessingInstruction.classList.add("hidden");

        blessingHeartButton.disabled = true;

        blessingHeartButton.style.opacity = "0.5";

        // Reveal final blessing
        setTimeout(() => {

            finalBlessing.classList.remove("hidden");

            finalBlessing.scrollIntoView({
                behavior: "smooth",
                block: "center"
            });

        }, 1200);

    }

});


/* =================================
   GIFT 3 - MAGICAL STARS
================================= */

const blessingStars =
    document.getElementById("blessingStars");

function createBlessingStars() {

    for (let i = 0; i < 45; i++) {

        const star = document.createElement("span");

        star.classList.add("blessing-star");

        star.textContent =
            Math.random() > 0.5 ? "✦" : "✧";

        star.style.left =
            Math.random() * 100 + "%";

        star.style.top =
            Math.random() * 100 + "%";

        star.style.fontSize =
            (Math.random() * 12 + 8) + "px";

        star.style.animationDelay =
            Math.random() * 4 + "s";

        blessingStars.appendChild(star);

    }

}

createBlessingStars();


/* =================================
   GIFT 3 - FLOATING BUTTERFLIES
================================= */

const butterfliesContainer =
    document.getElementById("butterfliesContainer");

function createButterflies() {

    const butterflyCount =
        window.innerWidth < 600 ? 5 : 9;

    for (let i = 0; i < butterflyCount; i++) {

        const butterfly = document.createElement("span");

        butterfly.classList.add("magic-butterfly");

        butterfly.textContent = "🦋";

        butterfly.style.left =
            Math.random() * 90 + "%";

        butterfly.style.top =
            Math.random() * 85 + "%";

        butterfly.style.animationDelay =
            Math.random() * 6 + "s";

        butterfly.style.animationDuration =
            (Math.random() * 5 + 7) + "s";

        butterfliesContainer.appendChild(butterfly);

    }

}

createButterflies();


/* =================================
   GIFT 3 -> GIFT 4
================================= */

gift4Button.addEventListener("click", () => {

    gift3Placeholder.classList.add("hidden");

    gift4Placeholder.classList.remove("hidden");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});




/* =================================
   GIFT 4 - MEMORY GALLERY
================================= */

const memoryPhoto =
    document.getElementById("memoryPhoto");

const photoNumber =
    document.getElementById("photoNumber");

const photoTitle =
    document.getElementById("photoTitle");

const photoDescription =
    document.getElementById("photoDescription");

const memoryNextButton =
    document.getElementById("memoryNextButton");

const memoryProgress =
    document.getElementById("memoryProgress");

const memoryFrame =
    document.getElementById("memoryFrame");

const memoryFinale =
    document.getElementById("memoryFinale");

const countdownNumber =
    document.getElementById("countdownNumber");

const grandFinaleButton =
    document.getElementById("grandFinaleButton");

const gift5Placeholder =
    document.getElementById("gift5Placeholder");


/* =================================
   MEMORY DATA
================================= */

const memories = [

    {
        image: "assets/images/memory-1.JPG",
        title: "A Beautiful Beginning",
        description:
            "Every unforgettable story begins with a beautiful moment.",
        orientation: "normal"
    },

    {
        image: "assets/images/memory-2.JPG",
        title: "Together Through Everything",
        description:
            "Two hearts, one beautiful journey, and countless memories.",
        orientation: "normal"
    },

    {
        image: "assets/images/memory-3.JPG",
        title: "Forever in Love",
        description:
            "The best memories are the ones made together.",
        orientation: "normal"
    }

];

let currentMemory = 0;


/* =================================
   SHOW MEMORY
================================= */

function showMemory(index) {

    const memory = memories[index];

    memoryPhoto.style.opacity = "0";

    setTimeout(() => {

        memoryPhoto.src = memory.image;

        memoryPhoto.alt = memory.title;

        memoryPhoto.classList.toggle(
            "rotate-photo",
            memory.orientation === "rotate"
        );

        photoNumber.textContent =
            `MEMORY 0${index + 1}`;

        photoTitle.textContent =
            memory.title;

        photoDescription.textContent =
            memory.description;

        const dots =
            memoryProgress.querySelectorAll(".memory-dot");

        dots.forEach((dot, dotIndex) => {

            dot.classList.toggle(
                "active",
                dotIndex === index
            );

        });

        memoryPhoto.style.opacity = "1";

    }, 300);

}


/* =================================
   NEXT MEMORY
================================= */

memoryNextButton.addEventListener("click", () => {

    if (currentMemory < memories.length - 1) {

        currentMemory++;

        showMemory(currentMemory);

        memoryFrame.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

    } else {

        // All three memories have been shown

        memoryFrame.classList.add("hidden");

        memoryProgress.classList.add("hidden");

        memoryNextButton.classList.add("hidden");

        memoryFinale.classList.remove("hidden");

        startFinalCountdown();

    }

});


/* =================================
   COUNTDOWN TO GRAND FINALE
================================= */

function startFinalCountdown() {

    let count = 3;

    countdownNumber.textContent = count;

    const countdown = setInterval(() => {

        count--;

        if (count > 0) {

            countdownNumber.textContent = count;

        } else {

            clearInterval(countdown);

            countdownNumber.textContent = "♥";

            grandFinaleButton.classList.remove("hidden");

        }

    }, 1000);

}


/* =================================
   GIFT 4 -> GIFT 5
================================= */

/* =================================
   GIFT 4 -> GIFT 5
================================= */

grandFinaleButton.addEventListener("click", () => {

    gift4Placeholder.classList.add("hidden");

    gift5Placeholder.classList.remove("hidden");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


/* =================================
   GRAND FINALE ELEMENTS
================================= */

const revealFinalPhotoButton =
    document.getElementById("revealFinalPhotoButton");

const finaleOpening =
    document.getElementById("finaleOpening");

const finalMemory =
    document.getElementById("finalMemory");

const finaleParticles =
    document.getElementById("finaleParticles");

const finalePetals =
    document.getElementById("finalePetals");

const anniversaryMusic =
    document.getElementById("anniversaryMusic");

const musicToggle =
    document.getElementById("musicToggle");

const musicIcon =
    document.getElementById("musicIcon");

const musicLabel =
    document.getElementById("musicLabel");


/* =================================
   REVEAL THE FINAL PHOTOGRAPH
================================= */

let finalPhotoRevealed = false;

revealFinalPhotoButton.addEventListener("click", () => {

    if (finalPhotoRevealed) return;

    finalPhotoRevealed = true;

    finaleOpening.style.transition = "opacity 1s ease";

    finaleOpening.style.opacity = "0";

    setTimeout(() => {

        finaleOpening.classList.add("hidden");

        finalMemory.classList.remove("hidden");

        createFinalParticles();

        createFinalPetals();

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    }, 1000);

});


/* =================================
   GOLDEN PARTICLE GENERATOR
================================= */

function createFinalParticles() {

    for (let i = 0; i < 55; i++) {

        const particle = document.createElement("span");

        particle.classList.add("finale-particle");

        particle.style.left =
            Math.random() * 100 + "%";

        particle.style.top =
            (Math.random() * 100 + 100) + "%";

        particle.style.animationDuration =
            (Math.random() * 6 + 5) + "s";

        particle.style.animationDelay =
            Math.random() * 5 + "s";

        finaleParticles.appendChild(particle);

    }

}


/* =================================
   FALLING ROSE PETALS
================================= */

function createFinalPetals() {

    const petalSymbols = ["✿", "❀", "♥", "❁"];

    let petalInterval = setInterval(() => {

        if (document.hidden) return;

        const petal = document.createElement("span");

        petal.classList.add("finale-petal");

        petal.textContent =
            petalSymbols[
                Math.floor(Math.random() * petalSymbols.length)
            ];

        petal.style.left =
            Math.random() * 100 + "%";

        petal.style.fontSize =
            (Math.random() * 12 + 12) + "px";

        petal.style.animationDuration =
            (Math.random() * 5 + 6) + "s";

        finalePetals.appendChild(petal);

        setTimeout(() => {
            petal.remove();
        }, 12000);

    }, 600);

}


/* =================================
   BACKGROUND MUSIC CONTROL
================================= */

musicToggle.addEventListener("click", async () => {

    if (anniversaryMusic.paused) {

        try {

            await anniversaryMusic.play();

            musicIcon.textContent = "♫";

            musicLabel.textContent = "Pause Music";

        } catch (error) {

            musicLabel.textContent = "Music unavailable";

            console.error("Music playback failed:", error);

        }

    } else {

        anniversaryMusic.pause();

        musicIcon.textContent = "♫";

        musicLabel.textContent = "Play Music";

    }

});


/* =================================
   MUSIC STATE
================================= */

anniversaryMusic.addEventListener("ended", () => {

    musicLabel.textContent = "Play Music";

});

