// Limited public reference snapshot. Never infer an assigned venue from a region suffix.
export const checkedOn = "2026-12-28";
const venues = [
  {
    code: "fite_tc",
    city: "Damascus",
    source: "https://svuonline.org/ar/telecenters/fitetc",
    ar: "كلية الهندسة المعلوماتية، الطابق الأول، طريق المطار، الصناعة، دمشق",
    en: "Faculty of Informatics Engineering, first floor, Airport Road, Sina’a, Damascus",
  },
  {
    code: "Hamak_tc",
    city: "Damascus",
    source: "https://svuonline.org/ar/telecenters/hamaktc",
    ar: "كلية الهندسة الميكانيكية والكهربائية، بناء الورش، طريق المطار، الصناعة، دمشق",
    en: "Mechanical and Electrical Engineering, workshops building, Airport Road, Sina’a, Damascus",
  },
  {
    code: "Qatar_tc",
    city: "Doha",
    source: "https://svuonline.org/ar/telecenters/qatartc",
    ar: "بن محمود، مبنى المانع بلازا، شارع 850، بناء 50، مكتب 208، الدوحة",
    en: "Bin Mahmoud, Al Mana Plaza, Street 850, building 50, office 208, Doha",
  },
];
export function findCenter(raw: string) {
  const [code, city, extra] = raw
    .split("/")
    .map((part) => part.trim().toLowerCase());
  if (extra !== undefined) return;
  return venues.find(
    (v) => v.code.toLowerCase() === code && city === v.city.toLowerCase(),
  );
}
