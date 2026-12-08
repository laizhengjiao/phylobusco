/* PhyloBusco - small site script: mobile navigation + copy buttons */

(function () {
  "use strict";

  document.addEventListener("DOMContentLoaded", function () {
    /* ---- mobile navigation ---- */
    var toggle = document.querySelector(".nav-toggle");
    var nav = document.getElementById("site-nav");

    if (toggle && nav) {
      toggle.addEventListener("click", function () {
        var open = nav.classList.toggle("open");
        toggle.setAttribute("aria-expanded", open ? "true" : "false");
      });
      nav.addEventListener("click", function (e) {
        if (e.target.tagName === "A") {
          nav.classList.remove("open");
          toggle.setAttribute("aria-expanded", "false");
        }
      });
    }

    /* ---- copy-to-clipboard for every code block ---- */
    Array.prototype.forEach.call(document.querySelectorAll("pre"), function (pre) {
      var btn = document.createElement("button");
      btn.className = "copy-btn";
      btn.type = "button";
      btn.textContent = "Copy";

      btn.addEventListener("click", function () {
        var text = pre.innerText.replace(/^Copy\s*\n?/, "");
        var done = function () {
          btn.textContent = "Copied";
          setTimeout(function () { btn.textContent = "Copy"; }, 1600);
        };

        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(done, function () {
            btn.textContent = "Press Ctrl+C";
          });
        } else {
          var area = document.createElement("textarea");
          area.value = text;
          document.body.appendChild(area);
          area.select();
          try { document.execCommand("copy"); done(); } catch (err) { /* ignore */ }
          document.body.removeChild(area);
        }
      });

      pre.appendChild(btn);
    });
  });
})();
