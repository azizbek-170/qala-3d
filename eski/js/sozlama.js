// ───────────── SOZLAMALAR ─────────────
// O'yinni o'zgartirmoqchi bo'lsangiz, shu fayldan boshlang.
export const S = {
  jon: 170, tezlik: 7.2,          // qahramon
  qaytish: 5,                     // yiqilgan qahramon necha soniyada o'tovdan qaytib chiqadi
  engKopAskar: 22,                // bir vaqtdagi askarlaringiz
  otovJoni: 620,
  nonBosh: 35, nonTez: .4,       // har bir butun o'tov soniyasiga shuncha non beradi
  nonOlja: 2,                     // yengilgan dushman uchun
  taranTez: .85, taranZarba: 4.5,   // taran tezligi va darvozaga zarari (darvoza joni 100)
  sifat: 1.5,                     // tasvir aniqligi; sekin ishlasa, o'yin o'zi pasaytiradi
};
// Qahramon qurollari
export const QUROL = [
  { id: 'qilich', nom: 'Qilich', zarar: 26, kd: .42 },
  { id: 'nayza',  nom: 'Nayza',  zarar: 38, kd: .72 },
  { id: 'kamon',  nom: 'Kamon',  zarar: 56, kd: .35 },
];
// Askarlar: uzoq — zarba masofasi, kd — zarbalar orasi
export const TUR = {
  qilich: { jon: 62,  zarar: 13, uzoq: 1.9, kd: 1,   tez: 4.6 },
  nayza:  { jon: 52,  zarar: 13, uzoq: 3,   kd: 1.3, tez: 4.3 },
  kamon:  { jon: 36,  zarar: 12, uzoq: 21,  kd: 2.2, tez: 4.3 },
  devor:  { jon: 34,  zarar: 9,  uzoq: 25,  kd: 2.7, tez: 0 },
  ot:     { jon: 95,  zarar: 20, uzoq: 2.4, kd: 1.3, tez: 8.5 },
  manjaniq: { jon: 230, zarar: 45, uzoq: 0, kd: 7,   tez: 0 },
  bek:    { jon: 1150, zarar: 26, uzoq: 2.6, kd: 1.2, tez: 4.4 },
};
// Kim kimdan ustun: nayza otliqni, qilich nayzachini, otliq kamonchini yengadi
export const USTUN = { nayza: { ot: 2.4 }, qilich: { nayza: 1.5 }, ot: { kamon: 1.6 } };
// O'tovlardan chaqiriladigan guruhlar (3 kishidan)
export const GURUH = [ { tur: 'qilich', nom: 'Qilichbozlar', narx: 20 }, { tur: 'nayza', nom: 'Nayzachilar', narx: 24 }, { tur: 'kamon', nom: 'Kamonchilar', narx: 24 } ];

// Har g'alabadan keyin bittasi tanlanadi
export const SOVGA = {
  qilich: { nom: "Po'lat qilich", izoh: "qilich zarbasi +30%" },
  kamon:  { nom: 'Shox kamon', izoh: "o'q zarbasi +30%" },
  nayza:  { nom: 'Uzun nayza', izoh: "nayza zarbasi +30%" },
  sovut:  { nom: 'Zanjir sovut', izoh: "qahramon joni +50" },
  non:    { nom: 'Mo\'l dasturxon', izoh: "non 35% tezroq yig'iladi" },
  taran:  { nom: 'Temir taran', izoh: "taran zarbasi +40%" },
};

// kuch — dushmanning joni va zarbasi necha barobar
// devor — devordagi kamonchilar, ichki — qal'a ichidagilar, hujum — tashqariga chiqadigan guruh, oraliq — necha soniyada
export const QALALAR = [
  { nom: "Ayozqal'a", korinish: 'ayoz', osmon: 'tong', kuch: .9, devor: 4, ichki: ['qilich', 'qilich', 'qilich', 'kamon', 'nayza', 'nayza'], hujum: ['qilich', 'qilich'], oraliq: 20, bek: .9, manjaniq: 0, vaqt: 210,
    tarix: "Ayozqal'a Qizilqum chetida, hozirgi Qoraqalpog'istonda. Eng qadimgi qismi miloddan avvalgi IV–III asrlarda qurilgan. U dehqonlar yerini ko'chmanchilar hujumidan qo'riqlagan qal'alar zanjiriga kirgan. Rivoyatga ko'ra, uni Ayoz ismli cho'pon malika uchun qurgan, lekin podshoh so'zida turmagan.",
    dars: "Taranni itaring: yonida qancha odam ko'p bo'lsa, shuncha tez yuradi" },
  { nom: "Tuproqqal'a", korinish: 'tuproq', osmon: 'kun', kuch: 1.05, devor: 6, ichki: ['qilich', 'qilich', 'nayza', 'nayza', 'kamon', 'kamon'], hujum: ['ot', 'qilich', 'ot'], oraliq: 19, bek: 1.1, manjaniq: 0, vaqt: 240,
    tarix: "Tuproqqal'a milodiy ilk asrlarda qadimgi Xorazm hukmdorlarining saroy-shahri bo'lgan. 1938-yildan uni Sergey Tolstov boshchiligidagi ekspeditsiya o'rgangan. Saroydan devoriy rasmlar hamda teri va yog'ochga yozilgan qadimgi xorazmiy hujjatlar topilgan.",
    dars: "Otliqlar kelyapti: ularga nayza eng yaxshi qurol" },
  { nom: "Ichan-qal'a", korinish: 'ichan', osmon: 'shom', kuch: 1.12, devor: 7, ichki: ['ot', 'qilich', 'qilich', 'nayza', 'nayza', 'nayza', 'kamon', 'kamon'], hujum: ['qilich', 'nayza', 'ot', 'kamon'], oraliq: 19, bek: 1.2, manjaniq: 1, vaqt: 270,
    tarix: "Ichan-qal'a Xivaning ichki shahri. Paxsa va xom g'isht devorlari 8–10 metr baland, 5–6 metr qalin. 1990-yilda u O'zbekistondan birinchi bo'lib YUNESKO Butunjahon merosi ro'yxatiga kirgan.",
    dars: "Manjaniq tosh otadi: yerda qizil doira chiqsa, tez qoching" },
  { nom: 'Buxoro arki', korinish: 'ark', osmon: 'tun', kuch: 1.2, devor: 8, ichki: ['ot', 'nayza', 'qilich', 'qilich', 'qilich', 'nayza', 'nayza', 'kamon', 'kamon', 'ot'], hujum: ['ot', 'ot', 'qilich', 'qilich', 'nayza'], oraliq: 19, bek: 1.35, manjaniq: 2, vaqt: 300,
    tarix: "Ark Buxoroning eng qadimgi qal'asi. Unda asrlar davomida shahar hukmdorlari yashagan, so'nggi amir uni 1920-yilda tark etgan. Bu shunchaki istehkom emas: ichida saroy, masjid, xazina va omborlar bo'lgan kichik shahar edi.",
    dars: "Oxirgi qal'a. O'tovlarni qo'riqlashga ham askar qoldiring" },
];
