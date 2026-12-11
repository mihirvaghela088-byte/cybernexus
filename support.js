
const complaintForm = document.getElementById("complaintForm");

const supportStatus = document.getElementById("supportStatus");

complaintForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("supportName").value.trim();
    const email = document.getElementById("supportEmail").value.trim();
    const issue = document.getElementById("issueType").value;
    const message = document.getElementById("supportMessage").value.trim();

    if (!name || !email || !issue || !message) {
        supportStatus.textContent = "Please complete all fields.";
        return;
    }

    supportStatus.textContent =
        "Your form is valid! Support submission will be available soon.";

    supportStatus.style.color = "#00ffcc";

    complaintForm.reset();
});
