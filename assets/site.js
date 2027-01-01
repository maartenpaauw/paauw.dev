const week = document.querySelector(".week");
if (week) {
  week.addEventListener("click", (event) => {
    const person = event.target.closest(".who");
    if (!person) return;
    const day = person.closest("[data-day]");
    const toOffice = Boolean(person.closest(".home"));
    day.querySelector(toOffice ? ".office" : ".home").append(person);
    const place = toOffice ? week.dataset.office : week.dataset.home;
    person.setAttribute("aria-label", `${person.textContent}, ${day.dataset.day}: ${place}`);
    person.classList.remove("moved");
    void person.offsetWidth;
    person.classList.add("moved");
    person.focus({ preventScroll: true });
  });
}

const drive = document.querySelector(".drive");
if (drive) {
  const language = document.documentElement.lang;
  const euros = new Intl.NumberFormat(language, { style: "currency", currency: "EUR" });
  const distance = new Intl.NumberFormat(language, { minimumFractionDigits: 1 });
  const trips = drive.querySelector(".trips ul");
  let driven = 835;
  let claimed = 835;
  drive.querySelectorAll("[data-km]").forEach((button) =>
    button.addEventListener("click", () => {
      const tenths = Number(button.dataset.km);
      driven += tenths;
      if (!("private" in button.dataset)) claimed += tenths;
      const trip = trips.firstElementChild;
      trip.children[0].textContent = button.dataset.kind;
      trip.children[1].textContent = `${distance.format(tenths / 10)} km`;
      trip.classList.remove("moved");
      trips.append(trip);
      void trip.offsetWidth;
      trip.classList.add("moved");
      drive.querySelector("[data-claim]").textContent = euros.format(claimed / 40);
      const share = 1 - Math.exp(-driven / 700);
      drive.style.setProperty("--driven", share * 100);
      drive.style.setProperty("--turn", `${share * 253.8 - 126.9}deg`);
    }),
  );
}

const login = document.querySelector(".lp");
if (login) {
  const field = login.querySelector("[data-field]");
  const sites = [...login.querySelectorAll(".sites button")];
  let site = sites[0].textContent;
  login.querySelector(".suggest").addEventListener("click", () => (field.textContent = `${site}@you.com`));
  sites.forEach((button) =>
    button.addEventListener("click", () => {
      site = button.textContent;
      field.textContent = "";
      login.querySelector("[data-url]").textContent = `${site}.com`;
      login.querySelectorAll("[data-site]").forEach((mark) => (mark.textContent = site));
      sites.forEach((other) => other.setAttribute("aria-pressed", String(other === button)));
    }),
  );
}

const wall = document.querySelector(".tiles");
if (wall) {
  const tiles = [...wall.children];
  const output = document.querySelector(".score output");
  const placed = (row, column) =>
    row >= 0 && row < 5 && column >= 0 && column < 5 && tiles[row * 5 + column].getAttribute("aria-pressed") === "true";
  const run = (row, column, down, right) => {
    let length = 0;
    while (placed(row + down * (length + 1), column + right * (length + 1))) length++;
    return length;
  };
  const points = (index) => {
    const row = Math.floor(index / 5);
    const column = index % 5;
    const across = run(row, column, 0, 1) + run(row, column, 0, -1);
    const along = run(row, column, 1, 0) + run(row, column, -1, 0);
    return (across ? across + 1 : 0) + (along ? along + 1 : 0) || 1;
  };
  const earned = new Map();
  let total = Number(output.value);
  tiles.forEach((tile, index) =>
    tile.addEventListener("click", () => {
      if (tile.getAttribute("aria-pressed") === "true") {
        if (!earned.has(index)) return;
        total -= earned.get(index);
        earned.delete(index);
        tile.setAttribute("aria-pressed", "false");
      } else {
        earned.set(index, points(index));
        total += earned.get(index);
        tile.setAttribute("aria-pressed", "true");
      }
      output.value = total;
    }),
  );
}

const flow = document.querySelector(".flow");
if (flow) {
  const steps = [...flow.children];
  const state = document.querySelector("[data-state]");
  const show = (current) => {
    steps.forEach((step, index) => {
      step.setAttribute("aria-pressed", String(index === current));
      step.setAttribute("aria-disabled", String(index !== current && index !== (current + 1) % steps.length));
    });
    state.textContent = steps[current].textContent;
  };
  steps.forEach((step, index) =>
    step.addEventListener("click", () => step.getAttribute("aria-disabled") === "true" || show(index)),
  );
}

const footer = document.querySelector("footer");
if (footer) {
  const under = document.createElement("div");
  under.className = "under";
  document.body.append(under);
  new IntersectionObserver(([entry]) => footer.classList.toggle("on", entry.isIntersecting), {
    rootMargin: "0px 0px -30px",
  }).observe(footer);
}
