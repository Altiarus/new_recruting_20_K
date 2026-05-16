const form = document.querySelector("#enlistForm");
const statusLine = document.querySelector("#formStatus");
const roleCards = document.querySelectorAll(".role-card[data-role]");
const roleSelect = document.querySelector('select[name="role"]');

form?.addEventListener("submit", (event) => {
  event.preventDefault();

  const data = new FormData(form);
  const callsign = String(data.get("callsign") || "").trim();
  const sector = String(data.get("sector") || "").trim();
  const role = String(data.get("role") || "").trim();
  const oath = String(data.get("oath") || "").trim();

  const application = {
    callsign,
    sector,
    role,
    oath,
    submittedAt: new Date().toISOString(),
  };

  localStorage.setItem("humanity-defense-application", JSON.stringify(application));

  statusLine.textContent = `Сигнал принят, ${callsign}. ${sector} ожидает бойца направления «${role}».`;
  form.reset();
});

function selectRole(role) {
  if (!roleSelect) {
    return;
  }

  roleSelect.value = role;

  roleCards.forEach((card) => {
    card.classList.toggle("is-selected", card.dataset.role === role);
  });

  document.querySelector("#enlist")?.scrollIntoView({
    behavior: "smooth",
    block: "start",
  });

  statusLine.textContent = `Направление «${role}» выбрано. Осталось подать сигнал.`;
}

roleCards.forEach((card) => {
  card.addEventListener("click", () => {
    selectRole(card.dataset.role);
  });

  card.addEventListener("keydown", (event) => {
    if (event.key !== "Enter" && event.key !== " ") {
      return;
    }

    event.preventDefault();
    selectRole(card.dataset.role);
  });
});

const header = document.querySelector(".site-header");

window.addEventListener(
  "scroll",
  () => {
    const opacity = Math.min(0.94, 0.72 + window.scrollY / 900);
    header?.style.setProperty("background", `rgba(8, 9, 10, ${opacity})`);
  },
  { passive: true },
);

window.addEventListener(
  "wheel",
  (event) => {
    event.preventDefault();

    const scroller = document.scrollingElement || document.documentElement;
    scroller.scrollTop += event.deltaY;
    scroller.scrollLeft += event.deltaX;
  },
  { passive: false },
);
