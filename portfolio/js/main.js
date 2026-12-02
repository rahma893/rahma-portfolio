function chipList(items) {
  return '<ul class="chips">' + items.map(function (item) {
    return '<li class="chip">' + escapeHtml(item) + "</li>";
  }).join("") + "</ul>";
}

function renderProfileSections() {
  var education = PORTFOLIO.education;
  document.getElementById("education-root").innerHTML =
    '<article class="edu-card reveal">' +
      '<div class="timeline-col">' +
        '<span class="icon-bubble">' + icon("graduation") + "</span>" +
        '<p class="meta-label">University</p>' +
        '<p class="timeline-main">' + escapeHtml(education.institution) + "</p>" +
      "</div>" +
      '<dl class="facts">' +
        '<div><dt>Degree</dt><dd>' + escapeHtml(education.degree) + "</dd></div>" +
        '<div><dt>Academic Year</dt><dd>' + escapeHtml(education.status) + "</dd></div>" +
        '<div><dt>Grade</dt><dd>' + escapeHtml(education.grade) + "</dd></div>" +
      "</dl>" +
    "</article>";

  var experience = PORTFOLIO.experience;
  document.getElementById("experience-root").innerHTML =
    '<article class="exp-card reveal">' +
      '<div class="timeline-col">' +
        '<span class="icon-bubble">' + icon("layers") + "</span>" +
        '<p class="meta-label">' + escapeHtml(experience.kind) + "</p>" +
        '<p class="timeline-main">' + escapeHtml(experience.duration) + "</p>" +
      "</div>" +
      '<div class="exp-body">' +
        "<h3>" + escapeHtml(experience.program) + "</h3>" +
        '<p class="muted">' + escapeHtml(experience.organization) + "</p>" +
        (experience.summary ? '<p class="exp-summary">' + escapeHtml(experience.summary) + "</p>" : "") +
        '<div class="stack-meta stack-meta--spaced">' +
          '<span class="badge">' + escapeHtml(experience.status) + "</span>" +
          '<span class="badge badge--neutral">Training Program (Not Employment)</span>' +
        "</div>" +
      "</div>" +
    "</article>";

  // Redesigned Skills Section: organized icon tiles with ZERO bars or fake percentages
  document.getElementById("skills-root").innerHTML = PORTFOLIO.skills.map(function (group, groupIdx) {
    var items = group.items.map(function (item, itemIdx) {
      return (
        '<li class="tech-tile">' +
          '<span class="tech-tile__icon" style="--icon-i:' + ((groupIdx * 4 + itemIdx) % 8) + '">' + techIcon(item) + "</span>" +
          '<span class="tech-tile__name">' + escapeHtml(item) + "</span>" +
        "</li>"
      );
    }).join("");

    return (
      '<article class="skill-card reveal" style="--stagger:' + groupIdx + '">' +
        '<div class="card-kicker">' +
          '<span class="icon-bubble">' + icon(group.icon) + "</span>" +
          "<div>" +
            "<h3>" + escapeHtml(group.title) + "</h3>" +
            (group.subtitle ? '<p class="card-kicker__sub">' + escapeHtml(group.subtitle) + "</p>" : "") +
          "</div>" +
        "</div>" +
        '<ul class="tech-grid">' + items + "</ul>" +
      "</article>"
    );
  }).join("");

  // Certificates Section: real DataCamp credentials, no fake images or fabricated URLs
  document.getElementById("certificates-root").innerHTML = PORTFOLIO.certificates.map(function (certificate, idx) {
    var actionBtn = certificate.url
      ? '<a class="btn btn--secondary btn--small" href="' + escapeHtml(certificate.url) + '" target="_blank" rel="noopener noreferrer">' + icon("external") + 'View Certificate<span class="sr-only"> (opens in a new tab)</span></a>'
      : '<button class="btn btn--secondary btn--small" type="button" data-certificate="' + escapeHtml(certificate.id) + '">Credential Details</button>';

    return (
      '<article class="cert-card reveal" style="--stagger:' + idx + '">' +
        '<div class="cert-banner">' +
          '<span class="cert-issuer-brand">' + icon("datacamp") + "<span>" + escapeHtml(certificate.issuer) + "</span></span>" +
          (certificate.category ? '<span class="cert-cat">' + escapeHtml(certificate.category) + "</span>" : "") +
        "</div>" +
        "<h3>" + escapeHtml(certificate.title) + "</h3>" +
        '<p class="issuer">Issued by ' + escapeHtml(certificate.issuer) + "</p>" +
        '<div class="card-actions">' + actionBtn + "</div>" +
      "</article>"
    );
  }).join("");

  // Services Section
  document.getElementById("services-root").innerHTML = PORTFOLIO.services.map(function (service, idx) {
    return (
      '<article class="service-card reveal" style="--stagger:' + idx + '">' +
        '<span class="icon-bubble">' + icon(service.icon) + "</span>" +
        "<h3>" + escapeHtml(service.title) + "</h3>" +
        "<p>" + escapeHtml(service.description) + "</p>" +
        chipList(service.technologies) +
        '<a class="btn btn--primary btn--small btn--sheen" href="#contact" data-subject="' + escapeHtml(service.subject) + '"><span>Contact Me</span>' + icon("arrowRight") + "</a>" +
      "</article>"
    );
  }).join("");

  var person = PORTFOLIO.person;
  document.getElementById("hero-github").href = person.github;
  document.getElementById("hero-linkedin").href = person.linkedin;
  document.getElementById("footer-tagline").textContent = person.tagline;
  document.getElementById("year").textContent = String(new Date().getFullYear());

  document.getElementById("contact-list").innerHTML =
    '<li class="contact-item">' +
      '<a class="contact-item__link" href="mailto:' + escapeHtml(person.email) + '">' +
        '<span class="contact-item__icon">' + icon("mail") + "</span>" +
        '<span class="contact-item__text"><span class="meta-label">Email</span><strong>' + escapeHtml(person.email) + "</strong></span>" +
      "</a>" +
      '<button class="copy-btn" type="button" data-copy-email aria-label="Copy email address" title="Copy email">' + icon("copy") + "</button>" +
    "</li>" +
    '<li class="contact-item">' +
      '<a class="contact-item__link" href="' + escapeHtml(person.linkedin) + '" target="_blank" rel="noopener noreferrer">' +
        '<span class="contact-item__icon">' + icon("linkedin") + "</span>" +
        '<span class="contact-item__text"><span class="meta-label">LinkedIn</span><strong>linkedin.com/in/rahma-abdelalim</strong><span class="sr-only"> (opens in a new tab)</span></span>' +
      "</a>" +
    "</li>" +
    '<li class="contact-item">' +
      '<a class="contact-item__link" href="' + escapeHtml(person.github) + '" target="_blank" rel="noopener noreferrer">' +
        '<span class="contact-item__icon">' + icon("github") + "</span>" +
        '<span class="contact-item__text"><span class="meta-label">GitHub</span><strong>github.com/rahma893</strong><span class="sr-only"> (opens in a new tab)</span></span>' +
      "</a>" +
    "</li>";

  document.getElementById("footer-links").innerHTML = PORTFOLIO.nav.map(function (item) {
    return '<li><a href="#' + item.id + '">' + escapeHtml(item.label) + "</a></li>";
  }).join("");

  document.getElementById("footer-social").innerHTML =
    '<a href="' + escapeHtml(person.github) + '" target="_blank" rel="noopener noreferrer">' + icon("github") + 'GitHub<span class="sr-only"> (opens in a new tab)</span></a>' +
    '<a href="' + escapeHtml(person.linkedin) + '" target="_blank" rel="noopener noreferrer">' + icon("linkedin") + 'LinkedIn<span class="sr-only"> (opens in a new tab)</span></a>' +
    '<a href="mailto:' + escapeHtml(person.email) + '">' + icon("mail") + escapeHtml(person.email) + "</a>";
}

function certificateModal(certificate) {
  var image = certificate.image
    ? '<img src="' + escapeHtml(certificate.image) + '" alt="Preview of the ' + escapeHtml(certificate.title) + ' certificate" loading="lazy">'
    : "";
  var extras = "";
  if (certificate.date) extras += "<p>Date: " + escapeHtml(certificate.date) + "</p>";
  if (certificate.credentialId) extras += "<p>Credential ID: " + escapeHtml(certificate.credentialId) + "</p>";
  var verify = certificate.url
    ? '<a class="btn btn--primary btn--small" href="' + escapeHtml(certificate.url) + '" target="_blank" rel="noopener noreferrer">' + icon("external") + 'View Certificate<span class="sr-only"> (opens in a new tab)</span></a>'
    : "<p>A certificate image and external verification URL have not been attached to this portfolio repository yet.</p>";
  return (
    '<p class="modal-kicker">DataCamp Credential</p>' +
    '<h2 id="modal-title">' + escapeHtml(certificate.title) + "</h2>" +
    '<div class="cert-preview">' +
      image +
      '<span class="meta-label">Issuer · ' + escapeHtml(certificate.issuer) + "</span>" +
      "<strong>" + escapeHtml(certificate.title) + "</strong>" +
      extras +
      verify +
    "</div>"
  );
}

function initCertificates() {
  document.getElementById("certificates-root").addEventListener("click", function (event) {
    var button = event.target.closest("[data-certificate]");
    if (!button) return;
    var certificate = PORTFOLIO.certificates.filter(function (item) {
      return item.id === button.getAttribute("data-certificate");
    })[0];
    if (certificate) openModal(certificateModal(certificate));
  });
}

function initCvLinks() {
  var notice = document.getElementById("cv-notice");
  if (!notice) return;
  Array.prototype.forEach.call(document.querySelectorAll(".js-cv"), function (link) {
    link.addEventListener("click", function () {
      notice.textContent = "Downloading Rahma AbdElalim's CV (PDF)…";
      notice.hidden = false;
      window.setTimeout(function () { notice.hidden = true; }, 3200);
    });
  });
}

function renderFeedbackIfReal() {
  var items = (PORTFOLIO.feedback && PORTFOLIO.feedback.items ? PORTFOLIO.feedback.items : []).filter(function (item) {
    return item && String(item.quote || "").trim() && String(item.name || "").trim();
  });
  var existing = document.getElementById("feedback");
  if (!items.length) {
    if (existing) existing.remove();
    return;
  }
  if (existing) return;
  var section = document.createElement("section");
  section.id = "feedback";
  section.className = "section";
  section.innerHTML = '<div class="container"><header class="section-heading reveal"><p class="eyebrow">Feedback</p><h2>Feedback</h2></header><div class="cert-grid">' +
    items.map(function (item) {
      return '<article class="fact-card reveal"><p>“' + escapeHtml(item.quote) + '”</p><p class="muted">' + escapeHtml(item.name) + (item.role ? " · " + escapeHtml(item.role) : "") + "</p></article>";
    }).join("") + "</div></div>";
  var services = document.getElementById("services");
  services.parentNode.insertBefore(section, services);
}

document.addEventListener("DOMContentLoaded", function () {
  renderProfileSections();
  renderFeedbackIfReal();
  initProjects();
  initCertificates();
  initRoadmap();
  initNavigation();
  initContact();
  initModals();
  initAnimations();
  initCvLinks();
});
