

// =========================================
// PULSE ATHLETICS
// JAVASCRIPT FUNCTIONALITY
// =========================================


// =========================================
// 01. BURGER MENU
// =========================================

const menuButton = document.querySelector(".menu-button");

const menuPanel = document.querySelector("#navigation-menu");


if (menuButton && menuPanel) {

    menuButton.addEventListener("click", function () {

        // Check whether the menu is already open.
        const menuIsOpen =
            menuButton.getAttribute("aria-expanded") === "true";


        // Open or close the menu.
        menuPanel.hidden = menuIsOpen;


        // Update the accessibility state.
        menuButton.setAttribute(
            "aria-expanded",
            String(!menuIsOpen)
        );


        // Update the button description.
        menuButton.setAttribute(
            "aria-label",
            menuIsOpen ? "Åbn menu" : "Luk menu"
        );

    });


    // Close menu when a navigation link is clicked.
    menuPanel.querySelectorAll("a").forEach(function (link) {

        link.addEventListener("click", function () {

            menuPanel.hidden = true;

            menuButton.setAttribute("aria-expanded", "false");

            menuButton.setAttribute("aria-label", "Åbn menu");

        });

    });

}



// =========================================
// 02. SEARCH FUNCTION
// =========================================

const searchButton = document.querySelector(".search-button");

const searchPanel = document.querySelector("#search-panel");

const searchInput = document.querySelector("#search-input");

const searchMessage = document.querySelector(".search-message");


if (searchButton && searchPanel) {

    searchButton.addEventListener("click", function () {

        // Check if the search field is open.
        const searchIsOpen =
            searchButton.getAttribute("aria-expanded") === "true";


        // Show or hide the search field.
        searchPanel.hidden = searchIsOpen;


        // Update accessibility information.
        searchButton.setAttribute(
            "aria-expanded",
            String(!searchIsOpen)
        );


        // Focus the input when it opens.
        if (!searchIsOpen && searchInput) {

            searchInput.focus();

        }

    });

}


// Search form submission.
if (searchPanel) {

    searchPanel.addEventListener("submit", function (event) {

        event.preventDefault();

        const searchValue = searchInput.value.trim();


        if (searchValue !== "") {

            searchMessage.textContent =
                "Søgefunktionen er endnu ikke tilsluttet.";

        }

    });

}



// =========================================
// 03. NEWSLETTER FUNCTION
// =========================================

const newsletterForm =
    document.querySelector(".newsletter-form");

const formMessage =
    document.querySelector(".form-message");


if (newsletterForm && formMessage) {

    newsletterForm.addEventListener("submit", function (event) {

        // Prevent the page from reloading.
        event.preventDefault();


        // Check whether the email is valid.
        if (newsletterForm.reportValidity()) {

            formMessage.textContent =
                "Tak for din interesse! Dette er en demoformular.";


            // Clear the form after submission.
            newsletterForm.reset();

        }

    });

}

