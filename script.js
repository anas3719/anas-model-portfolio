"use strict";
const $ = (s) => document.querySelector(s);
const all = (s) => Array.from(document.querySelectorAll(s));
const motion = matchMedia("(prefers-reduced-motion:reduce)");
const fine = matchMedia("(hover:hover) and (pointer:fine)");
const works = window.portfolioWorks;
const assets = window.portfolioBrandAssets;
const stills = new Set([
  "1VcJ2JDj8FPAQ6SrxN-P8dnyY6gYw5oGu",
  "1H572Il13IRKqmQ3UQxB1P8B-j4VmW4bD",
  "1SL9hleUiaxc11wT20f6mLmRc6bMhm5sW",
  "1SNwplquKl7WgN4pG2-o9wCXu1RSWASyJ",
  "1yWeN46RAppMlhTXq2VTMy-Z7chmQ1FL_",
  "1Hm06kTEHzQgti_LES5AUSp6um7xSJ18l",
  "1EMDIBTvQODlARs3rUfmPoxd_z3Jh2s2L",
  "1doh8fc0lqYaX5IHgMbuUzDeiFMZCIKh-",
  "1TyJPFHfjO747PdnV43v4xDLUm7x8ysmD",
  "16FmdGXGZ0uTBS6-FOd8-Ml7uwJFhXoIk",
  "1mRpuw_CItt0AcovPwbr0LeaWWF8a_BVZ",
  "11Xg-xUibD44qwwe0qD9dtBcF7qgERr28",
  "19OfRr8MrUsX76xPhcUTs4OBzikVOfHDy",
  "10AlxqLWZKY1XBTiwTSzZqCpTW8_AjiqR",
  "1uwmfWy5M48oDcRcweu81XIgM9ee6Xwkm",
  "1j8qyE7GwaTZhUrWk4QNYXtfpAcux3zX8",
  "1-_WKy2Mcknl4vvG-oMEzM5k-JJWqRg-X",
  "1276Uk2xIDt4BI8gPD9agCKsXXLusIKcR",
  "15ASE1pC-jxDmE6I3xKHAA6tj55MYhGMl",
  "167SuF_jY0uzA1XuIjmvcCMtXJU478vHU",
  "16WWM8bfwtvGxvXXtyBHzleTfV78PsU9i",
  "17DEgjhlsfk6nVddXnDoepDSC92pQRoAN",
  "17HSd_rr-aKdj7mgjCxUO3SEgeY_pFlkS",
  "1eZB7WwRHiGPA51JWaVvmMBzYYAve1u2h",
  "1fRPekQGw9HqptrupN2NGJZlmUI2bNowJ",
  "1jTWACm0dVb8mtTda1T6lk2h-s0WX8JJG",
  "1MhISX-5Giz4whiqgXuzjlhJaU0e_TQRK",
  "1QIlsLZypxdx8bkBbu9iCE8LSfhkdCC3h",
  "1UO-iB4wHE20oiSybj6S9e4532eInytEF",
  "1WhvAoeGiT171-78XVi7zH0BoghZCN9pS",
  "1wOC9oaM4BMhCtBwl-Ft-v_lTihWmVtH2",
  "1Yw7yMcW-NDSf5AXm7fQYkzgLVwYFfxG1",
]);
const stillOnly = new Set(["1xqeXEH5hTlAGKdC7y-vDMoG5BPvRhj2V", "13z9L275H2soEH2kYgZN-W1B1zJNA2s-6"]);
const titles = {
  "المبنى الذكي": "Smart Building",
  "عسل نحل الجبال": "Nahl Aljibal Honey",
  ستيفيانا: "Steviana",
  "أسماك السيد": "Al Sayed Seafood",
  موبايلي: "Mobily",
  بيتونيا: "Baytonia",
  فورد: "Ford",
  "جاكو للسيارات": "JAECOO",
  "تويوتا عبداللطيف جميل": "Toyota · Abdul Latif Jameel",
  ماكدونالدز: "McDonald’s",
  "كالو CALO": "Calo",
  "الجزيرة تكافل": "Aljazira Takaful",
  "جمعية حركية الحرمين": "Haramain Mobility Association",
  "يسرين العقارية": "Yosrain Real Estate",
  "حملة وطن بلا مخالف": "Watan Bila Mukhalif",
  منارة: "Manara",
  "مستقبل اللغات": "Future Languages",
  "توب تن": "Top Ten",
  "عينك على البحر": "Eyes on the Sea",
  "تطبيق غانم": "Ghanem",
  "معرض الشارقة الدولي للكتاب": "Sharjah International Book Fair",
  تمارا: "Tamara",
  ادريان: "Adrian",
  "فعالية عينك على البحر": "Eyes on the Sea · Event",
};
let lang = "ar",
  opener,
  leaderTimer,
  viewerFlight;
const hero = $(".hero"),
  coverName = $("#cover-name"),
  leader = $("#leader");
const hoverReady = () => fine.matches && !motion.matches;
const tr = (ar, en) => (lang === "en" ? en : ar);
const nameOf = (w) => tr(w.brand, titles[w.brand] || w.brand);
const el = (tag, cls, txt) => {
  const n = document.createElement(tag);
  if (cls) n.className = cls;
  if (txt) n.textContent = txt;
  return n;
};
[document.body, $(".portfolio-reel")].filter(Boolean).forEach(surface => {
  const layer = el("div", surface === document.body ? "ambient-layer" : "ambient-layer ambient-dark");
  layer.setAttribute("aria-hidden", "true");
  surface.prepend(layer);
});
function storage(which, key, value) {
  try {
    if (value === undefined) return window[which].getItem(key);
    window[which].setItem(key, value);
  } catch {}
}
function getWorkVideo(work) {
  if (work.type !== "folder") return work.preview ? work : null;
  try {
    const url = new URL(work.featuredVideo?.url);
    const id = url.pathname.match(
      /^\/file\/(?:u\/\d+\/)?d\/([A-Za-z0-9_-]+)(?:\/|$)/,
    )?.[1];
    if (url.protocol !== "https:" || url.hostname !== "drive.google.com" || !id)
      return null;
    const preview = new URL(`https://drive.google.com/file/d/${id}/preview`);
    const resourceKey = url.searchParams.get("resourcekey");
    if (resourceKey) preview.searchParams.set("resourcekey", resourceKey);
    return { brand: work.brand, url: url.href, preview: preview.href };
  } catch (error) {
    return null;
  }
}
function workVideoId(work) {
  return getWorkVideo(work)?.preview.match(/\/d\/([\w-]+)/)?.[1];
}
function getActiveWorks(category) {
  return (works[category] || []).filter((w) => w.selected);
}
function applyLanguage(next) {
  lang = next === "en" ? "en" : "ar";
  document.documentElement.lang = lang;
  document.documentElement.dir = tr("rtl", "ltr");
  for (const [selector, attr, key] of [
    ["[data-en]", "textContent", "en"],
    ["[data-alt-en]", "alt", "altEn"],
    ["[data-label-en]", "aria-label", "labelEn"],
  ]) {
    for (const node of all(selector)) {
      const saved = key + "Original";
      if (!(saved in node.dataset))
        node.dataset[saved] =
          attr === "textContent" ? node.textContent : node.getAttribute(attr);
      const val = tr(node.dataset[saved], node.dataset[key]);
      if (attr === "textContent") node.textContent = val;
      else node.setAttribute(attr, val);
    }
  }
  const download = $("#details a[download]");
  if (download) download.href =
    "assets/editorial/anas-omar-comp-card" + tr("", "-en") + ".pdf?v=20261225";
  document.title = tr(
    document.documentElement.dataset.titleAr,
    $("#archiveGrid") ? "Work Archive | Anas Omar" : "Anas Omar | Model, Actor & Commercial Talent",
  );
  $("#language").textContent = tr("EN", "عربي");
  $("#language").lang = tr("en", "ar");
  if (coverName) {
  const name = coverName.textContent.trim();
  coverName.setAttribute("aria-label", name);
  coverName.replaceChildren(
    ...name.split(/\s+/).map((word, index) => {
      const span = el("span", "cover-word", word);
      span.style.setProperty("--step-delay", index * 270 + "ms");
      return span;
    }),
  );
  coverName
    .querySelectorAll(".cover-word:not(:last-child)")
    .forEach((span) => span.after(" "));
  }
  updateMotion(previewsEnabled);
  if (archiveStage) renderArchive();
  else showSelection(selection);
}
const viewer = $("#viewer");
let releaseFilm;
function posterFlight(source, reverse, tapFocus = false) {
  if (motion.matches || !source?.classList.contains("poster")) return;
  const artwork = source.querySelector(".poster-art");
  if (!artwork) return;
  const a = source.getBoundingClientRect(),
    b = $("#viewerMedia").getBoundingClientRect();
  if (!a.width || !b.width) return;
  const cover = artwork.cloneNode();
  cover.className = "media-flight";
  cover.style.cssText = `left:${b.left}px;top:${b.top}px;width:${b.width}px;height:${b.height}px`;
  if (artwork.classList.contains("brand-fallback")) {
    cover.style.objectFit = "contain";
    cover.style.backgroundColor = getComputedStyle(artwork).backgroundColor;
  }
  viewer.append(cover);
  const from = {
    transform: `translate(${a.left - b.left}px,${a.top - b.top}px) scale(${a.width / b.width},${a.height / b.height})`,
    opacity: 1,
  };
  const to = { transform: "none", opacity: 1 };
  const timing = {
    duration: fine.matches ? 680 : 390,
    easing: reverse ? "cubic-bezier(.42,0,.4,1)" : "cubic-bezier(.22,.65,.25,1)",
  };
  const anime = cover.animate(reverse ? [to, from] : [from, to], timing);
  const play = tapFocus && !reverse && source.querySelector(":scope > b");
  if (play) {
    const r = play.getBoundingClientRect();
    const x = r.left + r.width / 2, y = r.top + r.height / 2;
    const dx = b.left + (x - a.left) * b.width / a.width - x;
    const dy = b.top + (y - a.top) * b.height / a.height - y;
    const focus = el("span", "poster-tap-focus");
    focus.setAttribute("aria-hidden", "true");
    focus.style.left = x + "px";
    focus.style.top = y + "px";
    viewer.append(focus);
    focus.animate([{ transform: "none" }, { transform: `translate(${dx}px,${dy}px)` }], timing);
  }
  return anime.finished.catch(() => {}).finally(() => cover.remove());
}
function present(target, title, content, url, download, tapFocus = false) {
  for (const video of all(".media-frame video")) video.pause();
  opener = target;
  $("#viewerTitle").textContent = title;
  $("#viewerMedia").replaceChildren(content);
  const link = $("#viewerLink");
  link.hidden = !url;
  if (url) link.href = url;
  else link.removeAttribute("href");
  link.textContent = !url ? "" : download
    ? tr("تنزيل الصورة", "Download photograph")
    : tr("فتح الإعلان في Drive", "Open film in Drive");
  if (download) {
    link.download = download;
    link.removeAttribute("target");
  } else {
    link.removeAttribute("download");
    link.target = "_blank";
    link.rel = "noopener noreferrer";
  }
  viewer.showModal();
  syncPreviews();
  $("#closeViewer").focus({ preventScroll: true });
  viewerFlight = posterFlight(target, false, tapFocus);
  viewerFlight?.finally(() => viewer.querySelector(".poster-tap-focus")?.remove());
  if (!motion.matches && !viewer.classList.contains("film-viewer"))
    $("#viewerMedia").animate([{ opacity: 0 }, { opacity: 1 }], {
      duration: viewerFlight ? 380 : 200,
    });
}
async function dismiss() {
  if (!viewer.open || viewer.dataset.closing) return;
  viewer.dataset.closing = "1";
  releaseFilm?.();
  const finish = () => {
    delete viewer.dataset.closing;
    viewer.close();
    viewer.classList.remove("film-viewer", "film-ready", "drive-armed", "curtain-up", "native-film", "native-backdrop");
    viewer.classList.remove("reel-changed", "landscape-film");
    $("#viewerMedia").replaceChildren();
    releaseFilm = null;
    opener?.focus({ preventScroll: true });
  };
  await viewerFlight;
  const returning = viewer.classList.contains("reel-changed")
    ? !motion.matches && $("#viewerMedia").animate([{opacity:1}, {opacity:0}], {duration:180}).finished
    : posterFlight(opener, true);
  if (returning) {
    viewer.classList.remove("curtain-up", "native-backdrop");
    await returning;
  }
  finish();
}
function openNativeFilm(target, work, tapFocus) {
  // The full filtered list, not just the current batch of archive cards.
  const films = currentWorks.filter(w => window.portfolioMediaFiles?.[workVideoId(w)]);
  const first = films.indexOf(work);
  let index = first, closed = false, moving = false;
  const movie = el("video", "full-film");
  movie.playsInline = true;
  const surface = el("div", "reel-surface");
  const frame = el("div", "reel-frame");
  const cover = el("img", "film-cover");
  cover.alt = "";
  frame.append(movie, cover);
  surface.append(frame);
  const status = el("span", "film-status");
  status.setAttribute("role", "status");

  function button(symbol, label, action) {
    const btn = el("button", "player-control");
    btn.type = "button";
    setControl(btn, symbol, label);
    btn.onclick = action;
    return btn;
  }
  const sound = button("volume-2", tr("كتم الصوت", "Mute"), () => {
    movie.muted = !movie.muted;
  });
  const steps = el("div", "reel-steps");
  const prev = button("chevron-up", tr("الإعلان السابق", "Previous film"), () => move(-1));
  const next = button("chevron-down", tr("الإعلان التالي", "Next film"), () => move(1));
  steps.append(prev, next);
  const details = el("div", "reel-details");
  const controls = el("div", "reel-controls");
  const info = el("div", "reel-info");
  info.setAttribute("aria-live", "polite");
  const folder = external("", "");
  folder.className = "player-control";
  setControl(folder, "folder-open", tr("فتح المجلد", "Open folder"));
  details.append(info, folder);
  const toggle = button("play", tr("تشغيل", "Play"), togglePlayback);
  const resume = button("play", tr("تشغيل", "Play"), togglePlayback);
  resume.classList.add("reel-resume");
  const timeline = el("div", "reel-timeline");
  timeline.dir = "ltr";
  const seek = el("input");
  seek.type = "range";
  seek.setAttribute("aria-label", tr("موضع التشغيل", "Playback position"));
  seek.min = "0";
  seek.step = "0.05";
  seek.oninput = () => { if (movie.readyState) movie.currentTime = Number(seek.value); };
  const elapsed = el("span"), duration = el("span");
  const expand = button("maximize-2", tr("ملء الشاشة", "Full screen"), async () => {
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else if (movie.requestFullscreen) await movie.requestFullscreen();
      else movie.webkitEnterFullscreen();
    } catch { movie.webkitEnterFullscreen?.(); }
  });
  expand.hidden = !(movie.requestFullscreen || movie.webkitEnterFullscreen);
  timeline.append(toggle, elapsed, seek, duration, expand);
  controls.append(details, timeline);
  const stage = document.createDocumentFragment();
  stage.append(surface, status, steps, resume, controls);
  viewer.classList.add("film-viewer", "native-film");
  $(".viewer-bar").prepend(sound);
  present(target, "", stage, null, null, tapFocus);
  const listeners = new AbortController();
  const signal = listeners.signal;
  function time(t) {
    return Math.floor(t / 60) + ":" + String(Math.floor(t % 60)).padStart(2, "0");
  }
  function updateTime() {
    const length = Number.isFinite(movie.duration) ? movie.duration : 0;
    seek.disabled = !length;
    seek.max = length || 1;
    seek.value = movie.currentTime;
    elapsed.textContent = time(movie.currentTime);
    duration.textContent = time(length);
    seek.setAttribute("aria-valuetext", elapsed.textContent + " / " + duration.textContent);
  }
  function playbackState() {
    const paused = movie.paused;
    setControl(toggle, paused ? "play" : "pause", paused ? tr("تشغيل", "Play") : tr("إيقاف مؤقت", "Pause"));
    setControl(resume, movie.error || movie.ended ? "rotate-ccw" : "play",
      movie.error ? tr("إعادة المحاولة", "Retry") : tr("تشغيل", "Play"));
    resume.hidden = !paused || (!status.hidden && !movie.error);
  }
  function play() {
    const position = index;
    movie.play().catch((error) => {
      if (closed || position !== index || error.name === "AbortError") return;
      if (!movie.error) status.hidden = true;
      playbackState();
    });
  }
  function togglePlayback() {
    if (movie.error) loadFilm(index);
    else if (movie.paused) play();
    else movie.pause();
  }
  function loadFilm(i) {
    index = i;
    const item = films[index];
    const id = workVideoId(item);
    const asset = assets[item.brand];
    const still = posterImage(id, asset);
    cover.src = still.src;
    cover.classList.toggle("film-cover-logo", still.classList.contains("brand-fallback"));
    cover.style.backgroundColor = still.style.backgroundColor;
    const ratio = window.archiveFilmRatios?.[id];
    viewer.classList.toggle("landscape-film", ratio > 1);
    viewer.classList.remove("film-ready");
    viewer.classList.toggle("reel-changed", index !== first);
    status.hidden = false;
    status.textContent = tr("تحميل الإعلان…", "Loading film…");
    $("#viewerTitle").textContent = [index + 1, films.length].map(v => String(v).padStart(2, "0")).join(" / ");
    const title = el("strong", "", nameOf(item));
    title.dir = "auto";
    info.replaceChildren(title);
    if (asset) info.prepend(brandLogo(asset));
    folder.hidden = item.type !== "folder";
    if (!folder.hidden) folder.href = item.url;
    else folder.removeAttribute("href");
    prev.disabled = index === 0;
    next.disabled = index === films.length - 1;
    movie.setAttribute("aria-label", nameOf(item));
    movie.src = new URL(window.portfolioMediaFiles[id], window.portfolioMediaBase).href;
    updateTime();
    playbackState();
    // Start in the user gesture so mobile browsers can permit sound.
    play();
  }
  movie.onvolumechange = () => setControl(sound, movie.muted ? "volume-x" : "volume-2",
    movie.muted ? tr("تشغيل الصوت", "Unmute") : tr("كتم الصوت", "Mute"));
  movie.ontimeupdate = movie.ondurationchange = updateTime;
  movie.onloadedmetadata = () => {
    viewer.classList.toggle("landscape-film", movie.videoWidth > movie.videoHeight);
  };
  movie.onplaying = () => {
    if (closed) return;
    viewer.classList.add("film-ready");
    status.hidden = true;
    playbackState();
  };
  movie.onpause = () => { if (!movie.error) status.hidden = true; playbackState(); };
  movie.onwaiting = () => { if (!movie.paused) { status.hidden = false; resume.hidden = true; } };
  movie.onended = playbackState;
  movie.onerror = () => {
    if (closed) return;
    status.hidden = false;
    status.textContent = tr("تعذّر تشغيل الإعلان. أعد المحاولة.", "Could not load film. Try again.");
    playbackState();
  };
  movie.onfullscreenchange = () => {
    movie.controls = Boolean(document.fullscreenElement);
    setControl(expand, movie.controls ? "shrink" : "maximize-2",
      movie.controls ? tr("تصغير", "Exit full screen") : tr("ملء الشاشة", "Full screen"));
  };
  document.addEventListener("visibilitychange", () => { if (document.hidden) movie.pause(); }, {signal});

  // Drag a poster beside the current frame. Only commit one video source per swipe.
  let start, ghost, direction, offset = 0;
  function drag(y) {
    const step = y < 0 ? 1 : -1;
    const adjacent = films[index + step];
    offset = adjacent ? y : y * .16;
    if (motion.matches) return;
    if (step !== direction) {
      direction = step;
      ghost?.remove();
      ghost = null;
      if (adjacent) {
        ghost = posterImage(workVideoId(adjacent), assets[adjacent.brand]);
        ghost.classList.add("reel-ghost");
        surface.append(ghost);
      }
    }
    frame.style.transform = "translateY(" + offset + "px)";
    if (ghost) ghost.style.transform = "translateY(calc(" + step * 100 + "% + " + offset + "px))";
  }
  async function move(step) {
    if (closed || moving) return;
    if (!films[index + step]) step = 0;
    moving = true;
    if (!motion.matches && (step || offset)) {
      if (!ghost && step) drag(-step);
      const timing = {duration: step ? 215 : 165, easing: "cubic-bezier(.2,.72,.25,1)"};
      const end = -step * 100;
      ghost?.animate([{transform: ghost.style.transform}, {transform: "translateY(" + (end + direction * 100) + "%)"}], timing);
      await frame.animate([{transform: frame.style.transform}, {transform: "translateY(" + end + "%)"}], timing).finished.catch(() => {});
    }
    if (closed) return;
    ghost?.remove();
    ghost = direction = null;
    frame.style.transform = "";
    offset = 0;
    if (step) loadFilm(index + step);
    moving = false;
  }
  viewer.addEventListener("pointerdown", (e) => {
    if (closed || moving || !e.isPrimary || e.button || e.target.closest("button, input, a, .reel-timeline")) return;
    start = {x:e.clientX, y:e.clientY, time:performance.now()};
    viewer.setPointerCapture(e.pointerId);
  }, {signal});
  viewer.addEventListener("pointermove", (e) => {
    if (!start || !e.isPrimary) return;
    const dy = e.clientY - start.y;
    if (Math.abs(dy) > 8 && Math.abs(dy) > Math.abs(e.clientX - start.x)) drag(dy);
  }, {signal});
  function endDrag(e) {
    if (!start || !e.isPrimary) return;
    const y = e.clientY - start.y, x = e.clientX - start.x;
    const fast = performance.now() - start.time < 320;
    start = null;
    if (e.type === "pointerup" && Math.abs(y) < 9 && Math.abs(x) < 9 && !offset) {
      togglePlayback();
      return;
    }
    const advance = e.type === "pointerup" && Math.abs(y) > (fast ? 42 : 85) && Math.abs(y) > 1.15 * Math.abs(x);
    move(advance ? (y < 0 ? 1 : -1) : 0);
  }
  viewer.addEventListener("pointerup", endDrag, {signal});
  viewer.addEventListener("pointercancel", endDrag, {signal});
  viewer.addEventListener("keydown", (e) => {
    if (e.target === seek || e.repeat) return;
    if (e.key === "ArrowUp" || e.key === "ArrowDown") {
      e.preventDefault();
      move(e.key === "ArrowDown" ? 1 : -1);
    }
  }, {signal});
  let lastWheel = -Infinity;
  viewer.addEventListener("wheel", (e) => {
    if (e.ctrlKey || Math.abs(e.deltaY) < 22 || performance.now() - lastWheel < 580) return;
    lastWheel = performance.now();
    move(Math.sign(e.deltaY));
  }, {signal, passive:true});

  releaseFilm = () => {
    closed = true;
    listeners.abort();
    sound.remove();
    movie.pause();
    movie.removeAttribute("src");
    movie.load();
  };
  viewer.classList.add("native-backdrop");
  Promise.resolve(viewerFlight).then(() => { if (!closed) viewer.classList.add("curtain-up"); });
  loadFilm(index);
}
function openFilm(target, w, tapFocus = false) {
  const v = getWorkVideo(w);
  if (!v) return;
  const id = workVideoId(w);
  if (!id) return;
  const mediaFile = window.portfolioMediaFiles?.[id];
  if (!history.state?.portfolioFilm) {
    history.pushState({ portfolioFilm: id }, "", location.href);
  }
  if (mediaFile) return openNativeFilm(target, w, tapFocus);
  const movie = el("iframe", "full-film");
  movie.setAttribute("aria-label", nameOf(w));
  const poster = target.closest(".work-card")?.querySelector(".poster-art");
  const filmCover = el("img", "film-cover");
  filmCover.alt = "";
  filmCover.src = poster?.currentSrc || poster?.src || "assets/editorial/folder-art.svg";
  movie.title = nameOf(w);
  movie.allow = "autoplay; fullscreen; encrypted-media";
  movie.allowFullscreen = true;
  movie.inert = true;
  const status = el("span", "film-status", tr("تحميل الإعلان…", "Loading film…"));
  status.setAttribute("role", "status");
  const stage = document.createDocumentFragment();
  stage.append(movie, filmCover, status);
  viewer.classList.add("film-viewer");
  present(target, nameOf(w), stage, v.url, null, tapFocus);
  const flight = Promise.resolve(viewerFlight);
  let closed = false, painted = false;
  flight.then(() => {
    if (!closed) viewer.classList.add("curtain-up");
  });
  async function reveal() {
    await flight;
    if (closed || painted) return;
    painted = true;
    clearTimeout(timeout);
    viewer.classList.add("film-ready");
    status.hidden = true;
  }
  function fallback() {
    if (closed || painted) return;
    status.textContent = tr("تعذّر تحميل الإعلان هنا. افتحه في Drive من الرابط أدناه.", "Film unavailable here. Open it in Drive below.");
  }
  const timeout = setTimeout(fallback, 12000);
  function enteredPlayer() {
    requestAnimationFrame(() => {
      if (!closed && document.activeElement === movie) reveal();
    });
  }
  releaseFilm = () => {
    closed = true;
    clearTimeout(timeout);
    removeEventListener("blur", enteredPlayer);
  };
  movie.addEventListener("error", fallback, { once: true });
  // A Drive document load is not a decoded frame. Expose only its own play
  // control over the poster until the visitor interacts with the real player.
  movie.addEventListener("load", async () => {
    await flight;
    if (closed) return;
    clearTimeout(timeout);
    status.hidden = true;
    viewer.classList.add("drive-armed");
    movie.inert = false;
    movie.addEventListener("focus", enteredPlayer);
    addEventListener("blur", enteredPlayer);
  }, { once: true });
  movie.src = v.preview;
}
function external(text, url) {
  const a = el("a", "", text);
  a.href = url;
  a.target = "_blank";
  a.rel = "noopener noreferrer";
  return a;
}
const archivePageSize = 16;
const archiveStage = $("#archiveStage");
const imageOnlyId = "1IgTGmvJYQl9U4PWW9fCPIYHBJXZEAkvy";
const previewToggle = $(".preview-toggle");
const grid = $("#archiveGrid") || $("#workGrid");
const topLink = $(".back-to-top");
if (topLink) {
  new IntersectionObserver(([entry]) => {
    topLink.classList.toggle("over-grid", entry.isIntersecting);
  }).observe(grid);
}
const localFile = location.protocol === "file:";
const archiveURL = (type) => (localFile ? "works/index.html" : "works/") + "?type=" + type;
let selection = "regular";
let archiveShown = archivePageSize;
let currentWorks = [];

function icon(name) {
  const img = el("img", "work-icon");
  img.src = "assets/editorial/lucide/" + name + ".svg";
  img.alt = "";
  return img;
}
function setControl(control, symbol, label) {
  control.replaceChildren(icon(symbol));
  control.title = label;
  control.setAttribute("aria-label", label);
}

// Only attach the two most visible short previews. Full films start on demand.
const visiblePosters = new Map();
const playingPreviews = new Map();
let previewsEnabled = !motion.matches && !navigator.connection?.saveData;
let hoveredPoster;
const previewObserver = new IntersectionObserver((entries) => {
  for (const entry of entries) {
    if (entry.intersectionRatio >= 0.45 && grid.contains(entry.target))
      visiblePosters.set(entry.target, entry.intersectionRatio);
    else visiblePosters.delete(entry.target);
  }
  syncPreviews();
}, { threshold: [0, 0.45, 0.65, 0.85, 1] });

function stopPreview(target) {
  const clip = playingPreviews.get(target);
  if (!clip) return;
  playingPreviews.delete(target);
  clip.pause();
  clip.removeAttribute("src");
  clip.load();
  clip.remove();
}
function syncPreviews() {
  const active = previewsEnabled && !viewer.open && !document.hidden;
  const rank = (target) => target === hoveredPoster ? 2 : Math.round(visiblePosters.get(target) * 100) / 100;
  const targets = active ? Array.from(visiblePosters.keys())
    .sort((a, b) => rank(b) - rank(a)).slice(0, 2) : [];
  for (const target of playingPreviews.keys()) {
    if (!targets.includes(target)) stopPreview(target);
  }
  for (const target of targets) {
    if (playingPreviews.has(target)) continue;
    const clip = el("video", "poster-preview");
    clip.defaultMuted = clip.muted = true;
    clip.loop = clip.playsInline = true;
    clip.setAttribute("aria-hidden", "true");
    clip.src = "assets/editorial/clip-" + target.dataset.clip + ".mp4";
    clip.onplaying = () => clip.classList.add("playing");
    playingPreviews.set(target, clip);
    target.prepend(clip);
    clip.play().catch(() => clip.classList.remove("playing"));
  }
}
function updateMotion(enabled) {
  previewsEnabled = enabled;
  setControl(previewToggle, enabled ? "pause" : "play", enabled
    ? tr("إيقاف المعاينات", "Pause previews") : tr("تشغيل المعاينات", "Play previews"));
  syncPreviews();
}
previewToggle.onclick = () => updateMotion(!previewsEnabled);
motion.addEventListener("change", () => updateMotion(!motion.matches && !navigator.connection?.saveData));
document.addEventListener("visibilitychange", syncPreviews);
viewer.addEventListener("close", syncPreviews);

function posterImage(id, asset) {
  const poster = el("img", "poster-art");
  poster.alt = "";
  if (id === "1276Uk2xIDt4BI8gPD9agCKsXXLusIKcR") {
    poster.src = "assets/editorial/photo-24-960.webp";
  } else if (stills.has(id) || stillOnly.has(id)) {
    poster.src = "assets/editorial/still-" + id + ".jpg";
  } else if (asset) {
    poster.src = "assets/work-brands/" + asset.file;
    poster.classList.add("brand-fallback");
    poster.style.backgroundColor = asset.background;
  } else {
    poster.src = "assets/editorial/folder-art.svg";
  }
  poster.onerror = () => {
    poster.onerror = null;
    poster.src = "assets/editorial/folder-art.svg";
    poster.classList.remove("brand-fallback");
    poster.closest(".poster")?.classList.remove("poster-brand-art", "poster-brand-low-key");
  };
  return poster;
}
function brandLogo(asset) {
  const mark = el("img", "poster-logo");
  mark.src = "assets/work-brands/" + asset.file;
  mark.alt = "";
  mark.style.backgroundColor = asset.background;
  if (asset.file === "watan-bila-mukhalif.png") mark.classList.add("poster-logo-watan");
  return mark;
}
function renderWorks(rows, append = false) {
  if (!append) {
    previewObserver.disconnect();
    visiblePosters.clear();
    hoveredPoster = null;
    syncPreviews();
    grid.replaceChildren();
  }
  const fragment = document.createDocumentFragment();
  const offset = grid.childElementCount;
  rows.forEach((work, i) => {
    const id = workVideoId(work);
    const asset = assets[work.brand];
    const card = el("article", "work-card");
    const target = id ? el("button", "poster") : external("", work.url);
    target.className = "poster";
    target.setAttribute("aria-label", (id ? tr("تشغيل: ", "Play: ") :
      tr("فتح المجلد: ", "Open folder: ")) + nameOf(work));
    const poster = posterImage(id, asset);
    poster.loading = archiveStage && i < 8 ? "eager" : "lazy";
    if (poster.classList.contains("brand-fallback")) {
      target.classList.add("poster-brand-art");
      if (/^#[\da-f]{6}$/i.test(asset.background) &&
          asset.background.slice(1).match(/../g).every((part) => parseInt(part, 16) < 46))
        target.classList.add("poster-brand-low-key");
    } else if (window.archiveFilmRatios?.[id] > 1) {
      target.classList.add("landscape-poster");
      target.style.setProperty("--still", 'url("' + poster.src + '")');
    }
    target.append(poster);
    if (id) {
      target.type = "button";
      target.onclick = (event) => openFilm(target, work, event.pointerType === "touch" ||
        (!event.pointerType && event.detail > 0 && !fine.matches));
      const play = el("b");
      play.append(icon("play"));
      target.append(play);
    }
    const row = el("span", "work-info");
    const number = el("small", "work-no", String(offset + i + 1).padStart(2, "0"));
    number.dir = "ltr";
    const title = el("strong", "poster-name", nameOf(work));
    title.dir = "auto";
    if (work.brand === "عينك على البحر") title.classList.add("editorial-wordmark");
    row.append(number, title);
    if (asset && (stills.has(id) || stillOnly.has(id))) {
      const mark = brandLogo(asset);
      mark.loading = "lazy";
      target.append(mark);
    }
    target.append(row);
    card.append(target);
    if (work.type === "folder" && id) {
      const link = external("", work.url);
      link.className = "work-folder";
      setControl(link, "folder-open", tr("فتح المجلد: ", "Open folder: ") + nameOf(work));
      card.append(link);
    }
    if (stills.has(id)) {
      target.dataset.clip = id;
      target.addEventListener("pointerenter", () => {
        if (fine.matches) { hoveredPoster = target; syncPreviews(); }
      });
      target.addEventListener("pointerleave", () => { hoveredPoster = null; syncPreviews(); });
      previewObserver.observe(target);
    }
    fragment.append(card);
  });
  grid.append(fragment);
  previewToggle.hidden = !grid.querySelector("[data-clip]");
}

function showSelection(type) {
  selection = type;
  currentWorks = getActiveWorks(type);
  for (const tab of all("[data-selection]")) {
    tab.setAttribute("aria-pressed", String(tab.dataset.selection === type));
    if (tab.dataset.selection === type) grid.setAttribute("aria-labelledby", tab.id);
  }
  $("#viewAll").href = archiveURL(type);
  renderWorks(currentWorks);
}
function showFirstRow() {
  const top = grid.getBoundingClientRect().top - $(".works-toolbar").offsetHeight - 12;
  if (top < 0) window.scrollBy({top, behavior: "instant"});
}
for (const tab of all("[data-selection]")) {
  tab.onclick = () => {
    if (selection === tab.dataset.selection) return;
    showSelection(tab.dataset.selection);
    showFirstRow();
    if (!motion.matches) revealWorkCards();
  };
}
function renderArchive(more = false, animate = false) {
  const type = new URLSearchParams(location.search).get("type") === "ugc" ? "ugc" : "regular";
  currentWorks = works[type].filter((work) => {
    const id = workVideoId(work);
    return id && id !== imageOnlyId;
  });
  const start = more ? archiveShown : 0;
  let previous;
  if (animate && !motion.matches && grid.childElementCount) {
    archiveStage.querySelector(".archive-outgoing")?.remove();
    previous = grid.cloneNode(true);
    previous.removeAttribute("id");
    previous.classList.add("archive-outgoing");
    previous.setAttribute("aria-hidden", "true");
    previous.inert = true;
    previous.querySelectorAll("video").forEach((video) => video.remove());
  }
  if (more) {
    archiveShown += archivePageSize;
    history.replaceState({ ...history.state, archiveShown }, "", location.href);
  }
  renderWorks(currentWorks.slice(start, archiveShown), more);
  if (previous) {
    archiveStage.append(previous);
    previous.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 275, easing: "ease-out" })
      .finished.catch(() => {}).finally(() => previous.remove());
  }
  if (!motion.matches && (animate || more)) revealWorkCards(start);
  for (const control of all("[data-archive-type]")) {
    control.href = archiveURL(control.dataset.archiveType);
    if (control.dataset.archiveType === type) control.setAttribute("aria-current", "page");
    else control.removeAttribute("aria-current");
  }
  const button = $("#archiveMore");
  button.hidden = archiveShown >= currentWorks.length;
  button.onclick = () => renderArchive(true);
  const count = Math.min(archiveShown, currentWorks.length);
  $("#archiveStatus").textContent = tr(
    `${count} من ${currentWorks.length} عمل`,
    `${count} of ${currentWorks.length} works`,
  );
  if (more) grid.children[start]?.querySelector(".poster")?.focus();
}
function revealWorkCards(start = 0) {
  Array.from(grid.children).slice(start).forEach((card, i) => {
    card.animate([
      { opacity: 0.6, transform: "translateY(10px)" },
      { opacity: 1, transform: "none" },
    ], { duration: 325, delay: Math.min(i, 9) * 29, fill: "backwards", easing: "cubic-bezier(.22,.65,.25,1)" });
  });
}
function requestClose() {
  if (!viewer.open || viewer.dataset.closing || viewer.dataset.returning) return;
  if (history.state?.portfolioFilm) {
    viewer.dataset.returning = "1";
    history.back();
  } else dismiss();
}
$("#closeViewer").onclick = requestClose;
$("#closeViewer").replaceChildren(icon("x"));
viewer.addEventListener("cancel", (e) => {
  e.preventDefault();
  requestClose();
});
addEventListener("popstate", (event) => {
  if (viewer.open) {
    delete viewer.dataset.returning;
    dismiss();
    return;
  }
  if (event.state?.portfolioFilm) {
    const work = currentWorks.find(w => workVideoId(w) === event.state.portfolioFilm);
    if (work && opener?.isConnected) openFilm(opener, work);
    return;
  }
  if (archiveStage) {
    archiveShown = event.state?.archiveShown || archivePageSize;
    renderArchive(false, true);
  }
});
for (const btn of all(".shot-button"))
  btn.onclick = () => {
    const img = el("img");
    img.alt = btn.querySelector("img").alt;
    img.src = btn.dataset.imageSrc;
    present(btn, "", img, btn.dataset.downloadSrc, btn.dataset.downloadName);
  };
if ($("#tickerTrack")) {
const brandSet = el("div", "brand-set");
// Compensate for whitespace and different logo proportions without altering the source artwork.
const tickerLogoScale = {
  "mobily.svg": 1.18,
  "ford.svg": 0.92,
  "toyota.svg": 1.06,
  "peugeot.svg": 1.12,
  "jaecoo.svg": 1.08,
  "tamara.svg": 0.96,
  "lulu.png": 0.95,
  "calo.svg": 1.16,
  "aljazira.svg": 1.08,
  "safa.png": 1.45,
  "steviana.png": 1.8,
  "luna-verified.png": 1.24,
  "sharbatly.png": 1.18,
  "telgani.png": 1.28,
  "iu.svg": 1.25,
};
for (const brand of [
  "موبايلي",
  "فورد",
  "ستيفيانا",
  "تويوتا عبداللطيف جميل",
  "لونا",
  "بيجو",
  "الشربتلي",
  "جاكو للسيارات",
  "تمارا",
  "لولو ماركت",
  "كنان",
  "كالو CALO",
  "أسماك السيد",
  "تلقاني",
  "ماكدونالدز",
  "الجزيرة تكافل",
  "اوت باك ستيك هاوس",
  "مياه صفا",
  "معرض الشارقة الدولي للكتاب",
  "الجامعة الإسلامية بالمدينة المنورة",
]) {
  const asset = assets[brand];
  if (!asset) continue;
  const mark = el("span", "brand-mark");
  const hasAlSayedTickerLogo = asset.file === "alsayed-verified.jpg";
  if (hasAlSayedTickerLogo) mark.classList.add("brand-mark--alsayed");
  if (brand === "معرض الشارقة الدولي للكتاب" || brand === "كنان") {
    mark.classList.add("brand-mark--backed");
    mark.style.backgroundColor = asset.background;
  }
  const img = el("img");
  img.src = "assets/work-brands/" + (hasAlSayedTickerLogo ? "alsayed-ticker.png" : asset.file);
  const size = tickerLogoScale[asset.file];
  if (size) img.style.setProperty("--ticker-logo-scale", size);
  img.alt = tr(brand, titles[brand] || brand);
  mark.append(img);
  brandSet.append(mark);
}
const twin = brandSet.cloneNode(true);
twin.ariaHidden = "true";
$("#tickerTrack").append(brandSet, twin, twin.cloneNode(true), twin.cloneNode(true));
$(".ticker").tabIndex = 0;
new IntersectionObserver(([entry]) => {
  entry.target.classList.toggle("ticker-in-view", entry.isIntersecting);
}).observe($(".ticker"));
const count = new Set(
  Object.values(works)
    .flat()
    .filter((w) => w.selected)
    .map((w) => w.brand.replace(/^فعالية /, "")),
).size;
$("#brandCount").dataset.count = String(count);
$("#brandCount").textContent = String(count);
}
document.documentElement.dataset.titleAr = document.title;
applyLanguage(storage("localStorage", "portfolio-language"));
if (archiveStage) {
  if (localFile) for (const link of all('a[href^="./"]'))
    link.href = link.hash ? "index.html" + link.hash : "index.html";
  if (!motion.matches) {
    $(".archive").classList.add("page-turn");
    revealWorkCards();
  }
  for (const filter of all("[data-archive-type]")) {
    filter.addEventListener("click", (event) => {
      if (event.button || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      if (filter.hasAttribute("aria-current")) return;
      history.pushState(null, "", filter.href);
      archiveShown = archivePageSize;
      renderArchive(false, true);
      showFirstRow();
    });
  }
}
$("#language").onclick = () => {
  applyLanguage(tr("en", "ar"));
  storage("localStorage", "portfolio-language", lang);
};
let previousFocus;
function finishLeader() {
  if (!leader || leader.hidden || leader.classList.contains("finish")) return;
  clearInterval(leaderTimer);
  leader.classList.add("finish");
  hero.classList.add("reveal-name");
  setTimeout(
    () => {
      leader.hidden = true;
      for (const section of [$(".site-header"), $("main"), $("footer")])
        section.inert = false;
      if (previousFocus?.isConnected && previousFocus !== document.body)
        previousFocus.focus({ preventScroll: true });
      else if (document.activeElement === leader.querySelector("button"))
        document.activeElement.blur();
    },
    motion.matches ? 0 : 580,
  );
}
if (
  leader &&
  !motion.matches &&
  !location.hash &&
  !storage("sessionStorage", "editorial-leader-v2")
) {
  storage("sessionStorage", "editorial-leader-v2", "1");
  previousFocus = document.activeElement;
  leader.hidden = false;
  for (const section of [$(".site-header"), $("main"), $("footer")])
    section.inert = true;
  leader.querySelector("button").focus({ preventScroll: true });
  let n = 3;
  const label = () => tr(["", "١", "٢", "٣"][n], String(n));
  leader.querySelector("b").textContent = label();
  leaderTimer = setInterval(() => {
    n--;
    if (n) leader.querySelector("b").textContent = label();
    else finishLeader();
  }, 500);
  leader.querySelector("button").onclick = finishLeader;
  leader.addEventListener("keydown", (e) => {
    if (e.key === "Escape") finishLeader();
  });
}
const intro = $("#introVideo");
const reel = $("#portfolioReel");
if (reel) {
  const updateReelDuration = () => {
    if (!Number.isFinite(reel.duration)) return;
    const seconds = Math.floor(reel.duration), label = $("#reelDuration");
    if (!label) return;
    label.textContent = Math.floor(seconds / 60) + ":" + String(seconds % 60).padStart(2, "0");
    label.hidden = false;
  };
  reel.addEventListener("loadedmetadata", updateReelDuration);
  updateReelDuration();
}
if (motion.matches && intro) {
  intro.removeAttribute("autoplay");
  intro.pause();
}
for (const video of all(".media-frame video"))
  video.addEventListener("play", () =>
    all(".media-frame video").forEach((o) => {
      if (o !== video) o.pause();
    }),
  );
let queued = false;
function scrollState() {
  queued = false;
  topLink?.classList.toggle("on", scrollY > 280);
  if (!hero) return;
  const y = motion.matches ? 0 : Math.min(scrollY, hero.clientHeight);
  hero.style.setProperty("--depth", y * (fine.matches ? 0.1 : 0.035) + "px");
  hero.style.setProperty(
    "--portrait-depth",
    y * (fine.matches ? 0.25 : 0.08) + "px",
  );
}
addEventListener(
  "scroll",
  () => {
    if (!queued) {
      queued = true;
      requestAnimationFrame(scrollState);
    }
  },
  { passive: true },
);
scrollState();
if (!motion.matches) {
  const io = new IntersectionObserver((entries) =>
    entries.forEach(({ target, isIntersecting }) => {
      if (isIntersecting) {
        target.classList.add("page-turn");
        io.unobserve(target);
      }
    }),
    { rootMargin: "0px 0px -13% 0px" },
  );
  all("main > section:not(.hero)").forEach((section) => {
    section.classList.add("page-ready");
    io.observe(section);
  });
}
if (!motion.matches) {
  const io = new IntersectionObserver((entries) =>
    entries.forEach(({ target, isIntersecting }) => {
      if (!isIntersecting) return;
      io.unobserve(target);
      const start = performance.now(),
        end = Number(target.dataset.count);
      function tick(now) {
        const t = motion.matches ? 1 : Math.min(1, Math.max(0, (now - start) / 1900));
        const value = t === 1 ? end : Math.floor(end * (1 - Math.pow(1 - t, 2)));
        target.textContent = value + (end === 500 ? "+" : "");
        if (t < 1) requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
    }), { threshold: 0.9, rootMargin: "0px 0px -8% 0px" },
  );
  all("[data-count]").forEach((n) => {
    n.textContent = n.dataset.count === "500" ? "0+" : "0";
    io.observe(n);
  });
  if (fine.matches) {
    const cursor = el("span", "cursor-word");
    cursor.ariaHidden = "true";
    document.body.append(cursor);
    const cta = $(".hero-actions a");
    if (cta) {
    cta.onpointermove = (e) => {
      if (!hoverReady()) return;
      const r = cta.getBoundingClientRect();
      cta.style.translate =
        (e.clientX - r.left - r.width / 2) * 0.24 +
        "px " +
        (e.clientY - r.top - r.height / 2) * 0.25 +
        "px";
    };
    cta.onpointerleave = () => (cta.style.translate = "");
    }
    $("#works").onpointermove = (e) => {
      const active =
        hoverReady() &&
        !viewer.open &&
        Boolean(e.target.closest("button.poster"));
      cursor.classList.toggle("active", active);
      if (active) {
        cursor.textContent = tr("شاهد", "Play");
        cursor.style.transform =
          "translate(" + (e.clientX + 10) + "px," + (e.clientY + 10) + "px)";
      }
    };
    $("#works").onpointerleave = () => cursor.classList.remove("active");
    viewer.addEventListener("close", () => cursor.classList.remove("active"));
  }
}
motion.addEventListener("change", () => {
  scrollState();
  if (!motion.matches) return;
  finishLeader();
  stopPreview?.();
  intro?.removeAttribute("autoplay");
  intro?.pause();
  const cta = $(".hero-actions a");
  if (cta) cta.style.translate = "";
  $(".cursor-word")?.classList.remove("active");
});
