// ======================================================================
// SITE.JS - builds the header and footer that every page shares
// Also builds the Style button (look and brightness picker).
// ======================================================================

(function () {
  // ====== PAGES IN THE MENU ======
  var links = [
    { href: "index.html", label: "What is a Mokujin" },
    { href: "roster.html", label: "Roster" },
    { href: "glossary.html", label: "Glossary" },
    { href: "about.html", label: "Who is Bison?" }
  ];

  // ====== WHICH PAGE ARE WE ON ======
  var here = location.pathname.split("/").pop() || "index.html";
  if (here === "character.html") here = "roster.html";

  // ====== SMALL HELPER: MAKE AN ELEMENT ======
  function el(tag, className, text) {
    var e = document.createElement(tag);
    if (className) e.className = className;
    if (text) e.textContent = text;
    return e;
  }

  // ====== HEADER ======
  var header = document.getElementById("site-header");
  if (header) {
    header.className = "site-header";
    var inner = el("div", "container");

    // ---- brand (the little wooden dummy only shows in the Dojo look) ----
    var brand = el("a", "brand");
    brand.href = "index.html";
    brand.innerHTML =
      '<svg class="brand-mark" viewBox="0 0 24 28" width="18" height="21" aria-hidden="true">' +
      '<rect x="9" y="2" width="6" height="19" rx="2"/><rect x="2" y="7" width="20" height="3.4" rx="1.7"/>' +
      '<rect x="9" y="20" width="2.4" height="6" rx="1"/><rect x="12.6" y="20" width="2.4" height="6" rx="1"/></svg>';
    brand.appendChild(document.createTextNode("PROJECT MOKUJIN"));
    inner.appendChild(brand);

    // ---- menu links ----
    var nav = el("nav", "site-nav");
    nav.setAttribute("aria-label", "Main");
    links.forEach(function (l) {
      var a = el("a", l.href === here ? "current" : "", l.label);
      a.href = l.href;
      nav.appendChild(a);
    });

    // ---- style button and its panel ----
    var wrap = el("div", "style-wrap");
    var btn = el("button", "style-btn", "Style");
    btn.type = "button";
    btn.setAttribute("aria-expanded", "false");
    btn.setAttribute("aria-controls", "style-panel");
    var panel = el("div", "style-panel");
    panel.id = "style-panel";
    panel.hidden = true;

    function group(title, key, options) {
      var g = el("div", "style-group");
      g.appendChild(el("span", "style-title", title));
      var row = el("div", "style-options");
      options.forEach(function (o) {
        var b = el("button", "style-opt", o[1]);
        b.type = "button";
        b.setAttribute("data-key", key);
        b.setAttribute("data-value", o[0]);
        b.addEventListener("click", function () {
          if (window.MokujinTheme) window.MokujinTheme.set(key, o[0]);
          refresh();
        });
        row.appendChild(b);
      });
      g.appendChild(row);
      return g;
    }
    panel.appendChild(group("Look", "mood", [["clean", "Clean"], ["dojo", "Dojo wood"]]));
    panel.appendChild(group("Brightness", "mode", [["system", "Match my device"], ["light", "Light"], ["dark", "Dark"]]));
    panel.appendChild(el("p", "style-note", "Saved on this device only."));

    function refresh() {
      var s = window.MokujinTheme ? window.MokujinTheme.get() : { mood: "clean", mode: "system" };
      [].forEach.call(panel.querySelectorAll(".style-opt"), function (b) {
        b.setAttribute("aria-pressed", String(s[b.getAttribute("data-key")] === b.getAttribute("data-value")));
      });
    }
    function close() { panel.hidden = true; btn.setAttribute("aria-expanded", "false"); }
    btn.addEventListener("click", function () {
      var open = panel.hidden;
      panel.hidden = !open;
      btn.setAttribute("aria-expanded", String(open));
      if (open) refresh();
    });
    document.addEventListener("click", function (e) { if (!wrap.contains(e.target)) close(); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !panel.hidden) { close(); btn.focus(); } });
    refresh();

    wrap.appendChild(btn);
    wrap.appendChild(panel);
    nav.appendChild(wrap);
    inner.appendChild(nav);
    header.appendChild(inner);
  }

  // ====== FOOTER ======
  var footer = document.getElementById("site-footer");
  if (footer) {
    footer.className = "site-footer";
    var f = el("div", "container");
    f.textContent = "Project Mokujin, made by BISON. Fan project, not affiliated with Bandai Namco.";
    footer.appendChild(f);
  }
})();
