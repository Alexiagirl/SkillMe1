// Select the hamburger button
const menuToggle = document.querySelector(".menu-toggle");

// Select the navigation menu
const navLinks = document.querySelector(".nav-links");

// Listen for clicks on the hamburger button
menuToggle.addEventListener("click", function () {

    // Open or close the menu
    navLinks.classList.toggle("open");

    // Update accessibility information
    const isOpen = navLinks.classList.contains("open");
    menuToggle.setAttribute("aria-expanded", isOpen);

});
// My project data
const projects = [
    {
        title: "About Me",
        description: "A webpage introducing me and sharing information about myself.",
        image: "images/about.png",
        tags: ["HTML", "CSS"],
        link: "#"
    },

    {
        title: "Titoni Culture",
        description: "A webpage introducing Titoni culture and its traditions.",
        image: "images/culture.png",
        tags: ["HTML", "CSS"],
        link: "#"
    },

    {
        title: "Translator",
        description: "A simple webpage for a translator.",
        image: "images/translate.png",
        tags: ["HTML", "CSS", "JavaScript"],
        link: "#"
    }
];
function renderProjects() {

    const container = document.querySelector("#project-container");

    container.innerHTML = projects.map(function(project) {

        return `
            <div class="project-card">

                <img src="${project.image}" alt="${project.title}">

                <h2>${project.title}</h2>

                <p>${project.description}</p>

                <a href="${project.link}">View Project</a>

            </div>
        `;

    }).join("");

}

renderProjects();

function filterProjects(category) {

    let filteredProjects;

    if (category === "All") {
        filteredProjects = projects;
    } else if (category === "HTML") {
        filteredProjects = projects.filter(function(project) {
            return project.tags.includes("HTML");
        });
    } else {
        filteredProjects = projects.filter(function(project) {
            return project.tags.includes(category);
        });
    }

    const container = document.querySelector("#project-container");

    container.innerHTML = filteredProjects.map(function(project) {

        return `
            <div class="project-card">
                <img src="${project.image}" alt="${project.title}">
                <h2>${project.title}</h2>
                <p>${project.description}</p>
                <a href="${project.link}">View Project</a>
            </div>
        `;

    }).join("");
}

const filterButtons = document.querySelectorAll(".filter-btn");

filterButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        const category = button.dataset.filter;

        filterProjects(category);

        // Remove active class from all buttons
        filterButtons.forEach(function(btn) {
            btn.classList.remove("active");
        });

        // Highlight the selected button
        button.classList.add("active");

    });

});

filterButtons[0].classList.add("active");

function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, function(character) {

        const entities = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        };

        return entities[character];

    });
}

async function loadRepos() {

    const container = document.querySelector("#repo-container");

    container.innerHTML = "<p>Loading repositories...</p>";

    try {

        const response = await fetch(
            "https://api.github.com/users/Alexiagirl/repos"
        );

        if (!response.ok) {
            throw new Error("Could not fetch repositories");
        }

        const repos = await response.json();

        // Get unique programming languages
const languages = [...new Set(
    repos.map(function(repo) {
        return repo.language;
    }).filter(Boolean)
)].sort();

// Get the dropdown
const languageFilter = document.querySelector("#language-filter");

// Add languages to the dropdown
languageFilter.innerHTML =
    '<option value="all">All Languages</option>' +
    languages.map(function(language) {
        return `<option value="${escapeHTML(language)}">
            ${escapeHTML(language)}
        </option>`;
    }).join("");

        repos.sort(function(a, b) {
    return new Date(b.updated_at) - new Date(a.updated_at);
});

    function displayRepos(selectedLanguage = "all") {

    const filteredRepos = selectedLanguage === "all"
        ? repos
        : repos.filter(function(repo) {
            return repo.language === selectedLanguage;
        });

    container.innerHTML = filteredRepos.slice(0, 10).map(function(repo) {

        return `
            <div class="repo-card">
                <h2>${escapeHTML(repo.name)}</h2>
                <p>${escapeHTML(repo.description || "No description yet")}</p>
                <p>Language: ${escapeHTML(repo.language || "Not specified")}</p>
                <p>⭐ Stars: ${repo.stargazers_count}</p>
                <a href="${repo.html_url}" target="_blank" rel="noopener noreferrer">
                    View Repository
                </a>
            </div>
        `;

    }).join("");
}

displayRepos();

languageFilter.addEventListener("change", function() {
    displayRepos(this.value);
});

    } catch (error) {

        container.innerHTML =
            "<p>Sorry, we couldn't load your repositories. Please try again later.</p>";

        console.error(error);

    }
        
}
loadRepos();

// Select the theme button
const themeToggle = document.querySelector("#theme-toggle");

// Get the previously saved theme
const savedTheme = localStorage.getItem("theme");

// Apply dark mode if it was previously selected
if (savedTheme === "dark") {

    document.body.classList.add("dark");

    themeToggle.textContent = "☀️ Light Mode";

}

// Switch themes when the button is clicked
themeToggle.addEventListener("click", function() {

    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {

        localStorage.setItem("theme", "dark");

        themeToggle.textContent = "☀️ Light Mode";

    } else {

        localStorage.setItem("theme", "light");

        themeToggle.textContent = "🌙 Dark Mode";

    }

});

// CONTACT FORM VALIDATION

const contactForm = document.querySelector("#contact-form");

if (contactForm) {
    contactForm.addEventListener("submit", function(event) {

        // Stop the form from refreshing the page
        event.preventDefault();

        // Select the form inputs
        const name = document.querySelector("#name");
        const email = document.querySelector("#email");
        const message = document.querySelector("#message");

        // Select the error message elements
        const nameError = document.querySelector("#name-error");
        const emailError = document.querySelector("#email-error");
        const messageError = document.querySelector("#message-error");

        // Select the success message
        const formStatus = document.querySelector("#form-status");

        // Clear previous error messages
        nameError.textContent = "";
        emailError.textContent = "";
        messageError.textContent = "";
        formStatus.textContent = "";

        let isValid = true;

        // Validate name
        if (name.value.trim() === "") {
            nameError.textContent = "Please enter your name.";
            isValid = false;
        }

        // Validate email
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (email.value.trim() === "") {
            emailError.textContent = "Please enter your email.";
            isValid = false;
        } else if (!emailPattern.test(email.value.trim())) {
            emailError.textContent = "Please enter a valid email address.";
            isValid = false;
        }

        // Validate message
        if (message.value.trim() === "") {
            messageError.textContent = "Please enter a message.";
            isValid = false;
        } else if (message.value.trim().length < 20) {
            messageError.textContent =
                "Your message must be at least 20 characters.";
            isValid = false;
        }

        // If every field is valid
        if (isValid) {
            formStatus.textContent =
                "Thank you! Your message has been submitted successfully.";

            contactForm.reset();
        }

    });
}