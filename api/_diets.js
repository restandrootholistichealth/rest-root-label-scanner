// api/_diets.js
// Shared "way of eating" rules for the Clean Cart Builder and Clean Meal Planner.
// The apps send the chosen diet as one of the values in `needs` (e.g. "diet:aip").

export const DIETS = {
  'diet:aip': {
    name: 'AIP (Autoimmune Protocol)',
    rules: 'AIP (elimination phase): NO grains of any kind (including rice, corn, oats, and gluten-free grains), NO legumes (beans, lentils, peas, peanuts, soy, including soy sauce and tamari), NO dairy (including butter and ghee), NO eggs, NO nuts or seeds (including nut and seed flours, nut and seed oils, chia, flax, and seed-based spices like cumin, coriander, fennel, mustard, nutmeg, and black pepper), NO nightshades (tomatoes, white potatoes, bell peppers, hot peppers, eggplant, goji berries, paprika, chili powder, cayenne, red pepper flakes), NO coffee, chocolate, or alcohol, NO refined sugar, NO seed oils, NO food additives or gums. USE: meat, poultry, fish and seafood, organ meats, bone broth, non-nightshade vegetables, sweet potatoes, winter squash, fruit in moderation, coconut (milk, aminos, oil, flakes), olive and avocado oil, tallow, lard, cassava, tigernut, arrowroot, and plantain flours, leafy herbs, garlic, onion, ginger, turmeric, cinnamon, sea salt. Use coconut aminos instead of soy sauce.'
  },
  'diet:paleo': {
    name: 'Paleo',
    rules: 'PALEO: NO grains (including rice, corn, and oats), NO legumes (beans, lentils, peanuts, soy), NO dairy except ghee, NO refined sugar (small amounts of honey or maple syrup are fine), NO seed oils, NO highly processed foods. USE: meat, fish, eggs, vegetables, potatoes and sweet potatoes, fruit, nuts and seeds, olive, avocado, and coconut oil, almond, cassava, and coconut flours.'
  },
  'diet:whole30': {
    name: 'Whole30',
    rules: 'WHOLE30: NO added sugar or sweeteners of any kind (including honey, maple syrup, coconut sugar, stevia, monk fruit, and date syrup), NO grains (including rice, corn, and oats), NO legumes (beans, lentils, peanuts, soy, including soy sauce and tamari), NO dairy except ghee, NO alcohol (including in cooking), NO carrageenan or sulfites, and NO "treat" recreations (no paleo pancakes, muffins, or pizza crusts). USE: meat, seafood, eggs, vegetables, potatoes, fruit, nuts (not peanuts), olive, avocado, and coconut oil, ghee, coconut aminos. Read labels on bacon, sausage, broth, and sauces for added sugar.'
  },
  'diet:keto': {
    name: 'Keto',
    rules: 'KETO: Keep carbs very low (about 20-30g net carbs a day). NO sugar or sweet sauces, NO grains (bread, pasta, rice, oats, corn, tortillas), NO potatoes, sweet potatoes, or other starchy vegetables, NO beans or lentils, NO juice, and no fruit except small amounts of berries, avocado, lemon, and lime. USE: meat, fish, eggs, full-fat dairy (cheese, butter, cream) unless dairy-free is also selected, low-carb vegetables (leafy greens, zucchini, cauliflower, broccoli, cabbage, asparagus, mushrooms, green beans), nuts and seeds, avocado, olive oil, butter, ghee, tallow. Use cauliflower rice or zucchini noodles in place of rice and pasta. For sweeteners only use monk fruit, stevia, or allulose with no added fillers.'
  },
  'diet:carnivore': {
    name: 'Carnivore',
    rules: 'CARNIVORE: Animal foods only. USE: beef, lamb, pork, poultry, fish and seafood, organ meats, eggs, bone broth, and animal fats (tallow, lard, butter, ghee), with sea salt as the main seasoning. Dairy like butter, hard cheese, and heavy cream is fine unless dairy-free is also selected. NO plants: no vegetables, fruit, grains, legumes, nuts, seeds, or plant oils, and no sugar. Plan meals around a protein and keep them simple (for example ribeye with butter, burger patties with eggs, salmon, slow-cooker roast, bacon and eggs). The shopping list should be almost entirely meat, seafood, eggs, animal fats, and salt.'
  },
  'diet:mediterranean': {
    name: 'Mediterranean',
    rules: 'MEDITERRANEAN: Build meals on vegetables, beans and lentils, whole grains (farro, brown rice, quinoa, whole-wheat or legume pasta), fruit, nuts and seeds, and extra-virgin olive oil as the main fat. Include fish or seafood at least twice a week, with poultry, eggs, and yogurt or cheese in moderation. Keep red meat to once a week at most. Avoid processed meats, refined sugar, refined grains, and seed oils. Season with herbs, garlic, lemon, and spices.'
  },
  'diet:low-carb': {
    name: 'Low-carb',
    rules: 'LOW-CARB (gentler than keto): keep each meal low in carbs. NO sugar, NO white bread, white pasta, or white rice, and no sweet sauces or juice. Small portions of whole-food carbs (sweet potato, berries, beans, quinoa) are fine. Build meals on protein, non-starchy vegetables, and healthy fats.'
  },
  'diet:low-fodmap': {
    name: 'Low-FODMAP',
    rules: 'LOW-FODMAP: NO garlic or onion in any form (including garlic and onion powder, broth with onion, and sauces with them) — use garlic-infused olive oil and the green tops of scallions or chives for flavor. NO wheat, rye, or barley in large amounts, NO beans or lentils (except small portions of canned, rinsed lentils or chickpeas), NO regular milk, soft cheese, or yogurt (lactose-free dairy, butter, and hard cheeses like cheddar and parmesan are fine), NO apples, pears, mango, watermelon, cherries, or dried fruit, NO honey, agave, or high-fructose corn syrup, NO cauliflower, mushrooms, asparagus, or artichokes, NO cashews or pistachios. USE: meat, fish, eggs, rice, quinoa, oats, potatoes, gluten-free pasta, carrots, zucchini, spinach, bell peppers, green beans, cucumber, tomatoes, eggplant, berries, oranges, kiwi, grapes, bananas (firm), maple syrup, peanuts, walnuts, macadamias.'
  },
  'diet:vegetarian': {
    name: 'Vegetarian',
    rules: 'VEGETARIAN: NO meat, poultry, fish, or seafood, and nothing made from them (no meat or fish broth, gelatin, fish sauce, anchovies, or lard). Eggs and dairy are fine unless also excluded. Make sure every dinner has a real protein: eggs, beans, lentils, tofu, tempeh, cheese, Greek yogurt, or quinoa.'
  },
  'diet:vegan': {
    name: 'Vegan',
    rules: 'VEGAN: NO animal products of any kind — no meat, poultry, fish, seafood, eggs, dairy (including butter and ghee), honey, gelatin, or meat or fish broth. Make sure every dinner has a real protein: beans, lentils, chickpeas, tofu, tempeh, edamame, or quinoa.'
  },
  'diet:pescatarian': {
    name: 'Pescatarian',
    rules: 'PESCATARIAN: NO meat or poultry (no beef, pork, lamb, chicken, turkey, or their broths). Fish, seafood, eggs, and dairy are fine. Aim for fish or seafood at most dinners, with bean, egg, or lentil meals filling in.'
  },
};

// Returns the rules text for whichever diet was chosen (or '' if none).
export function dietRules(needs) {
  const chosen = (needs || []).map(n => DIETS[String(n).toLowerCase()]).filter(Boolean);
  if (!chosen.length) return '';
  return `\nWAY OF EATING — follow this strictly. These rules override every other suggestion in this prompt, including the cooking fats, swaps, and examples:\n${chosen.map(d => '- ' + d.rules).join('\n')}\n`;
}

// Turns needs into readable words for the prompt (diet:aip -> AIP (Autoimmune Protocol)).
export function needsLabel(needs) {
  const list = (needs || []).map(n => (DIETS[String(n).toLowerCase()] || {}).name || n);
  return list.length ? list.join(', ') : 'none';
}
