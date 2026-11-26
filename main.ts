// Name the Robot Band — make.fun entry
// Draf v1: The Rusty Bolts — hit single "404 Love Not Found": a power ballad
//   about a robot who keeps swiping right on toasters.
// Cacat v1: leluconnya generik ("404 love not found" sudah ribuan kali dipakai),
//   tidak ada punchline kedua, dan "swiping right on toasters" tidak nyambung
//   dengan nama bandnya — nama dan lagu terasa seperti dua lelucon terpisah.
// Revisi v2 (final): satu band, satu alat, satu punchline ganda — "jams" berarti
//   macet (printer) sekaligus nge-jam (musik), dan itu menutup barisnya.
import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  'The Roombas — hit single "Suck It Up": five robots, one vacuum cleaner, and a drummer who only ever jams on the chorus.';

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(entry);
console.log(`characters: ${entry.length}`);
