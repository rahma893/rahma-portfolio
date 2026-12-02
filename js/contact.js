function initContact() {
  var form = document.getElementById("contact-form");
  var submit = document.getElementById("contact-submit");
  var status = document.getElementById("contact-status");
  var fields = ["name", "email", "subject", "message"];

  function setError(id, message) {
    var input = document.getElementById(id);
    var error = document.getElementById(id + "-error");
    error.textContent = message;
    input.setAttribute("aria-invalid", message ? "true" : "false");
  }

  function validate() {
    var firstInvalid = null;
    var name = document.getElementById("name").value.trim();
    var email = document.getElementById("email").value.trim();
    var subject = document.getElementById("subject").value.trim();
    var message = document.getElementById("message").value.trim();
    var emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    setError("name", name ? "" : "Name is required.");
    setError("email", !email ? "Email is required." : emailOk ? "" : "Enter a valid email address.");
    setError("subject", subject ? "" : "Subject is required.");
    setError("message", message ? "" : "Message is required.");

    fields.forEach(function (id) {
      var input = document.getElementById(id);
      if (!firstInvalid && input.getAttribute("aria-invalid") === "true") firstInvalid = input;
    });
    if (firstInvalid) {
      firstInvalid.focus();
      status.textContent = "";
      return null;
    }
    return { name: name, email: email, subject: subject, message: message };
  }

  // Clear field errors smoothly on input
  fields.forEach(function (id) {
    var input = document.getElementById(id);
    if (!input) return;
    input.addEventListener("input", function () {
      if (input.getAttribute("aria-invalid") === "true") {
        setError(id, "");
      }
    });
  });

  // Pre-fill subject when clicking a Service CTA
  document.addEventListener("click", function (event) {
    var link = event.target.closest("[data-subject]");
    if (!link) return;
    var subject = document.getElementById("subject");
    if (subject) {
      subject.value = link.getAttribute("data-subject");
      subject.classList.remove("is-highlighted");
      void subject.offsetWidth;
      subject.classList.add("is-highlighted");
    }
  });

  // Copy email button feedback
  document.addEventListener("click", function (event) {
    var copyBtn = event.target.closest("[data-copy-email]");
    if (!copyBtn) return;
    var email = PORTFOLIO.person.email;
    var showCopied = function () {
      var original = copyBtn.innerHTML;
      copyBtn.innerHTML = icon("check");
      copyBtn.setAttribute("aria-label", "Email copied");
      var notice = document.getElementById("cv-notice");
      if (notice) {
        notice.textContent = "Email address copied: " + email;
        notice.hidden = false;
        window.setTimeout(function () { notice.hidden = true; }, 2800);
      }
      window.setTimeout(function () {
        copyBtn.innerHTML = original;
        copyBtn.setAttribute("aria-label", "Copy email address");
      }, 2000);
    };

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(email).then(showCopied).catch(function () {});
    } else {
      var helper = document.createElement("textarea");
      helper.value = email;
      helper.style.position = "fixed";
      helper.style.opacity = "0";
      document.body.appendChild(helper);
      helper.select();
      try { document.execCommand("copy"); showCopied(); } catch (err) {}
      helper.remove();
    }
  });

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    var values = validate();
    if (!values) return;
    var body = "Name: " + values.name + "\nEmail: " + values.email + "\n\n" + values.message;
    var href = "mailto:" + PORTFOLIO.person.email + "?subject=" + encodeURIComponent(values.subject) + "&body=" + encodeURIComponent(body);
    submit.disabled = true;
    submit.querySelector("span").textContent = "Opening email app…";
    status.textContent = "";
    window.setTimeout(function () {
      window.location.href = href;
      submit.disabled = false;
      submit.querySelector("span").textContent = "Open Email Draft";
      status.textContent = "Your email application was prompted with a draft to " + PORTFOLIO.person.email + ". Send it from your email client—this static site does not store or deliver messages.";
    }, 320);
  });
}
