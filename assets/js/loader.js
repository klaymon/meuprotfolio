// Loader module: hides splash loader after page load.
window.addEventListener("load", () => {
  const wrapper = document.querySelector(".loader-wrapper");
  if (!wrapper) {
    return;
  }

  wrapper.style.opacity = "0";
  setTimeout(() => {
    wrapper.remove();
  }, 500);
});
