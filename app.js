const STORAGE_KEY = "kartu-nama-tema";
const toggleBtn = document.querySelector("#toggle-tema");
const daftarEl = document.querySelector("#daftar-keahlian");
const formEl = document.querySelector("#form-kontak");

function bacaTemaAman() {
  try {
    return localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
}

function simpanTemaAman(tema) {
  try {
    localStorage.setItem(STORAGE_KEY, tema);
  } catch {
    // Abaikan jika storage diblokir browser
  }
}

function terapkanTema(tema) {
  const isDark = tema === "dark";
  document.documentElement.dataset.theme = isDark ? "dark" : "light";
  if (toggleBtn) {
    toggleBtn.setAttribute("aria-pressed", String(isDark));
    toggleBtn.textContent = isDark ? "Mode Terang" : "Mode Gelap";
  }
}

function inisialisasiTema() {
  const tersimpan = bacaTemaAman();
  if (tersimpan === "dark" || tersimpan === "light") {
    terapkanTema(tersimpan);
  } else {
    const prefersDark = window.matchMedia(
      "(prefers-color-scheme: dark)",
    ).matches;
    terapkanTema(prefersDark ? "dark" : "light");
  }

  toggleBtn?.addEventListener("click", () => {
    const sedangGelap = document.documentElement.dataset.theme === "dark";
    const temaBaru = sedangGelap ? "light" : "dark";
    terapkanTema(temaBaru);
    simpanTemaAman(temaBaru);
  });
}

async function muatKeahlian() {
  if (!daftarEl) return;

  try {
    const res = await fetch("./keahlian.json", { cache: "no-store" });
    if (!res.ok) {
      throw new Error(`HTTP ${res.status}`);
    }

    const data = await res.json();
    if (!Array.isArray(data)) {
      throw new Error("Format JSON tidak valid");
    }

    daftarEl.textContent = "";
    const fragment = document.createDocumentFragment();

    for (const item of data) {
      const li = document.createElement("li");
      const nama = typeof item?.nama === "string" ? item.nama : "";
      const level = typeof item?.level === "string" ? item.level : "";
      li.textContent = level ? `${nama} (${level})` : nama;
      fragment.appendChild(li);
    }

    daftarEl.appendChild(fragment);
  } catch {
    daftarEl.textContent =
      "Daftar keahlian gagal dimuat. Periksa file keahlian.json.";
  }
}

formEl?.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!formEl.reportValidity()) return;
  formEl.reset();
});

inisialisasiTema();
muatKeahlian();
