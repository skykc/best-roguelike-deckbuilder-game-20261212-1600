// Twelve bosses, three per act; the map picks one and the cover shows the last.
// Tuple: [name, hp, archetype, move pattern, gold, act, title].
export const BOSSES = [
  ["Gorath the Gate-Eater", 120, "brute", "hit14 buff2 hit18 block14", 120, 1, "who ate the first tollgate"],
  ["Sister Cinder", 108, "hag", "scorch4 sap2 hit15 hit17", 120, 1, "abbess of the ash chapel"],
  ["The Ashen Tollhouse", 135, "idol", "block16 hit16 rust2 hit19", 130, 1, "a building that collects"],
  ["Mother Brine", 165, "widow", "sap3 hit18 rust3 hit21", 160, 2, "she pickles whole caravans"],
  ["The Drowned Exchange", 180, "idol", "block20 hit19 sap3 hit23", 170, 2, "trading floor of the deep"],
  ["Captain Saltbeard's Ghost", 155, "knight", "hit17x2 block16 buff3", 160, 2, "still owed three years' toll"],
  ["Vulk the Foundry Saint", 215, "golem", "block22 hit22 buff3 hit26", 210, 3, "canonised by the crucible"],
  ["The Verdigris Choir", 195, "ghost", "rust4 hit20 sap3 hit24", 200, 3, "forty voices, one invoice"],
  ["Madame Patina", 205, "widow", "scorch5 hit21 block18 hit25", 210, 3, "she wears the foundry"],
  ["The Ninth Tollkeeper", 260, "idol", "hit24 block22 buff4 hit29", 300, 4, "keeper of the final gate"],
  ["Eclipse of Accounts", 240, "ghost", "sap4 rust4 hit25 hit28", 290, 4, "when the ledger goes dark"],
  ["Tessa's Own Shadow", 250, "rogue", "hit22x2 sap3 buff3 hit30", 320, 4, "she knows every card you kept"],
];
