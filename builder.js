
const form = document.getElementById("portfolioForm");

const nameInput = document.getElementById("name");
const jobInput = document.getElementById("job");
const aboutInput = document.getElementById("about");
const skillsInput = document.getElementById("skills");
const projectsInput = document.getElementById("projects");
const githubInput = document.getElementById("github");

const previewName = document.getElementById("previewName");
const previewJob = document.getElementById("previewJob");
const previewAbout = document.getElementById("previewAbout");
const previewSkills = document.getElementById("previewSkills");
const previewProjects = document.getElementById("previewProjects");
const previewGithub = document.getElementById("previewGithub");

// Update preview automatically
function updatePreview() {
    previewName.textContent = nameInput.value || "Your Name";
    previewJob.textContent = jobInput.value || "Your Professional Title";
    previewAbout.textContent = aboutInput.value || "Your introduction will appear here.";
    previewSkills.textContent = skillsInput.value || "Your skills";
    previewProjects.textContent = projectsInput.value || "Your projects";

    const github = githubInput.value.trim();

    if (/^https:\/\/github\.com\/[a-zA-Z0-9-]+\/?$/.test(github)) {
        previewGithub.href = github;
        previewGithub.style.display = "inline";
    } else {
        previewGithub.removeAttribute("href");
        previewGithub.style.display = "none";
    }
}

// Listen for typing
form.addEventListener("input", updatePreview);

// Prevent page reload on submit
form.addEventListener("submit", function(event) {
    event.preventDefault();
    updatePreview();
    alert("Your portfolio preview is ready!");
});

const templateSelect = document.getElementById("templateSelect");
const preview = document.getElementById("preview");

function changeTemplate() {
    preview.classList.remove(
        "minimal",
        "cyber",
        "professional",
        "creative"
    );

    preview.classList.add(templateSelect.value);
}

templateSelect.addEventListener("change", changeTemplate);

// Set default template
changeTemplate();

