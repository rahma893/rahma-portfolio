var lastFocus = null;

function openModal(html) {
  var modal = document.getElementById("modal");
  var dialog = modal.querySelector(".modal__dialog");
  var body = document.getElementById("modal-body");
  lastFocus = document.activeElement;
  body.innerHTML = html;
  modal.hidden = false;
  modal.setAttribute("aria-hidden", "false");
  modal.classList.add("is-open");
  document.body.classList.add("modal-open");
  var closeButton = dialog.querySelector(".modal__close");
  if (closeButton) closeButton.focus();
  else dialog.focus();
}

function closeModal() {
  var modal = document.getElementById("modal");
  if (!modal || modal.hidden) return;
  modal.classList.remove("is-open");
  modal.hidden = true;
  modal.setAttribute("aria-hidden", "true");
  document.getElementById("modal-body").innerHTML = "";
  document.body.classList.remove("modal-open");
  if (lastFocus && typeof lastFocus.focus === "function") {
    lastFocus.focus();
  }
}

function initModals() {
  var modal = document.getElementById("modal");
  var dialog = modal.querySelector(".modal__dialog");

  modal.addEventListener("click", function (event) {
    if (event.target.closest("[data-close]")) closeModal();
  });

  document.addEventListener("keydown", function (event) {
    if (modal.hidden) return;
    if (event.key === "Escape") {
      event.preventDefault();
      closeModal();
      return;
    }
    if (event.key !== "Tab") return;
    var focusable = Array.prototype.slice.call(dialog.querySelectorAll("a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex='-1'])")).filter(function (el) {
      return el.offsetWidth || el.offsetHeight || el.getClientRects().length;
    });
    if (!focusable.length) {
      event.preventDefault();
      dialog.focus();
      return;
    }
    var first = focusable[0];
    var last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  });
}

function externalLink(href, label) {
  return '<a class="btn btn--secondary btn--small" href="' + escapeHtml(href) + '" target="_blank" rel="noopener noreferrer">' + icon("github") + escapeHtml(label) + '<span class="sr-only"> (opens in a new tab)</span></a>';
}
