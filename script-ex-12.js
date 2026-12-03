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

// Update details section when a "View details" button is clicked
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

// Select the matching program in the dropdown when "Register for this program" is clicked
registerForProgramBtn.addEventListener("click", function() {
  if (selectedProgram) {
    programSelect.value = selectedProgram;
    programSelect.focus();
  }
});

// Handle form submission and show confirmation message
form.addEventListener("submit", function(event) {
  event.preventDefault();

  const name = document.querySelector("#registration-name").value;
  const program = programSelect.value;
  const attendanceInput = document.querySelector('input[name="attendance"]:checked');
  const attendance = attendanceInput ? attendanceInput.value : "your selected format";

  const message =
    "Thanks, " + name + ", for registering for " + program + " (" + attendance + ")!";

  confirmation.textContent = message;
  confirmation.hidden = false;
});
