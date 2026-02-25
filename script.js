// Motivatsiyali Gaplar — JS logika (Uzbek izohlar bilan)

// -----------------------------
// 1) Motivatsion gaplar bazasi
// -----------------------------
// Eslatma: Har bir kategoriya alohida massivda (talabga mos).
// Avval bazaviy gaplar, keyin har bir kategoriya 100 tagacha to‘ldiriladi.
const BASE_QUOTES = {
  Biznes: [
    "Bugun qilgan kichik qadamlaringiz ertaga katta natijaga aylanadi.",
    "Daromad emas, qadriyat yarating — pul ortidan o‘zi keladi.",
    "Reja — bu orzuning jadvali. Uni yozing va bajarishni boshlang.",
    "Raqobatchi bilan emas, kechagi o‘zingiz bilan bellashing.",
    "Mijoz ishonchi — eng qimmat aktiv. Uni har kuni himoya qiling.",
    "Tez yutish emas, barqaror yutish biznesni katta qiladi.",
    "Xatolik — xarajat emas, tajriba. Faqat saboq olinmasa — zarar.",
    "Fikrni bozorga chiqarish — g‘oya topishdan muhimroq.",
    "Risk qilmagan odam hech qachon yangi bozor ochmaydi.",
    "Jamoaga ishonch — marketingdan kuchliroq reklama.",
    "Sifat — eng yaxshi reklama strategiyasi.",
    "Maqsadlaringizni raqamlarga aylantiring — shunda o‘lchay olasiz.",
    "Yaxshi biznes egasi bozorni tinglaydi, lekin prinsipini bermaydi.",
    "Bugun yo‘qotganingiz ertaga to‘g‘ri qaror bo‘lib chiqishi mumkin.",
    "Har bir mijoz tajriba: qaysi xizmatni qoldirish va qaysisini o‘zgartirishni o‘rgatadi.",
  ],
  Dasturchilar: [
    "Har bir bug — bu sizni kuchliroq qiladigan dars.",
    "Katta natija — kichik commit’lar yig‘indisi.",
    "Murakkablikni kamaytiring: oddiy yechim — professional yechim.",
    "Kod yozishdan oldin tushuning, tushungandan keyin yozing.",
    "Bugun o‘rganganingiz ertaga ishni 10 baravar tezlatadi.",
    "Avval ishlaydiganini qiling, keyin chiroyli qiling, so‘ng tez qiling.",
    "Dokumentatsiya — kelajakdagi o‘zingizga yozilgan xat.",
    "Muammo katta ko‘rinsa, uni funksiyalarga bo‘lib tashlang.",
    "Refaktor qilish — dangasalik emas, kelajakdagi xotirjamlik.",
    "Asosiy skill — yangi texnologiyani tez o‘rganish.",
    "Bugun tushunmagan kodingiz ertaga sizni ilgaridan tajribaliroq qiladi.",
    "Clean code — hamkasblarga hurmat ifodasi.",
    "Har kuni 1 satr yaxshi kod ham sizni yo‘lda ushlab turadi.",
    "Stack Overflow javobi emas, sababini tushunish sizni kuchaytiradi.",
  ],
  Talabalar: [
    "Bugun o‘qigan 1 sahifa ham kelajagingizga sarmoya.",
    "Intizom motivatsiyadan kuchliroq — u sizni har kuni oldinga tortadi.",
    "Imtihon uchun emas, hayot uchun o‘rganing.",
    "Savol berish — bilimsizlik emas, o‘sish belgisi.",
    "Kichik reja + har kuni 30 daqiqa = katta natija.",
    "Bugun boshlamasangiz, ertaga ham “keyin” bo‘lib qoladi.",
    "Xatolar — siz o‘rganayotganingizning isboti.",
    "O‘zingizga ishonch — tayyorgarlikdan tug‘iladi.",
    "Yaxshi daftar — tartibli miyangizning aksidir.",
    "Bir kunda oz bo‘lsa ham, har kuni o‘qish — super qurol.",
    "O‘qish jarayonini qiziqarli qiling, shunda charchoq kamayadi.",
    "Rejangiz bo‘lsa, chalg‘ituvchilar sizni kamroq yengadi.",
    "Do‘stlar bilan birga o‘qish — motivatsiyaga tabiiy booster.",
  ],
  Sport: [
    "Tana charchasa ham, niyat charchamasin.",
    "Bugungi mashq — ertangi kuchingiz.",
    "Yengil kun yo‘q: har kuni sizni o‘zgartiradi.",
    "Natija sabrni sevadi. Sabr qiling va davom eting.",
    "Raqibingiz — bahona; dushmaningiz — dangasalik.",
    "Har bir takror — kuchga qo‘shilgan g‘isht.",
    "Sezmay qolgan 1% bugun, katta farq ertaga.",
    "Mag‘lubiyat — yakun emas; bu yangi start chizig‘i.",
    "Maqsadni eslang — charchoqdan kuchli bo‘ling.",
    "Disiplina bo‘lmasa, iste’dod ham uxlab qoladi.",
    "Birdan mukammal bo‘lish shart emas, lekin har kuni yaxshiroq bo‘lish shart.",
    "Bugungi mashqni o‘tkazib yuborsangiz, ertangi natijani kechiktirasiz.",
  ],
  Hayot: [
    "Siz o‘ylagandan ham kuchlisiz. Bugun isbotlang.",
    "Katta o‘zgarishlar kichik odatlardan boshlanadi.",
    "Yaxshi kunlar tasodif emas — ular tanlov natijasi.",
    "Qo‘rquv bor joyda o‘sish bor. Bir qadam tashlang.",
    "Bugun — qayta boshlash uchun eng yaxshi vaqt.",
    "O‘zingizni kechagi holatingiz bilan solishtiring, boshqalar bilan emas.",
    "Shukr — ruhning tinchligi. Tinchlik — kuchning manbai.",
    "Orzularingiz sizni chaqiryapti. Javob bering.",
    "Har bir tong — yangi imkoniyat.",
    "Atrofingizdagi odamlar sizni ko‘tarishi yoki tortib tushirishi mumkin — tanlov sizda.",
    "Haqqingizda emas, maqsadingiz haqida ko‘proq o‘ylang.",
    "O‘z chegaralaringizni sizning o‘zingiz belgilaysiz.",
    "Baxt — tayyor holat emas, u kunlik qarorlaringiz yig‘indisi.",
  ],
  Liderlik: [
    "Lider avval o‘zini boshqaradi, keyin boshqalarni.",
    "Namuna bo‘lish — buyruq berishdan kuchliroq.",
    "Jamoangizning kuchi — eng zaif bo‘g‘inning kuchiga teng.",
    "Yaxshi lider “men” emas, “biz” deydi.",
    "Tanqid emas, fikr almashinuvi natija beradi.",
    "Liderlik — lavozim emas, mas’uliyat.",
    "Bo‘ysunishdan qo‘rqmaydigan lider — hurmatga loyiq lider.",
    "Qaror qabul qilish — xavfni ham tan olishdir.",
    "Lider bo‘lish uchun avval yaxshi tinglovchi bo‘ling.",
    "Ishtirokchilarni eshitgan lider jamoani yo‘qotmaydi.",
  ],
  "Shaxsiy rivojlanish": [
    "Bugun o‘zingizni biroz bo‘lsa ham yaxshilang.",
    "Qulay zona — orzular o‘lchamiga to‘g‘ri kelmaydi.",
    "Sabr — ichki mushak; uni mashq qilsangiz, kuchayadi.",
    "O‘zingizga sarmoya qiling — eng yaxshi biznes shu.",
    "Kitoblar — siz uchramagan ustozlar.",
    "Yaxshi odat — eng zo‘r asistentiingiz.",
    "“Bilmayman” deyish — o‘rganishga ochilgan eshik.",
    "Energiya beradigan odamlarga yaqin bo‘ling.",
    "Kechagi xatolaringizni tan oling, lekin o‘zingizni u bilan ta’riflamang.",
    "Har kuni kichik yutuqni qayd qiling — bu o‘sishni ko‘rsatadi.",
    "Ruhiy salomatlik ustida ishlash ham mashq — faqat ichkarida.",
  ],
  Iymon: [
    "Qalbning osoyishtaligi — chin iymonning mevasi.",
    "Har bir sinov — duoingiz qabul bo‘lishiga tayyorgarlik.",
    "Yolg‘iz emassiz; sizni doim kuzatayotgan mehribon Zot bor.",
    "Shukr qilgan qalbga yana ko‘proq ne’mat yog‘iladi.",
    "Yaxshilik qilganingizda, avval o‘zingizni poklaysiz.",
    "Iymon — qorong‘ulikda yo‘l ko‘rsatuvchi chiroq.",
    "Har bir nafas — yangi tavba va yangi imkoniyat.",
    "Yaxshi o‘y ham ibodat bo‘lishi mumkin.",
    "Kengchilikda shukr, qiyinchilikda sabr — mo‘min yo‘li.",
    "Siz ko‘rmaydigan najot eshiklari duodan keyin ochiladi.",
  ],
  "Sog‘liq": [
    "Bugun sog‘lig‘ingizga qarash — ertangi kunni yengillashtirish.",
    "Tana sizning uyingiz; unga munosib g‘amxo‘rlik qiling.",
    "Harakat — eng tabiiy dori.",
    "Yetarli uyqu — motivatsiyaning eng yaqin do‘sti.",
    "Stol ustidagi tanlovlaringiz kayfiyatingizni ham o‘zgartiradi.",
    "Kichik yurish ham kayfiyatni sezilarli ko‘tarishi mumkin.",
    "Suv ichish — tanangizga bo‘lgan hurmat.",
    "Stressni ichda ushlab turmang; nafas oling, yozing, gaplashing.",
    "Profilaktika — davolashdan arzon va oson.",
    "Sog‘lom tana — kuchli ruh uchun mustahkam poydevor.",
  ],
  "Oilaviy hayot": [
    "Oiladagi muhabbat — eng ishonchli tayanch.",
    "Yaxshi so‘z uyni yoritar, qo‘pol so‘z uyni sovutar.",
    "Oilangiz bilan sifatlI 10 daqiqa ham muhim.",
    "Bolalarga beriladigan eng yaxshi meros — tarbiya va mehr.",
    "Hamkorlikdagi kichik ishlar katta yaqinlik yaratadi.",
    "Eshitish — oilada eng kuchli ko‘nikmalardan biri.",
    "Birga kulish — dardni yarmiga kamaytiradi.",
    "Kechirim so‘rash zaiflik emas, oilani asrab qolishdir.",
    "Uy — tashqi dunyo charchog‘i tushadigan joy bo‘lsin.",
    "Oila qadri ko‘ngil tinchligida bilinadi.",
  ],
  "Do‘stlik": [
    "Yaxshi do‘st — hayotdagi eng katta sovg‘alardan biri.",
    "Do‘stga ajratilgan vaqt hech qachon bekor ketmaydi.",
    "Sizni ko‘taradigan do‘stlar bilan atrofingizni to‘ldiring.",
    "Siz yo‘qligingizni sezadigan odamlar — haqiqiy do‘stlar.",
    "Do‘stlik — bir-birining zaif tomonini ham qabul qilish.",
    "Samimiy suhbat — ruh uchun dam olish.",
    "Yolg‘iz yurmang; yo‘l yanada go‘zal bo‘lishi uchun do‘st kerak.",
    "Do‘stni qo‘llab-quvvatlash — o‘zingizga ham kuch berish.",
    "Birga yodga olinadigan xotiralar do‘stlikni mustahkamlaydi.",
    "Kam, lekin chin do‘stlar yetarli.",
  ],
  Ilm: [
    "Ilm — sizdan tortib olinmaydigan boylik.",
    "Bir sahifa o‘qish ham jaholatga qarshi kichik g‘alaba.",
    "O‘rganish hech qachon tugamaydi; bu yo‘l umr bo‘yi davom etadi.",
    "Bilim sizni erkin qiladi; qarorlaringiz mustaqil bo‘ladi.",
    "Savol berishdan uyalish — o‘sishdan voz kechishdir.",
    "O‘qiganlaringizni boshqaga o‘rgatsangiz, ilm qalbingizga mixlanadi.",
    "Kitob — siz bilmaydigan eshiklarni ochuvchi kalit.",
    "Ilmni amal bilan bezamasangiz, u faqat ma’lumot bo‘lib qoladi.",
    "Kichik, ammo muntazam o‘qish — ulkan farq keltiradi.",
    "Ilm izlash — vaqtni emas, jaholatni yo‘qotishdir.",
  ],
  Sayohat: [
    "Sayohat — dunyoni emas, o‘zingizni boshqacha ko‘rishdir.",
    "Yangi joy — yangi fikrlar, yangi hissiyotlar.",
    "Xarita sizni manzilga, sayohat esa tajribaga olib boradi.",
    "Qadamlaringiz o‘zgargan sari, nuqtai nazaringiz ham o‘zgaradi.",
    "Sayohat qilgan odam hech qachon avvalgidek qolmaydi.",
    "Har bir shahar — yangi dars, yangi do‘st, yangi xotira.",
    "Yo‘lning o‘zi ham maqsad bo‘lishi mumkin.",
    "Eng yaxshi suratlar ko‘zlaringizda saqlanib qolganlari.",
    "Yangi taomlar, yangi tillar, yangi odatlar — bular qalbni boyitadi.",
    "Sayohat — ruhingizga “refresh” tugmasini bosishdir.",
  ],
  "Moliyaviy savodxonlik": [
    "Pulni boshqargan odam, vaqtini ham boshqaradi.",
    "Daromad oshishidan oldin moliyaviy odatlar o‘zgarmog‘i kerak.",
    "Tejamkorlik — qashshoqlik emas, ongli tanlov.",
    "Har bir so‘mga vazifa bering, aks holda u yo‘qoladi.",
    "Investitsiya — kelajakdagi o‘zingizga sovg‘a.",
    "Budjet tuzish — erkinlikni cheklash emas, uni kengaytirish.",
    "Kichik tejashlar katta imkoniyatlarni ochadi.",
    "Moliyaviy xatolardan uyalish emas, ulardan saboq olish kerak.",
    "Pul — maqsad emas, vosita; maqsadni aniq belgilang.",
    "O‘zingizga va bilimga sarmoya qilish eng yuqori daromad beradi.",
  ],
  Ijodkorlik: [
    "Ijodkorlik — savollarga boshqacha qaray olish qobiliyati.",
    "Mukammallik qo‘rquvi ko‘plab g‘oyalarni o‘ldiradi — shunchaki boshlang.",
    "Noto‘g‘ri yo‘l bilan ham yangi yechim topishingiz mumkin.",
    "Har kuni kichik bir narsa yarating — fikringiz ochiladi.",
    "Xato chiqqan chizgilar ham san’atga aylanishi mumkin.",
    "Ijod fikrlar ko‘pligida emas, ularni amalga oshira olishda.",
    "Ilhom kelishini kutmang; ishni boshlang, ilhom ortidan keladi.",
    "Oddiy narsalarga boshqacha qarash — ijodning boshlanishi.",
    "Cheklovlar ko‘pincha eng yaxshi g‘oyalarga sabab bo‘ladi.",
    "Ijodkorlikni baholash uchun, avval uni sinab ko‘rish kerak.",
  ],
  Mentorlik: [
    "Mentorlik — nafaqat boshqalarga, balki o‘zingizga ham o‘sish imkoniyati.",
    "Boshqalarga yo‘l ko‘rsatish, o‘zingizning yo‘lingizni mustahkamlaydi.",
    "Tajriba — bo‘lib berilganda ko‘payadigan boylik.",
    "Bitta foydali maslahat bir odamning butun yo‘lini o‘zgartirishi mumkin.",
    "Yaxshi mentor tinglaydi, keyin gapiradi.",
    "O‘zingizga o‘xshagan yoshligingizni ko‘rsangiz, yordam berishni unutmang.",
    "Mentorlikda kichik izohlar ham katta o‘zgarishlar keltirishi mumkin.",
    "O‘rgatish — o‘rganishning eng kuchli usullaridan biri.",
    "Kimningdir muvaffaqiyatida ozgina bo‘lsin hissangiz borligi — katta baxt.",
    "Mentorning eng katta sovg‘asi — ishonch va yo‘l-yo‘riq.",
  ],
  Yoshlar: [
    "Yoshligingiz — eng katta kapitalingiz; uni foydali ishlarga sarflang.",
    "Xatolar yoshda qimmat tuyuladi, lekin eng katta saboqlarni ham yoshda olasiz.",
    "Qanchalik erta boshlasangiz, shunchalik uzoqqa yetasiz.",
    "Yoshligingizni telefon emas, orzularingiz boshqarsin.",
    "Har kuni biroz o‘qigan yosh, ertaga tez yetuk bo‘ladi.",
    "Atrofingizdagi yoshlar bilan raqobat emas, hamkorlik qiling.",
    "Keskin qarorlar emas, izchil harakatlar kelajakni quradi.",
    "Yoshlar qilishni hohlagan ishidan emas, qilmagan ishidan pushaymon bo‘ladi.",
    "Ota-onangiz orzusidagi bola emas, o‘zingiz orzusidagi inson bo‘lishga intiling.",
    "Yoshligingizdagi odatlar — kelajakdagi hayotingizning dizayni.",
  ],
  Muvaffaqiyat: [
    "Muvaffaqiyat — bir martalik emas, kunlik odatlarning natijasi.",
    "Yutqazishdan qo‘rqmang; urinmaslikdan qo‘rqing.",
    "Har bir kichik g‘alaba katta muvaffaqiyatga olib boradi.",
    "Muvaffaqiyatni emas, jarayondan zavq olishni o‘rganing.",
    "Boshqalarning alkishiga emas, ichki qoniqishingizga intiling.",
    "Orzularingiz aniq bo‘lsa, yo‘l ham asta-sekin ko‘rinadi.",
  ],
  Intizom: [
    "Intizom — motivatsiya yo‘qligida ham davom etish qobiliyati.",
    "Har kuni bir xil kichik ish — favqulodda natijalar keltiradi.",
    "Kerak bo‘lganda emas, vaqtida qilinadigan ish intizomdir.",
    "O‘zingizga qo‘ygan chegaralar erkinligingizni kengaytiradi.",
    "Telefonni emas, rejangizni tinglasangiz, maqsadga tezroq yetasiz.",
    "Intizom — orzuga yetaklovchi ko‘prik.",
  ],
  Vaqt: [
    "Vaqt — qaytmaydigan eng qimmat resursingiz.",
    "Band bo‘lish — samarali bo‘lish degani emas.",
    "Vaqtingizni qayerga sarflayotganingiz hayotingizni belgilaydi.",
    "Har kuni 1 soatni o‘zingizga ajratsangiz, yil oxirida yangi odamga aylanasiz.",
    "“Vaqtim yo‘q” — ustuvorliklar qayta ko‘rib chiqilmaganidan dalolat.",
    "Bugungi 10 daqiqa, ertesiga 1 soatni tejashi mumkin.",
  ],
  "Ota-onalar": [
    "Ota-onangizning duosi — ko‘rinmas, lekin eng kuchli qo‘llab-quvvatlovchi.",
    "Ularning yonida bo‘lish — eng oddiy, lekin eng qimmat sovg‘a.",
    "Ota-onaga aytilgan har bir chiroyli so‘z — o‘zingizning baxtingizga sarmoya.",
    "Ular siz uchun qancha mehnat qilganini eslab, bir qo‘ng‘iroq qiling.",
    "Ota-onangiz bilan yarashishga bahona qidirmang — bugun boshlang.",
    "Ota-onangizning jilmayishi — dunyodagi eng iliq motivatsiya.",
  ],
  "Til o‘rganish": [
    "Har bir yangi til — yangi dunyo eshigi.",
    "Kuniga 10 ta yangi so‘z ham yil oxirida katta lug‘atga aylanadi.",
    "Xato gapirish — til o‘rganishdagi eng tabiiy bosqich.",
    "Tilni kitobdan emas, hayotdan ham o‘rganing: tinglang, gapiring, yozing.",
    "Maqsadni aniq qiling: til sizga qayerda kerak bo‘lishini tasavvur qiling.",
    "Qisqa, ammo muntazam mashg‘ulotlar uzoq, lekin kamdan-kam mashg‘ulotlardan kuchliroq.",
  ],
  Texnologiya: [
    "Texnologiyani o‘rganish — kelajakka moslashish demakdir.",
    "Bugun qiyin ko‘ringan dastur ertaga oddiy asbobga aylanadi.",
    "Raqamli ko‘nikmalar sizga yangi eshiklar ochadi.",
    "Texnologiyadan foydalaning, lekin unga qaram bo‘lib qolmang.",
    "Yangi servisni o‘rganishdan qo‘rqmang — birinchi bosish har doim eng qiyin.",
    "Kelajak — moslashishga tayyor bo‘lganlarga tegishli.",
  ],
  Sabr: [
    "Sabr — kuchsizlarning quroli emas, kuchlilarning tanlovi.",
    "Natija kechiksa ham, mehnat behuda ketmaydi.",
    "Bugun og‘ir bo‘lsa ham, ertaga bu kunni minnatdorlik bilan eslashingiz mumkin.",
    "Sabr qilayotgan paytingizda ham ichki dunyoingiz o‘sib boradi.",
    "Tez natija emas, to‘g‘ri natija muhimroq.",
    "Qiyin pallalar — sabr mushagi uchun trenajyor.",
  ],
};

// Qo‘shimcha neytral ilhomli gaplar (kategoriya nomisiz)
const NEUTRAL_FALLBACKS = [
  "Bugun ham bir qadam oldinga qo‘ying va taslim bo‘lmang.",
  "Kichik odim ham katta yo‘lning boshlanishi bo‘lishi mumkin.",
  "O‘zingizga ishonch bilan boshlangan ish yarmiga yetgan bo‘ladi.",
  "Har qanday qiyinchilik ichida imkoniyat yashirin.",
  "Sabr bilan qilgan harakat doim mevasini beradi.",
  "Xato sizni to‘xtatmasin — yo‘lingizni to‘g‘rilab olish imkoniyati deb qabul qiling.",
  "Bugun qilgan mehnatingiz ertangi kuningizni yengillashtiradi.",
  "Har tong — yangidan boshlash uchun imkoniyat.",
  "Qanchalik sekin yursangiz ham, to‘xtamasangiz yetib borasiz.",
  "O‘zingizni qo‘llab-quvvatlang — siz bunga loyiqsiz.",
];

// Har bir kategoriya ro‘yxatini 100 tagacha to‘ldirish funksiyasi
function padQuotes(baseList, label) {
  const target = 100;
  const list = baseList.slice();
  if (list.length >= target) return list;

  for (let i = list.length; i < target; i += 1) {
    const fallback =
      NEUTRAL_FALLBACKS[i % NEUTRAL_FALLBACKS.length] ||
      "Bugun ham bir qadam oldinga qo‘ying va taslim bo‘lmang.";
    list.push(fallback);
  }
  return list;
}

const QUOTES = Object.fromEntries(
  Object.entries(BASE_QUOTES).map(([key, arr]) => [key, padQuotes(arr, key)])
);

const CATEGORIES = Object.keys(QUOTES);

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
  lastIndex: -1,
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

function pickRandomIndex(len, avoidIndex) {
  if (len <= 1) return 0;
  let idx = Math.floor(Math.random() * len);
  // Bir xil gap ketma-ket chiqib qolmasin
  if (idx === avoidIndex) idx = (idx + 1 + Math.floor(Math.random() * (len - 1))) % len;
  return idx;
}

function buildMessage(name, quote) {
  // Ism bo‘lsa — shaxsiy murojaat, lekin “bugungi motivatsiyang” so‘zisiz
  if (name) return `${name}, ${quote}`;
  return quote;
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

function showRandomQuote(attempt = 0) {
  const list = QUOTES[state.category] || QUOTES.Hayot;
  const idx = pickRandomIndex(list.length, state.lastIndex);
  state.lastIndex = idx;

  const quote = list[idx];
  const name = sanitizeName(el.nameInput.value);
  const message = buildMessage(name, quote);

  // Ketma-ket aynan bir xil gap chiqmasin (bir necha marta urinib ko‘ramiz)
  if (attempt < 5 && message === el.quoteText.textContent.trim()) {
    return showRandomQuote(attempt + 1);
  }

  updateQuoteText(message);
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
    state.lastIndex = -1;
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

