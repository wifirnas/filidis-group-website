const fs = require("fs");

const paths = [
  [".next/server/app/en/anakainiseis/spitiou.html", "Home Renovation", "Ανακαίνιση Σπιτιού"],
  [".next/server/app/ru/anakainiseis/spitiou.html", "Ремонт квартиры", "Ανακαίνιση Σπιτιού"],
  [".next/server/app/en/anakainiseis/kouzinas.html", "Kitchen Renovation", "Ανακαίνιση Κουζίνας"],
  [".next/server/app/ru/anakainiseis/kouzinas.html", "Ремонт кухни", "Ανακαίνιση Κουζίνας"],
  [".next/server/app/en/erga/project-peiraeas-kamina-thiras-45.html", "50 sq.m.", "Καμίνια"],
  [".next/server/app/ru/erga/project-peiraeas-kamina-thiras-45.html", "50 м²", "Καμίνια"],
  [".next/server/app/en/erga/project-glyfada-odontiatriki-kliniki.html", "320 sq.m.", "Οδοντιατρ"],
  [".next/server/app/ru/erga/project-glyfada-odontiatriki-kliniki.html", "320 м²", "Οδοντιατρ"],
  [".next/server/app/en/erga/project-nikaia-loft-55.html", "Nikaia, Loft", "Νίκαια, Loft"],
  [".next/server/app/ru/erga/project-nikaia-loft-55.html", "Никея", "Νίκαια, Loft"],
  [".next/server/app/en/anakainiseis/airbnb.html", "short-term", "βραχυχρόνια"],
  [".next/server/app/ru/anakainiseis/epaggelmatikou-chorou.html", "клиник", "κλινικ"],
];

let failed = 0;
for (const [file, expect, forbid] of paths) {
  const html = fs.readFileSync(file, "utf8");
  const h1Match = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/);
  const h1 = h1Match ? h1Match[1].replace(/<[^>]+>/g, "").trim() : "(no h1)";
  const ok = html.includes(expect);
  const bad = forbid ? html.includes(forbid) : false;
  if (!ok || bad) failed += 1;
  console.log(
    `${file.split("/").slice(-2).join("/")} expect=${ok} forbidGreek=${bad} H1=${h1.slice(0, 90)}`
  );
}
process.exit(failed ? 1 : 0);
