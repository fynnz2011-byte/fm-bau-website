
// FM Bau GmbH – Website-Funktionen

// Automatische Jahreszahl im Footer
const yearElement = document.getElementById("year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}

// Mobiles Navigationsmenü
const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".nav-links");

if (menuButton && navigation) {
    menuButton.addEventListener("click", () => {
        navigation.classList.toggle("active");

        const isOpen = navigation.classList.contains("active");
        menuButton.setAttribute("aria-expanded", isOpen);
    });

    // Menü nach Auswahl eines Links schließen
    navigation.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", () => {
            navigation.classList.remove("active");
            menuButton.setAttribute("aria-expanded", "false");
        });
    });
}
