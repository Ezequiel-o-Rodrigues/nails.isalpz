// Replace this sample number with the professional's WhatsApp number, including country code.
const whatsappNumber = "556499067960";
const defaultMessage = "Olá! Gostaria de saber mais sobre os serviços e agendar um horário.";

document.querySelectorAll("[data-whatsapp], [data-whatsapp-service]").forEach((link) => {
  const service = link.dataset.whatsappService;
  const message =
    link.dataset.whatsappMessage ||
    (service
      ? `Olá! Tenho interesse no serviço de ${service}. Podemos conversar sobre horários?`
      : defaultMessage);

  link.href = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
});

const menuToggle = document.querySelector(".menu-toggle");
const siteNav = document.querySelector("#site-nav");

menuToggle.addEventListener("click", () => {
  const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isExpanded));
  siteNav.classList.toggle("is-open", !isExpanded);
});

siteNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    menuToggle.setAttribute("aria-expanded", "false");
    siteNav.classList.remove("is-open");
  });
});

document.querySelector("#current-year").textContent = new Date().getFullYear();
