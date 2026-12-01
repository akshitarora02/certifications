const microsoftShare = id => `https://learn.microsoft.com/api/credentials/share/en-us/akshit-4731/${id}?sharingId=EB8F7503ECE9566F`;

const credentials = [
  { provider: "GitHub", code: "GH-100", title: "GitHub Administration", earned: "2026-11-11", expires: "2028-11-11", image: "images/gh/gh-100.png", verify: microsoftShare("9671A1CC6B21CC35") },
  { provider: "GitHub", code: "GH-500", title: "GitHub Advanced Security", earned: "2026-10-20", expires: "2028-10-20", image: "images/gh/gh-500.png", verify: "https://learn.microsoft.com/en-us/users/akshit-4731/credentials/certification/github-advanced-security?wt.mc_id=certnurture_eml14_email_wwl&tab=credentials-tab" },
  { provider: "GitHub", code: "GH-300", title: "GitHub Copilot", earned: "2026-10-05", expires: "2028-10-05", image: "images/gh/gh-300.png", verify: microsoftShare("1F128F983D04578C") },
  { provider: "GitHub", code: "GH-900", title: "GitHub Foundations", earned: "2026-06-05", expires: "2028-06-05", image: "images/gh/gh-900.png", verify: microsoftShare("B0892E3B0CB07050") },
  { provider: "Microsoft", code: "AB-100", title: "Agentic AI Business Solutions Architect Expert", earned: "2026-11-20", expires: "2027-11-20", image: "images/ms/ab-100.png", verify: microsoftShare("F7E18F22D8090414") },
  { provider: "Microsoft", code: "AI-103", title: "Azure AI Apps and Agents Developer Associate", earned: "2026-11-07", expires: "2027-11-07", image: "images/ms/ai-103.png", verify: microsoftShare("4CD11605D2113619") },
  { provider: "Microsoft", code: "PL-300", title: "Power BI Data Analyst Associate", earned: "2026-05-09", expires: "2028-05-09", image: "images/ms/pl-300.png", verify: microsoftShare("FAD9F9DD547F4490") },
  { provider: "Microsoft", code: "AI-900", title: "Azure AI Fundamentals", earned: "2026-01-02", expires: null, image: "images/ms/ai-900.png", verify: microsoftShare("A53F8ABE97BD01F3") },
  { provider: "Microsoft", code: "DP-900", title: "Azure Data Fundamentals", earned: "2025-11-29", image: null, verify: "https://learn.microsoft.com/api/credentials/share/en-us/AroraAkshit-5841/7499CBE3F57A8744?sharingId=12CCFC729F83D8D8" },
  { provider: "Microsoft", code: "AZ-900", title: "Azure Fundamentals", earned: "2025-11-29", image: "images/ms/az-900.png" },
  { provider: "Microsoft", code: "MS-900", title: "Microsoft 365 Fundamentals", earned: "2025-11-13", image: "images/ms/ms-900.png" },
  { provider: "AWS", code: "CLF", title: "AWS Certified Cloud Practitioner", earned: "2026-02-15", expires: "2029-02-15", image: "images/aws/cloud-practitioner.png", badge: true, examNotice: "images/aws/exam-results-redacted.png", verify: "https://www.credly.com/badges/6f910d89-421a-4e71-89c5-a09a0761508f/public_url" }
];

const providers = [
  { name: "GitHub", icon: "GH", description: "Building better, together." },
  { name: "Microsoft", icon: "MS", description: "Cloud, data, and a little AI magic." },
  { name: "AWS", icon: "AWS", description: "A foundation in the cloud." }
];
const groups = document.querySelector("#groups");
const results = document.querySelector("#results");
const search = document.querySelector("#search");
const dialog = document.querySelector("#preview");
const previewImage = document.querySelector("#preview-image");
const previewTitle = document.querySelector("#preview-title");
let filter = "all";

const formatDate = date => new Intl.DateTimeFormat("en", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" }).format(new Date(`${date}T00:00:00Z`));
document.querySelector("#total-count").textContent = credentials.length;
document.querySelector("#count-all").textContent = credentials.length;
for (const provider of providers) {
  document.querySelector(`#count-${provider.name.toLowerCase()}`).textContent = credentials.filter(item => item.provider === provider.name).length;
}

function openPreview(item, image, description) {
  previewTitle.textContent = item.title;
  previewImage.src = image;
  previewImage.alt = `${item.title} ${description}`;
  dialog.showModal();
}

function createCard(item) {
  const article = document.createElement("article");
  article.className = "card";

  const visual = document.createElement(item.image ? "button" : "div");
  visual.className = `card-visual${item.image ? " has-image" : ""}${item.badge ? " badge-image" : ""}`;
  if (item.image) {
    visual.type = "button";
    visual.setAttribute("aria-label", `View ${item.title} ${item.badge ? "badge" : "certificate"}`);
    const img = document.createElement("img");
    img.src = item.image;
    img.alt = "";
    img.loading = "lazy";
    const label = document.createElement("span");
    label.className = "preview-label";
    label.textContent = item.badge ? "View badge ↗" : "View certificate ↗";
    visual.append(img, label);
    visual.addEventListener("click", () => openPreview(item, item.image, item.badge ? "badge" : "certificate"));
  } else {
    visual.innerHTML = '<span class="placeholder" aria-hidden="true">✳</span>';
    visual.setAttribute("aria-label", "Certificate image not available");
  }

  const body = document.createElement("div");
  body.className = "card-body";
  const expiration = item.expires ? `Expires ${formatDate(item.expires)}` : item.expires === null ? "Does not expire" : "";
  body.innerHTML = `<div class="card-top"><span class="tag">${item.provider}</span><span class="code">${item.code}</span></div>
    <h4 class="card-title">${item.title}</h4>
    <p class="dates">Earned ${formatDate(item.earned)}${expiration ? `<br>${expiration}` : ""}</p>
    <div class="card-bottom"><span class="no-link">${item.image ? (item.badge ? "Digital badge" : "Certificate") : "Image coming soon"}</span></div>`;
  const bottom = body.querySelector(".card-bottom");
  if (item.examNotice) {
    const noticeButton = document.createElement("button");
    noticeButton.type = "button";
    noticeButton.className = "notice-button";
    noticeButton.textContent = "View exam result ↗";
    noticeButton.setAttribute("aria-label", `View ${item.title} redacted exam result`);
    noticeButton.addEventListener("click", () => openPreview(item, item.examNotice, "redacted exam result notice"));
    body.insertBefore(noticeButton, bottom);
  }
  if (item.verify) {
    const link = document.createElement("a");
    link.className = "verify";
    link.href = item.verify;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.innerHTML = 'Verify <span aria-hidden="true">↗</span>';
    link.setAttribute("aria-label", `Verify ${item.title} (opens in a new tab)`);
    bottom.append(link);
  }
  article.append(visual, body);
  return article;
}

function render() {
  const query = search.value.trim().toLowerCase();
  const visible = credentials.filter(item => (filter === "all" || item.provider === filter) && `${item.title} ${item.provider} ${item.code}`.toLowerCase().includes(query));
  results.textContent = `Showing ${visible.length} of ${credentials.length} credentials`;
  document.querySelector("#empty").hidden = visible.length !== 0;
  groups.replaceChildren();
  for (const provider of providers) {
    const items = visible.filter(item => item.provider === provider.name);
    if (!items.length) continue;
    const section = document.createElement("section");
    section.className = "group";
    section.setAttribute("aria-label", `${provider.name} certifications`);
    section.innerHTML = `<div class="group-header"><span class="provider-icon" aria-hidden="true">${provider.icon}</span><div><h3>${provider.name}</h3><p>${provider.description}</p></div><span class="group-count">${items.length} ${items.length === 1 ? "credential" : "credentials"}</span></div>`;
    const grid = document.createElement("div");
    grid.className = "grid";
    items.forEach(item => grid.append(createCard(item)));
    section.append(grid);
    groups.append(section);
  }
}

document.querySelectorAll(".filter").forEach(button => button.addEventListener("click", () => {
  filter = button.dataset.filter;
  document.querySelectorAll(".filter").forEach(option => {
    const active = option === button;
    option.classList.toggle("active", active);
    option.setAttribute("aria-pressed", String(active));
  });
  render();
}));
search.addEventListener("input", render);
document.querySelector("#close-preview").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", event => { if (event.target === dialog) dialog.close(); });
render();
