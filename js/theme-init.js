// ======================================================================
// THEME-INIT.JS - remembers the visitor's look and applies it
// This file is loaded in the <head> of every page, before the page is
// drawn, so the right colors show up with no flash.
//
// Two choices are saved in the visitor's own browser:
//   mood: "clean" or "dojo"
//   mode: "system" (follow the phone/computer), "light" or "dark"
// The result is written onto the <html> tag as data-mood and data-mode,
// and css/theme.css does the rest.
// ======================================================================

(function () {
  var KEYS = { mood: "mokujin-mood", mode: "mokujin-mode" };
  var OK = { mood: ["clean", "dojo"], mode: ["system", "light", "dark"] };
  var DEFAULT = { mood: "clean", mode: "system" };
  var root = document.documentElement;
  var mq = window.matchMedia ? window.matchMedia("(prefers-color-scheme: dark)") : null;

  // ====== READ WHAT WAS SAVED (storage can be blocked, so never crash) ======
  function read(key) {
    try {
      var v = localStorage.getItem(KEYS[key]);
      if (OK[key].indexOf(v) > -1) return v;
    } catch (e) {}
    return DEFAULT[key];
  }
  var state = { mood: read("mood"), mode: read("mode") };

  // ====== PUT THE CHOICES ON THE <html> TAG ======
  function apply() {
    var dark = state.mode === "dark" || (state.mode === "system" && mq && mq.matches);
    root.setAttribute("data-mood", state.mood);
    root.setAttribute("data-mode", dark ? "dark" : "light");
  }
  apply();

  // ====== FOLLOW THE DEVICE SETTING WHILE "SYSTEM" IS PICKED ======
  if (mq) {
    var onChange = function () { if (state.mode === "system") apply(); };
    if (mq.addEventListener) mq.addEventListener("change", onChange);
    else if (mq.addListener) mq.addListener(onChange);
  }

  // ====== USED BY THE STYLE BUTTON IN js/site.js ======
  window.MokujinTheme = {
    get: function () { return { mood: state.mood, mode: state.mode }; },
    set: function (key, value) {
      if (!OK[key] || OK[key].indexOf(value) < 0) return;
      state[key] = value;
      try { localStorage.setItem(KEYS[key], value); } catch (e) {}
      apply();
    }
  };
})();
