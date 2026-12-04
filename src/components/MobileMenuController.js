export function mobileMenuController() {
  const menu = document.getElementById("mobile-menu");
  const button = document.getElementById("mobile-menu-btn");
  if (!button) return;
  button.addEventListener("click", () => {
    menu.classList.toggle("hidden");
    menu.classList.toggle("flex");
  });
}
