// DME Nurse: small enhancements. The site works without this file.
(function () {
  // Mobile menu
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("site-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.textContent = open ? "Close" : "Menu";
    });
    nav.addEventListener("click", function (e) {
      if (e.target.tagName === "A" && nav.classList.contains("open")) toggle.click();
    });
  }

  // Footer year
  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });

  // Forms that compose an email (no server needed).
  // On submit: build a plain-text email from the fields, open the visitor's
  // email app, and show the same text with a copy button as a fallback.
  document.querySelectorAll("form[data-compose]").forEach(function (form) {
    var to = form.getAttribute("data-to");
    var result = form.querySelector(".compose-result");
    var pre = result && result.querySelector("pre");
    var copyBtn = result && result.querySelector("[data-copy]");

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!form.reportValidity()) return;

      var lines = [];
      var currentGroup = null;
      form.querySelectorAll("input, select, textarea").forEach(function (field) {
        if (!field.name || field.type === "submit") return;
        var group = field.closest("fieldset");
        var legend = group && group.querySelector("legend");
        if (legend && group !== currentGroup) {
          currentGroup = group;
          lines.push("", "== " + legend.textContent.trim().toUpperCase() + " ==");
        }
        var value = (field.value || "").trim();
        if (!value) value = "-";
        var label = form.querySelector('label[for="' + field.id + '"]');
        var name = label ? label.childNodes[0].textContent.trim() : field.name;
        lines.push(name + ": " + value);
      });

      var subjectParts = (form.getAttribute("data-subject-fields") || "").split(",")
        .map(function (n) { var f = form.elements[n.trim()]; return f && f.value.trim(); })
        .filter(Boolean);
      var subject = form.getAttribute("data-subject") + (subjectParts.length ? ": " + subjectParts.join(" / ") : "");
      var body = lines.join("\n").replace(/^\n/, "") + "\n\n" + (form.getAttribute("data-footer") || "");

      if (pre) {
        pre.textContent = "To: " + to + "\nSubject: " + subject + "\n\n" + body;
        result.classList.add("show");
      }
      window.location.href = "mailto:" + to +
        "?subject=" + encodeURIComponent(subject) +
        "&body=" + encodeURIComponent(body);
    });

    if (copyBtn && pre) {
      copyBtn.addEventListener("click", function () {
        var text = pre.textContent;
        var done = function () { copyBtn.textContent = "Copied"; setTimeout(function () { copyBtn.textContent = "Copy text"; }, 2000); };
        if (navigator.clipboard) {
          navigator.clipboard.writeText(text).then(done, function () {});
        } else {
          var r = document.createRange(); r.selectNodeContents(pre);
          var s = window.getSelection(); s.removeAllRanges(); s.addRange(r);
          document.execCommand("copy"); done();
        }
      });
    }
  });
})();
