const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const words = [
    "Fáilte!",           // Irish
    "Welcome!",          // English
    "Vitajte!",          // Slovak
    "Ласкаво просимо!",  // Ukrainian
    "Bienvenue!",       // French
    "Willkommen!",       // German
    "¡Bienvenidos!",     // Spanish
    "Benvenuti!",        // Italian
    "Witamy!",           // Polish
    "Bem-vindos!",       // Portuguese
    "Welkom!",           // Dutch
    "Välkommen!",        // Swedish
    "Tervetuloa!",       // Finnish
    "Καλώς ήρθατε!"      // Greek
];
const languages = [
     "Irish", "English", "Slovak", "Ukrainian", "French", "German", "Spanish",
    "Italian", "Polish", "Portuguese", "Dutch", "Swedish", "Finnish", "Greek"
];
let currentIndex = 1; // "Fáilte!" is already on screen, so start with the next one
const animatedText = document.getElementById("animated-text");
const animatedLang = document.getElementById("animated-lang");

function changeWord() {
    if (animatedText) {
        animatedText.style.opacity = "0";
        if (animatedLang) animatedLang.style.opacity = "0";
        setTimeout(() => {
            if (animatedText) {
                animatedText.textContent = words[currentIndex];
                animatedText.style.opacity = "1";
                if (animatedLang) {
                    animatedLang.textContent = languages[currentIndex];
                    animatedLang.style.opacity = "1";
                }
                currentIndex = (currentIndex + 1) % words.length;
            }
        }, 500);
    }
}

setInterval(changeWord, 2500);

// ------------------------------------------------------------
// Show/hide headers based on scroll position (home page only)
// ------------------------------------------------------------
const heroSection = document.querySelector(".hero");
const initialHeader = document.getElementById("initial-header");
const mainHeader = document.getElementById("main-header");

function updateHeaders() {
    if (!heroSection || !initialHeader || !mainHeader) return;
    const scrollPosition = window.scrollY;
    const heroBottom = heroSection.offsetTop + heroSection.offsetHeight;

    if (scrollPosition > heroBottom - 80) {
        initialHeader.style.transform = "translateY(-100%)";
        mainHeader.style.transform = "translateY(0)";
    } else {
        initialHeader.style.transform = "translateY(0)";
        mainHeader.style.transform = "translateY(-100%)";
    }
}

if (heroSection) {
    window.addEventListener("scroll", updateHeaders, { passive: true });
    updateHeaders();
}

// ------------------------------------------------------------
// Highlight active section in main navigation (home page only)
// ------------------------------------------------------------
const sections = document.querySelectorAll("main section[id], footer[id]");
const navLinks = document.querySelectorAll(".page-home .nav-link");

function highlightActiveSection() {
    let current = "";

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        // A third of the screen, not of the section: the hobbies section is very tall,
        // so "sectionHeight / 3" would mark it active while About is still on screen.
        if (window.pageYOffset >= sectionTop - window.innerHeight / 3) {
            current = section.getAttribute("id");
        }
    });

    // The footer is short, so mark Contact once you reach the bottom of the page
    if (window.innerHeight + window.pageYOffset >= document.body.offsetHeight - 4) {
        current = "contact";
    }

    navLinks.forEach(link => {
        link.classList.remove("active");
        link.removeAttribute("aria-current");
        if (current && current !== "top" && link.getAttribute("href") === "#" + current) {
            link.classList.add("active");
            link.setAttribute("aria-current", "true");
        }
    });
}

if (navLinks.length) {
    window.addEventListener("scroll", highlightActiveSection, { passive: true });
    highlightActiveSection();
}

// ------------------------------------------------------------
// Smooth scroll to sections
// ------------------------------------------------------------
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", function (e) {
        const href = this.getAttribute("href");
        if (!href || href === "#") return;

        const target = document.querySelector(href);
        if (target) {
            e.preventDefault();
            target.scrollIntoView({
                behavior: prefersReducedMotion ? "auto" : "smooth",
                block: "start"
            });
            history.replaceState(null, "", href);
        }
    });
});

// ------------------------------------------------------------
// Depth gauge for hobbies section
// ------------------------------------------------------------
(function () {
    const MAX_TRACK = 18; // matches the highest --d value on the track
    const stations = Array.from(document.querySelectorAll(".station[data-depth]"));
    const readout = document.querySelector("[data-depth-readout]");
    const marker = document.querySelector(".gauge-marker");
    if (!stations.length || !readout || !marker) return;

    // Maps actual depth (meters) -> track coordinate (--d)
    const scaleStops = [
        { depth: 0,   pos: 0 },
        { depth: 0.5, pos: 5 },
        { depth: 1.0, pos: 10 },
        { depth: 5.0, pos: 15 },
        { depth: 10.0, pos: 18 }
    ];

    function depthToTrackPos(depth) {
        if (depth <= scaleStops[0].depth) return scaleStops[0].pos;
        const last = scaleStops[scaleStops.length - 1];
        if (depth >= last.depth) return last.pos;

        for (let i = 0; i < scaleStops.length - 1; i++) {
            const a = scaleStops[i];
            const b = scaleStops[i + 1];
            if (depth >= a.depth && depth <= b.depth) {
                const t = (depth - a.depth) / (b.depth - a.depth);
                return a.pos + (b.pos - a.pos) * t;
            }
        }
        return 0;
    }

    function depthAtViewportMiddle() {
        const mid = window.innerHeight * 0.5;
        const points = stations.map(el => {
            const r = el.getBoundingClientRect();
            return { y: r.top + r.height * 0.35, depth: parseFloat(el.dataset.depth) || 0 };
        });

        if (mid <= points[0].y) return points[0].depth;
        const last = points[points.length - 1];
        if (mid >= last.y) return last.depth;

        for (let i = 0; i < points.length - 1; i++) {
            const a = points[i];
            const b = points[i + 1];
            if (mid >= a.y && mid <= b.y) {
                const t = (mid - a.y) / (b.y - a.y);
                return a.depth + (b.depth - a.depth) * t;
            }
        }
        return 0;
    }

    let ticking = false;
    function update() {
        const depth = depthAtViewportMiddle();
        const trackPos = depthToTrackPos(depth);
        const progress = Math.min(Math.max(trackPos / MAX_TRACK, 0), 1);

        readout.textContent = depth.toFixed(1);
        marker.style.setProperty("--p", progress);
        ticking = false;
    }

    window.addEventListener("scroll", () => {
        if (!ticking) {
            ticking = true;
            window.requestAnimationFrame(update);
        }
    }, { passive: true });
    window.addEventListener("resize", update);
    update();
})();
