const header = document.querySelector("[data-header]");
const menuToggle = document.querySelector("[data-menu-toggle]");
const tabs = document.querySelectorAll("[data-filter]");
const petCards = document.querySelectorAll("[data-type]");
const bookingForm = document.querySelector(".booking-form");
const formStatus = document.querySelector("[data-form-status]");

const updateHeader = () => {
  header.classList.toggle("scrolled", window.scrollY > 18);
};

menuToggle.addEventListener("click", () => {
  const isOpen = header.classList.toggle("open");
  menuToggle.setAttribute("aria-label", isOpen ? "收起导航" : "展开导航");
});

document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", () => header.classList.remove("open"));
});

tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    const filter = tab.dataset.filter;

    tabs.forEach((item) => item.classList.toggle("active", item === tab));
    petCards.forEach((card) => {
      card.classList.toggle("hidden", filter !== "all" && card.dataset.type !== filter);
    });
  });
});

bookingForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const data = new FormData(bookingForm);
  const pet = data.get("pet");
  const service = data.get("service");

  formStatus.textContent = `${pet}的${service}预约已收到，我们会尽快确认时间。`;
});

updateHeader();
window.addEventListener("scroll", updateHeader, { passive: true });
