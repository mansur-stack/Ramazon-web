// Smooth scrolling for nav links
document.querySelectorAll(".nav-links a").forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    target.scrollIntoView({
      behavior: "smooth",
    });
  });
});

// Parallax effect for hero
window.addEventListener("scroll", () => {
  const scrolled = window.pageYOffset;
  const hero = document.querySelector(".hero");
  hero.style.backgroundPositionY = -(scrolled * 0.5) + "px";
});

// Scroll progress
window.addEventListener("scroll", () => {
  const scrollTop = window.pageYOffset;
  const docHeight = document.body.offsetHeight - window.innerHeight;
  const scrollPercent = (scrollTop / docHeight) * 100;
  document.querySelector(".scroll-progress").style.width = scrollPercent + "%";
});

// Loader
window.addEventListener("load", () => {
  setTimeout(() => {
    document.querySelector(".loader").classList.add("hidden");
  }, 2000);
});

// Dark mode toggle
const themeBtn = document.getElementById("theme-btn");
themeBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
  const icon = themeBtn.querySelector("i");
  if (document.body.classList.contains("dark-mode")) {
    icon.className = "fas fa-sun";
  } else {
    icon.className = "fas fa-moon";
  }
});

// Prayer Times (Aladhan API)
async function fetchPrayerTimes() {
  try {
    const res = await fetch(
      "http://api.aladhan.com/v1/timingsByCity?city=Tashkent&country=Uzbekistan&method=5",
    );
    const data = await res.json();
    const timings = data.data.timings;
    const grid = document.querySelector(".times-grid");
    grid.innerHTML = "";

    const prayers = [
      { name: "Sahor (Fajr)", time: timings.Fajr },
      { name: "Quyosh Chiqishi", time: timings.Sunrise },
      { name: "Peshin (Dhuhr)", time: timings.Dhuhr },
      { name: "Asr", time: timings.Asr },
      { name: "Shom (Maghrib - Iftor)", time: timings.Maghrib },
      { name: "Xufton (Isha)", time: timings.Isha },
    ];

    prayers.forEach((p) => {
      const card = document.createElement("div");
      card.className = "time-card";
      card.innerHTML = `<h3>${p.name}</h3><p>${p.time}</p>`;
      grid.appendChild(card);
    });
  } catch (e) {
    document.querySelector(".times-grid").innerHTML =
      '<p style="text-align:center;">Namoz vaqtlarini yuklashda xato. Keyinroq urinib ko‘ring.</p>';
  }
}
fetchPrayerTimes();

// Fasting Tracker
let fastingDays = parseInt(localStorage.getItem("fastingDays")) || 0;
let fastingStarted = false;
const startBtn = document.getElementById("start-fasting");
const endBtn = document.getElementById("end-fasting");
const messageEl = document.getElementById("fasting-message");
const daysEl = document.getElementById("fasting-days");

daysEl.textContent = `${fastingDays} kun`;

startBtn.addEventListener("click", () => {
  if (!fastingStarted) {
    fastingStarted = true;
    messageEl.textContent = "Ro'za boshlandi! Alloh qabul qilsin.";
    startBtn.disabled = true;
    endBtn.disabled = false;
  }
});

endBtn.addEventListener("click", () => {
  if (fastingStarted) {
    fastingStarted = false;
    fastingDays++;
    localStorage.setItem("fastingDays", fastingDays);
    daysEl.textContent = `${fastingDays} kun`;
    messageEl.textContent = "Ro'za tugadi! Yaxshi ish qildingiz.";
    startBtn.disabled = false;
    endBtn.disabled = true;
  }
});

// Countdown (Ramazon 2026 ~ taxminan Feb 27)
const ramadanStart = new Date("2026-02-27T00:00:00+05:00").getTime();
function updateCountdown() {
  const diff = ramadanStart - Date.now();
  if (diff > 0) {
    document.getElementById("days").textContent = Math.floor(diff / 86400000);
    document.getElementById("hours").textContent = Math.floor(
      (diff % 86400000) / 3600000,
    );
    document.getElementById("minutes").textContent = Math.floor(
      (diff % 3600000) / 60000,
    );
    document.getElementById("seconds").textContent = Math.floor(
      (diff % 60000) / 1000,
    );
  } else {
    document.querySelector(".countdown-timer").innerHTML =
      "<p>Ramazon boshlandi! Muborak bo‘lsin!</p>";
  }
}
setInterval(updateCountdown, 1000);
updateCountdown();

// Random quote
const quotes = [
  { q: "Ramazon - Allohning rahmati eshiklari ochiladigan oy.", a: "Hadis" },
  { q: "Ro'za - tanani poklaydi, ruhni yuksaltiradi.", a: "Islomiy hikmat" },
  { q: "Sabru shukr - Ramazonning kaliti.", a: "Anonim" },
  {
    q: "Ramazon - gunohlarning kechirilishi va rahmating ko'payishi.",
    a: "Qur'on",
  },
  { q: "Iftor - Allohning mehmonlari uchun dasturxon.", a: "Hadis" },
];
function showQuote() {
  const idx = Math.floor(Math.random() * quotes.length);
  document.querySelector(".quote").textContent = quotes[idx].q;
  document.querySelector(".author").textContent = `- ${quotes[idx].a}`;
}
showQuote();
setInterval(showQuote, 12000);

// 3D Tilt effect for cards
document
  .querySelectorAll(".recipe-card, .tracker-card, .time-card")
  .forEach((card) => {
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = (y - centerY) / 10;
      const rotateY = (centerX - x) / 10;
      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.05)`;
    });
    card.addEventListener("mouseleave", () => {
      card.style.transform =
        "perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1)";
    });
  });
