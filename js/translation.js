/*
 * Golborne Mosque — the live translation page (translation.html).
 *
 * Shows the mosque's Baian listener page, jumuah.liveTranslationUrl in config.js,
 * in a frame. Baian allows this today but doesn't promise it, so the page always
 * keeps a direct link too.
 */
(function () {
  "use strict";

  const jumuah = (window.MOSQUE_CONFIG && window.MOSQUE_CONFIG.jumuah) || {};
  const url = jumuah.liveTranslationUrl;
  const holder = document.getElementById("translation-frame");

  if (!url) {
    document.getElementById("translation-none").hidden = false;
    return;
  }

  document.querySelectorAll("[data-translation-link]").forEach((a) => {
    a.href = url;
    a.hidden = false;
  });
  document.getElementById("translation-how").hidden = false;

  // Built here with its address already set, rather than filled in afterwards:
  // that way it never adds a step of its own to the Back button.
  const frame = document.createElement("iframe");
  frame.title = "Live translation of the khutbah, by Baian";
  // Sound, full screen, and keeping the phone awake while someone follows along.
  frame.allow = "autoplay; fullscreen; screen-wake-lock";
  frame.src = url;
  holder.append(frame);
  holder.hidden = false;
})();
