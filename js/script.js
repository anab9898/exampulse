/* =====================================================
   PULSE ATHLETICS — JAVASCRIPT
   JavaScript adds behaviour to elements already in HTML.
   ===================================================== */

/* 01. BURGER MENU
   querySelector finds the first matching HTML element.
   addEventListener waits for the visitor to click. */
const menuButton = document.querySelector(".menu-button");
const menuPanel = document.querySelector("#navigation-menu");

if (menuButton && menuPanel) {
    menuButton.addEventListener("click", () => {
        const isOpen = menuButton.getAttribute("aria-expanded") === "true";

        menuPanel.hidden = isOpen;
        menuButton.setAttribute("aria-expanded", String(!isOpen));
        menuButton.setAttribute("aria-label", isOpen ? "Åbn menu" : "Luk menu");
    });

    // Close the menu after a visitor chooses one of its links.
    menuPanel.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
            menuPanel.hidden = true;
            menuButton.setAttribute("aria-expanded", "false");
            menuButton.setAttribute("aria-label", "Åbn menu");
        });
    });
}

/* 02. SEARCH PANEL
   The panel opens and closes, but there is no product database in this prototype. */
const searchButton = document.querySelector(".search-button");
const searchPanel = document.querySelector("#search-panel");
const searchInput = document.querySelector("#search-input");
const searchMessage = document.querySelector(".search-message");

if (searchButton && searchPanel) {
    searchButton.addEventListener("click", () => {
        const isOpen = searchButton.getAttribute("aria-expanded") === "true";
        searchPanel.hidden = isOpen;
        searchButton.setAttribute("aria-expanded", String(!isOpen));

        if (!isOpen && searchInput) {
            searchInput.focus();
        }
    });

    searchPanel.addEventListener("submit", (event) => {
        event.preventDefault(); // Stop the browser from reloading the page.
        const searchTerm = searchInput.value.trim();

        if (searchTerm && searchMessage) {
            searchMessage.textContent = "Søgning er en prototype og er endnu ikke tilsluttet.";
        }
    });
}

/* 03. NEWSLETTER FORM
   Browser validation checks the required name and valid email format.
   This is a front-end demonstration only; no details are sent to a mailing list. */
const newsletterForm = document.querySelector(".newsletter-form");
const formMessage = document.querySelector(".form-message");

if (newsletterForm && formMessage) {
    newsletterForm.addEventListener("submit", (event) => {
        event.preventDefault();

        if (newsletterForm.reportValidity()) {
            formMessage.textContent = "Tak for din interesse! Dette er en demoformular.";
            newsletterForm.reset();
        }
    });
}

/* 04. EXPANDABLE FOOTER
   Desktop: entering the footer with a mouse opens the details; leaving closes them.
   Touch/keyboard: the button toggles the details. Focus also opens the footer for keyboard users. */
const footer = document.querySelector(".main-footer");
const footerButton = document.querySelector(".footer-toggle");
const footerDetails = document.querySelector("#footer-details");
const footerButtonText = document.querySelector(".footer-toggle-text");
const canHover = window.matchMedia("(hover: hover) and (pointer: fine)");

if (footer && footerButton && footerDetails) {
    function setFooterOpen(isOpen) {
        footerDetails.hidden = !isOpen;
        footerButton.setAttribute("aria-expanded", String(isOpen));

        if (footerButtonText) {
            footerButtonText.textContent = isOpen ? "Luk information" : "Mere information";
        }
    }

    // Mouse enters the whole footer area.
    footer.addEventListener("mouseenter", () => {
        if (canHover.matches) {
            setFooterOpen(true);
        }
    });

    // Mouse leaves the whole footer area.
    footer.addEventListener("mouseleave", () => {
        if (canHover.matches) {
            setFooterOpen(false);
        }
    });

    // The button makes the same interaction available on touch screens and keyboards.
    footerButton.addEventListener("click", () => {
        const isOpen = footerButton.getAttribute("aria-expanded") === "true";
        setFooterOpen(!isOpen);
    });

    // Keyboard users open the details with the footer button (Enter or Space).
    // We do not auto-open on focus, because that would make the button
    // immediately toggle closed when it receives a click.

    // When keyboard focus leaves the footer, close it unless focus moved within it.
    footer.addEventListener("focusout", (event) => {
        if (!footer.contains(event.relatedTarget)) {
            setFooterOpen(false);
        }
    });
}
