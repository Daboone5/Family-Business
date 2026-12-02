/* =========================
   SITE NAVIGATION
   Shared by every page. Runs the slide-out menu that replaces the
   navigation links at 960px wide and narrower.

   toggleMenu() opens or closes the menu (the Menu button).
   closeMenu() closes it (the Close button, the backdrop and Escape).
   While the menu is open, keyboard focus stays inside it and the rest
   of the page is inert. Closing returns focus to the Menu button,
   except when a menu link is taking the visitor somewhere.
   ========================= */

const mobileMenuQuery = window.matchMedia("(max-width: 960px)");

function isMenuOpen() {
    return document.getElementById("mobile-menu").classList.contains("active");
}

function toggleMenu() {
    if (isMenuOpen()) {
        closeMenu();
    } else {
        openMenu();
    }
}

function openMenu() {
    const mobileMenu = document.getElementById("mobile-menu");

    mobileMenu.classList.add("active");
    document.querySelector(".menu-backdrop").classList.add("active");
    document.querySelector(".menu-toggle").setAttribute("aria-expanded", "true");
    document.body.classList.add("menu-open");

    setPageInert(true);

    mobileMenu.querySelector(".close-menu").focus();
}

// returnFocus is false when something else decides where focus goes next:
// a menu link that is navigating, or the screen widening past the breakpoint.
function closeMenu(returnFocus = true) {
    if (!isMenuOpen()) return;

    document.getElementById("mobile-menu").classList.remove("active");
    document.querySelector(".menu-backdrop").classList.remove("active");
    document.querySelector(".menu-toggle").setAttribute("aria-expanded", "false");
    document.body.classList.remove("menu-open");

    setPageInert(false);

    if (returnFocus) {
        document.querySelector(".menu-toggle").focus();
    }
}

// Makes everything except the menu and its backdrop unreachable while the menu is open.
function setPageInert(isInert) {
    const mobileMenu = document.getElementById("mobile-menu");
    const menuBackdrop = document.querySelector(".menu-backdrop");

    for (const pageElement of document.body.children) {
        if (pageElement === mobileMenu || pageElement === menuBackdrop || pageElement.tagName === "SCRIPT") {
            continue;
        }

        pageElement.inert = isInert;
    }
}

// Tab and Shift+Tab wrap around inside the open menu.
function keepFocusInMenu(event) {
    const menuControls = document.getElementById("mobile-menu").querySelectorAll("button, a[href]");
    const firstControl = menuControls[0];
    const lastControl = menuControls[menuControls.length - 1];

    if (event.shiftKey && document.activeElement === firstControl) {
        event.preventDefault();
        lastControl.focus();
    } else if (!event.shiftKey && document.activeElement === lastControl) {
        event.preventDefault();
        firstControl.focus();
    }
}

// A menu link closes the menu, then the browser follows the link as usual.
// The link is about to be hidden along with the menu, so when it points to a
// section of this page, keyboard and screen reader focus moves to that section.
function followMenuLink(link) {
    closeMenu(false);
    focusLinkedSection(link);
}

function focusLinkedSection(link) {
    const isThisPage = link.origin === window.location.origin && link.pathname === window.location.pathname;

    if (!isThisPage || link.hash.length < 2) return;

    const section = document.getElementById(decodeURIComponent(link.hash.slice(1)));

    if (!section) return;

    // tabindex="-1" lets the section take focus from script without joining
    // the Tab order. It is removed again as soon as focus moves on.
    if (!section.hasAttribute("tabindex")) {
        section.setAttribute("tabindex", "-1");
        section.addEventListener("blur", () => section.removeAttribute("tabindex"), { once: true });
    }

    // preventScroll leaves the scrolling to the browser's own jump to the
    // section, which keeps it clear of the pinned bar.
    section.focus({ preventScroll: true });
}

/* =========================
   MENU CONTROLS
   Wired up here, so the page markup needs no onclick attributes.
   ========================= */

document.querySelector(".menu-toggle").addEventListener("click", toggleMenu);
document.querySelector(".close-menu").addEventListener("click", () => closeMenu());
document.querySelector(".menu-backdrop").addEventListener("click", () => closeMenu());

document.querySelectorAll("#mobile-menu a[href]").forEach((link) => {
    link.addEventListener("click", () => followMenuLink(link));
});

document.addEventListener("keydown", (event) => {
    if (!isMenuOpen()) return;

    if (event.key === "Escape") {
        event.preventDefault();
        closeMenu();
    } else if (event.key === "Tab") {
        keepFocusInMenu(event);
    }
});

// If the screen widens past the breakpoint while the menu is open (a tablet
// rotating, for example), close it so the page isn't left inert. The Menu
// button is hidden at that width, so focus goes to the logo instead.
mobileMenuQuery.addEventListener("change", (event) => {
    if (event.matches || !isMenuOpen()) return;

    closeMenu(false);
    document.querySelector(".navbar .logo").focus({ preventScroll: true });
});
