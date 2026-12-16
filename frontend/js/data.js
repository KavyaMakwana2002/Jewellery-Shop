/* ============================================================
   Sonal Jewellers – site content
   ------------------------------------------------------------
   Edit this file to update contact details, categories and
   products. Everything on the site reads from here.
   ============================================================ */

const SITE = {
  name: "Sonal Jewellers",
  tagline: "Jewellery Manufacturers for Jewellers",
  phone: "+91 9824216100",
  phoneHref: "+919824216100",
  whatsapp: "919824216100", // country code + number, no + or spaces
  email: "pareshmak31@gmail.com",
  address: "Sonal Jewellers, Next to the Old Khadi Bhandar store, The Luhar Sala, Jam Khambhaliya, Gujarat, India",
  hours: "Monday – Saturday · 8:00 AM – 9:00 PM · Sunday Half Day",
  instagram: "#",
  facebook: "#"
};

/* Category trees – these mirror the folders in public/images/ */
const COLLECTIONS = {
  gold: {
    name: "Gold Jewellery",
    short: "Gold",
    desc: "Bridal sets, temple work, antique finish and everyday gold – crafted from raw gold for jewellers and wholesalers.",
    categories: [
      { name: "Necklace Sets", subs: ["Bridal Set", "Rani Haar", "Choker Set", "Temple Set", "Antique Set", "Designer Set"] },
      { name: "Earrings", subs: ["Jhumka", "Tops", "Bali", "Studs", "Drops", "Chandbali"] },
      { name: "Zumar", subs: ["Bridal Zumar", "Traditional Zumar", "Designer Zumar"] },
      { name: "Bangles", subs: ["Bridal Bangles", "Designer Bangles", "Kada", "Patla"] },
      { name: "Rings", subs: ["Ladies Rings", "Gents Rings", "Couple Rings", "Designer Rings"] },
      { name: "Mangalsutra", subs: ["Traditional", "Designer", "Daily Wear"] },
      { name: "Chains", subs: ["Ladies Chain", "Gents Chain", "Fancy Chain", "Box Chain"] },
      { name: "Nose Pins", subs: ["Nose Pin", "Nath", "Designer Nose Ring"] },
      { name: "Anklets", subs: ["Gold Anklets", "Designer Anklets"] },
      { name: "Pendants", subs: ["Heart Pendant", "Religious Pendant", "Designer Pendant"] }
    ]
  },
  silver: {
    name: "Silver Jewellery",
    short: "Silver",
    desc: "Oxidized, traditional and designer silver – payal, bracelets, toe rings and more, made from raw silver.",
    categories: [
      { name: "Necklace Sets", subs: ["Traditional Set", "Oxidized Set", "Bridal Set", "Choker Set", "Designer Set"] },
      { name: "Earrings", subs: ["Silver Jhumka", "Tops", "Bali", "Studs", "Oxidized Earrings"] },
      { name: "Zumar", subs: ["Traditional Zumar", "Oxidized Zumar", "Designer Zumar"] },
      { name: "Anklets (Payal)", subs: ["Traditional Payal", "Designer Payal", "Heavy Payal", "Daily Wear Payal"] },
      { name: "Rings", subs: ["Ladies Rings", "Gents Rings", "Adjustable Rings", "Designer Rings"] },
      { name: "Bangles", subs: ["Silver Kada", "Traditional Bangles", "Designer Bangles"] },
      { name: "Chains", subs: ["Ladies Chain", "Gents Chain", "Pendant Chain"] },
      { name: "Bracelets", subs: ["Ladies Bracelet", "Gents Bracelet", "Kids Bracelet"] },
      { name: "Toe Rings", subs: ["Traditional Toe Rings", "Designer Toe Rings"] },
      { name: "Nose Pins", subs: ["Silver Nose Pin", "Designer Nath"] },
      { name: "Pendants", subs: ["Religious Pendant", "Designer Pendant", "Personalized Pendant"] }
    ]
  },
  diamond: {
    name: "Diamond Jewellery",
    short: "Diamond",
    desc: "Solitaire, bridal and modern diamond pieces – set and finished by hand for jewellers and retailers.",
    categories: [
      { name: "Necklace Sets", subs: ["Diamond Bridal Set", "Solitaire Necklace", "Choker Set", "Modern Necklace", "Designer Set"] },
      { name: "Earrings", subs: ["Diamond Studs", "Diamond Jhumka", "Solitaire Earrings", "Hoop Earrings", "Drop Earrings"] },
      { name: "Rings", subs: ["Engagement Rings", "Solitaire Rings", "Wedding Rings", "Couple Rings", "Designer Rings"] },
      { name: "Bangles", subs: ["Diamond Bangles", "Diamond Kada", "Designer Bangles"] },
      { name: "Bracelets", subs: ["Tennis Bracelet", "Solitaire Bracelet", "Designer Bracelet"] },
      { name: "Pendants", subs: ["Solitaire Pendant", "Heart Pendant", "Religious Pendant", "Designer Pendant"] },
      { name: "Mangalsutra", subs: ["Diamond Mangalsutra", "Modern Mangalsutra", "Designer Mangalsutra"] },
      { name: "Nose Pins", subs: ["Diamond Nose Pin", "Diamond Nath"] },
      { name: "Chains", subs: ["Diamond Chain", "Pendant Chain", "Designer Chain"] }
    ]
  }
};

/* Sample catalogue – add real products here.
   collection: gold | silver | diamond
   category / sub must match the names in COLLECTIONS above. */
const PRODUCTS = [
  {
    id: "gold-bridal-kundan-set",
    collection: "gold",
    category: "Necklace Sets",
    sub: "Bridal Set",
    name: "Bridal Kundan Necklace Set",
    code: "SJ-G-101",
    purity: "22kt Gold",
    weight: "48.5 g",
    stones: "Kundan · Pearls",
    desc: "Hand-crafted bridal necklace set with kundan work and pearl drops, made to order from raw gold.",
    featured: true
  },
  {
    id: "gold-temple-jhumka",
    collection: "gold",
    category: "Earrings",
    sub: "Jhumka",
    name: "Temple Jhumka Earrings",
    code: "SJ-G-114",
    purity: "22kt Gold",
    weight: "12.2 g",
    stones: "Ruby · Emerald beads",
    desc: "Temple-style jhumka with antique finish and hanging beads – a classic bridal pair.",
    featured: true
  },
  {
    id: "gold-rani-haar",
    collection: "gold",
    category: "Necklace Sets",
    sub: "Rani Haar",
    name: "Antique Rani Haar",
    code: "SJ-G-108",
    purity: "22kt Gold",
    weight: "36.8 g",
    stones: "Polki · Kundan",
    desc: "Long rani haar in antique finish, layered with polki and kundan work.",
    featured: true
  },
  {
    id: "gold-antique-kada",
    collection: "gold",
    category: "Bangles",
    sub: "Kada",
    name: "Antique Gold Kada Pair",
    code: "SJ-G-126",
    purity: "22kt Gold",
    weight: "52.0 g",
    stones: "Plain",
    desc: "Broad antique-finish kada pair with traditional carving.",
    featured: false
  },
  {
    id: "gold-traditional-mangalsutra",
    collection: "gold",
    category: "Mangalsutra",
    sub: "Traditional",
    name: "Traditional Mangalsutra",
    code: "SJ-G-141",
    purity: "22kt Gold",
    weight: "10.5 g",
    stones: "Black beads",
    desc: "Classic mangalsutra with gold pendant and black bead chain.",
    featured: false
  },
  {
    id: "gold-chandbali",
    collection: "gold",
    category: "Earrings",
    sub: "Chandbali",
    name: "Chandbali Earrings",
    code: "SJ-G-118",
    purity: "22kt Gold",
    weight: "14.6 g",
    stones: "Kundan · Pearls",
    desc: "Crescent-shaped chandbali with kundan setting and pearl fringe.",
    featured: true
  },
  {
    id: "silver-oxidized-choker",
    collection: "silver",
    category: "Necklace Sets",
    sub: "Oxidized Set",
    name: "Oxidized Choker Set",
    code: "SJ-S-201",
    purity: "925 Silver",
    weight: "38.0 g",
    stones: "Oxidized finish",
    desc: "Oxidized choker with matching earrings – a popular festive set.",
    featured: true
  },
  {
    id: "silver-jhumka",
    collection: "silver",
    category: "Earrings",
    sub: "Silver Jhumka",
    name: "Silver Jhumka",
    code: "SJ-S-212",
    purity: "925 Silver",
    weight: "9.4 g",
    stones: "Oxidized finish",
    desc: "Lightweight silver jhumka with traditional dome shape.",
    featured: true
  },
  {
    id: "silver-traditional-payal",
    collection: "silver",
    category: "Anklets (Payal)",
    sub: "Traditional Payal",
    name: "Traditional Payal",
    code: "SJ-S-221",
    purity: "925 Silver",
    weight: "42.0 g",
    stones: "Ghungroo bells",
    desc: "Classic payal pair with ghungroo bells, made from raw silver.",
    featured: false
  },
  {
    id: "silver-kada",
    collection: "silver",
    category: "Bangles",
    sub: "Silver Kada",
    name: "Silver Kada",
    code: "SJ-S-231",
    purity: "925 Silver",
    weight: "28.5 g",
    stones: "Plain",
    desc: "Solid silver kada with hand-engraved pattern.",
    featured: false
  },
  {
    id: "silver-kids-bracelet",
    collection: "silver",
    category: "Bracelets",
    sub: "Kids Bracelet",
    name: "Kids Silver Bracelet",
    code: "SJ-S-244",
    purity: "925 Silver",
    weight: "6.8 g",
    stones: "Plain",
    desc: "Adjustable kids bracelet with a smooth polished finish.",
    featured: false
  },
  {
    id: "diamond-solitaire-necklace",
    collection: "diamond",
    category: "Necklace Sets",
    sub: "Solitaire Necklace",
    name: "Solitaire Diamond Necklace",
    code: "SJ-D-301",
    purity: "18kt Gold",
    weight: "16.4 g",
    stones: "VS clarity diamonds",
    desc: "Minimal solitaire necklace with certified diamonds, set in 18kt gold.",
    featured: true
  },
  {
    id: "diamond-studs",
    collection: "diamond",
    category: "Earrings",
    sub: "Diamond Studs",
    name: "Diamond Studs",
    code: "SJ-D-312",
    purity: "18kt Gold",
    weight: "3.6 g",
    stones: "VS clarity diamonds",
    desc: "Everyday diamond studs with secure screw backs.",
    featured: true
  },
  {
    id: "diamond-engagement-ring",
    collection: "diamond",
    category: "Rings",
    sub: "Engagement Rings",
    name: "Solitaire Engagement Ring",
    code: "SJ-D-321",
    purity: "18kt Gold",
    weight: "4.2 g",
    stones: "Solitaire diamond",
    desc: "Classic six-prong solitaire engagement ring.",
    featured: true
  },
  {
    id: "diamond-tennis-bracelet",
    collection: "diamond",
    category: "Bracelets",
    sub: "Tennis Bracelet",
    name: "Diamond Tennis Bracelet",
    code: "SJ-D-333",
    purity: "18kt Gold",
    weight: "11.8 g",
    stones: "Round diamonds",
    desc: "Continuous diamond tennis bracelet with a secure clasp.",
    featured: false
  }
];
