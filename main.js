const CONFIG = {
  LUMA_URL: "https://lu.ma/your-event-page",
  GOOGLE_FORM_URL: "https://forms.gle/your-interest-form",
  TRAILER_URL: "https://www.youtube.com/watch?v=your-trailer-id"
};

const lumaLinkIds = ["hero-luma-link", "format-luma-link", "sessions-luma-link", "final-cta-link"];
const formLinkIds = ["hero-form-link", "format-form-link"];

lumaLinkIds.forEach((id) => {
  const link = document.getElementById(id);
  if (link) link.href = CONFIG.LUMA_URL;
});

formLinkIds.forEach((id) => {
  const link = document.getElementById(id);
  if (link) link.href = CONFIG.GOOGLE_FORM_URL;
});

const videoPlaceholder = document.getElementById("video-placeholder");
if (videoPlaceholder) {
  videoPlaceholder.innerHTML = `
    <p>Trailer placeholder</p>
    <a class="text-link" href="${CONFIG.TRAILER_URL}" target="_blank" rel="noreferrer">Open trailer URL →</a>
  `;
}

const faqButtons = Array.from(document.querySelectorAll(".faq-item button"));
faqButtons.forEach((button) => {
  button.addEventListener("click", () => toggleFaq(button));
  button.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      toggleFaq(button);
    }
  });
});

function toggleFaq(activeButton) {
  const panelId = activeButton.getAttribute("aria-controls");
  const panel = panelId ? document.getElementById(panelId) : null;
  if (!panel) return;

  const currentlyExpanded = activeButton.getAttribute("aria-expanded") === "true";
  activeButton.setAttribute("aria-expanded", String(!currentlyExpanded));
  panel.hidden = currentlyExpanded;
}
