/* Capital Grants website interactions. */

// ---- Settings you edit ----
var CONTACT_EMAIL = "grantwriterga@gmail.com";

// Paste your booking page link between the quotes, for example a Calendly link.
// Leave the quotes empty and every consult button jumps to the contact form.
var BOOKING_URL = "https://calendly.com/capitalgrants/30min";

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
    advice: "You have the core documents funders ask for. Book a free consult and I will build your funding plan."
  },
  mid: {
    headline: "You are close.",
    advice: "A few gaps stand between you and a strong application. A readiness review closes those gaps."
  },
  low: {
    headline: "Start with the basics.",
    advice: "Funders will ask for documents you do not have yet. I will help you prepare each one before you apply."
  }
};
// ---- End of settings ----

// Sends an event to Google Analytics 4 or Plausible, if either is installed.
function track(name, details) {
  details = details || {};
  if (typeof window.gtag === "function") window.gtag("event", name, details);
  if (typeof window.plausible === "function") window.plausible(name, { props: details });
}

(function () {

  document.getElementById("year").textContent = new Date().getFullYear();

  // Track clicks on any link or button marked with data-track
  document.querySelectorAll("[data-track]").forEach(function (el) {
    el.addEventListener("click", function () {
      track(el.dataset.track, { location: el.dataset.location || "" });
    });
  });

  // Consult buttons go to the booking page once BOOKING_URL is set
  if (BOOKING_URL) {
    document.querySelectorAll(".js-book").forEach(function (btn) {
      btn.href = BOOKING_URL;
      btn.target = "_blank";
      btn.rel = "noopener";
    });
  }

  // Highlight the current section in the desktop menu
  var nav = document.querySelector(".main-nav");
  var sections = document.querySelectorAll("main section[id]");
  window.addEventListener("scroll", function () {
    var pos = window.scrollY + 120;
    sections.forEach(function (sec) {
      var link = nav.querySelector('a[href="#' + sec.id + '"]');
      if (!link) return;
      link.classList.toggle("current", pos >= sec.offsetTop && pos < sec.offsetTop + sec.offsetHeight);
    });
  }, { passive: true });

  // Readiness check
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
    track("readiness_complete", { score: score });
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

  // Two-step consult form
  var form = document.getElementById("intakeForm");
  var steps = form.querySelectorAll(".form-step");
  var labels = form.querySelectorAll(".form-step-label");
  var errorBox = document.getElementById("formError");
  var emailPattern = /^\S+@\S+\.\S+$/;

  function showStep(n) {
    steps.forEach(function (s) { s.classList.toggle("active", s.dataset.step === String(n)); });
    labels.forEach(function (l) { l.classList.toggle("active", parseInt(l.dataset.stepLabel, 10) <= n); });
    errorBox.textContent = "";
  }

  function validStep1() {
    var ok = true;
    steps[0].querySelectorAll("[required]").forEach(function (field) {
      var bad = !field.value.trim() || (field.type === "email" && !emailPattern.test(field.value));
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
      "Funding goal: " + d.get("goal") + "\n" +
      "Next deadline: " + (d.get("deadline") || "Not known") + "\n\n" +
      d.get("message");
    track("form_submit", { form: "consult_note" });
    window.location.href = "mailto:" + CONTACT_EMAIL +
      "?subject=" + encodeURIComponent("Consult request from " + d.get("org")) +
      "&body=" + encodeURIComponent(body);
    steps.forEach(function (s) { s.classList.remove("active"); });
    form.querySelector(".form-steps").hidden = true;
    document.getElementById("formSuccess").hidden = false;
  });

  // Email signup (opens an email until a newsletter service is connected)
  var signup = document.getElementById("signupForm");
  signup.addEventListener("submit", function (e) {
    e.preventDefault();
    var email = document.getElementById("signupEmail").value.trim();
    var msg = document.getElementById("signupMsg");
    if (!emailPattern.test(email)) {
      msg.textContent = "Please enter a valid email address.";
      return;
    }
    track("signup_submit", { form: "newsletter" });
    window.location.href = "mailto:" + CONTACT_EMAIL +
      "?subject=" + encodeURIComponent("Add me to the monthly grant tips") +
      "&body=" + encodeURIComponent("Please add " + email + " to the monthly grant tips email.");
    msg.textContent = "Thank you. Press send in your email program to finish.";
  });
})();
