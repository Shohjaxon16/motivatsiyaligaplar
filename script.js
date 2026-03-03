// Motivatsiyali Gaplar — JS logika (Uzbek izohlar bilan)

// GEMINI API KALITI (O'z kalitingizni shu yerga kiritasiz)
const GEMINI_API_KEY = "AIzaSyBmN-3Zry2mO4Ut3a7N2eOisuvkglguI0E";

// -----------------------------
// 1) Kategoriyalar ro'yxati
// -----------------------------
const CATEGORIES = [
  "Biznes", "Dasturchilar", "Talabalar", "Sport", "Hayot",
  "Liderlik", "Shaxsiy rivojlanish", "Iymon", "Sog‘liq", "Oilaviy hayot",
  "Do‘stlik", "Ilm", "Sayohat", "Moliyaviy savodxonlik", "Ijodkorlik",
  "Mentorlik", "Yoshlar", "Muvaffaqiyat", "Intizom", "Vaqt",
  "Ota-onalar", "Til o‘rganish", "Texnologiya", "Sabr"
];

// -----------------------------
// 2) DOM elementlar
// -----------------------------
const el = {
  nameInput: document.getElementById("nameInput"),
  refreshBtn: document.getElementById("refreshBtn"),
  copyBtn: document.getElementById("copyBtn"),
  quoteBox: document.querySelector(".quote"),
  quoteText: document.getElementById("quoteText"),
  quoteAuthor: document.getElementById("quoteAuthor"),
  categoryBtns: Array.from(document.querySelectorAll(".segmented__btn")),
  activeCategoryChip: document.getElementById("activeCategoryChip"),
  themeToggle: document.getElementById("themeToggle"),
  themeLabel: document.getElementById("themeLabel"),
  categoryContainer: document.querySelector(".segmented"),
  moreCategoriesBtn: document.getElementById("toggleCategories"),
};

// -----------------------------
// 3) localStorage kalitlari
// -----------------------------
const LS_KEYS = {
  category: "mg_category",
  theme: "mg_theme",
};

// Hozirgi holat
let state = {
  category: "Hayot",
};

// -----------------------------
// 4) Yordamchi funksiyalar
// -----------------------------
function clampCategory(cat) {
  return CATEGORIES.includes(cat) ? cat : "Hayot";
}

function sanitizeName(value) {
  // Ismni tozalash: ortiqcha bo‘shliq va juda uzun matnni kamaytirish
  const cleaned = String(value || "").trim().replace(/\s+/g, " ");
  return cleaned.slice(0, 32);
}

function setActiveCategory(cat) {
  state.category = clampCategory(cat);
  localStorage.setItem(LS_KEYS.category, state.category);

  // UI: active tugma + chip yangilash
  el.categoryBtns.forEach((btn) => {
    const isActive = btn.dataset.cat === state.category;
    btn.setAttribute("aria-selected", String(isActive));
  });
  el.activeCategoryChip.textContent = state.category;
}

function updateQuoteText(message) {
  // Fade-out -> matn yangilash -> fade-in
  el.quoteBox.classList.add("is-fading");
  el.refreshBtn.disabled = true;
  el.copyBtn.disabled = true;

  window.setTimeout(() => {
    el.quoteText.textContent = message;
    el.quoteAuthor.hidden = true;

    // Qisqa delay: CSS transition chiroyli ko‘rinadi
    requestAnimationFrame(() => {
      el.quoteBox.classList.remove("is-fading");
      el.refreshBtn.disabled = false;
      el.copyBtn.disabled = false;
    });
  }, 220);
}

async function fetchGeminiQuote(category, name) {
  const prompt = `Yangi, takrorlanmas, qisqa va ta'sirli motivatsion gap yarat.
Kategoriya: ${category}.
Til: O'zbek tili.
Faqat gapning o'zini qaytar (izohlar, yulduzchalar kerak emas).
${name ? "Ism: " + name + " (gap shu insonga qaratilgan bo'lsin)" : ""}`;

  try {
    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${GEMINI_API_KEY}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: { temperature: 0.9, maxOutputTokens: 1000 }
      })
    });

    if (!response.ok) return null;

    const data = await response.json();
    if (data.candidates && data.candidates[0].content) {
      let aiQuote = data.candidates[0].content.parts[0].text.trim();
      aiQuote = aiQuote.replace(/\*\*/g, '').replace(/^["']|["']$/g, '').trim();
      return aiQuote;
    }
  } catch (err) {
    console.error("Gemini API Xatosi:", err);
  }
  return null;
}

let isFetching = false;

async function showRandomQuote() {
  if (isFetching) return;

  const name = sanitizeName(el.nameInput.value);
  const useAi = GEMINI_API_KEY && GEMINI_API_KEY !== "Sizning_API_kalitingiz_shu_yerga_yoziladi";

  // Agar API sozlangan bo'lsa, yuklanish holatini ko'rsatamiz
  if (useAi) {
    el.refreshBtn.disabled = true;
    el.copyBtn.disabled = true;
    el.quoteText.textContent = "AI fikr yig'moqda...";
  } else {
    updateQuoteText("Iltimos, API kalitini kiriting.");
    return;
  }

  isFetching = true;
  let finalQuote = await fetchGeminiQuote(state.category, name);
  isFetching = false;

  // Agar xatolik bo'lsa
  if (!finalQuote) {
    finalQuote = "Kechirasiz, xatolik yuz berdi. Qaytadan urinib ko'ring.";
  }

  updateQuoteText(finalQuote);
}

async function copyToClipboard(text) {
  // Clipboard API bo‘lmasa fallback
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    try {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.left = "-9999px";
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand("copy");
      document.body.removeChild(ta);
      return ok;
    } catch {
      return false;
    }
  }
}

function setTheme(mode) {
  const isDark = mode === "dark";
  document.body.classList.toggle("dark", isDark);
  localStorage.setItem(LS_KEYS.theme, isDark ? "dark" : "light");
  el.themeLabel.textContent = isDark ? "Dark" : "Light";
}

function initTheme() {
  const stored = localStorage.getItem(LS_KEYS.theme);
  if (stored === "dark" || stored === "light") {
    setTheme(stored);
    return;
  }

  // Agar saqlanmagan bo‘lsa, tizim sozlamasiga qarab tanlaymiz
  const prefersDark = window.matchMedia?.("(prefers-color-scheme: dark)")?.matches;
  setTheme(prefersDark ? "dark" : "light");
}

function initCategory() {
  const stored = localStorage.getItem(LS_KEYS.category);
  setActiveCategory(clampCategory(stored || "Hayot"));
}

function flashButton(btn, text, ms = 900) {
  const original = btn.textContent;
  btn.textContent = text;
  btn.disabled = true;
  window.setTimeout(() => {
    btn.textContent = original;
    btn.disabled = false;
  }, ms);
}

// -----------------------------
// 5) Eventlar
// -----------------------------
el.categoryBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    setActiveCategory(btn.dataset.cat);
    // Kategoriya almashganda darhol yangi gap ko‘rsatamiz
    showRandomQuote();
  });
});

if (el.moreCategoriesBtn && el.categoryContainer) {
  el.moreCategoriesBtn.addEventListener("click", () => {
    const expanded = el.categoryContainer.classList.toggle("segmented--expanded");
    el.moreCategoriesBtn.textContent = expanded ? "Kamroq ko‘rsatish" : "Davomini ko‘rish";
  });
}

el.refreshBtn.addEventListener("click", showRandomQuote);

el.nameInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    e.preventDefault();
    showRandomQuote();
  }
});

el.copyBtn.addEventListener("click", async () => {
  const text = el.quoteText.textContent.trim();
  if (!text) return;

  const ok = await copyToClipboard(text);
  flashButton(el.copyBtn, ok ? "Nusxalandi" : "Xatolik");
});

el.themeToggle.addEventListener("click", () => {
  const isDark = document.body.classList.contains("dark");
  setTheme(isDark ? "light" : "dark");
});

// -----------------------------
// 6) Start (ilk yuklanish)
// -----------------------------
initTheme();
initCategory();

// Birinchi ochilganda ham motivatsiya ko‘rsatib qo‘yamiz
showRandomQuote();
