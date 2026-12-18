// ===== Shared JavaScript for all pages =====
document.addEventListener("DOMContentLoaded", function () {
  // Show the current year in the footer
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  // Full Stack page demo: animate a request through the three layers
  const fsBtn = document.getElementById("fsBtn");
  if (fsBtn) {
    const steps = [
      ["fs1", "1. The user clicks a button. The browser sends a request."],
      ["fs2", "2. The server receives it and checks the rules."],
      ["fs3", "3. The database finds the saved data."],
      ["fs2", "4. The server turns the data into a response (JSON)."],
      ["fs1", "5. The browser shows the data to the user."]
    ];
    fsBtn.addEventListener("click", function () {
      steps.forEach(function (s, i) {
        setTimeout(function () {
          document.querySelectorAll(".fs-box").forEach(function (b) { b.classList.remove("active"); });
          document.getElementById(s[0]).classList.add("active");
          document.getElementById("fsMsg").textContent = s[1];
        }, i * 1200);
      });
    });
  }

  // Contact page: form validation
  const form = document.getElementById("contactForm");
  if (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      const name = document.getElementById("cName");
      const email = document.getElementById("cEmail");
      const msg = document.getElementById("cMsg");
      const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim());
      const rules = [[name, name.value.trim().length >= 2], [email, emailOk], [msg, msg.value.trim().length >= 10]];
      let valid = true;
      rules.forEach(function (r) {
        r[0].classList.toggle("is-invalid", !r[1]);
        r[0].classList.toggle("is-valid", r[1]);
        if (!r[1]) valid = false;
      });
      document.getElementById("formAlert").innerHTML = valid
        ? '<div class="alert alert-success">Thank you! Your message has been validated and sent (demo).</div>'
        : '<div class="alert alert-danger">Please fix the highlighted fields.</div>';
      if (valid) { form.reset(); rules.forEach(function (r) { r[0].classList.remove("is-valid"); }); }
    });
  }
});
