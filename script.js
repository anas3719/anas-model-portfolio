"use strict";
const $ = (s) => document.querySelector(s);
const all = (s) => Array.from(document.querySelectorAll(s));
const motion = matchMedia("(prefers-reduced-motion:reduce)");
const fine = matchMedia("(hover:hover) and (pointer:fine)");
const works = window.portfolioWorks;
const assets = window.portfolioBrandAssets;
const stills = new Set([
  "1M_14DBRoySVO7x7sJr_Qt-54T1hMA2je",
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
  viewerFlight,
  stopPreview;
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
[document.body, $("#works"), $(".portfolio-reel")].filter(Boolean).forEach(surface => {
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
  for (const shelf of all("[data-shelf]")) renderWorks(shelf);
  if ($("#archiveGrid")) renderArchive();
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
  stopPreview?.();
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
    viewer.style.removeProperty("--archive-film-ratio");
    $("#viewerMedia").replaceChildren();
    releaseFilm = null;
    opener?.focus({ preventScroll: true });
  };
  await viewerFlight;
  const returning = posterFlight(opener, true);
  if (returning) {
    viewer.classList.remove("curtain-up", "native-backdrop");
    await returning;
  }
  finish();
}
function openNativeFilm(target, work, id, src, tapFocus) {
  const movie = el("video", "full-film");
  const cover = el("img", "film-cover");
  const status = el("span", "film-status", tr("تحميل الإعلان…", "Loading film…"));
  cover.alt = "";
  const artwork = target.closest(".work-card")?.querySelector(".poster-art");
  cover.src = artwork?.currentSrc || artwork?.src || "assets/editorial/folder-art.svg";
  if (artwork?.classList.contains("brand-fallback")) cover.classList.add("film-cover-logo");
  movie.poster = cover.src;
  movie.controls = true;
  movie.playsInline = true;
  movie.preload = "auto";
  movie.setAttribute("aria-label", nameOf(work));
  status.setAttribute("role", "status");
  const stage = document.createDocumentFragment();
  stage.append(movie, cover, status);
  const ratio = window.archiveFilmRatios?.[id];
  if (ratio > 0) viewer.style.setProperty("--archive-film-ratio", ratio);
  else movie.addEventListener("loadedmetadata", () => {
    if (movie.videoHeight > 0) viewer.style.setProperty("--archive-film-ratio", movie.videoWidth / movie.videoHeight);
  }, { once: true });
  viewer.classList.add("film-viewer", "native-film");
  present(target, nameOf(work), stage, null, null, tapFocus);
  let closing = false;
  releaseFilm = () => {
    closing = true;
    movie.pause();
    movie.removeAttribute("src");
    movie.load();
  };
  requestAnimationFrame(() => requestAnimationFrame(() => {
    if (!closing) viewer.classList.add("native-backdrop");
  }));
  const arrived = Promise.resolve(viewerFlight).then(() => {
    if (!closing) viewer.classList.add("curtain-up");
  });
  movie.addEventListener("loadeddata", async () => {
    await arrived;
    if (closing) return;
    viewer.classList.add("film-ready");
    status.hidden = true;
    movie.play().catch(() => {});
  }, { once: true });
  movie.addEventListener("error", () => {
    if (!closing) status.textContent = tr("تعذّر تشغيل الإعلان هنا.", "This film could not be played.");
  });
  movie.src = src;
}
function openFilm(target, w, tapFocus = false) {
  const v = getWorkVideo(w);
  if (!v) return;
  const id = workVideoId(w);
  if (!id) return;
  const mediaFile = window.portfolioMediaFiles?.[id];
  if (mediaFile) return openNativeFilm(target, w, id, new URL(mediaFile, window.portfolioMediaBase).href, tapFocus);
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
function renderWorks(shelf, archiveRows, append = false) {
  stopPreview?.();
  const grid = shelf.querySelector(".work-grid");
  const fragment = document.createDocumentFragment();
  const offset = append ? grid.childElementCount : 0;
  const list = archiveRows ?? getActiveWorks(shelf.dataset.shelf),
    sea = list.find((w) => w.brand === "عينك على البحر"),
    event = !archiveRows && list.find((w) => w.brand === "فعالية عينك على البحر");
  list
    .filter((w) => !(sea && w === event))
    .forEach((w, i) => {
      const id = workVideoId(w),
        asset = assets[w.brand];
      const card = el("article", "work-card"),
        target = id ? el("button", "poster") : external("", w.url);
      target.className = "poster";
      target.setAttribute(
        "aria-label",
        (id ? tr("تشغيل: ", "Play: ") : tr("فتح المجلد: ", "Open folder: ")) +
          nameOf(w),
      );
      if (id) {
        target.type = "button";
        target.onclick = (event) => {
          const touch = event.pointerType === "touch" ||
            (!event.pointerType && event.detail > 0 && !fine.matches);
          openFilm(target, w, touch);
        };
      }
      const poster = el("img", "poster-art");
      poster.alt = "";
      poster.loading = archiveRows && i < 8 ? "eager" : "lazy";
      if (stills.has(id) || stillOnly.has(id)) poster.src = "assets/editorial/still-" + id + ".jpg";
      else if (asset) {
        poster.src = "assets/work-brands/" + asset.file;
        poster.classList.add("brand-fallback");
        target.classList.add("poster-brand-art");
        target.style.setProperty("--poster-brand", asset.background);
        if (/^#[\da-f]{6}$/i.test(asset.background) &&
          asset.background.slice(1).match(/../g).every((part) => parseInt(part, 16) < 46)) {
          target.classList.add("poster-brand-low-key");
        }
      } else poster.src = "assets/editorial/folder-art.svg";
      if (id === "1276Uk2xIDt4BI8gPD9agCKsXXLusIKcR")
        poster.src = "assets/editorial/photo-24-960.webp";
      poster.addEventListener(
        "error",
        () => {
          poster.src = "assets/editorial/folder-art.svg";
          poster.classList.remove("brand-fallback");
          target.classList.remove("poster-brand-art");
          target.classList.remove("poster-brand-low-key");
        },
        { once: true },
      );
      target.append(poster);
      if (id) {
        const play = el("b", "", "▶");
        play.ariaHidden = "true";
        target.append(play);
      }
      const row = el("span", "work-info");
      const number = el("small", "work-no", String(offset + fragment.childElementCount + 1).padStart(2, "0"));
      number.dir = "ltr";
      row.append(
        number,
        el("strong", w === sea ? "poster-name editorial-wordmark" : "poster-name", nameOf(w)),
      );
      if (asset && (stills.has(id) || stillOnly.has(id))) {
        const mark = el("img", "poster-logo");
        mark.src = "assets/work-brands/" + asset.file;
        if (asset.file === "yusrayn.jpg" || asset.file === "watan-bila-mukhalif.png")
          mark.classList.add("poster-logo-owner");
        if (asset.file === "watan-bila-mukhalif.png") mark.classList.add("poster-logo-watan");
        mark.alt = "";
        mark.loading = "lazy";
        mark.style.backgroundColor = asset.background;
        row.append(mark);
      }
      target.append(row);
      const links = el("div", "work-links");
      if (w.type === "folder")
        links.append(external(tr("فتح المجلد ↗", "Open folder ↗"), w.url));
      if (w === sea && event) {
        const alt = el("button", "", tr("مشاهدة الفعالية", "Watch the event"));
        alt.onclick = () => openFilm(alt, event);
        links.append(alt);
      }
      if (stills.has(id)) {
        let clip, timer;
        const stop = () => {
          clearTimeout(timer);
          if (clip) {
            clip.pause();
            clip.removeAttribute("src");
            clip.load();
            clip.remove();
            clip = null;
          }
          if (stopPreview === stop) stopPreview = null;
        };
        target.addEventListener("pointerenter", () => {
          if (!hoverReady() || viewer.open) return;
          stopPreview?.();
          stopPreview = stop;
          timer = setTimeout(() => {
            clip = el("video", "poster-preview");
            clip.muted = true;
            clip.loop = true;
            clip.playsInline = true;
            clip.preload = "none";
            clip.src = "assets/editorial/clip-" + id + ".mp4";
            target.prepend(clip);
            clip.play().catch(stop);
          }, 240);
        });
        target.addEventListener("pointerleave", stop);
      }
      card.append(target, links);
      fragment.append(card);
    });
  if (append) grid.append(fragment);
  else grid.replaceChildren(fragment);
}
const archivePageSize = 16;
let archiveShown = archivePageSize;
const archiveStage = $("#archiveStage");
const imageOnlyId = "1IgTGmvJYQl9U4PWW9fCPIYHBJXZEAkvy";
function renderArchive(more = false, animate = false) {
  const requested = new URLSearchParams(location.search).get("type");
  const type = ["regular", "ugc"].includes(requested) ? requested : "all";
  const rows = (type === "all" ? [...works.regular, ...works.ugc] : works[type])
    .filter((work) => { const id = workVideoId(work); return id && id !== imageOnlyId; });
  const start = more ? archiveShown : 0;
  const grid = $("#archiveGrid");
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
  if (more) archiveShown += archivePageSize;
  const batch = rows.slice(start, archiveShown);
  renderWorks($("#works"), batch, more);
  if (previous) {
    archiveStage.append(previous);
    previous.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 275, easing: "ease-out" })
      .finished.catch(() => {}).finally(() => previous.remove());
  }
  if (!motion.matches && (animate || more)) revealArchiveCards(start);
  for (const control of all("[data-archive-type]")) {
    if (control.dataset.archiveType === type) control.setAttribute("aria-current", "page");
    else control.removeAttribute("aria-current");
  }
  const button = $("#archiveMore");
  button.hidden = archiveShown >= rows.length;
  button.onclick = () => renderArchive(true);
  $("#archiveStatus").textContent = tr(
    `${Math.min(archiveShown, rows.length)} من ${rows.length} عمل`,
    `${Math.min(archiveShown, rows.length)} of ${rows.length} works`,
  );
  if (more) $("#archiveGrid").children[start]?.querySelector(".poster")?.focus();
}
function revealArchiveCards(start = 0) {
  Array.from($("#archiveGrid").children).slice(start).forEach((card, i) => {
    card.animate([
      { opacity: 0.6, transform: "translateY(10px)" },
      { opacity: 1, transform: "none" },
    ], { duration: 325, delay: Math.min(i, 9) * 29, fill: "backwards", easing: "cubic-bezier(.22,.65,.25,1)" });
  });
}
for (const shelf of all("[data-shelf]")) {
  const rail = shelf.querySelector(".work-grid");
  for (const button of shelf.querySelectorAll("[data-scroll]")) {
    button.onclick = () =>
      rail.scrollBy({
        left:
          Number(button.dataset.scroll) *
          rail.clientWidth *
          0.83 *
          (lang === "ar" ? -1 : 1),
        behavior: motion.matches ? "instant" : "smooth",
      });
  }
  const syncArrows = () => {
    const position = Math.abs(rail.scrollLeft);
    shelf
      .querySelector('[data-scroll="-1"]')
      .setAttribute("aria-disabled", String(position < 2));
    shelf
      .querySelector('[data-scroll="1"]')
      .setAttribute(
        "aria-disabled",
        String(position >= rail.scrollWidth - rail.clientWidth - 2),
      );
  };
  rail.addEventListener("scroll", syncArrows, { passive: true });
  new ResizeObserver(syncArrows).observe(rail);
  new MutationObserver(syncArrows).observe(rail, { childList: true });
}
$("#closeViewer").onclick = dismiss;
viewer.addEventListener("cancel", (e) => {
  e.preventDefault();
  dismiss();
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
  if (!motion.matches) {
    $(".archive").classList.add("page-turn");
    revealArchiveCards();
  }
  for (const filter of all("[data-archive-type]")) {
    filter.addEventListener("click", (event) => {
      if (event.button || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      if (filter.hasAttribute("aria-current")) return;
      history.pushState(null, "", filter.href);
      archiveShown = archivePageSize;
      renderArchive(false, true);
    });
  }
  addEventListener("popstate", () => {
    archiveShown = archivePageSize;
    renderArchive(false, true);
  });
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
  $(".back-to-top")?.classList.toggle("on", scrollY > 280);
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
