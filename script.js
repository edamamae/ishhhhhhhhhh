
/* =========================================
   SAFE LOCAL STORAGE
========================================= */

function safeGetStorage(key) {
    try {
        return localStorage.getItem(key);
    } catch (error) {
        return null;
    }
}

function safeSetStorage(key, value) {
    try {
        localStorage.setItem(key, value);
    } catch (error) {
        console.log("Unable to save theme.");
    }
}


/* =========================================
   NIGHT MODE - ALL PAGES
========================================= */

(function () {

    const STORAGE_KEY = "herstory_night_mode";

    // Read saved theme once.
    const savedMode = safeGetStorage(STORAGE_KEY) === "true";

    // Apply theme immediately to prevent flashing.
    document.documentElement.classList.toggle(
        "night-mode",
        savedMode
    );

    function updateTheme(isNight) {

        document.documentElement.classList.toggle(
            "night-mode",
            isNight
        );

        document.body.classList.toggle(
            "night-mode",
            isNight
        );

        const button = document.getElementById("nightToggleBtn");
        const icon = document.getElementById("nightIcon");
        const label = document.getElementById("nightLabel");

        if (icon) {
            icon.textContent = isNight ? "☀" : "☾";
        }

        if (label) {
            label.textContent = isNight ? "Day Mode" : "Night Mode";
        }

        if (button) {
            button.setAttribute("aria-pressed", String(isNight));

            button.setAttribute(
                "aria-label",
                isNight ? "Switch to Day Mode" : "Switch to Night Mode"
            );

            button.setAttribute(
                "title",
                isNight ? "Switch to Day Mode" : "Switch to Night Mode"
            );
        }
    }

    function initializeTheme() {

        const button = document.getElementById("nightToggleBtn");

        // Synchronize the button with the saved theme.
        updateTheme(
            document.documentElement.classList.contains("night-mode")
        );

        if (!button) return;

        // Prevent duplicate click listeners.
        if (button.dataset.themeReady === "true") return;

        button.dataset.themeReady = "true";

        button.addEventListener("click", function () {

            const isNight =
                document.documentElement.classList.contains("night-mode");

            const nextMode = !isNight;

            // Save preference.
            safeSetStorage(
                STORAGE_KEY,
                String(nextMode)
            );

            // Apply the selected theme.
            updateTheme(nextMode);

        });
    }

    if (document.readyState === "loading") {
        document.addEventListener(
            "DOMContentLoaded",
            initializeTheme,
            { once: true }
        );
    } else {
        initializeTheme();
    }

})();


/* =========================================
   SCROLL PROGRESS INDICATOR - ALL PAGES
========================================= */

(function () {

    function updateScrollProgress() {

        const progressBar =
            document.getElementById("scroll-progress");

        if (!progressBar) return;

        const scrollTop =
            window.scrollY ||
            document.documentElement.scrollTop;

        const scrollHeight =
            document.documentElement.scrollHeight -
            document.documentElement.clientHeight;

        const progress = scrollHeight > 0
            ? (scrollTop / scrollHeight) * 100
            : 0;

        progressBar.style.width = progress + "%";
    }

    window.addEventListener(
        "scroll",
        updateScrollProgress,
        { passive: true }
    );

    window.addEventListener(
        "resize",
        updateScrollProgress
    );

    if (document.readyState === "loading") {
        document.addEventListener(
            "DOMContentLoaded",
            updateScrollProgress,
            { once: true }
        );
    } else {
        updateScrollProgress();
    }

})();


/* =========================================
   FALLING FLOWER EFFECT - ALL PAGES
========================================= */

(function () {

    function createFlowerEffect() {

        let container =
            document.querySelector(".petal-container");

        if (!container) {

            container = document.createElement("div");

            container.className = "petal-container";

            document.body.appendChild(container);
        }

        // Prevent duplicate flower creation.
        if (container.dataset.flowersCreated === "true") return;

        container.dataset.flowersCreated = "true";

        const flowers = ["❀", "✿", "❁"];

        const totalFlowers = 30;

        for (let i = 0; i < totalFlowers; i++) {

            const petal = document.createElement("span");

            petal.className = "petal";

            petal.textContent =
                flowers[Math.floor(Math.random() * flowers.length)];

            petal.style.left =
                Math.random() * 100 + "%";

            petal.style.animationDuration =
                (8 + Math.random() * 12) + "s";

            petal.style.animationDelay =
                (Math.random() * 15) + "s";

            petal.style.fontSize =
                (10 + Math.random() * 12) + "px";

            petal.style.setProperty(
                "--drift",
                (Math.random() * 160 - 80) + "px"
            );

            container.appendChild(petal);
        }
    }

    if (document.readyState === "loading") {
        document.addEventListener(
            "DOMContentLoaded",
            createFlowerEffect,
            { once: true }
        );
    } else {
        createFlowerEffect();
    }

})();
