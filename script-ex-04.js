const boxes = document.querySelectorAll(".about-section.card");

boxes.forEach(function(box) {
  box.addEventListener("mouseenter", function() {
    box.style.visibility = "hidden";
  });
});
