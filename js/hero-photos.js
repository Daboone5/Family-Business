/* =====================================================
   HERO PHOTO CAROUSEL (homepage)
   The hero's photos take turns behind its text, fading from one to the
   next every 6 seconds. The first loads with the page; each of the others
   loads shortly before it shows, so visitors don't download them all at once.

   Visitors can pause the photos, or pick one with its dot. The photos
   also stop changing:
   - while the hero is scrolled out of view, or the tab is in the background;
   - while the mouse is over the controls;
   - once keyboard focus reaches the controls, until Play is pressed;
   - from the start, for visitors whose device asks for reduced motion or
     for saving data (they can still press Play, or pick a photo).
===================================================== */

(function () {

    const hero = document.querySelector(".hero");

    if (!hero) {
        return;
    }

    const photos = Array.from(hero.querySelectorAll(".hero-photo"));
    const controls = hero.querySelector(".hero-photo-controls");
    const pauseButton = controls ? controls.querySelector(".hero-photo-pause") : null;

    if (photos.length < 2 || !pauseButton) {
        return;
    }

    const SHOW_FOR = 6000;   // how long each photo shows, in milliseconds
    const FADE = 1500;       // the fade, as in homepage.css

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const saveData = Boolean(navigator.connection && navigator.connection.saveData);

    let shown = 0;       // the photo on screen
    let selected = 0;    // the photo picked last; its dot is the current one
    let paused = reducedMotion || saveData;
    let pointing = false;    // the mouse is over the controls
    let heroInView = true;
    let timer = null;
    let fadeTimer = null;

    /* =================================================
       DOTS
       One per photo, after the pause button.
    ================================================= */

    const dots = photos.map((photo, index) => {

        const dot = document.createElement("button");

        dot.type = "button";
        dot.className = "hero-photo-dot";
        dot.setAttribute("aria-label", `Photo ${index + 1} of ${photos.length}`);

        // The chosen photo gets its full 6 seconds
        dot.addEventListener("click", () => {
            clearTimeout(timer);
            show(index).then(schedule);
        });

        controls.appendChild(dot);

        return dot;
    });

    function updateDots() {
        dots.forEach((dot, index) => {
            if (index === selected) {
                dot.setAttribute("aria-current", "true");
            } else {
                dot.removeAttribute("aria-current");
            }
        });
    }

    /* =================================================
       LOADING
       Each photo's file loads once. A photo that fails to load is
       left out, with its dot.
    ================================================= */

    photos[0].ready = Promise.resolve(true);   // in homepage.css

    function load(index) {

        const photo = photos[index];

        if (!photo.ready) {
            photo.ready = new Promise(resolve => {
                const image = new Image();
                image.onload = () => resolve(true);
                image.onerror = () => resolve(false);
                image.src = photo.dataset.photo;
            }).then(ok => {
                if (ok) {
                    photo.style.backgroundImage = `url("${photo.dataset.photo}")`;
                    if (photo.dataset.position) {
                        photo.style.backgroundPosition = photo.dataset.position;
                    }
                } else {
                    photo.failed = true;
                    dots[index].hidden = true;
                }
                return ok;
            });
        }

        return photo.ready;
    }

    // The next photo after this one that hasn't failed to load
    function following(index) {
        for (let step = 1; step < photos.length; step++) {
            const next = (index + step) % photos.length;
            if (!photos[next].failed) {
                return next;
            }
        }
        return index;
    }

    /* =================================================
       SHOWING A PHOTO
       The new photo fades in over the one on screen.
    ================================================= */

    function show(index) {

        selected = index;
        updateDots();

        return load(index).then(ok => {

            // Another photo was picked while this one loaded
            if (selected !== index) {
                return;
            }

            // It couldn't load, and its dot is gone: mark the photo on screen again
            if (!ok) {
                selected = shown;
                updateDots();
                return;
            }

            if (shown === index) {
                return;
            }

            const previous = photos[shown];

            photos.forEach(photo => photo.classList.remove("was-current"));
            previous.classList.remove("is-current");
            previous.classList.add("was-current");
            photos[index].classList.add("is-current");

            shown = index;

            clearTimeout(fadeTimer);
            fadeTimer = setTimeout(() => previous.classList.remove("was-current"), FADE);

            // Get the photo after this one ready
            if (!paused) {
                load(following(index));
            }
        });
    }

    /* =================================================
       TURNING THE PHOTOS
    ================================================= */

    function running() {
        return !paused && !pointing && heroInView && !document.hidden;
    }

    // Starts the 6 seconds for the photo on screen again, if the photos are turning
    function schedule() {
        clearTimeout(timer);
        timer = null;

        if (running()) {
            timer = setTimeout(advance, SHOW_FOR);
        }
    }

    // Moves on once the next photo has loaded, unless the photos were paused,
    // or a photo was picked, meanwhile
    function advance() {
        const from = selected;
        const next = following(from);

        load(next).then(ok => {
            if (!running() || selected !== from) {
                return;
            }
            if (ok) {
                show(next).then(schedule);
            } else {
                advance();      // it couldn't load: try the one after it
            }
        });
    }

    /* =================================================
       PAUSE AND PLAY
    ================================================= */

    function setPaused(value) {
        paused = value;

        pauseButton.classList.toggle("is-paused", paused);
        pauseButton.setAttribute("aria-label", paused ? "Play the photos" : "Pause the photos");

        schedule();
    }

    pauseButton.addEventListener("click", () => setPaused(!paused));

    // Keyboard focus on the controls stops the photos, so they don't change
    // while someone is choosing one. Play starts them again.
    controls.addEventListener("focusin", event => {
        let keyboard = false;
        try {
            keyboard = event.target.matches(":focus-visible");
        } catch (error) {
            keyboard = false;
        }
        if (keyboard && !paused) {
            setPaused(true);
        }
    });

    // The photo holds while the mouse is over the controls, so it doesn't
    // change just as a dot is picked
    controls.addEventListener("pointerenter", event => {
        if (event.pointerType === "mouse") {
            pointing = true;
            schedule();
        }
    });

    controls.addEventListener("pointerleave", () => {
        if (pointing) {
            pointing = false;
            schedule();
        }
    });

    /* =================================================
       ONLY WHILE THE HERO CAN BE SEEN
       (at least a quarter of it, with the tab in front)
    ================================================= */

    if ("IntersectionObserver" in window) {
        new IntersectionObserver(entries => {
            const entry = entries[entries.length - 1];
            heroInView = entry.isIntersecting && entry.intersectionRatio >= 0.25;
            schedule();
        }, { threshold: 0.25 }).observe(hero);
    }

    document.addEventListener("visibilitychange", schedule);

    // Once the page has loaded, get the second photo ready
    window.addEventListener("load", () => {
        if (running()) {
            load(following(0));
        }
    });

    /* =================================================
       START
    ================================================= */

    controls.hidden = false;
    updateDots();
    setPaused(paused);

})();
