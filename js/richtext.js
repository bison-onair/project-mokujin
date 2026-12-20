// ======================================================================
// RICHTEXT.JS - puts text into an element and turns glossary terms
// (HC, TOM, CJM, CH ...) into tap/hover tooltips automatically.
// Needs data/glossary.js to be loaded first.
// ======================================================================

window.richText = function (parent, text) {
  var glossary = window.MOKUJIN_GLOSSARY || [];
  var auto = glossary.filter(function (g) { return g.auto; });

  // ====== NOTHING TO MATCH: PLAIN TEXT ======
  if (!auto.length) {
    parent.appendChild(document.createTextNode(text));
    return parent;
  }

  // ====== FIND EVERY TERM IN THE TEXT ======
  var re = new RegExp("\\b(" + auto.map(function (g) { return g.term; }).join("|") + ")\\b", "g");
  var last = 0;
  var m;
  while ((m = re.exec(text)) !== null) {
    if (m.index > last) {
      parent.appendChild(document.createTextNode(text.slice(last, m.index)));
    }
    var entry = auto.filter(function (g) { return g.term === m[1]; })[0];
    var tip = entry.meaning ? entry.meaning : "Definition not added yet";
    var span = document.createElement("span");
    span.className = "term";
    span.tabIndex = 0;
    span.textContent = m[1];
    span.setAttribute("data-tip", tip);
    span.setAttribute("aria-label", m[1] + ": " + tip);
    parent.appendChild(span);
    last = m.index + m[1].length;
  }
  if (last < text.length) {
    parent.appendChild(document.createTextNode(text.slice(last)));
  }
  return parent;
};
