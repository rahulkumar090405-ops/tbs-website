// Centralized Christmas Cake Collection Data — The Baking Spot
// All 8 final products mapped 1-to-1 to the provided photography in public/images/christmas/

export const PLUM_CAKE_PRODUCTS = [
  {
    id: "classic-fruit-plum-cake",
    name: "Classic Fruit Plum Cake",
    collection: "plum",
    category: "Signature Plum Cakes",
    price: 450,
    description:
      "A traditional Christmas plum cake with a light blend of raisins, candied fruits and nuts.",
    image: "/images/christmas/classic-fruit-plum-cake.jpg",
    badge: "Festive Classic",
    isRoyal: false,
    containsAlcohol: false,
    tags: ["Eggless Available", "Zero Palm Oil"],
  },
  {
    id: "classic-chocolate-plum-cake",
    name: "Classic Chocolate Plum Cake",
    collection: "plum",
    category: "Signature Plum Cakes",
    price: 500,
    description:
      "A rich chocolate-infused plum cake with a delightful combination of chocolate and festive fruits.",
    image: "/images/christmas/classic-chocolate-plum-cake.jpg",
    badge: "Chocolate Lovers",
    isRoyal: false,
    containsAlcohol: false,
    tags: ["Rich Cocoa", "Zero Palm Oil"],
  },
  {
    id: "nutty-delight-plum-cake",
    name: "Nutty Delight Plum Cake",
    collection: "plum",
    category: "Signature Plum Cakes",
    price: 600,
    description:
      "A delicious plum cake featuring fruits and nuts prepared in fresh orange juice, complemented by a generous topping of premium split cashews and almonds.",
    image: "/images/christmas/nutty-delight-plum-cake.jpg",
    badge: "Bestseller",
    isRoyal: false,
    containsAlcohol: false,
    tags: ["Cashews & Almonds", "Pure Butter"],
  },
  {
    id: "chocolate-nutty-delight-plum-cake",
    name: "Chocolate Nutty Delight Plum Cake",
    collection: "plum",
    category: "Signature Plum Cakes",
    price: 650,
    description:
      "A rich dark chocolate plum cake featuring fruits and nuts prepared in fresh orange juice, topped with split cashews, black kishmish and cherries.",
    image: "/images/christmas/chocolate-nutty-delight-plum-cake.jpg",
    badge: "Dark Cocoa & Nuts",
    isRoyal: false,
    containsAlcohol: false,
    tags: ["Dark Chocolate", "Loaded Dry Fruits"],
  },
  {
    id: "orange-soaked-plum-cake",
    name: "Orange Soaked Plum Cake",
    collection: "plum",
    category: "Signature Plum Cakes",
    price: 750,
    description:
      "A special plum cake made with fruits soaked in fresh orange juice for 24 hours, giving it a refreshing citrus flavour.",
    image: "/images/christmas/orange-soaked-plum-cake.jpg",
    badge: "24-Hr Citrus Soak",
    preOrderNote: "Pre-order 1 day before",
    isRoyal: false,
    containsAlcohol: false,
    tags: ["Fresh Orange Juice", "Non-Alcoholic", "Pre-order 1 day before"],
  },
  {
    id: "royal-loaded-plum-cake",
    name: "Royal Loaded Plum Cake",
    collection: "plum",
    category: "Signature Plum Cakes",
    price: 900,
    description:
      "Our signature indulgent plum cake, prepared with premium fruits and nuts soaked in fresh orange juice for 24 hours, generously loaded with cashews, almonds, cherries and assorted candied fruits.",
    image: "/images/christmas/royal-loaded-plum-cake.jpg",
    badge: "Signature Luxury",
    preOrderNote: "Pre-order 1 day before",
    isRoyal: true,
    containsAlcohol: false,
    tags: ["Chef's Crown", "Luxury Gifting", "Pre-order 1 day before"],
  },
];

export const RUM_CAKE_PRODUCTS = [
  {
    id: "classic-rich-rum-cake",
    name: "Classic Rich Rum Cake",
    collection: "rum",
    category: "Signature Rum Cakes",
    price: 850,
    description:
      "A traditional rich rum cake crafted with premium dried fruits and nuts, slowly soaked for 2 months in premium dark rum to develop a deep, rich and aromatic flavour.",
    image: "/images/christmas/classic-rich-rum-cake.jpg",
    badge: "Aged Rum Infusion",
    isRoyal: false,
    containsAlcohol: true,
    tags: ["Contains Real Rum", "Traditional Recipe"],
  },
  {
    id: "royal-loaded-rum-cake",
    name: "Royal Loaded Rum Cake",
    collection: "rum",
    category: "Signature Rum Cakes",
    price: 1100,
    description:
      "An indulgent luxury rum cake crafted with premium dried fruits and nuts, aged for 6 months in premium dark rum for an exceptionally deep, rich and smooth flavour. Generously loaded with cashews, almonds, cherries and premium dried fruits in every bite.",
    image: "/images/christmas/royal-loaded-rum-cake.jpg",
    badge: "Royal Reserve",
    isRoyal: true,
    containsAlcohol: true,
    tags: ["Contains Real Rum", "Luxury Gifting"],
  },
];

export const ALL_CHRISTMAS_CAKES = [...PLUM_CAKE_PRODUCTS, ...RUM_CAKE_PRODUCTS];
