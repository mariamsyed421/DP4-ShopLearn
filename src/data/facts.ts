// extra info for the dropdowns on the product screen
// this is mock data, only some products have it (food gets nutrition + allergens, medicine gets drug facts)

export type FactRow = { label: string; value: string };
export type DrugSection = { heading: string; text: string };

export type ProductFacts = {
  // "Nutrition Facts" for food, "Supplement Facts" for vitamins
  nutrition?: { heading: string; serving: string; rows: FactRow[] };
  // contains = the allergens in it, empty list means none listed
  allergens?: { contains: string[]; note?: string };
  // Drug Facts sections (active ingredient, uses, warnings, directions)
  drugFacts?: DrugSection[];
};

export const productFacts: Record<string, ProductFacts> = {
  // ---------- Grocery ----------
  cheerios: {
    nutrition: {
      heading: "Nutrition Facts",
      serving: "1½ cups (39g) | 13 servings per container",
      rows: [
        { label: "Calories", value: "140" },
        { label: "Total Fat", value: "2.5 g" },
        { label: "Saturated Fat", value: "0.5 g" },
        { label: "Sodium", value: "190 mg" },
        { label: "Total Carbohydrate", value: "29 g" },
        { label: "Dietary Fiber", value: "4 g" },
        { label: "Total Sugars", value: "2 g" },
        { label: "Protein", value: "5 g" },
      ],
    },
    allergens: { contains: [], note: "No major allergens listed." },
  },
  ctc: {
    nutrition: {
      heading: "Nutrition Facts",
      serving: "1½ cups (39g) | 13 servings per container",
      rows: [
        { label: "Calories", value: "160" },
        { label: "Total Fat", value: "3 g" },
        { label: "Saturated Fat", value: "0.5 g" },
        { label: "Sodium", value: "220 mg" },
        { label: "Total Carbohydrate", value: "33 g" },
        { label: "Dietary Fiber", value: "3 g" },
        { label: "Total Sugars", value: "12 g" },
        { label: "Protein", value: "2 g" },
      ],
    },
    allergens: { contains: [], note: "No major allergens listed." },
  },
  chex: {
    nutrition: {
      heading: "Nutrition Facts",
      serving: "1½ cups (39g) | 13 servings per container",
      rows: [
        { label: "Calories", value: "140" },
        { label: "Total Fat", value: "0.5 g" },
        { label: "Saturated Fat", value: "0 g" },
        { label: "Sodium", value: "230 mg" },
        { label: "Total Carbohydrate", value: "33 g" },
        { label: "Dietary Fiber", value: "1 g" },
        { label: "Total Sugars", value: "3 g" },
        { label: "Protein", value: "2 g" },
      ],
    },
    allergens: { contains: [], note: "No major allergens listed." },
  },
  milk: {
    nutrition: {
      heading: "Nutrition Facts",
      serving: "1 cup (240 mL) | 16 servings per container",
      rows: [
        { label: "Calories", value: "150" },
        { label: "Total Fat", value: "8 g" },
        { label: "Saturated Fat", value: "4.5 g" },
        { label: "Sodium", value: "125 mg" },
        { label: "Total Carbohydrate", value: "12 g" },
        { label: "Total Sugars", value: "12 g" },
        { label: "Protein", value: "8 g" },
        { label: "Vitamin D", value: "2.5 mcg" },
        { label: "Calcium", value: "300 mg" },
      ],
    },
    allergens: { contains: ["Milk"] },
  },
  spaghetti: {
    nutrition: {
      heading: "Nutrition Facts",
      serving: "2 oz (56g) dry | about 8 servings per box",
      rows: [
        { label: "Calories", value: "200" },
        { label: "Total Fat", value: "1 g" },
        { label: "Saturated Fat", value: "0 g" },
        { label: "Sodium", value: "0 mg" },
        { label: "Total Carbohydrate", value: "42 g" },
        { label: "Dietary Fiber", value: "2 g" },
        { label: "Total Sugars", value: "2 g" },
        { label: "Protein", value: "7 g" },
      ],
    },
    allergens: { contains: ["Wheat"], note: "Made in a facility that also handles egg." },
  },
  eggs: {
    nutrition: {
      heading: "Nutrition Facts",
      serving: "1 large egg (50g) | 12 servings per carton",
      rows: [
        { label: "Calories", value: "70" },
        { label: "Total Fat", value: "5 g" },
        { label: "Saturated Fat", value: "1.5 g" },
        { label: "Cholesterol", value: "185 mg" },
        { label: "Sodium", value: "70 mg" },
        { label: "Total Carbohydrate", value: "0 g" },
        { label: "Protein", value: "6 g" },
      ],
    },
    allergens: { contains: ["Egg"] },
  },
  "peanut butter": {
    nutrition: {
      heading: "Nutrition Facts",
      serving: "2 tbsp (32g) | about 14 servings per jar",
      rows: [
        { label: "Calories", value: "190" },
        { label: "Total Fat", value: "16 g" },
        { label: "Saturated Fat", value: "3 g" },
        { label: "Sodium", value: "140 mg" },
        { label: "Total Carbohydrate", value: "7 g" },
        { label: "Dietary Fiber", value: "2 g" },
        { label: "Total Sugars", value: "3 g" },
        { label: "Protein", value: "7 g" },
      ],
    },
    allergens: { contains: ["Peanuts"], note: "May contain traces of tree nuts." },
  },
  "chicken soup": {
    nutrition: {
      heading: "Nutrition Facts",
      serving: "1 cup (245g) | about 2 servings per can",
      rows: [
        { label: "Calories", value: "120" },
        { label: "Total Fat", value: "4 g" },
        { label: "Saturated Fat", value: "1.5 g" },
        { label: "Sodium", value: "780 mg" },
        { label: "Total Carbohydrate", value: "13 g" },
        { label: "Dietary Fiber", value: "1 g" },
        { label: "Total Sugars", value: "2 g" },
        { label: "Protein", value: "8 g" },
      ],
    },
    allergens: { contains: ["Wheat", "Egg", "Milk"] },
  },
  "orange juice": {
    nutrition: {
      heading: "Nutrition Facts",
      serving: "8 fl oz (240 mL) | about 6 servings per bottle",
      rows: [
        { label: "Calories", value: "110" },
        { label: "Total Fat", value: "0 g" },
        { label: "Sodium", value: "0 mg" },
        { label: "Total Carbohydrate", value: "26 g" },
        { label: "Total Sugars", value: "22 g" },
        { label: "Protein", value: "2 g" },
        { label: "Vitamin C", value: "75 mg" },
      ],
    },
    allergens: { contains: [], note: "No major allergens listed." },
  },
  rice: {
    nutrition: {
      heading: "Nutrition Facts",
      serving: "¼ cup dry (45g) | about 50 servings per bag",
      rows: [
        { label: "Calories", value: "160" },
        { label: "Total Fat", value: "0 g" },
        { label: "Sodium", value: "0 mg" },
        { label: "Total Carbohydrate", value: "36 g" },
        { label: "Dietary Fiber", value: "0 g" },
        { label: "Protein", value: "3 g" },
        { label: "Iron", value: "2 mg" },
      ],
    },
    allergens: { contains: [], note: "No major allergens listed. Gluten-free." },
  },

  // ---------- Health ----------
  multivitamin: {
    nutrition: {
      heading: "Supplement Facts",
      serving: "1 tablet | 200 tablets per bottle",
      rows: [
        { label: "Vitamin A", value: "900 mcg" },
        { label: "Vitamin C", value: "90 mg" },
        { label: "Vitamin D", value: "20 mcg" },
        { label: "Vitamin E", value: "15 mg" },
        { label: "Vitamin B12", value: "6 mcg" },
        { label: "Folate", value: "400 mcg" },
        { label: "Calcium", value: "200 mg" },
        { label: "Zinc", value: "11 mg" },
      ],
    },
    allergens: { contains: [], note: "Free from gluten and lactose." },
  },
  aleve: {
    drugFacts: [
      { heading: "Active ingredient (in each caplet)", text: "Naproxen sodium 220 mg (NSAID)" },
      {
        heading: "Uses",
        text: "Temporarily relieves minor aches and pains due to arthritis, muscular aches, headache, backache, and the common cold. Temporarily reduces fever.",
      },
      {
        heading: "Warnings",
        text: "Allergy alert and stomach bleeding warning. Do not use if you have ever had an allergic reaction to a pain reliever or fever reducer. Ask a doctor before use if you have stomach problems, heart disease, high blood pressure, or take blood thinners. Keep out of reach of children.",
      },
      {
        heading: "Directions",
        text: "Adults and children 12 years and older: take 1 caplet every 8 to 12 hours. Do not take more than 2 caplets in 24 hours unless a doctor says so.",
      },
    ],
  },
  allergy: {
    drugFacts: [
      { heading: "Active ingredient (in each tablet)", text: "Cetirizine hydrochloride 10 mg (antihistamine)" },
      {
        heading: "Uses",
        text: "Temporarily relieves runny nose, sneezing, itchy and watery eyes, and itching of the nose or throat due to hay fever or other upper respiratory allergies.",
      },
      {
        heading: "Warnings",
        text: "Do not use if you have ever had an allergic reaction to this product or any of its ingredients. Ask a doctor before use if you have liver or kidney disease. May cause drowsiness. Be careful when driving.",
      },
      {
        heading: "Directions",
        text: "Adults and children 6 years and older: take one 10 mg tablet once daily. Do not take more than one tablet in 24 hours.",
      },
    ],
  },
  coughsyrup: {
    drugFacts: [
      {
        heading: "Active ingredient (in each 5 mL)",
        text: "Dextromethorphan polistirex 30 mg (cough suppressant)",
      },
      { heading: "Uses", text: "Temporarily controls cough due to minor throat and bronchial irritation." },
      {
        heading: "Warnings",
        text: "Do not use with a prescription MAOI. Ask a doctor before use if you have a cough that lasts more than a week, or a cough with a fever, rash, or headache. Keep out of reach of children.",
      },
      {
        heading: "Directions",
        text: "Shake well. Adults and children 12 years and older: 10 mL every 12 hours. Children 4 to under 12: 5 mL every 12 hours. Do not give more than 2 doses in 24 hours.",
      },
    ],
  },
  eyedrops: {
    drugFacts: [
      { heading: "Active ingredient", text: "Brimonidine tartrate 0.025% (redness reliever)" },
      { heading: "Uses", text: "Relieves redness of the eye due to minor eye irritations." },
      {
        heading: "Warnings",
        text: "For use in the eyes only. Do not touch the tip of the container to your eye. Stop use and ask a doctor if you feel eye pain, changes in vision, or redness that lasts more than 72 hours.",
      },
      {
        heading: "Directions",
        text: "Adults and children 5 years and older: put 1 drop in the affected eye(s) every 6 to 8 hours. No more than 4 times a day.",
      },
    ],
  },
  handsanitizer: {
    drugFacts: [
      { heading: "Active ingredient", text: "Ethyl alcohol 70% (antiseptic)" },
      { heading: "Uses", text: "Hand sanitizer to help reduce bacteria on the skin. Use when soap and water are not available." },
      {
        heading: "Warnings",
        text: "For external use only. Flammable. Keep away from heat or flame. Do not use in the eyes. Stop use and ask a doctor if irritation develops. Keep out of reach of children.",
      },
      {
        heading: "Directions",
        text: "Put enough gel in your palm to cover your hands. Rub hands together until dry.",
      },
    ],
  },
  mouthwash: {
    drugFacts: [
      {
        heading: "Active ingredients",
        text: "Eucalyptol 0.092%, menthol 0.042%, methyl salicylate 0.060%, thymol 0.064%",
      },
      { heading: "Uses", text: "Helps control plaque that leads to gingivitis. Helps prevent bad breath." },
      {
        heading: "Warnings",
        text: "Do not swallow. Keep out of reach of children. If more than used for rinsing is swallowed, get medical help or contact a Poison Control Center right away.",
      },
      {
        heading: "Directions",
        text: "Adults and children 12 years and older: rinse with 20 mL (4 teaspoons) for 30 seconds twice a day. Do not swallow.",
      },
    ],
  },
  sunscreen: {
    drugFacts: [
      { heading: "Active ingredients", text: "Avobenzone, homosalate, octisalate (SPF 50)" },
      { heading: "Uses", text: "Helps prevent sunburn. Higher SPF gives more sunburn protection." },
      {
        heading: "Warnings",
        text: "For external use only. Flammable: do not use near heat or flame. Do not spray directly on the face. Stop use and ask a doctor if a rash occurs. Keep out of reach of children.",
      },
      {
        heading: "Directions",
        text: "Apply generously 15 minutes before sun exposure. Reapply at least every 2 hours and after 80 minutes of swimming or sweating.",
      },
    ],
  },
  toothpaste: {
    drugFacts: [
      { heading: "Active ingredient", text: "Sodium fluoride 0.24% (0.15% w/v fluoride ion), anticavity" },
      { heading: "Uses", text: "Helps protect against cavities." },
      {
        heading: "Warnings",
        text: "Keep out of reach of children under 6 years of age. If more than used for brushing is accidentally swallowed, get medical help or contact a Poison Control Center right away.",
      },
      {
        heading: "Directions",
        text: "Adults and children 2 years and older: brush teeth thoroughly, preferably after each meal, or at least twice a day, and spit out. Children under 6: use a pea-sized amount and supervise brushing.",
      },
    ],
  },
};
