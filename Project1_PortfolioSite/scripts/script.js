import projects from "./projects.js";

const MAX_PROJECT_TITLE_LENGTH = 40;

const getProjectCardTitle = title => {
    if (title.length <= MAX_PROJECT_TITLE_LENGTH) return title;

    return `${title.slice(0, MAX_PROJECT_TITLE_LENGTH - 3).trimEnd()}...`;
};

const createProjects = function() {
    const projectsContainer = document.getElementById("projects");
    const filterSelect = document.getElementById("projectsFilter");
    if (!projectsContainer || !filterSelect) return;

    const projectList = Object.values(projects);
    const filter = filterSelect.value;
    const filteredProjects = filter === "all"
        ? projectList
        : projectList.filter(project => project.tag === filter);

    projectsContainer.innerHTML = "";
    filteredProjects.forEach(project => {
        const projectCard = document.createElement("article");
        projectCard.classList.add("project-card");
        projectCard.classList.add(project.tag);
        projectCard.tabIndex = 0;
        projectCard.setAttribute("aria-label", project.title);

        const image = document.createElement("img");
        image.src = project.image;
        image.alt = project.title;

        const content = document.createElement("div");
        content.classList.add("project-card-content");

        const title = document.createElement("h3");
        title.textContent = getProjectCardTitle(project.title);
        title.title = project.title;

        const description = document.createElement("p");
        description.textContent = project.description;

        content.append(title, description);
        projectCard.append(image, content);

        projectsContainer.appendChild(projectCard);
    });
};

const filterSelect = document.getElementById("projectsFilter");
filterSelect?.addEventListener("change", createProjects);

createProjects();

const arrowNavigationSelector =
    "#skipLink a, #site-navigation a, #menu-toggle, .project-card";

document.addEventListener("keydown", event => {
    const directions = {
        ArrowLeft: -1,
        ArrowUp: -1,
        ArrowRight: 1,
        ArrowDown: 1,
    };
    const direction = directions[event.key];
    const activeElement = event.target instanceof Element
        ? event.target.closest(arrowNavigationSelector)
        : null;
    const pageHasFocus =
        event.target === document.body ||
        event.target === document.documentElement;

    if (
        !direction ||
        (!activeElement && !pageHasFocus) ||
        event.altKey ||
        event.ctrlKey ||
        event.metaKey ||
        event.shiftKey
    ) return;

    const targets = Array.from(
        document.querySelectorAll(arrowNavigationSelector)
    ).filter(target => target.getClientRects().length > 0);
    const activeIndex = activeElement ? targets.indexOf(activeElement) : -1;
    if (activeElement && activeIndex === -1) return;

    const nextIndex = activeElement
        ? activeIndex + direction
        : direction > 0
            ? 0
            : targets.length - 1;
    const nextTarget = targets[nextIndex];
    if (!nextTarget) return;

    event.preventDefault();
    nextTarget.focus({ preventScroll: true });

    const bounds = nextTarget.getBoundingClientRect();
    const isOutsideViewport =
        bounds.top < 0 ||
        bounds.bottom > window.innerHeight ||
        bounds.left < 0 ||
        bounds.right > window.innerWidth;

    if (isOutsideViewport) {
        nextTarget.scrollIntoView({ block: "nearest", inline: "nearest" });
    }
});

// Menu toggle functionality
const menuToggle = document.getElementById("menu-toggle");
const nav = document.querySelector("header nav");

if (menuToggle && nav) {
    const setMenuOpen = isOpen => {
        nav.classList.toggle("open", isOpen);
        menuToggle.setAttribute("aria-expanded", String(isOpen));
        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Close navigation menu" : "Open navigation menu"
        );
    };

    menuToggle.addEventListener("click", function() {
        const isOpen = menuToggle.getAttribute("aria-expanded") !== "true";
        setMenuOpen(isOpen);
    });

    document.addEventListener("keydown", function(event) {
        if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") {
            setMenuOpen(false);
            menuToggle.focus();
        }
    });

    nav.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", () => setMenuOpen(false));
    });

    const desktopQuery = window.matchMedia("(min-width: 560px)");
    desktopQuery.addEventListener("change", event => {
        if (event.matches) {
            setMenuOpen(false);
        }
    });
}