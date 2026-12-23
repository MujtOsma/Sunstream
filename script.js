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
for (let i = 0; i < 12; i++)
  form.elements.month.add(
    new Option(new Date(2026, i, 1).toLocaleString("en", { month: "long" })),
  );
get("sample").onclick = () => {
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
    support: "Freestanding",
    month: "June",
  };
  for (const [key, value] of Object.entries(example))
    form.elements.namedItem(key).value = value;
  get("sample").textContent = "✓ Sample details filled in";
};
function show(index, initial = false) {
  step = index;
  steps.forEach((s, i) => {
    s.hidden = i !== step;
  });
  get("progress").innerHTML =
    "0" +
    (step + 1) +
    " / 06 · " +
    names[step] +
    '<progress aria-label="Steps" value="' +
    (step + 1) +
    '" max="6"></progress>';
  get("back").hidden = !step;
  get("next").textContent =
    step === 5 ? "Start over" : step === 4 ? "See estimate →" : "Continue →";
  get("record").hidden = true;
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
    form.reset();
    get("sample").textContent = "Fill in a Sea-Doo Spark example →";
    show(0);
    return;
  }
  for (const input of steps[step].querySelectorAll("input")) {
    if (input.required) input.value = input.value.trim();
    if (!input.reportValidity()) return;
  }
  show(step + 1);
};
get("back").onclick = () => show(step - 1);
function estimate() {
  const data = new FormData(form),
    v = (k) => data.get(k) || "Unknown";
  const spark = /^sea[ -]?doo$/i.test(v("make")) && /^spark$/i.test(v("model"));
  const extras = data.getAll("extra").join(", ") || "None";
  const price = spark ? "$9,400" : "Dealer review needed";
  const result = get("result");
  result.innerHTML =
    '<div class="price"><small></small><strong></strong><span></span></div><p></p><p></p>';
  result.querySelector("small").textContent = spark
    ? "SunLift SL2 · Demo price"
    : "No matching price";
  result.querySelector("strong").textContent = price;
  result.querySelector("span").textContent = [
    v("year"),
    v("make"),
    v("model"),
  ].join(" ");
  result.querySelector("p").textContent = spark
    ? "Reference only. Currency, tax treatment, delivery and installation are unconfirmed. The dealer must verify fit for your craft and site."
    : "Only the Sea-Doo Spark has a demo price. Sales will need to check your model and site.";
  result.lastChild.textContent =
    "Requested extras — " + extras + ". No add-on prices applied.";
  const id = "DEMO-" + Math.random().toString(36).slice(2, 8).toUpperCase();
  get("ref").textContent = id + " · Review required";
  get("summary").textContent = [
    v("customer") + " · " + v("phone") + " · " + v("email"),
    v("lake") + " · " + v("town") + " · " + v("month"),
    result.querySelector("span").textContent +
      " · Loaded lb — " +
      v("weight") +
      " · Length ft — " +
      v("length"),
    "Depth ft — " + v("depth") + " · Seasonal low ft — " + v("low"),
    v("bottom") + " · Waves — " + v("waves"),
    v("location") + " · " + v("support") + " · Access — " + v("access"),
    "Extras — " + extras,
    spark
      ? "SunLift SL2 · $9,400 example only. Verify configuration, currency, tax and all inclusions."
      : price,
  ].join("\n");
}
get("sales").onclick = () => {
  get("record").hidden = false;
  get("record").scrollIntoView({ block: "nearest" });
};
get("print").onclick = () => window.print();
show(0, true);
