import * as fs from "node:fs";

const title = "ONE-POUND BANANA CAKE";

const oven =
  "Heat oven to 350F / 175C. Grease a 9x13 in (23x33 cm) tin.";

const mixing = [
  "Beat 454 g (1 lb) soft butter with 454 g (1 lb) sugar until pale and fluffy, 4 min.",
  "Add 454 g (1 lb) eggs, about 8, one at a time.",
  "Mash 454 g (1 lb) very ripe bananas, about 4, and stir in.",
  "Fold in 454 g (1 lb) plain flour, 2 tsp baking powder, 1 tsp salt, until no dry streaks show.",
  "Spread level in the tin.",
].join(" ");

const baking = [
  "Bake 45-50 min, until a skewer comes out with moist crumbs and the top springs back.",
  "Cool 15 min in the tin, then turn out.",
  "Soft buttery crumb, warm banana in the air.",
].join(" ");

const variations = [
  "Variations:",
  "(1) Espresso walnut: swap 1 tbsp flour for instant espresso, add 100 g chopped walnuts.",
  "(2) Chocolate swirl: melt 100 g dark chocolate and marble it through the batter.",
].join(" ");

const tips = [
  "Tips:",
  "Moist crumb: weigh the mashed bananas; too much fruit makes a wet, heavy middle.",
  "Even rise: cream the full 4 min; pale, airy batter holds its lift.",
  "Banana flavour: use black-freckled bananas; the batter should smell sweet, not starchy.",
].join(" ");

const entry = [title, oven, mixing, baking, variations, tips].join("\n\n");

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", entry + "\n", "utf8");
console.log(`Wrote entry: ${entry.length} chars (+1 trailing newline)`);
