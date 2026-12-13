
const sections = document.querySelectorAll(".division");
const links = document.querySelectorAll("nav a");

// Scroll reveal animations
const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            revealObserver.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.1
});

sections.forEach(section => {
    Array.from(section.children).forEach(element => {
        element.classList.add("reveal");
        revealObserver.observe(element);
    });
});

// Highlight the current navigation link
const navObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            links.forEach(link => {
                link.classList.toggle(
                    "active",
                    link.getAttribute("href") === "#" + entry.target.id
                );
            });
        }
    });
}, {
    threshold: 0.4
});

document.querySelectorAll("section").forEach(section => {
    navObserver.observe(section);
});
