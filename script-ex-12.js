const form = document.querySelector("#registration-form");
const confirmation = document.querySelector("#confirmation-message");
const programSelect = document.querySelector("#registration-program");

const detailButtons = document.querySelectorAll(".details-button");
const detailTitle = document.querySelector("#detail-title");
const detailDescription = document.querySelector("#detail-description");
const detailAudience = document.querySelector("#detail-audience");
const detailBring = document.querySelector("#detail-bring");
const registerForProgramBtn = document.querySelector("#register-for-program-btn");

let selectedProgram = "";

// Update program details when clicking "View details"
detailButtons.forEach(function(button) {
  button.addEventListener("click", function() {
    detailTitle.textContent = button.dataset.title;
    detailDescription.textContent = "Description: " + button.dataset.description;
    detailAudience.textContent = "Intended audience: " + button.dataset.audience;
    detailBring.textContent = "What to bring: " + button.dataset.bring;

    selectedProgram = button.dataset.programValue;
    registerForProgramBtn.hidden = false;
  });
});

// Select that program in the registration dropdown when clicking "Register for this program"
registerForProgramBtn.addEventListener("click", function() {
  if (selectedProgram) {
    programSelect.value = selectedProgram;
    programSelect.focus();
  }
});

// Handle form submit and show confirmation message
form.addEventListener("submit", function(event) {
  event.preventDefault();

  const name = document.querySelector("#registration-name").value;
  const program = programSelect.value;

  const message = "Thanks, " + name + ", for registering for " + program + "!";

  confirmation.textContent = message;
  confirmation.hidden = false;
});
