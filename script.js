// Iyunga Secondary School home page interactions

const yearSpan = document.getElementById("current-year");
if (yearSpan) {
  yearSpan.textContent = new Date().getFullYear();
}

const applyButton = document.getElementById("apply-now");
if (applyButton) {
  applyButton.addEventListener("click", (event) => {
    event.preventDefault();
    alert(" Please visit the Admissions to learn more on how to apply .");
  });
}
