// Wait until the page fully loads
document.addEventListener("DOMContentLoaded", function () {
  // Show Home page by default
  showSection("home");
});

/**
 * Show one section and hide others
 * @param {string} sectionId
 */
function showSection(sectionId) {
  // Get all pages
  const pages = document.querySelectorAll(".page");

  // Hide all pages
  pages.forEach(page => {
    page.classList.add("hidden");
  });

  // Show selected page
  const activePage = document.getElementById(sectionId);
  if (activePage) {
    activePage.classList.remove("hidden");
  }
}

/**
 * Optional: Simple alert message
 * You can remove this if you want
 */
function showMessage(message) {
  alert(message);
}

/**
 * Optional: Example for future use
 * (audio lessons, quizzes, etc.)
 */
function comingSoon() {
  alert("This feature is coming soon 🚀");
}