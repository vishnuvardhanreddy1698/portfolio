/* =========================================================
   Vishnu — portfolio scripts
   Vanilla JS, no dependencies.
   ========================================================= */
(function () {
  "use strict";

  var root = document.documentElement;
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Theme ---------- */
  var themeBtn = document.getElementById("themeBtn");
  var stored = null;
  try { stored = localStorage.getItem("theme"); } catch (e) {}
  var systemLight = window.matchMedia("(prefers-color-scheme: light)").matches;

  function setTheme(theme) {
    root.setAttribute("data-theme", theme);
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", theme === "light" ? "#f6f7fb" : "#08090d");
    try { localStorage.setItem("theme", theme); } catch (e) {}
    if (themeBtn) {
      themeBtn.setAttribute("aria-label", theme === "light" ? "Switch to dark theme" : "Switch to light theme");
    }
  }

  setTheme(stored || (systemLight ? "light" : "dark"));

  if (themeBtn) {
    themeBtn.addEventListener("click", function () {
      setTheme(root.getAttribute("data-theme") === "light" ? "dark" : "light");
    });
  }

  /* ---------- Sticky nav ---------- */
  var nav = document.getElementById("nav");
  var onScroll = function () {
    if (!nav) return;
    nav.classList.toggle("is-stuck", window.scrollY > 12);
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  /* ---------- Mobile menu ---------- */
  var burger = document.getElementById("burger");
  var navLinks = document.getElementById("navLinks");

  function closeMenu() {
    if (!navLinks || !burger) return;
    navLinks.classList.remove("open");
    burger.setAttribute("aria-expanded", "false");
    burger.setAttribute("aria-label", "Open menu");
  }

  if (burger && navLinks) {
    burger.addEventListener("click", function () {
      var open = navLinks.classList.toggle("open");
      burger.setAttribute("aria-expanded", open ? "true" : "false");
      burger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    });

    navLinks.addEventListener("click", function (e) {
      if (e.target.closest("a")) closeMenu();
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeMenu();
    });
  }

  /* ---------- Reveal on scroll ---------- */
  var revealables = document.querySelectorAll(".reveal");

  if (reduceMotion || !("IntersectionObserver" in window)) {
    revealables.forEach(function (el) { el.classList.add("in"); });
  } else {
    var revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          revealObserver.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.12 });

    revealables.forEach(function (el) { revealObserver.observe(el); });
  }

  /* ---------- Active nav link ---------- */
  var sections = Array.prototype.slice.call(document.querySelectorAll("main section[id]"));
  var links = Array.prototype.slice.call(document.querySelectorAll('.nav-links a[href^="#"]'));

  if ("IntersectionObserver" in window && sections.length && links.length) {
    var activeObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var id = entry.target.getAttribute("id");
        links.forEach(function (link) {
          link.classList.toggle("is-active", link.getAttribute("href") === "#" + id);
        });
      });
    }, { rootMargin: "-45% 0px -50% 0px", threshold: 0 });

    sections.forEach(function (s) { activeObserver.observe(s); });
  }

  /* ---------- Rotating role ---------- */
  var rotator = document.getElementById("rotator");
  var roles = ["Web Developer", "Student", "Front-End Designer", "Problem Solver"];

  if (rotator && !reduceMotion) {
    var roleIndex = 0, charIndex = roles[0].length, deleting = false;

    var tick = function () {
      var word = roles[roleIndex];

      if (!deleting) {
        charIndex++;
        if (charIndex >= word.length) {
          charIndex = word.length;
          deleting = true;
          rotator.textContent = word;
          return setTimeout(tick, 1600);
        }
      } else {
        charIndex--;
        if (charIndex <= 0) {
          charIndex = 0;
          deleting = false;
          roleIndex = (roleIndex + 1) % roles.length;
          rotator.textContent = "";
          return setTimeout(tick, 260);
        }
      }

      rotator.textContent = word.slice(0, charIndex);
      setTimeout(tick, deleting ? 38 : 72);
    };

    setTimeout(tick, 1400);
  }

  /* ---------- Resume availability ---------- */
  var resumeLinks = document.querySelectorAll("[data-resume]");
  var resumeNote = document.getElementById("resumeNote");

  if (resumeLinks.length && location.protocol !== "file:") {
    fetch("resume.pdf", { method: "HEAD", cache: "no-store" })
      .then(function (res) {
        if (!res.ok) throw new Error("missing");
      })
      .catch(function () {
        resumeLinks.forEach(function (link) {
          link.setAttribute("data-missing", "true");
          link.setAttribute("aria-disabled", "true");
          if (link.classList.contains("btn")) link.classList.add("is-disabled");
        });
        if (resumeNote) {
          resumeNote.textContent = "The PDF hasn't been uploaded yet — add resume.pdf to the site folder to turn this on.";
        }
      });
  }

  resumeLinks.forEach(function (link) {
    link.addEventListener("click", function (e) {
      if (link.getAttribute("data-missing") === "true") {
        e.preventDefault();
        if (resumeNote) {
          resumeNote.textContent = "Resume PDF isn't uploaded yet. Drop resume.pdf next to index.html and this button will work.";
          resumeNote.classList.add("warn");
        }
      }
    });
  });

  /* ---------- Contact form -> mailto ---------- */
  var form = document.getElementById("contactForm");
  var formNote = document.getElementById("formNote");

  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();

      var name = form.elements.name.value.trim();
      var email = form.elements.email.value.trim();
      var message = form.elements.message.value.trim();

      if (!name || !email || !message || email.indexOf("@") === -1) {
        if (formNote) {
          formNote.textContent = "Please fill in your name, a valid email and a message.";
          formNote.classList.remove("ok");
        }
        return;
      }

      var subject = encodeURIComponent("Portfolio enquiry from " + name);
      var body = encodeURIComponent(message + "\n\n— " + name + "\n" + email);

      window.location.href = "mailto:vardhanvishnu046046@gmail.com?subject=" + subject + "&body=" + body;

      if (formNote) {
        formNote.textContent = "Opening your email app… if nothing happens, write to vardhanvishnu046046@gmail.com.";
        formNote.classList.add("ok");
      }
      form.reset();
    });
  }

  /* ---------- Year ---------- */
  var year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());
})();
