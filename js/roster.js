// ======================================================================
// ROSTER.JS - draws the roster grid, with search and difficulty filter
// ======================================================================

(function () {
  var grid = document.getElementById("roster-grid");
  var searchBox = document.getElementById("roster-search");
  var filterBox = document.getElementById("roster-filters");
  var countLabel = document.getElementById("roster-count");
  var roster = window.MOKUJIN_ROSTER || [];
  var levels = ["All", "Easy", "Medium", "Hard"];
  var activeLevel = "All";

  // ====== DRAW THE CARDS THAT MATCH ======
  function draw() {
    var q = searchBox.value.trim().toLowerCase();
    grid.textContent = "";
    var shown = 0;

    roster.forEach(function (r) {
      var matchesLevel = activeLevel === "All" || r.difficulty === activeLevel;
      var haystack = (r.name + " " + r.tags.join(" ")).toLowerCase();
      if (!matchesLevel || (q && haystack.indexOf(q) === -1)) return;
      shown++;

      var a = document.createElement("a");
      a.className = "roster-card";
      a.href = "character.html?c=" + r.id;

      var thumb = document.createElement("div");
      thumb.className = "thumb";
      if (r.image) {
        var img = document.createElement("img");
        img.src = r.image;
        img.alt = "";
        thumb.appendChild(img);
      }
      a.appendChild(thumb);

      var info = document.createElement("div");
      info.className = "info";
      var name = document.createElement("strong");
      name.textContent = r.name;
      info.appendChild(name);
      var diff = document.createElement("span");
      diff.className = "muted";
      diff.textContent = r.difficulty;
      info.appendChild(diff);
      info.appendChild(document.createElement("br"));
      r.tags.forEach(function (t) {
        var tag = document.createElement("span");
        tag.className = "tag";
        tag.textContent = t;
        info.appendChild(tag);
      });
      a.appendChild(info);
      grid.appendChild(a);
    });

    countLabel.textContent = shown + " of " + roster.length + " characters";
  }

  // ====== FILTER BUTTONS ======
  levels.forEach(function (lv) {
    var b = document.createElement("button");
    b.type = "button";
    b.className = "button" + (lv === "All" ? " active" : "");
    b.textContent = lv;
    b.addEventListener("click", function () {
      activeLevel = lv;
      Array.prototype.forEach.call(filterBox.children, function (x) { x.classList.remove("active"); });
      b.classList.add("active");
      draw();
    });
    filterBox.appendChild(b);
  });

  searchBox.addEventListener("input", draw);
  draw();
})();
