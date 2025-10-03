// Load saved profile picture to homepage
window.addEventListener('DOMContentLoaded', () => {
  const profileIcon = document.getElementById('profileIcon');
  const savedImage = localStorage.getItem('profileImage');
  if (savedImage && profileIcon) {
    profileIcon.src = savedImage;
  }

  // Load saved theme
  const savedTheme = localStorage.getItem('theme');
  if (savedTheme) {
    document.body.className = savedTheme;
  }
});

function setTheme(themeName) {
  document.body.className = themeName;
  localStorage.setItem('theme', themeName);
}
