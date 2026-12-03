const button = document.getElementById("message-button");
const message = document.getElementById("message");

button.addEventListener("click", function() {
  message.hidden = !message.hidden;
  if(!message.hidden) {
    button.textContent = "Sorry, try again!"
  } else {
    button.textContent = "Click here for your chance to win $100!"
  }
});
