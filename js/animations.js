
/* =================================
   FALLING ROSE PETALS
================================= */

const petalsContainer = document.getElementById("petalsContainer");

const petalSymbols = ["✿", "❀", "❁", "♥"];

function createPetal() {

    const petal = document.createElement("span");

    petal.classList.add("petal");

    petal.textContent =
        petalSymbols[
            Math.floor(Math.random() * petalSymbols.length)
        ];

    petal.style.left = Math.random() * 100 + "vw";

    petal.style.fontSize =
        (Math.random() * 12 + 12) + "px";

    petal.style.animationDuration =
        (Math.random() * 7 + 8) + "s";

    petal.style.animationDelay =
        Math.random() * 5 + "s";

    petalsContainer.appendChild(petal);

    setTimeout(() => {
        petal.remove();
    }, 16000);
}

// Create petals periodically
setInterval(createPetal, 650);


/* =================================
   CANVAS GOLDEN PARTICLES
================================= */

const canvas = document.getElementById("particleCanvas");
const ctx = canvas.getContext("2d");

let particles = [];

function resizeCanvas() {

    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    canvas.width = window.innerWidth * dpr;
    canvas.height = window.innerHeight * dpr;

    canvas.style.width = window.innerWidth + "px";
    canvas.style.height = window.innerHeight + "px";

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

window.addEventListener("resize", resizeCanvas);

resizeCanvas();


function createParticles() {

    particles = [];

    const totalParticles =
        window.innerWidth < 600 ? 35 : 65;

    for (let i = 0; i < totalParticles; i++) {

        particles.push({

            x: Math.random() * window.innerWidth,
            y: Math.random() * window.innerHeight,

            radius: Math.random() * 2 + 0.5,

            speed: Math.random() * 0.35 + 0.1,

            opacity: Math.random() * 0.7 + 0.2

        });

    }
}

createParticles();


function animateParticles() {

    ctx.clearRect(
        0,
        0,
        window.innerWidth,
        window.innerHeight
    );

    particles.forEach(particle => {

        particle.y -= particle.speed;

        if (particle.y < -5) {

            particle.y = window.innerHeight + 5;
            particle.x = Math.random() * window.innerWidth;

        }

        ctx.beginPath();

        ctx.arc(
            particle.x,
            particle.y,
            particle.radius,
            0,
            Math.PI * 2
        );

        ctx.fillStyle =
            `rgba(247, 210, 135, ${particle.opacity})`;

        ctx.shadowBlur = 12;
        ctx.shadowColor = "#e8bd75";

        ctx.fill();

    });

    ctx.shadowBlur = 0;

    requestAnimationFrame(animateParticles);
}

animateParticles();

window.addEventListener("resize", createParticles);
