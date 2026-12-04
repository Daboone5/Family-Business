/* =====================================================
   PHOTO CAROUSEL (the homepage's hero, and the About page)
   The photos take turns, fading from one to the next every 4 seconds:
   behind the homepage hero's text, and behind the whole About page. The
   first loads with the page; each of the others loads shortly before it
   shows, so visitors don't download them all at once.

   Visitors can pause the photos, or step back and forth with the arrows.
   The photos also stop changing:
   - while they're scrolled out of view, or the tab is in the background
     (the About page's stay on screen as it scrolls);
   - while the mouse is over the controls;
   - once keyboard focus reaches the controls, until Play is pressed;
   - from the start, for visitors whose device asks for reduced motion or
     for saving data (they can still press Play, or use the arrows).
===================================================== */

(function () {

    // The layer holding the photos, and the controls, which on the About
    // page sit under its introduction rather than on the photos
    const layer = document.querySelector(".hero-photos");

    if (!layer) {
        return;
    }

    const photos = Array.from(layer.querySelectorAll(".hero-photo"));
    const controls = document.querySelector(".hero-photo-controls");

    if (photos.length < 2 || !controls) {
        return;
    }

    const previousButton = controls.querySelector(".hero-photo-previous");
    const pauseButton = controls.querySelector(".hero-photo-pause");
    const nextButton = controls.querySelector(".hero-photo-next");

    if (!previousButton || !pauseButton || !nextButton) {
        return;
    }

    const SHOW_FOR = 4000;   // how long each photo shows, in milliseconds
    const FADE = 1500;       // the fade, as in homepage.css and about.css

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const saveData = Boolean(navigator.connection && navigator.connection.saveData);

    let shown = 0;           // the photo on screen
    let selected = 0;        // the photo asked for last; it may still be loading
    let paused = reducedMotion || saveData;
    let pointing = false;    // the mouse is over the controls
    let inView = true;       // the photos can be seen
    let timer = null;
    let fadeTimer = null;
    let turns = 0;           // counts the moves, so a photo that loads late can't jump in

    /* =================================================
       LOADING
       Each photo's file loads once. A photo that fails to load is
       skipped from then on.
    ================================================= */

    photos[0].ready = Promise.resolve(true);   // in homepage.css or about.css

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
                }
                return ok;
            });
        }

        return photo.ready;
    }

    // The next (direction 1) or previous (-1) photo that hasn't failed to load
    function neighbour(index, direction) {
        const count = photos.length;

        for (let step = 1; step < count; step++) {
            const other = ((index + direction * step) % count + count) % count;
            if (!photos[other].failed) {
                return other;
            }
        }
        return index;
    }

    /* =================================================
       SHOWING A PHOTO
       The new photo fades in over the one on screen. Resolves to false
       if the photo couldn't load.
    ================================================= */

    function show(index) {

        selected = index;

        return load(index).then(ok => {

            // Another photo was asked for while this one loaded
            if (selected !== index) {
                return true;
            }

            if (!ok) {
                selected = shown;
                return false;
            }

            if (shown === index) {
                return true;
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
                load(neighbour(index, 1));
            }

            return true;
        });
    }

    /* =================================================
       TURNING THE PHOTOS
    ================================================= */

    function running() {
        return !paused && !pointing && inView && !document.hidden;
    }

    // Starts the 4 seconds for the photo on screen again, if the photos are turning
    function schedule() {
        clearTimeout(timer);
        timer = null;

        if (running()) {
            timer = setTimeout(advance, SHOW_FOR);
        }
    }

    // Moves on once the next photo has loaded, unless the photos were paused,
    // or the arrows used, meanwhile. A photo slower to load than a turn is
    // dropped if the arrows were used while it loaded, even if the photos
    // have come back round to where they were; a later turn shows it.
    function advance() {
        const from = selected;
        const next = neighbour(from, 1);
        const turn = ++turns;

        load(next).then(ok => {
            if (!running() || selected !== from || turn !== turns) {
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
       ARROWS
       Each press shows the next or previous photo, which then gets its
       full 4 seconds. A photo that can't load is skipped.
    ================================================= */

    function step(direction) {
        clearTimeout(timer);
        turns++;            // a photo still loading for an earlier turn won't jump in

        show(neighbour(selected, direction)).then(ok => {
            if (ok) {
                schedule();
            } else {
                step(direction);
            }
        });
    }

    previousButton.addEventListener("click", () => step(-1));
    nextButton.addEventListener("click", () => step(1));

    /* =================================================
       PAUSE AND PLAY
    ================================================= */

    function setPaused(value) {
        paused = value;

        pauseButton.classList.toggle("is-paused", paused);
        pauseButton.setAttribute("aria-label", paused ? "Play the photos" : "Pause the photos");

        schedule();
    }

    pauseButton.addEventListener("click", () => {
        setPaused(!paused);

        // Get the next photo ready as the photos start again
        if (!paused) {
            load(neighbour(selected, 1));
        }
    });

    // Keyboard focus on the controls stops the photos, so they don't change
    // while someone is using the buttons. Play starts them again.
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
    // change just as an arrow is pressed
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
       ONLY WHILE THE PHOTOS CAN BE SEEN
       (at least a quarter of them, with the tab in front)
    ================================================= */

    if ("IntersectionObserver" in window) {
        new IntersectionObserver(entries => {
            const entry = entries[entries.length - 1];
            inView = entry.isIntersecting && entry.intersectionRatio >= 0.25;
            schedule();
        }, { threshold: 0.25 }).observe(layer);
    }

    document.addEventListener("visibilitychange", schedule);

    // Once the page has loaded, get the second photo ready
    window.addEventListener("load", () => {
        if (running()) {
            load(neighbour(0, 1));
        }
    });

    /* =================================================
       START
    ================================================= */

    controls.hidden = false;
    setPaused(paused);

})();
