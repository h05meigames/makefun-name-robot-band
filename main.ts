// Name the Robot Band — make.fun entry
// Draf v1: The Rusty Bolts — hit single "404 Love Not Found": a power ballad
//   about a robot who keeps swiping right on toasters.
// Cacat v1: leluconnya generik ("404 love not found" sudah ribuan kali dipakai),
//   tidak ada punchline kedua, dan "swiping right on toasters" tidak nyambung
//   dengan nama bandnya — nama dan lagu terasa seperti dua lelucon terpisah.
// Draf v2: The Roombas — hit single "Suck It Up": five robots, one vacuum
//   cleaner, and a drummer who only ever jams on the chorus.
// Cacat v2 (nyata, bukan kosmetik):
//   (1) Jumlah anggota kontradiktif — "five robots, one vacuum cleaner"
//       dibaca sebagai lima robot DITAMBAH satu vacuum cleaner, jadi enam
//       anggota, padahal bandnya disebut berisi lima robot. Vacuum-nya
//       anggota keenam atau salah satu dari lima? Tidak jelas.
//   (2) Punchline "jams" meminjam citra printer (paper jam = macet) —
//       tidak ada hubungannya dengan vacuum cleaner. Roomba tidak "jam",
//       Roomba nyangkut; makna kedua "jams" itu impor dari alat yang salah.
// Revisi v3 (final): "one of them a vacuum cleaner" membuat vacuum eksplisit
//   salah satu dari lima — jumlah konsisten. Punchline diganti ke permainan
//   kata khusus vacuum: "the verses are beneath him" — di bawah martabatnya
//   (menolak main verse) sekaligus harfiah di lantai, tempat vacuum bekerja.
import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  'The Roombas — hit single "Suck It Up": five robots, one of them a vacuum cleaner, and a drummer who only ever plays the chorus, because the verses are beneath him.';

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(entry);
console.log(`characters: ${entry.length}`);
