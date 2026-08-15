document.addEventListener('DOMContentLoaded', () => {
  const currentYearSpan = document.getElementById('currentYear');
  if (currentYearSpan) {
    currentYearSpan.textContent = new Date().getFullYear();
  }

  const linkItems = document.querySelectorAll('.link-item');
  linkItems.forEach((link) => {
    link.addEventListener('click', () => {
      const platformName = link.getAttribute('data-platform');
      console.log(`[Analytics] Клік на: ${platformName}`);
    });
  });
});