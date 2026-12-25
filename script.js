const get = (id) => document.getElementById(id);
const form = get("wizard"),
  steps = [...form.querySelectorAll("fieldset")];
const names = [
  "Contact",
  "Watercraft",
  "Water",
  "Installation",
  "Accessories",
  "Estimate",
];
let step = 0;
const records = new Map();
function resetForm() {
  records.clear();
  form.reset();
  for (const button of buttons) fields(button.dataset.key).value = "";
  clearPickerError();
  for (const id of ["result", "summary", "ref", "saveState", "matches", "matchCount"]) {
    get(id).replaceChildren();
  }
  search.value = "";
  get("sample").textContent = "Fill in a Sea-Doo Spark example →";
}
get("sample").onclick = () => {
  resetForm();
  const example = {
    customer: "Sam Lake",
    email: "sam@example.com",
    phone: "705-555-0142",
    lake: "Lake Muskoka",
    town: "Bracebridge",
    year: 2024,
    make: "Sea-Doo",
    model: "Spark",
    depth: 4,
    low: 3,
    bottom: "Sand",
    month: "June",
  };
  for (const [key, value] of Object.entries(example))
    form.elements.namedItem(key).value = value;
  sync();
  updateTotal();
  get("sample").textContent = "✓ Sample details filled in";
};
function show(index, initial = false) {
  clearPickerError();
  step = index;
  steps.forEach((s, i) => {
    s.hidden = i !== step;
  });
  if (get("plan")) {
    const progress = get("progress");
    progress.replaceChildren();
    names.forEach((name, index) => {
      const button = document.createElement("button");
      button.type = "button";
      button.textContent = name;
      button.disabled = index >= step;
      if (index === step) button.setAttribute("aria-current", "step");
      button.onclick = () => show(index);
      progress.append(button);
    });
  } else get("progress").innerHTML =
    "0" +
    (step + 1) +
    " / 06 · " +
    names[step] +
    '<progress aria-label="Steps" value="' +
    (step + 1) +
    '" max="6"></progress>';
  get("back").hidden = !step;
  get("next").disabled = false;
  get("next").textContent =
    step === 5 ? "Start over" : step === 4 ? "See estimate →" : "Continue →";
  get("record").hidden = true;
  sync();
  updateTotal();
  if (step === 5) estimate();
  const title = steps[step].querySelector("legend");
  title.tabIndex = -1;
  if (!initial) title.focus({ preventScroll: true });
  if (
    !initial &&
    document.querySelector("section").getBoundingClientRect().top < 0
  )
    get("estimate").scrollIntoView();
}
form.noValidate = true;
form.onsubmit = (e) => {
  e.preventDefault();
  if (step === 5) {
    resetForm();
    show(0);
    return;
  }
  for (const input of steps[step].querySelectorAll("input")) {
    if (input.type === "hidden" && !input.value) {
      clearPickerError();
      const button = get(input.name + "Value");
      button.setAttribute("aria-invalid", "true");
      button.setAttribute("aria-describedby", "pickerError");
      get("pickerError").textContent = "Select a value for " + get(input.name + "Title").textContent + ".";
      button.focus();
      openMenu(input.name);
      return;
    }
    if (input.required) input.value = input.value.trim();
    if (!input.reportValidity()) return;
  }
  show(step + 1);
};
get("back").onclick = () => show(step - 1);
const base = 9400;
const prices = new Map([
  ["Guide-ons", 450],
  ["Bow stop", 350],
  ["Canopy", 2800],
  ["Delivery and installation", 1200],
]);
const money = (n) => "$" + n.toLocaleString("en-CA");
const adjustment = (amount) => (amount < 0 ? "−" : "+") + money(Math.abs(amount));
const seasonalAdjustments = new Map([
  ["April", -200],
  ["July", 250],
  ["August", 250],
  ["September", -200],
]);
const fields = (key) => form.elements.namedItem(key);
const buttons = [...form.querySelectorAll("[data-key]")];
const dialog = get("picker"),
  search = get("search"),
  list = get("matches");
const normalize = (s) =>
  s
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "");
const popular = {
  lake: [
    "Lake Muskoka",
    "Lake Rosseau",
    "Lake Joseph",
    "Lake Simcoe",
    "Georgian Bay",
    "Lake Ontario",
    "Lake of the Woods",
  ],
  town: [
    "Bracebridge",
    "Gravenhurst",
    "Huntsville",
    "Muskoka Lakes",
    "Orillia",
    "Barrie",
    "Toronto",
    "Ottawa",
  ],
  make: ["Sea-Doo", "Yamaha", "Bayliner", "Sea Ray", "Lund", "MasterCraft"],
};
const sources = {
  lake: catalog.lake,
  town: catalog.town,
  make: Object.keys(catalog.boats).sort(),
};
const indexes = new Map();
let current, items, customMode;
function sync() {
  for (const b of buttons) {
    const key = b.dataset.key;
    b.textContent = fields(key).value || b.dataset.ph;
    b.classList.toggle("empty", !fields(key).value);
  }
}
function clearPickerError() {
  get("pickerError").textContent = "";
  for (const button of buttons) {
    button.removeAttribute("aria-invalid");
    button.removeAttribute("aria-describedby");
  }
}
function choose(value) {
  if (!value.trim()) return;
  if (current === "make" && fields(current).value !== value)
    fields("model").value = "";
  fields(current).value = value.trim();
  if (get(current + "Value").hasAttribute("aria-invalid")) clearPickerError();
  sync();
  updateTotal();
  dialog.close();
}
function render() {
  const query = normalize(search.value);
  const results = query
    ? items
        .filter((i) => i.text.includes(query))
        .sort(
          (a, b) =>
            a.text.indexOf(query) - b.text.indexOf(query) ||
            a.text.length - b.text.length,
        )
    : items;
  get("matchCount").textContent = results.length + (results.length === 1 ? " match" : " matches");
  list.replaceChildren();
  list.scrollTop = 0;
  if (!results.length)
    list.textContent = "No matches. Choose Other to use your entry.";
  let start = 0;
  function more() {
    for (const { name } of results.slice(start, start + 50)) {
      const option = document.createElement("button");
      option.textContent = name;
      option.onclick = () => choose(name);
      list.append(option);
    }
    start += 50;
    if (start < results.length) {
      const next = document.createElement("button");
      next.textContent = "Show more ↓";
      next.onclick = () => {
        next.remove();
        more();
      };
      list.append(next);
    }
  }
  more();
}
function openMenu(key) {
  if (key === "model" && !fields("make").value) key = "make";
  current = key;
  const choices =
    key === "model"
      ? Object.hasOwn(catalog.boats, fields("make").value)
        ? catalog.boats[fields("make").value]
        : []
      : sources[key];
  if (!indexes.has(choices))
    indexes.set(
      choices,
      [...new Set([...(popular[key] || []), ...choices])].map((name) => ({
        name,
        text: normalize(name),
      })),
    );
  items = indexes.get(choices);
  get("pickerTitle").textContent = get(key + "Title").textContent;
  search.value = "";
  search.placeholder =
    "Search " +
    {
      lake: "Ontario lakes",
      town: "Ontario communities",
      make: "makes",
      model: "models",
    }[key];
  search.setAttribute("aria-label", search.placeholder);
  customMode = !items.length;
  get("custom").textContent = "Other · Enter your own";
  render();
  dialog.showModal();
  if (customMode) enterCustom();
}
function enterCustom() {
  customMode = true;
  get("matchCount").textContent = "";
  search.placeholder =
    "Enter " + get(current + "Title").textContent.toLowerCase();
  search.setAttribute("aria-label", search.placeholder);
  get("custom").textContent = "Use this entry →";
  list.replaceChildren();
  search.focus();
}
get("custom").onclick = () => {
  if (customMode) {
    if (search.value.trim()) choose(search.value);
    else search.focus();
  } else enterCustom();
};
dialog.onclose = () => get(current + "Value").focus();
get("cancel").onclick = () => dialog.close();
search.oninput = () => {
  if (!customMode) render();
};
search.onkeydown = (e) => {
  if (e.key === "Enter") {
    e.preventDefault();
    if (customMode || !list.firstElementChild) choose(search.value);
    else list.firstElementChild.click();
  }
};
buttons.forEach((b) => (b.onclick = () => openMenu(b.dataset.key)));
function quote(data = new FormData(form)) {
  const extras = data.getAll("extra");
  const lines = [["Base lift", base], ...extras.map(name => [name, prices.get(name)])];
  const adjustments = [];
  if (extras.includes("Delivery and installation")) {
    if (data.get("access") === "Water only") adjustments.push(["Water-only access", 650]);
    const month = data.get("month");
    if (seasonalAdjustments.has(month)) {
      adjustments.push([month + " installation", seasonalAdjustments.get(month)]);
    }
  }
  const total = [...lines, ...adjustments].reduce((sum, [, amount]) => sum + amount, 0);
  return { lines, adjustments, total };
}
function updateTotal() {
  const { lines, adjustments, total } = quote();
  get("subtotal").textContent = "Demo total · " + money(total) + " CAD";
  get("adjustments").textContent = adjustments.map(([label, amount]) => label + " " + adjustment(amount)).join(" · ");
  if (!get("plan")) return;
  get("planTotal").textContent = money(total);
  const items = get("planItems");
  items.replaceChildren();
  for (const [label, price] of lines) {
    items.append(priceRow(label, money(price)));
  }
  for (const [label, amount] of adjustments) {
    items.append(priceRow(label, adjustment(amount)));
  }
  const details = get("planDetails");
  details.replaceChildren();
  const location = [fields("lake").value, fields("town").value].filter(Boolean).join(" · ");
  const craft = [fields("year").value, fields("make").value, fields("model").value].filter(Boolean).join(" ");
  for (const [label, value] of [["Location", location], ["Watercraft", craft], ["Preferred month", step >= 4 && fields("month").value]]) {
    if (!value) continue;
    const title = document.createElement("dt");
    const detail = document.createElement("dd");
    title.textContent = label;
    detail.textContent = value;
    details.append(title, detail);
  }
}
function priceRow(label, amount) {
  const row = document.createElement("div");
  row.className = "bar";
  row.textContent = label;
  const price = document.createElement("b");
  price.textContent = amount;
  row.append(price);
  return row;
}
if (get("plan")) {
  form.addEventListener("input", updateTotal);
  form.addEventListener("change", updateTotal);
}
for (const box of form.querySelectorAll('[name="extra"]')) {
  const tag = document.createElement("b");
  tag.textContent = "+" + money(prices.get(box.value));
  box.parentElement.append(tag);
  if (!get("plan")) box.onchange = updateTotal;
}
function estimate() {
  const data = new FormData(form),
    v = (k) => data.get(k) || "Unknown";
  const { lines, adjustments, total } = quote(data);
  const craft = [v("year"), v("make"), v("model")].join(" ");
  const name =
    normalize(v("make")) === "seadoo" && normalize(v("model")) === "spark"
      ? "SunLift SL2"
      : "Boat lift";
  const items = [
    [name, money(base)],
    ...lines.slice(1).map(([label, amount]) => [label, money(amount)]),
    ...adjustments.map(([label, amount]) => [label, adjustment(amount)]),
  ];
  const result = get("result");
  result.innerHTML =
    '<div class="price"><small>Demo estimate · CAD</small><strong></strong><span></span></div><div id="items"></div><p>Illustrative prices before tax. This demo doesn’t confirm lift compatibility.</p>';
  result.querySelector("strong").textContent = money(total);
  result.querySelector("span").textContent = craft;
  for (const [label, amount] of items) {
    get("items").append(priceRow(label, amount));
  }
  const fingerprint = JSON.stringify(Array.from(data.entries()));
  if (!records.has(fingerprint)) {
    const bytes = crypto.getRandomValues(new Uint8Array(8));
    const id = "DEMO-" + Array.from(bytes, byte => byte.toString(16).padStart(2, "0")).join("").toUpperCase();
    records.set(fingerprint, id);
  }
  get("ref").textContent = records.get(fingerprint);
  get("saveState").textContent = "Jobber preview only. No request sent.";
  get("summary").textContent = [
    v("customer") + " · " + v("phone") + " · " + v("email"),
    v("lake") + " · " + v("town") + " · " + v("month"),
    craft + " · Loaded lb — " + v("weight") + " · Length ft — " + v("length"),
    "Depth ft — " + v("depth") + " · Seasonal low ft — " + v("low"),
    v("bottom") + " · Waves — " + v("waves"),
    v("location") + " · Access — " + v("access"),
    ...items.map(([label, amount]) => label + " · " + amount),
    "Demo total · " + money(total) + " CAD before tax",
  ].join("\n");
}
get("sales").onclick = () => {
  get("record").hidden = false;
  get("ref").focus({ preventScroll: true });
  get("record").scrollIntoView({ block: "nearest" });
};
get("print").onclick = () => window.print();
show(0, true);
