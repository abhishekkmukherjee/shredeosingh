document.addEventListener("DOMContentLoaded", () => {
    const header = document.querySelector(".site-header");
    const mobileToggle = document.querySelector("[data-mobile-toggle]");
    const mobileMenu = document.querySelector("[data-mobile-menu]");
    const revealItems = document.querySelectorAll(".reveal");
    const tabGroups = document.querySelectorAll("[data-tab-group]");
    const contactForm = document.querySelector("[data-contact-form]");

    const updateHeaderState = () => {
        if (!header) {
            return;
        }

        header.classList.toggle("is-scrolled", window.scrollY > 16);
    };

    updateHeaderState();
    window.addEventListener("scroll", updateHeaderState, { passive: true });

    if (mobileToggle && mobileMenu) {
        const closeMobileMenu = () => {
            mobileMenu.classList.remove("is-open");
            mobileToggle.setAttribute("aria-expanded", "false");
        };

        mobileToggle.addEventListener("click", () => {
            const isOpen = mobileMenu.classList.toggle("is-open");
            mobileToggle.setAttribute("aria-expanded", String(isOpen));
        });

        mobileMenu.querySelectorAll("a:not(.dropdown > a)").forEach((link) => {
            link.addEventListener("click", closeMobileMenu);
        });

        // Handle dropdowns on mobile
        const dropdownToggles = mobileMenu.querySelectorAll(".dropdown > a");
        const submenuToggles = mobileMenu.querySelectorAll(".submenu-toggle");
        
        dropdownToggles.forEach(toggle => {
            toggle.addEventListener("click", (e) => {
                if (window.innerWidth <= 880) {
                    e.preventDefault();
                    const dropdown = toggle.parentElement;
                    dropdown.classList.toggle("is-expanded");
                }
            });
        });

        submenuToggles.forEach(toggle => {
            toggle.addEventListener("click", (e) => {
                if (window.innerWidth <= 880) {
                    e.preventDefault();
                    const submenu = toggle.parentElement;
                    submenu.classList.toggle("is-expanded");
                }
            });
        });

        window.addEventListener("resize", () => {
            if (window.innerWidth > 880) {
                closeMobileMenu();
                // Reset any expanded states
                document.querySelectorAll(".dropdown").forEach(dropdown => {
                    dropdown.classList.remove("is-expanded");
                });
                document.querySelectorAll(".dropdown-submenu").forEach(submenu => {
                    submenu.classList.remove("is-expanded");
                });
            }
        });
    }

    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
        anchor.addEventListener("click", (event) => {
            const targetId = anchor.getAttribute("href");
            const target = targetId ? document.querySelector(targetId) : null;

            if (!target) {
                return;
            }

            event.preventDefault();
            target.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        });
    });

    if ("IntersectionObserver" in window) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting) {
                    return;
                }

                const delay = Number(entry.target.dataset.delay || 0);
                window.setTimeout(() => {
                    entry.target.classList.add("is-visible");
                }, delay);

                observer.unobserve(entry.target);
            });
        }, {
            threshold: 0.14,
            rootMargin: "0px 0px -48px 0px"
        });

        revealItems.forEach((item) => observer.observe(item));
    } else {
        revealItems.forEach((item) => item.classList.add("is-visible"));
    }

    tabGroups.forEach((group) => {
        const buttons = group.querySelectorAll("[data-tab-target]");
        const panels = group.querySelectorAll("[data-tab-panel]");

        const activateTab = (targetName) => {
            buttons.forEach((button) => {
                const isActive = button.dataset.tabTarget === targetName;
                button.classList.toggle("is-active", isActive);
                button.setAttribute("aria-selected", String(isActive));
            });

            panels.forEach((panel) => {
                panel.classList.toggle("is-active", panel.dataset.tabPanel === targetName);
            });
        };

        buttons.forEach((button) => {
            button.addEventListener("click", () => activateTab(button.dataset.tabTarget));
        });
    });

    if (contactForm) {
        const statusMessage = contactForm.querySelector("[data-form-status]");

        const setStatus = (message, isError = false) => {
            if (!statusMessage) {
                return;
            }

            statusMessage.textContent = message;
            statusMessage.classList.add("is-visible");
            statusMessage.classList.toggle("is-error", isError);
        };

        contactForm.addEventListener("submit", (event) => {
            event.preventDefault();

            const formData = new FormData(contactForm);
            const name = String(formData.get("name") || "").trim();
            const email = String(formData.get("email") || "").trim();
            const message = String(formData.get("message") || "").trim();
            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            if (!name || !email || !message) {
                setStatus("Please complete your name, email, and message before sending.", true);
                return;
            }

            if (!emailPattern.test(email)) {
                setStatus("Please enter a valid email address.", true);
                return;
            }

            setStatus("Thank you. Your message has been prepared successfully.");
            contactForm.reset();
        });
    }

    // Lightbox Functionality
    const lightbox = document.createElement('div');
    lightbox.className = 'lightbox';
    lightbox.innerHTML = `
        <span class="lightbox-close">&times;</span>
        <img src="" alt="Popup Image">
    `;
    document.body.appendChild(lightbox);

    const lightboxImg = lightbox.querySelector('img');
    const lightboxClose = lightbox.querySelector('.lightbox-close');

    document.documentElement.addEventListener('click', (e) => {
        if (e.target.classList.contains('lightbox-trigger')) {
            e.preventDefault();
            lightboxImg.src = e.target.getAttribute('src');
            lightbox.classList.add('is-active');
        } else if (e.target === lightboxClose || e.target === lightbox) {
            lightbox.classList.remove('is-active');
        }
    });

});
