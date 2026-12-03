const button = document.getElementById("message-button");
const message = document.getElementById("message");

button.addEventListener("click", function() {
  message.hidden = !message.hidden;
  if(!message.hidden) {
    button.textContent = "Hide Message"
  } else {
    button.textContent = "Show Message"
  }
const form = document.queryselector("#registration-form");

form.addEventListener("submit", fuction(event) {

event.preventDefault ();

const name = document.queryselector ("#registration-name").value;
const program = document.queryselector("#registration-program").value;

const message ="Thanks, "+ name + ", for registering for "+ program +" PROGRAM!";

console.log(message);

});
