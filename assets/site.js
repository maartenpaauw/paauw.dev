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
