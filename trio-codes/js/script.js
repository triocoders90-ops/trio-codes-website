/* ==========================================================================
   TRIO CODES — configuration
   Replace every value below with your real links. Nothing else in this
   file needs to change for basic link updates.
   ========================================================================== */
const LINKS = {
  instagram:  "https://www.instagram.com/trio.codes?igsh=MWhibGFkaWdjbW9hdg%3D%3D&utm_source=qr",
  threads:    "https://www.threads.com/@trio.codes",
  github:     "https://github.com/triocoders90-ops/100-Days-of-DSA-/tree/main",
  linkedin:   "PASTE_LINKEDIN_URL_HERE",
  dsaJourney: "https://github.com/triocoders90-ops/100-Days-of-DSA-/tree/main",
  dsaRoadmap: "PASTE_DSA_ROADMAP_URL_HERE",
  complexity: "PASTE_COMPLEXITY_URL_HERE",
  python:     "https://github.com/triocoders90-ops/Python-Learning",
  day01:      "https://github.com/triocoders90-ops/100-Days-of-DSA-/blob/main/Day-01",
  day02:      "https://github.com/triocoders90-ops/100-Days-of-DSA-/blob/main/Day%20-02",
  day03:      "https://github.com/triocoders90-ops/100-Days-of-DSA-/blob/main/Day%20-%2003"
};

/* Update this single number as the series progresses. Everything else
   (progress bar, percentage, "Day X/100" labels) recalculates itself. */
const currentDay = 3;

/* ==========================================================================
   Wire up LINKS to every [data-link] element
   ========================================================================== */
function applyLinks() {
  document.querySelectorAll("[data-link]").forEach((el) => {
    const key = el.getAttribute("data-link");
    const url = LINKS[key];
    if (!url) return;

    if (!url.startsWith("PASTE_")) {
      el.setAttribute("href", url);
    } else {
      // No real URL yet — keep it visibly inert instead of a dead "#" link.
      el.setAttribute("aria-disabled", "true");
      el.addEventListener("click", (e) => {
        e.preventDefault();
      });
    }
  });
}

/* ==========================================================================
   100 Days of DSA — progress bar
   ========================================================================== */
function renderProgress() {
  const total = 100;
  const clamped = Math.min(Math.max(currentDay, 0), total);
  const percent = Math.round((clamped / total) * 100);
  const padded = String(clamped).padStart(2, "0");

  const fill = document.getElementById("progressFill");
  const percentLabel = document.getElementById("progressPercent");
  const dayNow = document.getElementById("dayNow");
  const dayBadgeInline = document.getElementById("dayBadgeInline");
  const wrap = document.getElementById("progressWrap");

  if (fill) {
    // Delay so the CSS transition animates on load.
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        fill.style.width = percent + "%";
      });
    });
  }
  if (percentLabel) percentLabel.textContent = percent + "%";
  if (dayNow) dayNow.textContent = padded;
  if (dayBadgeInline) dayBadgeInline.textContent = padded;
  if (wrap) {
    wrap.setAttribute("aria-valuenow", String(percent));
    wrap.setAttribute("aria-valuetext", `Day ${padded} of 100 complete`);
  }
}

/* ==========================================================================
   Roadmap tree toggle
   ========================================================================== */
function initRoadmapToggle() {
  const toggle = document.getElementById("roadmapToggle");
  const tree = document.getElementById("roadmapTree");
  if (!toggle || !tree) return;

  toggle.addEventListener("click", () => {
    const isOpen = toggle.getAttribute("aria-expanded") === "true";
    toggle.setAttribute("aria-expanded", String(!isOpen));
    tree.hidden = isOpen;
  });
}

/* ==========================================================================
   Toast helper
   ========================================================================== */
let toastTimer;
function showToast(message) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("is-visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove("is-visible");
  }, 2200);
}

/* ==========================================================================
   Copy link + Web Share API
   ========================================================================== */
function initCopyAndShare() {
  const copyBtn = document.getElementById("copyLinkBtn");
  const shareBtn = document.getElementById("shareBtn");

  if (copyBtn) {
    copyBtn.addEventListener("click", async () => {
      const url = window.location.href;
      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(url);
        } else {
          const textarea = document.createElement("textarea");
          textarea.value = url;
          textarea.style.position = "fixed";
          textarea.style.opacity = "0";
          document.body.appendChild(textarea);
          textarea.select();
          document.execCommand("copy");
          document.body.removeChild(textarea);
        }
        showToast("Link copied! 🚀");
      } catch (err) {
        showToast("Couldn't copy — copy it from the address bar.");
      }
    });
  }

  if (shareBtn) {
    if (!navigator.share) {
      shareBtn.style.display = "none";
    } else {
      shareBtn.addEventListener("click", async () => {
        try {
          await navigator.share({
            title: "TRIO CODES 🚀",
            text: "Building skills in public — one problem at a time.",
            url: window.location.href
          });
        } catch (err) {
          // User cancelled the share sheet — no action needed.
        }
      });
    }
  }
}

/* ==========================================================================
   Scroll reveal
   ========================================================================== */
function initScrollReveal() {
  const items = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window) || items.length === 0) {
    items.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );

  items.forEach((el) => observer.observe(el));
}

/* ==========================================================================
   Footer year
   ========================================================================== */
function setFooterYear() {
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
}

/* ==========================================================================
   Init
   ========================================================================== */
document.addEventListener("DOMContentLoaded", () => {
  applyLinks();
  renderProgress();
  initRoadmapToggle();
  initCopyAndShare();
  initScrollReveal();
  setFooterYear();
});
