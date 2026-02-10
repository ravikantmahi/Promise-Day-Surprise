/* =========================================
   GLOBAL: CURSOR & AUDIO LOGIC
   ========================================= */

// 1. Custom Cursor Logic
const cursor = document.createElement("div");
cursor.classList.add("custom-cursor");
document.body.appendChild(cursor);

document.addEventListener("mousemove", (e) => {
    // Move the circle cursor
    cursor.style.left = (e.clientX - 10) + "px";
    cursor.style.top = (e.clientY - 10) + "px";
    
    // Create Heart Trail
    createHeart(e.clientX, e.clientY);
});

// Mobile Touch Support
document.addEventListener("touchmove", (e) => {
    createHeart(e.touches[0].clientX, e.touches[0].clientY);
});

function createHeart(x, y) {
    const heart = document.createElement("div");
    heart.classList.add("heart-trail");
    
    const emojis = ['❤️', '💖', '🌸', '✨', '💕', '🌹'];
    heart.innerHTML = emojis[Math.floor(Math.random() * emojis.length)];
    
    heart.style.left = x + "px";
    heart.style.top = y + "px";
    
    // Random size
    const size = Math.random() * 20 + 10; 
    heart.style.fontSize = size + "px";

    document.body.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 1000);
}

// 2. Audio Fix (Click anywhere to start music if not playing)
document.body.addEventListener('click', function() {
    const audio = document.getElementById("bgMusic");
    if(audio && audio.paused) {
        audio.play().catch(e => console.log("Audio play failed", e));
        audio.volume = 0.5;
    }
}, { once: false });


/* =========================================
   PAGE 2 SPECIFIC: STORY LOGIC
   ========================================= */

// Story Data
const storyData = [
    {
        text: "Dear Crush, I’ve been carrying these feelings for so long, trying to find the perfect way to say them...",
        action: "start"
    },
    {
        text: "Whenever you’re near, my heart races and my words just vanish. I freeze.",
        action: "nervous"
    },
    {
        text: "The first time I saw you... you were gently fixing your long, open hair. The breeze made it flow around your face.",
        action: "girl_appear"
    },
    {
        text: "Those dark waves dancing in the wind… that single moment stopped time for me. I stood there, completely lost.",
        action: "girl_color"
    },
    {
        text: "It's the little things. Your eyes — *jheel jaisi aankhein* — so deep and calm, drawing me in every time you look my way.",
        action: "zoom"
    },
    {
        text: "Your childlike behavior... when you laugh freely, tease with a pout, or get excited over the smallest things. It makes my heart melt.",
        action: "girl_highlight"
    },
    {
        text: "You make ordinary days feel magical. I know right now you’re probably blushing... and honestly, that’s the sweetest thing ever.",
        action: "boy_smile"
    },
    {
        text: "I don’t need an answer. I just really needed you to know what’s been living in my heart for so long.",
        action: "serious"
    },
    {
        text: "But before I go, I have one promise to make to you...",
        action: "prepare_promise"
    }
];

let currentIndex = 0;
let isTyping = false;
let typeInterval;

// Initialize Story (Called from promise.html)
function initStory() {
    // Reveal Boy
    gsap.to("#boy-char", { opacity: 1, y: 0, duration: 1.5, ease: "power2.out" });
    showText(0);
}

function nextStory() {
    // Safety check: ensure we are on the story page
    if (!document.getElementById("typewriter-text")) return;

    if (isTyping) {
        // Instant finish if clicked while typing
        clearInterval(typeInterval);
        document.getElementById("typewriter-text").innerHTML = storyData[currentIndex].text;
        isTyping = false;
        return;
    }

    currentIndex++;
    if (currentIndex < storyData.length) {
        showText(currentIndex);
    } else {
        showFinalScreen();
    }
}

function showText(index) {
    const data = storyData[index];
    const textElement = document.getElementById("typewriter-text");
    const speakerElement = document.getElementById("speaker-name");
    
    textElement.innerHTML = "";
    isTyping = true;
    
    // Handle Animation Scenes
    handleScene(data.action);

    // Typewriter
    let charIndex = 0;
    const textArray = data.text.split("");
    
    typeInterval = setInterval(() => {
        if (charIndex < textArray.length) {
            textElement.innerHTML += textArray[charIndex];
            charIndex++;
        } else {
            clearInterval(typeInterval);
            isTyping = false;
        }
    }, 30);
}

function handleScene(action) {
    const boy = document.getElementById("boy-char");
    const girl = document.getElementById("girl-char");

    // Reset basics
    gsap.to([boy, girl], { scale: 1, filter: "brightness(1)", duration: 0.5 });

    if (action === "girl_appear") {
        gsap.to(girl, { opacity: 0.6, y: 0, duration: 2 });
    }
    else if (action === "girl_color") {
        gsap.to(girl, { opacity: 1, filter: "grayscale(0%)", duration: 2 });
    }
    else if (action === "zoom") {
        gsap.to("#boy-char img", { scale: 1.1, duration: 5 });
        gsap.to("#girl-char img", { scale: 1.1, duration: 5 });
    }
    else if (action === "boy_smile") {
        gsap.to(boy, { y: -10, duration: 0.5, yoyo: true, repeat: 1 });
    }
}

function showFinalScreen() {
    const screen = document.getElementById("final-screen");
    screen.classList.remove("hidden");
    
    const tl = gsap.timeline();
    tl.to("#final-title", { opacity: 1, duration: 1.5, ease: "power2.out" })
      .to("#final-quote", { opacity: 1, y: 0, duration: 1.5 }, "-=0.5")
      .to("#final-sign", { opacity: 1, duration: 1 }, "-=0.5")
      .to("#restart-btn", { opacity: 1, duration: 1 });
}