// ======================================================================
// GLOSSARY.JS - fills the table on glossary.html from data/glossary.js
// If the glossary is empty, shows a "coming soon" message instead.
// ======================================================================

(function () {
  var body = document.getElementById("glossary-body");
  var empty = document.getElementById("glossary-empty");
  var tableWrap = document.getElementById("glossary-table");
  var terms = window.MOKUJIN_GLOSSARY || [];

  // ====== NOTHING TO SHOW YET ======
  if (!terms.length) {
    if (tableWrap) tableWrap.hidden = true;
    if (empty) empty.hidden = false;
    return;
  }

  // ====== FILL THE TABLE ======
  terms.forEach(function (g) {
    var tr = document.createElement("tr");

    var t = document.createElement("td");
    t.className = "mono";
    t.textContent = g.term;
    tr.appendChild(t);

    var f = document.createElement("td");
    f.textContent = g.full || "";
    tr.appendChild(f);

    var m = document.createElement("td");
    if (g.meaning) {
      m.textContent = g.meaning;
    } else {
      m.className = "muted";
      m.textContent = "Definition not added yet";
    }
    tr.appendChild(m);

    body.appendChild(tr);
  });
})();
