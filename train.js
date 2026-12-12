// TASK D :

// Masalani izohi

// Shunday function tuzing, u 2ta string parametr ega bolsin,
// hamda agar har ikkala string bir hil harflardan iborat bolsa
// true aks holda false qaytarsin

// MASALAN checkContent("mitgroup", "gmtiprou") return qiladi true;

// masalani yechimi:

function checkContent(str1, str2) {
  if (str1.length !== str2.length) {
    return false;
  }
  const sorted1 = str1.split("").sort().join("");
  const sorted2 = str2.split("").sort().join("");
  return sorted1 === sorted2;
}

console.log(checkContent("mitgroup", "gmtiprou"));

// console.log("dcba".split(""));
// console.log("dcba".split("").sort());
// console.log("dcba".split("").sort().join(""));

// =================================================================

// MITASK-C

// Masalani izohi

// Shunday class tuzing tuzing nomi Shop, va uni constructoriga 3 hil
//  mahsulot pass bolsin, hamda classning 3ta methodi bolsin, biri qoldiq,
//  biri sotish va biri qabul. Har bir method ishga tushgan vaqt ham log qilinsin.
// MASALAN: const shop = new Shop(4, 5, 2); shop.qoldiq() return hozir
// 20:40da 4ta non, 5ta lagmon va 2ta cola mavjud! shop.sotish('non', 3) &
// shop.qabul('cola', 4) & shop.qoldiq() return hozir 20:50da 1ta non, 5ta lagmon va 6ta cola mavjud!

// masalani yechimi:

// class Shop {
//   constructor(non, cola, lagmon) {
//     this.non = non;
//     this.cola = cola;
//     this.lagmon = lagmon;
//   }

//   vaqt() {
//     const now = new Date();
//     return `${now.getHours().toString().padStart(2, "0")}:${now.getMinutes().toString().padStart(2, "0")}`;
//   }
//   qoldiq() {
//     return `hozir ${this.vaqt()} da ${this.non}ta non,${this.lagmon}ta lagmon, ${this.cola}ta cola bor `;
//   }
//   sotish(nomi, miqdor) {
//     if (nomi === "non") this.non -= miqdor;
//     if (nomi === "lagmon") this.lagmon -= miqdor;
//     if (nomi === "cola") this.cola -= miqdor;

//     const javob = `Hozir ${this.vaqt()}da ${miqdor}ta ${nomi} sotildi.`;
//     console.log(javob);
//     return javob;
//   }
//   qabul(mahsulot, miqdor) {
//     if (mahsulot === "non") this.non += miqdor;
//     if (mahsulot === "lagmon") this.lagmon += miqdor;
//     if (mahsulot === "cola") this.cola += miqdor;

//     const javob = `Hozir ${this.vaqt()}da ${miqdor}ta ${mahsulot} qabul qilindi.`;
//     console.log(javob);
//     return javob;
//   }
// }

// const shop = new Shop(4, 5, 2);
// console.log(shop.qoldiq());
// shop.sotish("non", 3);
// shop.sotish("cola", 1);
// shop.sotish("lagmon", 2);
// console.log(shop.qoldiq());
// shop.qabul("non", 4);

// =================================================================

// TASK B:

// Masalani izohi

// Shunday function tuzing, u 1ta string parametrga ega bolsin, hamda osha
// stringda qatnashgan raqamlarni sonini bizga return qilsin.
// MASALAN countDigits("ad2a54y79wet0sfgb9") 7ni return qiladi.

// masalani yechimi:

// function countDigits(str) {
//   let count = 0;
//   for (let i = 0; i < str.length; i++) {
//     if (str[i] >= "0" && str[i] <= "9") {
//       count++;
//     }
//   }
//   return count;
// }

// console.log(countDigits("3hhgv5yjn34gv54"));

// =================================================================
// //A-task
// afasdfsdfa
// WebGLTransformFeedbackfasdf
// asdfasdf
// wefwesdfasd
// //SVGDefsElement
// // Ba=-task
// //sdfsad
// //fsadfsa
// //SharedArrayBuffer

// console.log("train task ishga tushdi!");
// console.log("Train Area!");
// ----------------------------------------------------------------------------

// console.log("Jack Ma maslahatlari");
// const list = [
//   "yahshi talaba boling", // 0-20
//   "togri boshliq tanlang va koproq hato giling", // 20-30
//   "uzingizga ishlashingizni boshlang", // 30-40
//   "siz kuchli bolgan narsalarni qiling", // 40-50
//   "yoshlarga investitsiya qiling", // 50-60
//   "endi dam oling, foydasi yoq endi", // 60
// ];

// // //CALLBACK functions
// function maslaxatBering(a, callback) {
//   if (typeof a !== "number") callback("insert a number", null);
//   else if (a <= 20) callback(null, list[0]);
//   else if (a > 20 && a <= 30) callback(null, list[1]);
//   else if (a > 30 && a <= 40) callback(null, list[2]);
//   else if (a > 40 && a <= 50) callback(null, list[3]);
//   else if (a > 50 && a <= 60) callback(null, list[4]);
//   else {
//     setInterval(function () {
//       callback(null, list[5]);
//     }, 1000);
//   }
// }

// console.log("passed here 0 ");
// maslaxatBering(-7, (err, data) => {
//   if (err) console.log("ERROR:", err);
//   else {
//     console.log(data);
//   }
// });
// console.log("passed here 1");

//ASYNCHRONOUS function
// async function maslaxatBering(a) {
//   if (typeof a !== "number") throw new Error("insert a number", null);
//   else if (a <= 20) return list[0];
//   else if (a > 20 && a <= 30) return list[1];
//   else if (a > 30 && a <= 40) return list[2];
//   else if (a > 40 && a <= 50) return list[3];
//   else if (a > 50 && a <= 60) return list[4];
//   else {
//     return new Promise((resolve, reject) => {
//       setTimeout(() => {
//         resolve(list[5]);
//       }, 1000);
//     });

//     setTimeout(function () {
//       callback(null, list[5]);
//     }, 5000);
//   }
// }

// call via then/catch
// console.log("passed here1");
// maslaxatBering(-10)
//   .then((data) => {
//     console.log("javob:", data);
//   })
//   .catch((err) => {
//     console.log("ERROR:", err);
//   });
// console.log("passed here2");

// async function run() {
//   let javob = maslaxatBering(65);
//   console.log(javob);
//   javob = await maslaxatBering(31);
//   console.log(javob);
//   javob = await maslaxatBering(41);
//   console.log(javob);
//   //   let xato = await maslaxatBering(Nolan);
// }
// run();
// console.log("passed here2");
// let javob = maslaxatBering(65);
// console.log(javob);

// =================================================================

// A-TASK:
// Masalani izohi

// Shunday 2 parametrli function tuzing, hamda birinchi parametrdagi letterni
//  ikkinchi parametrdagi sozdan qatnashga sonini return qilishi kerak boladi.
// MASALAN countLetter("e", "engineer") 3ni return qiladi.

// masalani yechimi:

// function countLetter(letter, word) {
//   let count = 0;

//   for (const char of word) {
//     if (char === letter) {
//       count++;
//     }
//   }

//   return count;
// }

// console.log(countLetter("e", "engineer"));

// =================================================================
