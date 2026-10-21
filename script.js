// ==========================================
// PENGATURAN TANGGAL JADIAN
// Bulan dimulai dari 0: Januari = 0, Maret = 2
// ==========================================
const RELATIONSHIP_START = new Date(2026, 2, 21);

// Ambil elemen HTML
const cover = document.getElementById("cover");
const openButton = document.getElementById("openEnvelope");
const mainContent = document.getElementById("mainContent");

const music = document.getElementById("backgroundMusic");
// Mengatur volume musik (0.0 sampai 1.0)
backgroundMusic.volume = 0.1;
const musicToggle = document.getElementById("musicToggle");

const surpriseButton = document.getElementById("surpriseButton");
const surpriseMessage = document.getElementById("surpriseMessage");

// ==========================================
// PERBAIKAN UTAMA: PASTIKAN AMPLOP MUNCUL
// Setiap kali website dibuka atau di-refresh
// ==========================================
function resetInitialPage() {
  cover.hidden = false;

  cover.classList.remove("is-opening", "is-leaving");

  mainContent.classList.add("is-hidden");
  mainContent.setAttribute("aria-hidden", "true");

  openButton.disabled = false;
}

resetInitialPage();


/* ==========================================
   ANIMASI MEMBUKA AMPLOP — SMOOTH
========================================== */

let isEnvelopeOpening = false;

function wait(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

openButton.addEventListener("click", async function () {
  if (isEnvelopeOpening || openButton.disabled) return;

  isEnvelopeOpening = true;
  openButton.disabled = true;

  // Putar musik setelah pengguna mengeklik.
  playMusic();

  // 1. Buka tutup amplop dan angkat surat.
  cover.classList.add("is-opening");

  // Tunggu animasi amplop dan surat.
  await wait(1100);

  // 2. Halaman amplop mulai memudar.
  cover.classList.add("is-leaving");

  // Tunggu fade-out selesai.
  await wait(1000);

  // 3. Sembunyikan halaman amplop.
  cover.hidden = true;

  // 4. Siapkan halaman Beranda.
  mainContent.classList.remove("is-hidden");
  mainContent.setAttribute("aria-hidden", "false");

  // Reset animasi agar bisa dijalankan kembali.
  mainContent.classList.remove("page-entering");

  // Paksa browser membaca perubahan layout.
  void mainContent.offsetWidth;

  // 5. Tampilkan Beranda dengan fade-in.
  mainContent.classList.add("page-entering");

  window.scrollTo({
    top: 0,
    behavior: "instant"
  });

  // Mulai animasi dekorasi setelah Beranda tampil.
  startFloatingHearts();

  // Lepaskan kelas animasi setelah selesai.
  await wait(1500);

  mainContent.classList.remove("page-entering");
  isEnvelopeOpening = false;
});


// ==========================================
// MUSIK ROMANTIS
// ==========================================
async function playMusic() {
  try {
    await music.play();
  } catch (error) {
    updateMusicButton(false);
  }
}

function updateMusicButton(isPlaying) {
  musicToggle.classList.toggle("is-playing", isPlaying);

  musicToggle.setAttribute(
    "aria-pressed",
    String(isPlaying)
  );

  musicToggle.setAttribute(
    "aria-label",
    isPlaying ? "Jeda musik" : "Putar musik"
  );

  musicToggle.innerHTML = isPlaying
    ? '<span class="music-icon">♫</span><span class="music-label">Jeda lagu</span>'
    : '<span class="music-icon">♫</span><span class="music-label">Putar lagu</span>';
}

musicToggle.addEventListener("click", async function () {
  if (music.paused) {
    await playMusic();

    if (music.paused) {
      alert(
        "Musik belum bisa diputar. Pastikan file assets/music/lagu.mp3 tersedia."
      );
    }
  } else {
    music.pause();
  }
});

music.addEventListener("play", function () {
  updateMusicButton(true);
});

music.addEventListener("pause", function () {
  updateMusicButton(false);
});

// ==========================================
// TOMBOL PESAN KEJUTAN
// ==========================================
surpriseButton.addEventListener("click", function () {
  const willOpen = surpriseMessage.hidden;

  surpriseMessage.hidden = !willOpen;

  surpriseButton.setAttribute(
    "aria-expanded",
    String(willOpen)
  );

  surpriseButton.textContent = willOpen
    ? "Tutup pesan kejutan ♡"
    : "Ada satu pesan lagi untukmu ♡";
});

// ==========================================
// PENGHITUNG HARI BERSAMA
// ==========================================
function startOfDay(date) {
  return new Date(
    date.getFullYear(),
    date.getMonth(),
    date.getDate()
  );
}

function calculateDuration(start, end) {
  let years = end.getFullYear() - start.getFullYear();
  let months = end.getMonth() - start.getMonth();
  let days = end.getDate() - start.getDate();

  if (days < 0) {
    months--;

    const previousMonthDays = new Date(
      end.getFullYear(),
      end.getMonth(),
      0
    ).getDate();

    days += previousMonthDays;
  }

  if (months < 0) {
    years--;
    months += 12;
  }

  return { years, months, days };
}

function updateCounter() {
  const now = startOfDay(new Date());
  const start = startOfDay(RELATIONSHIP_START);

  const daysOutput = document.getElementById("daysTogether");
  const yearsOutput = document.getElementById("counterYears");
  const monthsOutput = document.getElementById("counterMonths");
  const daysPartOutput = document.getElementById("counterDays");
  const note = document.getElementById("counterNote");

  if (Number.isNaN(start.getTime()) || start > now) {
    daysOutput.textContent = "♡";
    yearsOutput.textContent = "—";
    monthsOutput.textContent = "—";
    daysPartOutput.textContent = "—";

    note.textContent =
      "Atur tanggal jadian di script.js dengan tanggal yang sudah berlalu.";

    return;
  }

  const totalDays = Math.floor(
    (now - start) / 86400000
  );

  const duration = calculateDuration(start, now);

  daysOutput.textContent =
    totalDays.toLocaleString("id-ID");

  yearsOutput.textContent = duration.years;
  monthsOutput.textContent = duration.months;
  daysPartOutput.textContent = duration.days;

  note.textContent =
    "Setiap hari adalah bagian dari cerita Ridwan & Aliya.";
}

updateCounter();

// ==========================================
// ANIMASI HATI MELAYANG
// ==========================================
function startFloatingHearts() {
  const container = document.getElementById("ambientHearts");

  // Cegah animasi dimulai berkali-kali
  if (container.dataset.started === "true") return;

  container.dataset.started = "true";

  function addHeart() {
    if (
      document.hidden ||
      container.childElementCount >= 12
    ) {
      return;
    }

    const heart = document.createElement("span");

    heart.className = "ambient-heart";
    heart.textContent = Math.random() > 0.5 ? "♥" : "♡";

    heart.style.left = `${Math.random() * 100}%`;
    heart.style.fontSize = `${12 + Math.random() * 18}px`;
    heart.style.animationDuration = `${6 + Math.random() * 5}s`;

    container.appendChild(heart);

    heart.addEventListener(
      "animationend",
      function () {
        heart.remove();
      },
      { once: true }
    );
  }

  for (let i = 0; i < 8; i++) {
    setTimeout(addHeart, i * 220);
  }

  setInterval(addHeart, 900);
}

// ==========================================
// KEMBALI KE ATAS
// ==========================================
document.getElementById("backToTop").addEventListener(
  "click",
  function () {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  }
);

// ==========================================
// PLACEHOLDER JIKA FOTO BELUM DITAMBAHKAN
// ==========================================
document.querySelectorAll(".polaroid img").forEach(function (img) {
  img.addEventListener("error", function () {
    img.alt = "Tambahkan foto kenangan di folder assets/images";
    img.style.objectFit = "contain";
    img.style.padding = "12px";

    const svg = `
      <svg xmlns="http://www.w3.org/2000/svg"
           viewBox="0 0 400 460">
        <rect width="400" height="460" fill="#f4d8d4"/>
        <text x="200" y="210"
              text-anchor="middle"
              font-size="60"
              fill="#c86f80">♡</text>
        <text x="200" y="260"
              text-anchor="middle"
              font-family="sans-serif"
              font-size="22"
              fill="#713c4e">Tambahkan foto</text>
      </svg>
    `;

    img.src =
      "data:image/svg+xml;charset=UTF-8," +
      encodeURIComponent(svg);
  }, { once: true });
});