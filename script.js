const tabs = document.querySelectorAll(".tab");
const sections = document.querySelectorAll(".section");

tabs.forEach((tab) => {
  tab.onclick = () => {
    tabs.forEach((t) => t.classList.remove("active"));
    sections.forEach((s) => s.classList.add("hide"));
    tab.classList.add("active");
    document.getElementById(tab.dataset.tab).classList.remove("hide");
  };
});
