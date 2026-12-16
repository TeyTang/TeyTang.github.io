const { contact, intro, about, skills, experience, projects, education, certifications } = window.PORTFOLIO_DATA;
const select = document.getElementById("certSelect");
const certViewer = document.getElementById("certViewer");
const certStatus = document.getElementById("certStatus");
const toggle = document.getElementById("menuToggle");
const nav = document.getElementById("sideMenu");

const icons = {
  diagonal: '<path d="M5 19 19 5M6 5h13v13"/>',
  down: '<path d="M12 3v18m-7-7 7 7 7-7"/>',
  pin: '<path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.8"/>',
  github: '<path fill="currentColor" stroke="none" d="M12 .7a11.6 11.6 0 0 0-3.67 22.6c.58.1.79-.25.79-.56v-2.16c-3.22.7-3.9-1.37-3.9-1.37-.53-1.34-1.29-1.7-1.29-1.7-1.05-.72.08-.71.08-.71 1.16.08 1.77 1.2 1.77 1.2 1.03 1.78 2.72 1.27 3.39.97.1-.75.4-1.26.73-1.55-2.57-.3-5.28-1.29-5.28-5.74 0-1.26.45-2.3 1.19-3.11-.12-.3-.52-1.48.11-3.07 0 0 .97-.31 3.19 1.19a11 11 0 0 1 5.8 0c2.22-1.5 3.19-1.19 3.19-1.19.63 1.59.23 2.77.11 3.07.74.81 1.19 1.85 1.19 3.11 0 4.46-2.71 5.44-5.3 5.73.42.36.79 1.07.79 2.15v3.18c0 .31.21.67.8.55A11.6 11.6 0 0 0 12 .7Z"/>',
  linkedin: '<path fill="currentColor" stroke="none" fill-rule="evenodd" d="M3 1.5h18A1.5 1.5 0 0 1 22.5 3v18a1.5 1.5 0 0 1-1.5 1.5H3A1.5 1.5 0 0 1 1.5 21V3A1.5 1.5 0 0 1 3 1.5ZM5 9h3v10H5zm1.5-5a1.8 1.8 0 1 0 0 3.6 1.8 1.8 0 1 0 0-3.6ZM10 9h3v1.4c.55-1 1.6-1.7 3-1.7 3 0 3.5 1.8 3.5 4.6V19h-3v-5.2c0-1.2-.1-2.4-1.6-2.4S13 12.5 13 13.8V19h-3Z"/>'
};

function icon(name) {
  return `<svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">${icons[name]}</svg>`;
}

function setMenu(open) {
  toggle.setAttribute("aria-expanded", String(open));
}

toggle.addEventListener("click", () => setMenu(toggle.getAttribute("aria-expanded") !== "true"));
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
    setMenu(false);
    toggle.focus();
  }
});
document.addEventListener("click", (event) => {
  if (!toggle.contains(event.target)) setMenu(false);
});
document.addEventListener("focusin", (event) => {
  if (!nav.contains(event.target) && event.target !== toggle) setMenu(false);
});
window.matchMedia("(min-width: 901px)").addEventListener("change", () => setMenu(false));

function renderSocialLinks() {
  const resume = contact.publicResumeUrl
    ? `<a class="resume-link" href="${contact.publicResumeUrl}" download>Download résumé <span class="visually-hidden">(PDF)</span>${icon("down")}</a>`
    : "";
  return `<a href="${contact.github}">${icon("github")} GitHub</a>
          <a href="${contact.linkedin}">${icon("linkedin")} LinkedIn</a>${resume}`;
}

function renderTagList(items) {
  return `<ul class="tag-list">${items.map(item => `<li>${item}</li>`).join("")}</ul>`;
}

function renderProject(project) {
  // Only explicitly public projects can expose screenshots or external links.
  const isPublic = project.visibility === "public";
  const media = isPublic && project.screenshot
    ? `<a class="preview" href="${project.screenshot}" target="_blank" rel="noopener">
         <img src="${project.screenshot}" alt="${project.alt}" loading="lazy">
         <span class="zoom">${icon("diagonal")}<span class="visually-hidden">Open screenshot in a new tab</span></span>
       </a>`
    : `<img class="preview" src="images/projects/${project.artwork}.svg" alt="" loading="lazy">`;
  const links = (isPublic ? project.links : []).map(link =>
    `<a href="${link.url}" aria-label="${project.title} ${link.label}">${link.label} ${icon("diagonal")}</a>`
  ).join("");
  return `<article class="project-card${isPublic ? " public-project" : ""}">
    ${media}
    <div class="project-body">
      <p class="status">${isPublic ? "Public" : "Private"} · ${project.status}</p>
      <h3>${project.title}</h3>
      <p>${project.description}</p>
      ${renderTagList(project.stack)}
      ${links ? `<div class="project-links">${links}</div>` : ""}
      <details>
        <summary>My contributions<span class="visually-hidden"> · ${project.title}</span></summary>
        ${project.features.map(feature => `<p>${feature}</p>`).join("")}
      </details>
    </div>
  </article>`;
}

function renderProjects() {
  const grid = document.querySelector(".project-grid");
  const filters = document.querySelector(".filters");
  grid.innerHTML = projects.map(renderProject).join("");
  const categories = ["All", ...new Set(projects.map(project => project.category))];
  for (const category of categories) {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = category;
    button.setAttribute("aria-pressed", String(category === "All"));
    button.addEventListener("click", () => {
      for (const filter of filters.children) filter.setAttribute("aria-pressed", String(filter === button));
      projects.forEach((project, index) => {
        grid.children[index].hidden = category !== "All" && category !== project.category;
      });
      const count = grid.querySelectorAll("article:not([hidden])").length;
      document.getElementById("projectCount").textContent = `${count} projects shown`;
    });
    filters.appendChild(button);
  }
}

function renderExperience() {
  document.querySelector(".timeline").innerHTML = experience.map(job => `
    <article>
      <p class="duration">${job.duration}</p>
      <div>
        <h3>${job.title}</h3>
        <p class="employer">${job.company} <span>${job.location}</span></p>
        <ul>${job.responsibilities.map(text => `<li>${text}</li>`).join("")}</ul>
      </div>
    </article>`).join("");
}

function renderSkills() {
  document.querySelector(".skill-grid").innerHTML = skills.map(group => `
    <div><h3>${group.title}</h3><p>${group.items.join(" · ")}</p></div>`).join("");
}

function renderEducation() {
  document.querySelector(".education-list").innerHTML = education.map(item => `
    <article>
      <p class="duration">${item.duration}</p>
      <div><h3>${item.degree}</h3><p>${item.school}${item.note ? ` · ${item.note}` : ""}</p></div>
    </article>`).join("");
}

function pdfLink(cert) {
  const link = document.createElement("a");
  link.href = cert.file.split("/").map(encodeURIComponent).join("/");
  link.target = "_blank";
  link.rel = "noopener";
  link.textContent = "Open PDF";
  link.setAttribute("aria-label", `Open PDF for ${cert.name} in a new tab`);
  link.insertAdjacentHTML("beforeend", icon("diagonal"));
  return link;
}

function loadCert(cert) {
  certViewer.replaceChildren();
  if (!cert) return;
  const link = pdfLink(cert);
  const heading = document.createElement("h3");
  heading.textContent = cert.name;
  const issuer = document.createElement("p");
  issuer.textContent = cert.issuer;
  const frame = document.createElement("iframe");
  frame.title = cert.name;
  frame.src = link.href;
  certViewer.append(heading, issuer, link, frame);
}

async function loadCertList() {
  document.getElementById("program").textContent = certifications.program;
  document.getElementById("programLink").href = certifications.programUrl;
  try {
    const response = await fetch("certs.json");
    if (!response.ok) throw new Error("Unable to retrieve credentials");
    const certs = await response.json();
    const byName = new Intl.Collator("en", {numeric: true, sensitivity: "base"});
    certs.sort((a, b) => byName.compare(a.name, b.name));
    const groups = new Map();
    for (const [category, label] of Object.entries(certifications.categories)) {
      const group = document.createElement("optgroup");
      group.label = label;
      groups.set(category, group);
      select.appendChild(group);
    }
    for (const cert of certs) {
      const group = groups.get(cert.category) || select;
      group.appendChild(new Option(cert.name, cert.id));
    }
    const highlights = ["sqlcert", "intro-csharp", "foundations-full-stack", "tcfafdc", "etsd", "aet"];
    for (const id of highlights) {
      const cert = certs.find(item => item.id === id);
      if (!cert) continue;
      const row = document.createElement("article");
      const title = document.createElement("h3");
      const issuer = document.createElement("p");
      title.textContent = cert.name;
      issuer.textContent = cert.issuer;
      row.append(title, issuer, pdfLink(cert));
      document.querySelector(".credential-list").appendChild(row);
    }
    select.disabled = false;
    certStatus.textContent = `${certs.length} records. Select one to preview its PDF.`;
    select.addEventListener("change", () => loadCert(certs.find(cert => cert.id === select.value)));
  } catch {
    certStatus.textContent = "Credentials could not load. Refresh the page to try again.";
  }
}

document.getElementById("intro").textContent = intro;
document.getElementById("about").textContent = about;
document.getElementById("location").textContent = contact.location;
document.querySelectorAll("[data-icon]").forEach(span => span.outerHTML = icon(span.dataset.icon));
document.querySelectorAll(".social-links").forEach(element => element.innerHTML = renderSocialLinks());
renderProjects();
renderExperience();
renderSkills();
renderEducation();
loadCertList();
