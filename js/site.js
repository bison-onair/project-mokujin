// ======================================================================
// SITE.JS - builds the header and footer that every page shares
// ======================================================================

(function () {
  // ====== PAGES IN THE MENU ======
  var links = [
    { href: "index.html", label: "What is a Mokujin" },
    { href: "roster.html", label: "Roster" },
    { href: "glossary.html", label: "Glossary" }
  ];

  // ====== WHICH PAGE ARE WE ON ======
  var here = location.pathname.split("/").pop() || "index.html";
  if (here === "character.html") here = "roster.html";

  // ====== HEADER ======
  var header = document.getElementById("site-header");
  if (header) {
    header.className = "site-header";
    var inner = document.createElement("div");
    inner.className = "container";

    var brand = document.createElement("a");
    brand.className = "brand";
    brand.href = "index.html";
    brand.textContent = "PROJECT MOKUJIN";
    inner.appendChild(brand);

    var nav = document.createElement("nav");
    nav.className = "site-nav";
    nav.setAttribute("aria-label", "Main");
    links.forEach(function (l) {
      var a = document.createElement("a");
      a.href = l.href;
      a.textContent = l.label;
      if (l.href === here) a.className = "current";
      nav.appendChild(a);
    });
    inner.appendChild(nav);
    header.appendChild(inner);
  }

  // ====== FOOTER ======
  var footer = document.getElementById("site-footer");
  if (footer) {
    footer.className = "site-footer";
    var f = document.createElement("div");
    f.className = "container";
    f.textContent = "Project Mokujin, made by BISON. Fan project, not affiliated with Bandai Namco.";
    footer.appendChild(f);
  }
})();
