// One Perfect Dish: a single Indonesian recipe, written byte-exact.
// No network, no randomness, no reads outside this repository.
import { mkdirSync, writeFileSync } from "node:fs";

const recipe = [
  "Nasi Goreng — Indonesian Fried Rice",
  "Serves 2. Smoky, savoury fried rice with a fried egg on top — Indonesia's any-hour plate.",
  "Ingredients: 400 g cold cooked rice; 2 eggs; 150 g chicken thigh, diced; 3 shallots, 5 garlic and 2 red chillies, chopped; 2 tbsp kecap manis; 1 tbsp soy sauce; 1 tsp shrimp paste; 1/2 tsp salt; 1/2 tsp white pepper; 3 tbsp oil. To serve: spring onion, cucumber, tomato, prawn crackers.",
  "Fry the eggs in 1 tbsp oil on medium heat 2 minutes, until the whites set and the edges crisp; set aside. Heat the rest of the oil in a wok over high heat until it shimmers. Fry shallots, garlic, chillies and shrimp paste 1 minute until fragrant, then add the chicken; cook 3 minutes until browned. Add the rice and toss 2 minutes. Pour in kecap manis, soy sauce, salt and pepper; fry 3 more minutes, tossing, until hot through and smoky. Top with the fried egg and spring onion; serve with cucumber and crackers.",
  "Dark, glossy rice, caramel-sweet at the edges; the yolk runs into it.",
].join("\n");

const OUT_PATH = "/output/entry.txt";

mkdirSync("/output", { recursive: true });
if (recipe.length !== 996) {
  throw new Error(`recipe must be 996 characters, got ${recipe.length}`);
}
writeFileSync(OUT_PATH, recipe, "utf8");
