const previews = document.querySelectorAll(".preview");
const controls = document.querySelectorAll("[data-size]");
function resize() {
  const mobile = document.body.classList.contains("phone");
  const width = mobile ? 390 : 1160;
  const height = mobile ? 844 : 900;
  for (const preview of previews) {
    const scale = Math.min(1, preview.clientWidth / width);
    const frame = preview.querySelector("iframe");
    frame.width = width;
    frame.height = height;
    frame.style.transform = "scale(" + scale + ")";
    preview.style.height = height * scale + "px";
  }
}
for (const button of controls) {
  button.onclick = () => {
    document.body.classList.toggle("phone", button.dataset.size === "phone");
    for (const control of controls) {
      control.setAttribute("aria-pressed", String(control === button));
    }
    resize();
  };
}
if (window.innerWidth < 760) controls[1].click();
new ResizeObserver(resize).observe(document.querySelector("main"));
resize();
