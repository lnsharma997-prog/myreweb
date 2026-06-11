// =====================================================
// RANDHIR ENTERPRISES — script.js
// =====================================================

// ---- NAV shadow on scroll ----
window.addEventListener("scroll", () => {
  document.getElementById("nav").classList.toggle("scrolled", window.scrollY > 20);
});

// ---- MOBILE MENU ----
function toggleMenu() {
  document.getElementById("navMobile").classList.toggle("open");
}
document.addEventListener("click", (e) => {
  const nav = document.getElementById("nav");
  if (!nav.contains(e.target)) {
    document.getElementById("navMobile").classList.remove("open");
  }
});

// ---- SCROLL REVEAL (staggered) ----
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.10 });

document.querySelectorAll(".reveal").forEach((el, i) => {
  el.style.transitionDelay = `${(i % 4) * 0.1}s`;
  revealObserver.observe(el);
});

// ---- CONTACT FORM ----
async function submitForm(event) {
  event.preventDefault();

  const name   = document.getElementById("name").value.trim();
  const mobile = document.getElementById("mobile").value.trim();

  if (!/^[6-9][0-9]{9}$/.test(mobile)) {
    alert("Please enter a valid 10-digit Indian mobile number.");
    return;
  }

  document.getElementById("btnText").style.display    = "none";
  document.getElementById("btnLoading").style.display = "inline";
  document.getElementById("submitBtn").disabled       = true;

  try {
    const res  = await fetch("/submit-lead", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, mobile }),
    });
    const data = await res.json();

    if (data.success) {
      document.getElementById("contactForm").style.display = "none";
      document.getElementById("thankYou").style.display    = "block";
    } else throw new Error();
  } catch {
    document.getElementById("btnText").style.display    = "inline";
    document.getElementById("btnLoading").style.display = "none";
    document.getElementById("submitBtn").disabled       = false;
    alert("Something went wrong. Please call us at +91 93059 27330.");
  }
}
