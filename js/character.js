// ======================================================================
// CHARACTER.JS - builds a character page from data/<id>.js
// Page address looks like: character.html?c=anna
// ======================================================================

(function () {
  var root = document.getElementById("character-root");

  // ====== SMALL HELPERS ======
  function el(tag, className, text) {
    var e = document.createElement(tag);
    if (className) e.className = className;
    if (text !== undefined) e.textContent = text;
    return e;
  }
  function rich(tag, className, text) {
    var e = el(tag, className);
    window.richText(e, text);
    return e;
  }
  function section(title) {
    var s = el("section", "section");
    s.appendChild(el("h2", null, title));
    return s;
  }
  function chip(label, value) {
    var c = el("div", "chip");
    c.appendChild(el("small", null, label));
    c.appendChild(el("strong", null, value));
    return c;
  }
  function dotList(items, kind) {
    var ul = el("ul", "dot-list " + kind);
    items.forEach(function (t) {
      var li = el("li");
      window.richText(li, t);
      ul.appendChild(li);
    });
    return ul;
  }
  function punishList(items) {
    var wrap = el("div");
    items.forEach(function (p) {
      var row = el("div", "punish-row");
      row.appendChild(el("div", "punish-frames", p.frames));
      row.appendChild(el("div", "punish-move", p.move));
      row.appendChild(rich("div", "punish-note", p.note));
      wrap.appendChild(row);
    });
    return wrap;
  }

  // ====== SHOW A MESSAGE INSTEAD OF A PAGE ======
  function showMessage(text) {
    root.textContent = "";
    root.appendChild(el("p", "muted", text));
  }

  // ====== BUILD THE WHOLE PAGE ======
  function render(c) {
    document.title = c.name + " - Project Mokujin";
    root.textContent = "";

    // ---- hero ----
    var hero = el("div", "hero");
    var text = el("div", "hero-text");
    text.appendChild(el("div", "eyebrow", "Character / " + c.game));
    text.appendChild(el("h1", null, c.name));
    if (c.quote) text.appendChild(el("div", "hero-quote", "“" + c.quote + "”"));
    text.appendChild(rich("p", null, c.overview));
    var chips = el("div", "chips");
    chips.appendChild(chip("Difficulty", c.difficulty));
    chips.appendChild(chip("Last checked", c.patch));
    text.appendChild(chips);
    if (c.difficultyNote) {
      var dn = rich("p", "muted", c.difficultyNote);
      dn.style.marginTop = "var(--space-2)";
      text.appendChild(dn);
    }
    hero.appendChild(text);
    if (c.image) {
      var imgBox = el("div", "hero-image");
      var img = el("img");
      img.src = c.image;
      img.alt = c.name + " character picture";
      imgBox.appendChild(img);
      hero.appendChild(imgBox);
    }
    root.appendChild(hero);

    // ---- quick starter guide ----
    if (c.quickStart && c.quickStart.length) {
      var qs = el("section", "section card card-highlight");
      qs.appendChild(el("h2", null, "Quick starter guide"));
      var ol = el("ol", "num-list");
      c.quickStart.forEach(function (t) {
        var li = el("li");
        window.richText(li, t);
        ol.appendChild(li);
      });
      qs.appendChild(ol);
      root.appendChild(qs);
    }

    // ---- playstyle and uniqueness ----
    var two = el("div", "row section");
    var ps = el("div", "card");
    ps.appendChild(el("h2", null, "Playstyle"));
    ps.appendChild(rich("p", null, c.playstyle));
    var un = el("div", "card");
    un.appendChild(el("h2", null, "Uniqueness"));
    un.appendChild(rich("p", null, c.uniqueness));
    two.appendChild(ps);
    two.appendChild(un);
    root.appendChild(two);

    // ---- strengths and weaknesses ----
    var sw = el("div", "row section");
    var st = el("div");
    st.appendChild(el("h2", null, "Strengths"));
    st.appendChild(dotList(c.strengths, "good"));
    var wk = el("div");
    wk.appendChild(el("h2", null, "Weaknesses"));
    wk.appendChild(dotList(c.weaknesses, "bad"));
    sw.appendChild(st);
    sw.appendChild(wk);
    root.appendChild(sw);

    // ---- key moves ----
    var km = section("Key moves");
    km.appendChild(el("p", "muted", "Moves they love to use in neutral."));
    c.keyMoves.forEach(function (m) {
      var row = el("div", "move-row");
      row.appendChild(el("div", "move-name", m.move));
      row.appendChild(rich("div", "move-note", m.note));
      km.appendChild(row);
    });
    root.appendChild(km);

    // ---- punishes ----
    var pu = el("div", "row section");
    var p1 = el("div", "card");
    p1.appendChild(el("h2", null, "Standing punishes"));
    p1.appendChild(punishList(c.standing));
    var p2 = el("div", "card");
    p2.appendChild(el("h2", null, "While standing punishes"));
    p2.appendChild(punishList(c.whileStanding));
    pu.appendChild(p1);
    pu.appendChild(p2);
    root.appendChild(pu);

    // ---- combos ----
    var cb = el("section", "section card");
    cb.appendChild(el("h2", null, "Basic combo knowledge"));
    c.combos.forEach(function (t) { cb.appendChild(rich("p", null, t)); });
    root.appendChild(cb);

    // ---- niche stuff ----
    if (c.niche && c.niche.length) {
      var ni = section("Niche stuff");
      c.niche.forEach(function (t, i) {
        var row = el("div", "niche-row");
        row.appendChild(el("div", "niche-no", (i < 9 ? "0" : "") + (i + 1)));
        row.appendChild(rich("div", null, t));
        ni.appendChild(row);
      });
      root.appendChild(ni);
    }

    // ---- previous / next character ----
    var list = window.MOKUJIN_ROSTER || [];
    var idx = -1;
    list.forEach(function (r, i) { if (r.id === currentId) idx = i; });
    if (list.length > 1 && idx >= 0) {
      var navRow = el("div", "row section");
      var prev = list[(idx - 1 + list.length) % list.length];
      var next = list[(idx + 1) % list.length];
      var a1 = el("a", null, "← " + prev.name);
      a1.href = "character.html?c=" + prev.id;
      var a2 = el("a", null, next.name + " →");
      a2.href = "character.html?c=" + next.id;
      a2.style.textAlign = "right";
      navRow.appendChild(a1);
      navRow.appendChild(a2);
      root.appendChild(navRow);
    }
  }

  // ====== WHICH CHARACTER? (default: first one in the roster) ======
  var params = new URLSearchParams(location.search);
  var first = (window.MOKUJIN_ROSTER && window.MOKUJIN_ROSTER[0]) ? window.MOKUJIN_ROSTER[0].id : "anna";
  var currentId = (params.get("c") || first).toLowerCase();

  // Only allow ids that are in the roster (blocks odd characters in the address)
  var known = (window.MOKUJIN_ROSTER || []).some(function (r) { return r.id === currentId; });
  if (!known) {
    showMessage("That character is not in the roster yet.");
    return;
  }

  // ====== LOAD data/<id>.js, THEN DRAW ======
  var s = document.createElement("script");
  s.src = "data/" + currentId + ".js";
  s.onload = function () {
    var c = window.MOKUJIN_CHARACTERS && window.MOKUJIN_CHARACTERS[currentId];
    if (c) render(c); else showMessage("This character's guide file has no data yet.");
  };
  s.onerror = function () { showMessage("Could not load this character's guide file."); };
  document.body.appendChild(s);
})();
