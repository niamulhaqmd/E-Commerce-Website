document.addEventListener("DOMContentLoaded", () => {
    const menu = document.getElementById("side-menu");
    const overlay = document.getElementById("menu-overlay");
    const openButton = document.getElementById("menu-button");
    const closeButton = document.getElementById("close-button");
    const menuLinks = menu.querySelectorAll("a");
    const form = document.getElementById("newsletter-form");
    const message = document.getElementById("form-message");

    const setMenu = (open) => {
        menu.classList.toggle("show", open);
        overlay.classList.toggle("show", open);
        document.body.classList.toggle("menu-open", open);
        menu.setAttribute("aria-hidden", String(!open));
        overlay.setAttribute("aria-hidden", String(!open));
        openButton.setAttribute("aria-expanded", String(open));
    };

    openButton.addEventListener("click", () => setMenu(true));
    closeButton.addEventListener("click", () => setMenu(false));
    overlay.addEventListener("click", () => setMenu(false));

    menuLinks.forEach(link => link.addEventListener("click", () => setMenu(false)));

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") setMenu(false);
    });

    document.querySelectorAll(".heart-button").forEach(button => {
        button.addEventListener("click", (event) => {
            event.preventDefault();
            event.stopPropagation();
            const icon = button.querySelector("i");
            const active = button.classList.toggle("active");
            icon.classList.toggle("fa-regular", !active);
            icon.classList.toggle("fa-solid", active);
            button.setAttribute("aria-pressed", String(active));
        });
    });

    form.addEventListener("submit", (event) => {
        event.preventDefault();

        if (!form.checkValidity()) {
            form.reportValidity();
            message.textContent = "Please enter a valid e-mail address and choose a market sector.";
            message.className = "form-message error";
            return;
        }

        message.textContent = "Thanks! Your subscription request has been received.";
        message.className = "form-message success";
        form.reset();
    });
});