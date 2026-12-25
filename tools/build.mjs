import { copyFile, mkdir, readFile, writeFile } from "node:fs/promises";

const original = await readFile("index.html", "utf8");
const designs = [
  { id: "original", title: "Original" },
  { id: "lakeside", title: "Lakeside" },
  { id: "planner", title: "Lift Planner" },
];

const planner = `<aside id="plan" aria-label="Current lift plan">
  <div class="plan-header">
    <small>BHSS</small>
    <h1>Estimate your boat lift</h1>
  </div>
  <div class="plan-cost">
    <span>Demo total · CAD before tax</span>
    <strong id="planTotal"></strong>
  </div>
  <div id="planItems"></div>
  <dl id="planDetails"></dl>
</aside>`;

for (const { id, title } of designs) {
  const target = "dist/" + id;
  await mkdir(target, { recursive: true });
  const assets = ["catalog.js", "script.js", "style.css", "sunstream.svg"];
  let page = original;
  if (id !== "original") {
    page = page
      .replace("<body>", `<body class="${id}">`)
      .replace("</head>", `<link rel="stylesheet" href="${id}.css"></head>`)
      .replace("Estimate my lift</title>", title + "</title>")
      .replace(
        /<nav>[\s\S]*?<\/nav>/,
        '<span class="demo-label">BHSS · Estimate demo</span>',
      );
    assets.push(id + ".css");
  }
  if (id === "lakeside") {
    page = page.replace(
      /<svg[\s\S]*?<\/svg>/,
      '<img class="lake-photo" src="lakeside.jpg" alt="A runabout tied to a dock on a forested lake">',
    );
    assets.push("lakeside.jpg");
  }
  if (id === "planner") {
    page = page.replace(/<aside>[\s\S]*?<\/aside>/, planner);
  }
  await writeFile(target + "/index.html", page);
  for (const asset of assets) await copyFile(asset, target + "/" + asset);
  if (id !== "original") {
    const logo = await readFile("sunstream.svg", "utf8");
    await writeFile(target + "/sunstream.svg", logo.trimEnd() + "\n");
  }
}

await copyFile("comparison.html", "dist/index.html");
await copyFile("comparison.js", "dist/comparison.js");
await copyFile("comparison.css", "dist/comparison.css");

// The published comparison embeds the three independently hosted sites.
const comparison = await readFile("comparison.html", "utf8");
const published = comparison
  .replaceAll("original/index.html", "../")
  .replaceAll(
    "lakeside/index.html",
    "https://mujtosma.github.io/Sunstream-Lakeside/",
  )
  .replaceAll(
    "planner/index.html",
    "https://mujtosma.github.io/Sunstream-Lift-Planner/",
  )
  .replaceAll('="comparison.', '="../comparison.');
await mkdir("compare", { recursive: true });
await writeFile("compare/index.html", published);
