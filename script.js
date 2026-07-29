/* ==========================================================
   ELEMENTS
   ========================================================== */
const scenes = document.querySelectorAll(".scene");

const landing = document.getElementById("landing");
const hero    = document.getElementById("hero");
const story   = document.getElementById("story");
const timeline= document.getElementById("timeline");
const finalScene = document.getElementById("final-scene");

const typing  = document.getElementById("typing");
const lines   = document.querySelectorAll(".line");
const cursor  = document.querySelector(".cursor");
const bgMusic = document.getElementById("bgMusic");

const memories  = document.querySelectorAll(".memory");
const nextBtn   = document.getElementById("nextMemory");

const loadingBox      = document.getElementById("loadingBox");
const birthdayMessage = document.getElementById("birthdayMessage");
const progressBar     = document.querySelector(".progress-bar");
const scan1 = document.getElementById("scan1");
const scan2 = document.getElementById("scan2");
const scan3 = document.getElementById("scan3");

let hasStarted   = false; // prevents openHero() from firing more than once
let typeIndex    = 0;
let currentMemory = 0;

const heroText = "Built Different.";

/* ==========================================================
   CENTRAL SCENE SWITCHER
   Only one .scene can carry the "active" class at a time.
   This is what guarantees scenes never visually overlap,
   no matter how the timing of the calling code turns out.
   ========================================================== */
function showScene(scene){
    scenes.forEach(s => s.classList.remove("active"));
    scene.classList.add("active");
}

/* ==========================================================
   1 → 2  LANDING → HERO
   ========================================================== */
function openHero(){
    if(hasStarted) return;
    hasStarted = true;

    showScene(hero);

    bgMusic.play().catch(() => {
        /* autoplay may be blocked until user interacts — harmless */
    });

    setTimeout(typeText, 700);
    setTimeout(startStory, 7000);
}

function typeText(){
    if(typeIndex < heroText.length){
        typing.textContent += heroText.charAt(typeIndex);
        typeIndex++;
        setTimeout(typeText, 120);
    }
}

/* ==========================================================
   2 → 3  HERO → STORY
   ========================================================== */
function startStory(){
    showScene(story);

    let delay = 500;

    lines.forEach(line => {
        setTimeout(() => line.classList.add("visible"), delay);
        delay += 2200;
    });

    // move on to the timeline shortly after the last line appears
    setTimeout(startTimeline, delay + 1500);
}

/* ==========================================================
   3 → 4  STORY → TIMELINE
   ========================================================== */
function startTimeline(){
    showScene(timeline);
}

nextBtn.addEventListener("click", () => {
    memories[currentMemory].classList.remove("active");
    currentMemory++;

    if(currentMemory >= memories.length){
        startFinalScene();
        return;
    }

    memories[currentMemory].classList.add("active");
});

/* ==========================================================
   4 → 5  TIMELINE → FINAL SCENE
   ========================================================== */
function startFinalScene(){
    showScene(finalScene);

    scan1.style.opacity = "1";
    setTimeout(() => scan2.style.opacity = "1", 1500);
    setTimeout(() => scan3.style.opacity = "1", 3000);

    setTimeout(() => {
        progressBar.style.transition = "width 4s";
        progressBar.style.width = "100%";
    }, 4000);

    setTimeout(() => {
        loadingBox.style.display = "none";
        birthdayMessage.style.display = "block";
    }, 8500);
}

/* ==========================================================
   INPUT
   ========================================================== */
document.addEventListener("keydown", (e) => {
    if(e.key === "Enter"){
        openHero();
    }
});

document.addEventListener("click", () => {
    openHero();
});

document.addEventListener("mousemove", (e) => {
    cursor.style.left = e.clientX + "px";
    cursor.style.top  = e.clientY + "px";
});