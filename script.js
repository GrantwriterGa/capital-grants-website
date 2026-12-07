/* Capital Grants website interactions.
   Edit the quiz questions or contact email below. No other changes needed. */

// ---- Settings you edit ----
var CONTACT_EMAIL = "hello@yourdomain.com"; // PLACEHOLDER: your real email

var QUIZ_QUESTIONS = [
  "Do you have a clear, written mission statement?",
  "Are you a registered 501(c)(3) or a registered business?",
  "Do you have a current budget for the project you want funded?",
  "Do you track your results with numbers?",
  "Do you have two years of financial statements?"
];

var QUIZ_RESULTS = {
  high: {
    headline: "You are ready to apply.",
    advice: "You have the core documents funders ask for. Book a consult and we will build your funding plan."
  },
  mid: {
    headline: "You are close.",
    advice: "A few gaps stand between you and a strong application. Our Readiness Review closes those gaps in two weeks."
  },
  low: {
    headline: "Start with the basics.",
    advice: "Funders will ask for documents you do not have yet. We will help you prepare each one before you apply."
  }
};
// ---- End of settings ----

document.addEventListener("DOMContentLoaded", function () {

  // Footer year
  document.getElementById("year").textContent = new Date().getFullYear();

  // Header shadow on scroll
  var header = document.querySelector(".site-header");
  window.addEventListener("scroll", function () {
    header.classList.toggle("scrolled", window.scrollY > 10);
  });

  // Mobile menu
  var toggle = document.querySelector(".menu-toggle");
  var nav = document.querySelector(".main-nav");
  toggle.addEventListener("click", function () {
    var open = nav.classList.toggle("open");
    toggle.classList.toggle("open", open);
    toggle.setAttribute("aria-expanded", open);
  });
  nav.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () {
      nav.classList.remove("open");
      toggle.classList.remove("open");
    });
  });

  // Scroll reveal and counters
  var counted = false;
  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("visible");
      if (entry.target.classList.contains("stat") && !counted) {
        counted = true;
        document.querySelectorAll(".stat-num").forEach(animateCount);
      }
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.15 });
  document.querySelectorAll(".reveal").forEach(function (el) { observer.observe(el); });

  function animateCount(el) {
    var target = parseInt(el.dataset.target, 10);
    var prefix = el.dataset.prefix || "";
    var suffix = el.dataset.suffix || "";
    var start = null;
    var duration = 1600;
    function step(time) {
      if (!start) start = time;
      var progress = Math.min((time - start) / duration, 1);
      var eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = prefix + Math.round(target * eased) + suffix;
      if (progress < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  // Active nav link
  var sections = document.querySelectorAll("main section[id]");
  window.addEventListener("scroll", function () {
    var pos = window.scrollY + 120;
    sections.forEach(function (sec) {
      var link = nav.querySelector('a[href="#' + sec.id + '"]');
      if (!link) return;
      link.classList.toggle("current", pos >= sec.offsetTop && pos < sec.offsetTop + sec.offsetHeight);
    });
  });

  // Service tabs
  document.querySelectorAll(".tab").forEach(function (tab) {
    tab.addEventListener("click", function () {
      document.querySelectorAll(".tab").forEach(function (t) {
        t.classList.remove("active");
        t.setAttribute("aria-selected", "false");
      });
      document.querySelectorAll(".tab-panel").forEach(function (p) { p.classList.remove("active"); });
      tab.classList.add("active");
      tab.setAttribute("aria-selected", "true");
      document.getElementById("panel-" + tab.dataset.tab).classList.add("active");
    });
  });

  // Readiness quiz
  var quiz = document.getElementById("quiz");
  var result = document.getElementById("quizResult");
  var qIndex = 0;
  var score = 0;

  function showQuestion() {
    document.getElementById("quizQuestion").textContent = QUIZ_QUESTIONS[qIndex];
    document.getElementById("quizCount").textContent = "Question " + (qIndex + 1) + " of " + QUIZ_QUESTIONS.length;
    document.getElementById("quizBar").style.width = (qIndex / QUIZ_QUESTIONS.length * 100) + "%";
  }

  function showResult() {
    var total = QUIZ_QUESTIONS.length;
    var r = score >= total ? QUIZ_RESULTS.high : (score >= total - 2 ? QUIZ_RESULTS.mid : QUIZ_RESULTS.low);
    document.getElementById("quizScore").textContent = score + " / " + total;
    document.getElementById("quizHeadline").textContent = r.headline;
    document.getElementById("quizAdvice").textContent = r.advice;
    quiz.hidden = true;
    result.hidden = false;
  }

  quiz.querySelectorAll("[data-answer]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      if (btn.dataset.answer === "yes") score++;
      qIndex++;
      if (qIndex < QUIZ_QUESTIONS.length) showQuestion(); else showResult();
    });
  });

  document.getElementById("quizRestart").addEventListener("click", function () {
    qIndex = 0;
    score = 0;
    result.hidden = true;
    quiz.hidden = false;
    showQuestion();
  });
  showQuestion();

  // Testimonial slider
  var slides = document.querySelectorAll(".slide");
  var dotsWrap = document.getElementById("sliderDots");
  var current = 0;
  var timer;

  slides.forEach(function (_, i) {
    var dot = document.createElement("button");
    dot.setAttribute("aria-label", "Show testimonial " + (i + 1));
    dot.addEventListener("click", function () { goTo(i); restart(); });
    dotsWrap.appendChild(dot);
  });

  function goTo(i) {
    slides[current].classList.remove("active");
    dotsWrap.children[current].classList.remove("active");
    current = (i + slides.length) % slides.length;
    slides[current].classList.add("active");
    dotsWrap.children[current].classList.add("active");
  }
  function restart() {
    clearInterval(timer);
    timer = setInterval(function () { goTo(current + 1); }, 7000);
  }
  document.getElementById("prevSlide").addEventListener("click", function () { goTo(current - 1); restart(); });
  document.getElementById("nextSlide").addEventListener("click", function () { goTo(current + 1); restart(); });
  goTo(0);
  restart();

  // Pricing buttons preselect the service in the form
  document.querySelectorAll("[data-package]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      document.querySelector('select[name="package"]').value = btn.dataset.package;
    });
  });

  // Two-step intake form
  var form = document.getElementById("intakeForm");
  var steps = form.querySelectorAll(".form-step");
  var labels = form.querySelectorAll(".form-step-label");
  var errorBox = document.getElementById("formError");

  function showStep(n) {
    steps.forEach(function (s) { s.classList.toggle("active", s.dataset.step === String(n)); });
    labels.forEach(function (l) { l.classList.toggle("active", parseInt(l.dataset.stepLabel, 10) <= n); });
    errorBox.textContent = "";
  }

  function validStep1() {
    var ok = true;
    steps[0].querySelectorAll("[required]").forEach(function (field) {
      var bad = !field.value.trim() || (field.type === "email" && !/^\S+@\S+\.\S+$/.test(field.value));
      field.classList.toggle("invalid", bad);
      if (bad) ok = false;
    });
    return ok;
  }

  document.getElementById("toStep2").addEventListener("click", function () {
    if (validStep1()) showStep(2);
    else errorBox.textContent = "Please fill in each field with a valid entry.";
  });
  document.getElementById("backStep1").addEventListener("click", function () { showStep(1); });

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var d = new FormData(form);
    var body =
      "Name: " + d.get("name") + "\n" +
      "Email: " + d.get("email") + "\n" +
      "Organization: " + d.get("org") + "\n" +
      "Type: " + d.get("type") + "\n" +
      "Service: " + d.get("package") + "\n" +
      "Funding goal: " + d.get("goal") + "\n" +
      "Next deadline: " + (d.get("deadline") || "Not known") + "\n\n" +
      d.get("message");
    var subject = "Consult request from " + d.get("org");
    window.location.href = "mailto:" + CONTACT_EMAIL +
      "?subject=" + encodeURIComponent(subject) +
      "&body=" + encodeURIComponent(body);
    steps.forEach(function (s) { s.classList.remove("active"); });
    form.querySelector(".form-steps").hidden = true;
    document.getElementById("formSuccess").hidden = false;
  });
});
