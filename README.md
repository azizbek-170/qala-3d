# Qal'a — o'tovlardan chiqib, qal'ani oladigan tarixiy 3D jang o'yini

### ▶ [Brauzerda oʻynash](https://qala-3d.pages.dev/)

[![Qal'a oʻyinidan kadr](rasm.jpg)](https://qala-3d.pages.dev/)

**Zaxira havola:** https://azizbek-170.github.io/qala-3d/

**Tillar / Languages / Языки:** O'zbekcha, English, Русский. Til menyudagi tugmalar bilan tanlanadi, matnlar `web/js/tarjima.js` da.

**Ishga tushirish:** PyCharm'da `main.py` ni oching va ▶ Run bosing. O'yin brauzerda ochiladi.
Hech narsa o'rnatish shart emas, internet ham kerak emas.

**PyCharm'siz:** Python 3 o'rnatilgan bo'lsa, shu papkada `python main.py` deb yozing.

**Maqsad:** taranni darvozagacha itarib borib, darvozani sindirish, keyin ichkarida qal'a begini yengish.
Qal'alar: Ayozqal'a, Tuproqqal'a, Ichan-qal'a, Buxoro arki. Qal'alar haqiqiy, janglar esa to'qima.

**Rejimlar:** bir kishi yoki ikki kishi birga.

| | Bir kishi | 1-o'yinchi | 2-o'yinchi |
|---|---|---|---|
| Yurish | WASD yoki strelkalar | WASD | strelkalar |
| Nishon | sichqoncha | o'zi oladi | o'zi oladi |
| Zarba (kamonda bosib turib, qo'yib yuboring) | chap tugma yoki Bo'shliq | Bo'shliq | K |
| Maxsus | o'ng tugma yoki E | E | L |
| Sakrab qochish | Shift | Shift (chap) | I |
| Qurol almashtirish | 1 2 3, Q, g'ildirak | Q | J |

Z X C — o'tovdan askar chaqirish, F — askarlarga buyruq (hujum, ortimdan, himoya), P — pauza, M — ovoz.

| Qurol | Kuchli tomoni | Maxsus harakat |
|---|---|---|
| Qilich | tez, nayzachilarga qarshi 1,5 barobar | qalqon bilan to'sish |
| Nayza | uzun, otliqlarga qarshi 2,4 barobar | yugurib sanchish |
| Kamon | uzoqqa, devordagilarga faqat shu yetadi | birdan uch o'q |

**Sirlar:** har o'tov bitta askar turini beradi, yonib ketsa, o'sha tur ham yo'qoladi. Yiqilsangiz, o'tovdan qaytasiz, o'tov qolmasa, qaytolmaysiz. Taran yonida odam ko'p bo'lsa, tez yuradi. Har yangi qal'adan keyin bitta sovg'a tanlaysiz.

**Yulduzlar:** qal'ani olish, uchala o'tovni saqlash va bir marta ham yiqilmaslik uchun bittadan.

## Fayllar (`web/js`)

| Fayl | Ichida nima bor |
|---|---|
| `sozlama.js` | qurollar, askarlar, qal'alar, tarix matnlari — **o'zgartirishni shu yerdan boshlang** |
| `mantiq.js` | jang qoidalari va askarlar aqli (rasmsiz) |
| `model.js` | Blender'da tayyorlangan jangchi va otni o'qiydi, suyaklarini harakatlantiradi |
| `modellar.js` | qurollar, o'tov, qal'alar, taran, manjaniq |
| `tabiat.js` | daraxt, o't, tepaliklar, yer rasmi |
| `sahna.js` | osmon, cho'l, yorug'lik, kamera, sifat |
| `korinish.js` | jangni 3D da chizadi, o'qlar, uchqunlar |
| `ovoz.js` | nog'ora, karnay va jang ovozlari |
| `oyin.js` | menyu, boshqaruv, asosiy sikl |

Tarixiy ma'lumotlar: YUNESKO sahifalari ([Xorazm qal'alari](https://whc.unesco.org/en/tentativelists/5311/), [Ichan-qal'a](https://whc.unesco.org/en/list/543/)) va Vikipediya ([Buxoro arki](https://en.wikipedia.org/wiki/Ark_of_Bukhara)).

3D kutubxona: [Three.js](https://threejs.org) (MIT litsenziyasi), `web/kutubxona` ichida.

`ustaxona` papkasida jangchi va ot modelini yasagan Python kodi bor (Blender'ning `bpy` paketi bilan ishlaydi), o'ynash uchun u kerak emas. `eski` papkasida oldingi ko'rinish nusxasi turibdi.
