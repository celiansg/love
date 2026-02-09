const noBtn = document.getElementById("noBtn");
const yesBtn = document.getElementById("yesBtn");

const zone = document.getElementById("buttonsZone");
const resultDiv = document.getElementById("result");
const seeLoveBtn = document.getElementById("seeLoveBtn");

// Position initiale du bouton Non
let posX = noBtn.offsetLeft;
let posY = noBtn.offsetTop;

// Taille du bouton Oui
let yesScale = 1;
const maxScale = 1.8;

// Le bouton Non fuit la souris
zone.addEventListener("mousemove", (e) => {
    const zoneRect = zone.getBoundingClientRect();

    const mouseX = e.clientX - zoneRect.left;
    const mouseY = e.clientY - zoneRect.top;

    const btnRect = noBtn.getBoundingClientRect();
    const btnCenterX = posX + btnRect.width / 2;
    const btnCenterY = posY + btnRect.height / 2;

    const distance = Math.hypot(
        mouseX - btnCenterX,
        mouseY - btnCenterY
    );

    // Distance à partir de laquelle le bouton fuit
    if (distance < 80) {
        const maxX = zoneRect.width - btnRect.width;
        const maxY = zoneRect.height - btnRect.height;

        posX = Math.random() * maxX;
        posY = Math.random() * maxY;

        noBtn.style.left = posX + "px";
        noBtn.style.top = posY + "px";

        // Le bouton Oui grossit à chaque fuite
        if (yesScale < maxScale) {
            yesScale += 0.07;
            yesBtn.style.transform = `scale(${yesScale})`;
        }
    }
});

// Sécurité : même si elle clique par miracle
noBtn.addEventListener("click", (e) => {
    e.preventDefault();
});

// Clic sur Oui → affiche le résultat
yesBtn.addEventListener("click", () => {
    zone.style.display = "none";
    resultDiv.classList.remove("hidden");
});

// Bouton "Voir notre amour"
seeLoveBtn.addEventListener("click", () => {
    window.open(
        "https://www.youtube.com/watch?v=j0EysMKOeSg",
        "_blank"
    );
});

/* 💖 Coeurs animés en fond */
const heartsContainer = document.querySelector(".hearts");

function createHeart() {
    const heart = document.createElement("div");
    heart.classList.add("heart");
    heart.textContent = "💗";

    heart.style.left = Math.random() * 100 + "vw";
    heart.style.fontSize = (12 + Math.random() * 12) + "px";
    heart.style.animationDuration = (6 + Math.random() * 4) + "s";

    heartsContainer.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 8000);
}

setInterval(createHeart, 300);

// 📱 Support tactile (mobile)
zone.addEventListener("touchstart", () => {
    const zoneRect = zone.getBoundingClientRect();
    const btnRect = noBtn.getBoundingClientRect();

    const maxX = zoneRect.width - btnRect.width;
    const maxY = zoneRect.height - btnRect.height;

    posX = Math.random() * maxX;
    posY = Math.random() * maxY;

    noBtn.style.left = posX + "px";
    noBtn.style.top = posY + "px";

    if (yesScale < maxScale) {
        yesScale += 0.1;
        yesBtn.style.transform = `scale(${yesScale})`;
    }
});
