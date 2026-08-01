// Real, licensed photography sourced from Wikimedia Commons (Creative Commons).
// Special:FilePath is a stable hotlink endpoint that redirects to the current
// original file for a given filename — no need to hardcode upload hashes.
const wc = (filename) =>
  `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(filename)}?width=1600`;

export const images = {
  mountCameroonHero: wc("Mont-Cameroun.jpg"),
  mountCameroonForest: wc("Tropical rain forest Mount Cameroon.jpg"),
  lobeFalls: wc("Chutes de la Lobé.jpg"),
  kribiBeach: wc("Lobé beach kribi Cameroon.jpg"),
  kribiLighthouse: wc("Lighthouse Kribi Cameroon.jpg"),
  wazaElephant: wc("Waza-NP-Elephant.jpg"),
  wazaGiraffe: wc("Waza-NP-Giraffes.jpg"),
  foumbanPalace: wc("Bamun sultan palace.jpg"),
  bafutPalace: wc("BAFUT PALACE - FON'S BUILDING.JPG"),
  crossRiverGorilla: wc("Cross-river-gorilla.jpg"),
};

export const credits = [
  { key: "mountCameroonHero", name: "Mont Cameroun", license: "CC BY 2.5" },
  { key: "mountCameroonForest", name: "Tropical rainforest, Mount Cameroon", license: "Wikimedia Commons" },
  { key: "lobeFalls", name: "Chutes de la Lobé, Kribi", license: "CC BY-SA 4.0" },
  { key: "kribiBeach", name: "Lobé beach, Kribi", license: "CC BY-SA 4.0" },
  { key: "kribiLighthouse", name: "Kribi Lighthouse", license: "Wikimedia Commons" },
  { key: "wazaElephant", name: "Elephants, Waza National Park", license: "Wikimedia Commons" },
  { key: "wazaGiraffe", name: "Giraffes, Waza National Park", license: "Wikimedia Commons" },
  { key: "foumbanPalace", name: "Bamum Sultan's Palace, Foumban", license: "CC BY-SA 2.5" },
  { key: "bafutPalace", name: "Bafut Palace, Fon's building", license: "Wikimedia Commons" },
  { key: "crossRiverGorilla", name: "Cross River gorilla, Limbe Wildlife Centre", license: "CC BY-SA 3.0" },
];
