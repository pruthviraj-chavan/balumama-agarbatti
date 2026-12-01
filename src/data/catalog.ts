export type ProductCategory = "signature-box" | "natural-pouch" | "value-pack";

export interface AgarbattiProduct {
  slug: string;
  sku: string;
  category: ProductCategory;
  nameEn: string;
  nameMr: string;
  subtitleEn: string;
  subtitleMr: string;
  fragranceFamily: string;
  badgeEn: string;
  badgeMr: string;
  burnTime: string;
  stickLength: string;
  packFormat: string;
  wholesaleMoq: string;
  image: string;
  accentHex: string;
  notes: string[];
  idealForMr: string;
  idealForEn: string;
  descriptionEn: string;
  descriptionMr: string;
  featured: boolean;
}

export interface SacredCollection {
  id: string;
  titleEn: string;
  titleMr: string;
  tagEn: string;
  tagMr: string;
  descEn: string;
  image: string;
  filterValue: "all" | ProductCategory;
  href: string;
}

export const COLLECTIONS: SacredCollection[] = [
  {
    id: "signature-boxes",
    titleEn: "Signature Box Series",
    titleMr: "सिग्नेचर बॉक्स मालिका",
    tagEn: "8 Sacred Florals & Woods",
    tagMr: "८ पारंपरिक व फुलांचे सुगंध",
    descEn:
      "Velvet-matte gift & daily puja boxes featuring Mogra, Chandan, Gulab, Kevda, Sugandhi, Promvedi, Lavender & Champa.",
    image: "/images/box-mogra.webp",
    filterValue: "signature-box",
    href: "/products/#signature-box",
  },
  {
    id: "natural-pouches",
    titleEn: "Natural Foil Pouches",
    titleMr: "नॅचरल प्रीमियम पाऊच",
    tagEn: "5 Aroma-Lock Pouches",
    tagMr: "ताजेतवाने झिपर पाऊच",
    descEn:
      "Fast-moving retail & wholesale pouches in Natural Loban, Gulab, Mogra, Chandan & Kasturi.",
    image: "/images/pouch-kasturi.webp",
    filterValue: "natural-pouch",
    href: "/products/#natural-pouch",
  },
  {
    id: "silver-value-packs",
    titleEn: "100g Silver Pack (₹80 MRP)",
    titleMr: "नवीन १०० ग्रॅम सिल्व्हर पॅकिंग",
    tagEn: "WT: 100grm • MRP ₹80",
    tagMr: "नवीन पॅकिंग • MRP ₹८०",
    descEn:
      "Clear-front metallic silver value pouches revealing thick hand-rolled sticks across Gulab, Loban, Kasturi, Chandan & Mogra.",
    image: "/images/value-pack-100g.webp",
    filterValue: "value-pack",
    href: "/products/#value-pack",
  },
  {
    id: "retail-ladi-wholesale",
    titleEn: "Hanging Ladi & Wholesale",
    titleMr: "होलसेल लडी व सणासुदीचे पॅक",
    tagEn: "Kirana & Temple Display",
    tagMr: "दुकान व मंदिर पुरवठा",
    descEn:
      "Ready-to-hang 6-sachet retail strips (Mogra, Gulab, Chandan & 6-in-1 assorted) plus factory-direct master cartons.",
    image: "/images/ladi-strips-card.webp",
    filterValue: "all",
    href: "/wholesale/",
  },
];

export const PRODUCTS: AgarbattiProduct[] = [
  {
    slug: "mogra-agarbatti",
    sku: "BM-BOX-01",
    category: "signature-box",
    nameEn: "Mogra Agarbatti",
    nameMr: "मोगरा अगरबत्ती",
    subtitleEn: "Pure Night-Blooming Jasmine",
    subtitleMr: "ताज्या मोगऱ्याचा प्रसन्न दरवळ",
    fragranceFamily: "White Floral",
    badgeEn: "Best Seller",
    badgeMr: "सर्वाधिक लोकप्रिय",
    burnTime: "45–50 mins",
    stickLength: "9 inches",
    packFormat: "Signature Crimson Box",
    wholesaleMoq: "12 Dozen / Master Case",
    image: "/images/box-mogra.webp",
    accentHex: "#9E1B2B",
    notes: ["Fresh Mogra Petals", "Morning Dew", "Sweet Jasmine"],
    idealForMr: "सकाळची देवपूजा व घरातील मंगल वातावरणासाठी",
    idealForEn: "Morning devpuja, fresh home ambiance & daily offerings",
    descriptionEn:
      "Inspired by fresh-strung Kolhapur mogra garlands offered at dawn, Balumama Mogra Agarbatti fills prayer spaces with bright, crisp white-jasmine sweetness and zero harsh soot.",
    descriptionMr:
      "सकाळच्या पूजेत देवाला अर्पण केल्या जाणाऱ्या ताज्या मोगऱ्याच्या गजऱ्याप्रमाणेच बाळूमामा मोगरा अगरबत्ती संपूर्ण घरात प्रसन्न आणि पवित्र सुवास पसरवते.",
    featured: true,
  },
  {
    slug: "chandan-agarbatti",
    sku: "BM-BOX-02",
    category: "signature-box",
    nameEn: "Chandan Agarbatti",
    nameMr: "चंदन अगरबत्ती",
    subtitleEn: "Sacred Mysore Sandalwood Calm",
    subtitleMr: "पवित्र चंदनाचा शीतल व शांत सुवास",
    fragranceFamily: "Sacred Woods",
    badgeEn: "Temple Classic",
    badgeMr: "मंदिर पसंती",
    burnTime: "50–55 mins",
    stickLength: "9 inches",
    packFormat: "Signature Saffron Box",
    wholesaleMoq: "12 Dozen / Master Case",
    image: "/images/box-chandan.webp",
    accentHex: "#C58927",
    notes: ["Aged Sandalwood", "Warm Amber", "Creamy Wood"],
    idealForMr: "ध्यान, नामस्मरण व सायंकाळच्या आरतीसाठी",
    idealForEn: "Meditation, mantra chanting, and evening sanctuary calm",
    descriptionEn:
      "Rich, grounding sandalwood heartwood aroma formulated to quiet the mind during dhyan, abhishek, and evening aarti. One of our highest-velocity wholesale boxes.",
    descriptionMr:
      "मन एकाग्र करण्यासाठी, ध्यानधारणा आणि अभिषेकाच्या वेळी शांत व आध्यात्मिक वातावरण निर्माण करणारा अस्सल चंदनाचा दीर्घकाळ टिकणारा सुगंध.",
    featured: true,
  },
  {
    slug: "gulab-agarbatti",
    sku: "BM-BOX-03",
    category: "signature-box",
    nameEn: "Gulab Agarbatti",
    nameMr: "गुलाब अगरबत्ती",
    subtitleEn: "Velvet Temple Rose Petals",
    subtitleMr: "मखमली लाल गुलाबाचा मनमोहक सुगंध",
    fragranceFamily: "Rich Floral",
    badgeEn: "Festive Favorite",
    badgeMr: "सणासुदीत खास",
    burnTime: "45–50 mins",
    stickLength: "9 inches",
    packFormat: "Signature Plum Box",
    wholesaleMoq: "12 Dozen / Master Case",
    image: "/images/box-gulab.webp",
    accentHex: "#7A1E4E",
    notes: ["Damask Rose", "Honeyed Petal", "Soft Musk"],
    idealForMr: "सण-उत्सव, पाहुण्यांचे स्वागत व दैनंदिन पूजा",
    idealForEn: "Festivals, warm hospitality & celebratory home rituals",
    descriptionEn:
      "Captures the lush nectar of deep crimson temple roses. Balances honeyed floral richness with warm natural wood base so the scent feels tender and authentic.",
    descriptionMr:
      "ताज्या लाल गुलाबांच्या पाकळ्यांचा मधुर आणि आल्हाददायक दरवळ. घरगुती पूजा आणि सणासुदीच्या दिवसांत वातावरण मंगलमय करण्यासाठी उत्तम.",
    featured: true,
  },
  {
    slug: "kevda-agarbatti",
    sku: "BM-BOX-04",
    category: "signature-box",
    nameEn: "Kevda Agarbatti",
    nameMr: "केवडा अगरबत्ती",
    subtitleEn: "Crisp Coastal Pandanus Bloom",
    subtitleMr: "केवड्याच्या पानांचा ताजा व शीतल सुगंध",
    fragranceFamily: "Botanical Green",
    badgeEn: "Monsoon Pure",
    badgeMr: "नैसर्गिक ताजेपणा",
    burnTime: "45–50 mins",
    stickLength: "9 inches",
    packFormat: "Signature Emerald Box",
    wholesaleMoq: "12 Dozen / Master Case",
    image: "/images/box-kevda.webp",
    accentHex: "#1F5B3F",
    notes: ["Kevda Frond", "Green Leaf", "Cool Vetiver"],
    idealForMr: "तणावमुक्ती व घरात नैसर्गिक गारवा आणण्यासाठी",
    idealForEn: "Refreshing living spaces, puja rooms & monsoon evenings",
    descriptionEn:
      "A clean, verdant Konkan-inspired botanical fragrance combining sweet kewda blossoms with subtle earthy vetiver to refresh any indoor space effortlessly.",
    descriptionMr:
      "कोकण आणि सह्याद्रीच्या कुशीतील केवड्याच्या फुलांचा अनोखा, ताजातवाना आणि शीतल सुगंध जो मनाला त्वरित प्रसन्नता देतो.",
    featured: false,
  },
  {
    slug: "sugandhi-agarbatti",
    sku: "BM-BOX-05",
    category: "signature-box",
    nameEn: "Sugandhi Agarbatti",
    nameMr: "सुगंधी अगरबत्ती",
    subtitleEn: "Heritage Spice & Masala Reserve",
    subtitleMr: "पारंपरिक अष्टगंध, लवंग व वनस्पती मिश्रण",
    fragranceFamily: "Ayurvedic Masala",
    badgeEn: "Heritage Reserve",
    badgeMr: "पारंपरिक विशेष",
    burnTime: "50–55 mins",
    stickLength: "9 inches",
    packFormat: "Signature Obsidian-Gold Box",
    wholesaleMoq: "12 Dozen / Master Case",
    image: "/images/box-sugandhi.webp",
    accentHex: "#241E1C",
    notes: ["Clove Bud", "Cinnamon Bark", "Ayurvedic Herbs"],
    idealForMr: "आरती, सप्ताह, पारायण व मंदिर सेवेसाठी",
    idealForEn: "Temple aarti, devotional parayan, and spiritual gatherings",
    descriptionEn:
      "Our signature dark masala blend crafted with warm Indian spices, sacred herbs, and wood resins. Deep, ceremonial, and unmistakably traditional.",
    descriptionMr:
      "लवंग, दालचिनी आणि पारंपरिक आयुर्वेदिक सुगंधी द्रव्यांच्या मिश्रणातून तयार केलेली भव्य आणि पारंपरिक मसाला अगरबत्ती.",
    featured: true,
  },
  {
    slug: "promvedi-agarbatti",
    sku: "BM-BOX-06",
    category: "signature-box",
    nameEn: "Promvedi Agarbatti",
    nameMr: "प्रोम्वेदी अगरबत्ती",
    subtitleEn: "Sacred Pink Lotus & Sandal",
    subtitleMr: "कमळ पुष्प व सौम्य सुगंधाचा संगम",
    fragranceFamily: "Lotus Wellness",
    badgeEn: "Artisan Special",
    badgeMr: "विशेष निर्मिती",
    burnTime: "45–50 mins",
    stickLength: "9 inches",
    packFormat: "Signature Ivory Box",
    wholesaleMoq: "12 Dozen / Master Case",
    image: "/images/box-promvedi.webp",
    accentHex: "#C7A377",
    notes: ["Sacred Lotus", "Soft Sandal", "Saffron Mist"],
    idealForMr: "योग, शांतता, सकाळ-संध्याकाळची उपासना",
    idealForEn: "Yoga studios, serene reading corners & mindful evening prayer",
    descriptionEn:
      "Delicate pink lotus harmony layered over gentle sandalwood warmth. Designed for patrons who prefer subtle, calming, non-overpowering floral sophistication.",
    descriptionMr:
      "कमळाच्या फुलांसारखा सौम्य, आल्हाददायक आणि शांती देणारा सुवास. योग, ध्यान आणि घरगुती प्रसन्नतेसाठी उत्कृष्ट निवड.",
    featured: false,
  },
  {
    slug: "natural-loban-pouch",
    sku: "BM-PCH-01",
    category: "natural-pouch",
    nameEn: "Natural Loban Pouch",
    nameMr: "नेचरल लोबान पाऊच",
    subtitleEn: "Purifying Temple Dhuni Resin",
    subtitleMr: "शुद्ध लोबान धुनीचा पवित्र सुगंध",
    fragranceFamily: "Resin & Dhuni",
    badgeEn: "Wholesale Top Pick",
    badgeMr: "होलसेल आघाडीवर",
    burnTime: "45–50 mins",
    stickLength: "9 inches",
    packFormat: "Aroma-Lock Green Foil Pouch",
    wholesaleMoq: "20 Pouches / Bundle",
    image: "/images/pouch-loban.webp",
    accentHex: "#19472C",
    notes: ["Frankincense", "Golden Loban", "Sacred Smoke"],
    idealForMr: "घर व दुकानातील वातावरण शुद्ध करण्यासाठी",
    idealForEn: "Clearing negative energy, shops, clinics & twilight dhuni",
    descriptionEn:
      "Brings the cleansing warmth of traditional charcoal-free temple loban dhuni into an effortless daily agarbatti stick sealed inside a moisture-proof foil zipper pouch.",
    descriptionMr:
      "संध्याकाळी घरात किंवा दुकानात धूप केल्याचा पवित्र अनुभव देणारी नेचरल लोबान प्रीमियम अगरबत्ती, ताज्या झिपर पाऊचमध्ये उपलब्ध.",
    featured: true,
  },
  {
    slug: "natural-gulab-pouch",
    sku: "BM-PCH-02",
    category: "natural-pouch",
    nameEn: "Natural Gulab Pouch",
    nameMr: "नेचरल गुलाब पाऊच",
    subtitleEn: "Fresh Soul-Soothing Rose",
    subtitleMr: "मन शांत करणारा शुद्ध गुलाब सुवास",
    fragranceFamily: "Rich Floral",
    badgeEn: "Fast-Moving Retail",
    badgeMr: "तत्काळ विक्री",
    burnTime: "45 mins",
    stickLength: "9 inches",
    packFormat: "Rose Pearl Zipper Pouch",
    wholesaleMoq: "20 Pouches / Bundle",
    image: "/images/pouch-gulab.webp",
    accentHex: "#A83B54",
    notes: ["Garden Rose", "Sweet Petal", "Warm Bark"],
    idealForMr: "किरणा व पूजा भांडार काउंटरवर नियमित मागणी",
    idealForEn: "Daily household worship and high-repeat kirana counter display",
    descriptionEn:
      "Our beloved Natural Gulab formulation packed in high-barrier pearl-rose stand-up pouches so every stick stays fresh from the first burn to the last.",
    descriptionMr:
      "पहिल्या काडीपासून शेवटच्या काडीपर्यंत ताजेपणा टिकवून ठेवणाऱ्या आकर्षक झिपर पाऊचमधील शुद्ध गुलाब सुगंधाची प्रीमियम अगरबत्ती.",
    featured: false,
  },
  {
    slug: "natural-mogra-pouch",
    sku: "BM-PCH-03",
    category: "natural-pouch",
    nameEn: "Natural Mogra Pouch",
    nameMr: "नेचरल मोगरा पाऊच",
    subtitleEn: "Pure Blooming Jasmine Pack",
    subtitleMr: "ताज्या मोगऱ्याचा शुद्ध दरवळ पाऊच",
    fragranceFamily: "White Floral",
    badgeEn: "Daily Ritual",
    badgeMr: "रोजच्या पूजेसाठी",
    burnTime: "45 mins",
    stickLength: "9 inches",
    packFormat: "Botanical Pearl Zipper Pouch",
    wholesaleMoq: "20 Pouches / Bundle",
    image: "/images/pouch-mogra.webp",
    accentHex: "#5D8736",
    notes: ["Mogra Buds", "Green Stem", "Clean Musk"],
    idealForMr: "नित्य पूजा, तुळशी वृंदावन व कार्यालय पूजा",
    idealForEn: "Morning aarti, office shrines & uplifting daily freshness",
    descriptionEn:
      "Crisp, unmistakable mogra fragrance locked into convenient family-sized zipper pouches favored by retailers across Ajara, Kolhapur, and Konkan.",
    descriptionMr:
      "घरातील देवघर व व्यवसायाच्या ठिकाणी दररोज वापरण्यासाठी अत्यंत किफायतशीर आणि सुगंधी नेचरल मोगरा प्रीमियम पाऊच.",
    featured: false,
  },
  {
    slug: "natural-chandan-pouch",
    sku: "BM-PCH-04",
    category: "natural-pouch",
    nameEn: "Natural Chandan Pouch",
    nameMr: "नेचरल चंदन पाऊच",
    subtitleEn: "Golden Metallic Sandalwood",
    subtitleMr: "अस्सल चंदनाचा गोल्ड पाऊच",
    fragranceFamily: "Sacred Woods",
    badgeEn: "Gold Edition",
    badgeMr: "गोल्ड पॅक",
    burnTime: "50 mins",
    stickLength: "9 inches",
    packFormat: "Brushed Gold Foil Pouch",
    wholesaleMoq: "20 Pouches / Bundle",
    image: "/images/pouch-chandan.webp",
    accentHex: "#B88C3D",
    notes: ["Sandalwood", "Saffron", "Cedar Heart"],
    idealForMr: "मंदिर ट्रस्ट, अखंड नामस्मरण व मोठ्या प्रमाणात वापर",
    idealForEn: "High-volume temple worship, bhajan halls & devotional households",
    descriptionEn:
      "Packed in radiant brushed gold laminate, Natural Chandan delivers soothing wood warmth with remarkable burn consistency for wholesale buyers.",
    descriptionMr:
      "सोनेरी पाऊचमधील नेचरल चंदन अगरबत्ती मंदिरांसाठी, भजन-कीर्तनासाठी आणि घरगुती दैनंदिन पूजेसाठी सर्वोत्तम पसंती आहे.",
    featured: true,
  },
  {
    slug: "kasturi-premium-pouch",
    sku: "BM-PCH-05",
    category: "natural-pouch",
    nameEn: "Kasturi Premium Pouch",
    nameMr: "कस्तुरी प्रीमियम पाऊच",
    subtitleEn: "Regal Musk & Forest Amber",
    subtitleMr: "राजेशाही कस्तुरी व अंबर सुगंध",
    fragranceFamily: "Warm Musk",
    badgeEn: "Signature Aroma",
    badgeMr: "खास सुगंध",
    burnTime: "50–55 mins",
    stickLength: "9 inches",
    packFormat: "Ivory & Maroon Foil Pouch",
    wholesaleMoq: "20 Pouches / Bundle",
    image: "/images/pouch-kasturi.webp",
    accentHex: "#6E1B29",
    notes: ["Botanical Musk", "Agarwood", "Warm Amber"],
    idealForMr: "सायंकाळची आरती व दीर्घकाळ दरवळणाऱ्या सुगंधासाठी",
    idealForEn: "Evening tranquility, deep devotional focus & premium gifting",
    descriptionEn:
      "Deep, velvety botanical kasturi musk harmonized with warm agarwood chips. Leaves an unforgettable sacred signature throughout large prayer halls.",
    descriptionMr:
      "खोल आणि मनमोहक कस्तुरी सुगंधाची प्रीमियम अगरबत्ती, जी एकदा लावल्यावर संपूर्ण परिसरात दीर्घकाळ दरवळत राहते.",
    featured: true,
  },
  {
    slug: "lavender-agarbatti",
    sku: "BM-BOX-07",
    category: "signature-box",
    nameEn: "Lavender Agarbatti",
    nameMr: "लॅव्हेन्डर अगरबत्ती",
    subtitleEn: "Calm Highland Lavender Blooms",
    subtitleMr: "ताज्या लॅव्हेन्डर फुलांचा शांत दरवळ",
    fragranceFamily: "Botanical Floral",
    badgeEn: "Calm Dhyan",
    badgeMr: "नवीन सुगंध",
    burnTime: "45 mins",
    stickLength: "9 inches",
    packFormat: "Luxury Box & Hanging Strip",
    wholesaleMoq: "12 Boxes / Dozen",
    image: "/images/box-lavender.webp",
    accentHex: "#5B4B9A",
    notes: ["Purple Lavender", "Cedar Mist", "Soft Herbs"],
    idealForMr: "तणावमुक्त सायंकाळ, ध्यान व शांत घरगुती वातावरणासाठी",
    idealForEn: "Calm evening meditation, study focus & serene living spaces",
    descriptionEn:
      "Fresh purple highland lavender distilled into slow-burning masala sticks that bring gentle botanical calm to evening reading, dhyan, and home interiors.",
    descriptionMr:
      "दिवसभराच्या थकव्यानंतर मनाला शांतता देणारा आणि घरभर प्रसन्न सुगंध पसरवणारा लॅव्हेन्डर अगरबत्ती सुगंध — आता मिक्स लडी पॅकमध्येही उपलब्ध.",
    featured: true,
  },
  {
    slug: "champa-agarbatti",
    sku: "BM-BOX-08",
    category: "signature-box",
    nameEn: "Champa Agarbatti",
    nameMr: "चंपा अगरबत्ती",
    subtitleEn: "Golden Son-Champa & Halmaddi",
    subtitleMr: "सोनचाफा व शुद्ध हळमड्डी सुगंध",
    fragranceFamily: "Temple Floral",
    badgeEn: "Temple Classic",
    badgeMr: "सोनचाफा विशेष",
    burnTime: "45–50 mins",
    stickLength: "9 inches",
    packFormat: "Luxury Box & Hanging Strip",
    wholesaleMoq: "12 Boxes / Dozen",
    image: "/images/box-champa.webp",
    accentHex: "#D48C28",
    notes: ["Son-Champa", "Halmaddi Resin", "Warm Honeyed Wood"],
    idealForMr: "प्रातःपूजा, मंदिर गाभारा व भजन संध्येसाठी",
    idealForEn: "Sacred dawn pooja, temple sanctums & devotional gatherings",
    descriptionEn:
      "Beloved golden Magnolia champaca blossoms paired with traditional halmaddi resin for a honeyed, warm temple fragrance that lingers long after aarti.",
    descriptionMr:
      "पारंपरिक सोनचाफा फुलांचा गोड, उबदार आणि भक्तिमय सुगंध — देवपूजा, अभिषेक व मंदिरातील आरतीसाठी विशेष लोकप्रिय.",
    featured: true,
  },
  {
    slug: "silver-value-pack-100g",
    sku: "BM-VAL-100",
    category: "value-pack",
    nameEn: "100g Silver Value Pack (MRP ₹80)",
    nameMr: "नवीन १०० ग्रॅम सिल्व्हर पॅकिंग",
    subtitleEn: "Clear-Front Pack • Gulab, Loban, Kasturi, Chandan & Mogra",
    subtitleMr: "गुलाब, लोबान, कस्तुरी, चंदन व मोगरा (WT: 100grm • MRP ₹८०)",
    fragranceFamily: "100g Value Pack",
    badgeEn: "New Packing ₹80",
    badgeMr: "नवीन ₹८० पॅक",
    burnTime: "45–55 mins",
    stickLength: "9 inches",
    packFormat: "100g Transparent-Front Silver Foil Pack (MRP ₹80/-)",
    wholesaleMoq: "10 Pouches / Wholesale Set",
    image: "/images/value-pack-100g.webp",
    accentHex: "#5E1322",
    notes: ["WT: 100grm", "MRP: ₹80/-", "5 Scents Available"],
    idealForMr: "नित्य देवपूजा व सर्वोत्तम किफायतशीर १०० ग्रॅम घरगुती पॅक",
    idealForEn: "High-value 100g daily home packs & fast-turning retail counters",
    descriptionEn:
      "Our newly launched crystal-clear silver-backed 100g value packing (WT: 100grm • MRP: ₹80/-) showcasing generous, evenly coated agarbatti sticks inside. Stocked wholesale in Gulab, Loban, Kasturi, Chandan, and Mogra.",
    descriptionMr:
      "बाळूमामा अगरबत्तीची नवीन १०० ग्रॅम सिल्व्हर-बॅक पारदर्शक पॅकिंग (WT: 100grm • MRP: ₹80/-). गुलाब, लोबान, कस्तुरी, चंदन आणि मोगरा या ५ लोकप्रिय सुगंधांत होलसेलमध्ये उपलब्ध.",
    featured: true,
  },
  {
    slug: "wholesale-ladi-strips",
    sku: "BM-LAD-06",
    category: "value-pack",
    nameEn: "Retail Hanging Ladi Strips",
    nameMr: "होलसेल लडी पॅक (६ पाऊच पट्टी)",
    subtitleEn: "6-Sachet Strips • Single Scent & 6-in-1 Assorted",
    subtitleMr: "मोगरा, गुलाब, चंदन सिंगल व ६-सुगंध मिक्स लडी",
    fragranceFamily: "Retail Strip Ladi",
    badgeEn: "Kirana Strip Ladi",
    badgeMr: "दुकान लडी पॅक",
    burnTime: "35–40 mins",
    stickLength: "8–9 inches",
    packFormat: "6-Sachet Perforated Hanging Strip",
    wholesaleMoq: "20 Hanging Strips / Bundle",
    image: "/images/ladi-strips-card.webp",
    accentHex: "#9B1B4D",
    notes: ["6 Pouches / Strip", "Single & Mixed", "Counter Hang-Ready"],
    idealForMr: "किराणा दुकाने, पूजा भांडार व यात्रा स्टॉल्ससाठी झटपट विक्री",
    idealForEn: "Kirana counter hanging displays, village haats & pocket trial sales",
    descriptionEn:
      "High-velocity perforated 6-sachet hanging strips crafted for kirana shops and puja counters. Supplied in pure single-fragrance ladi (Mogra, Gulab, Chandan) and colorful 6-in-1 assorted strips featuring Mogra, Chandan, Lavender, Champa, Kevda & Gulab.",
    descriptionMr:
      "दुकानदारांसाठी व किरकोळ विक्रीसाठी आकर्षक ६-पाऊचची लडी पॅकिंग — मोगरा, गुलाब, चंदन सिंगल सुगंध लडी तसेच मोगरा-चंदन-लॅव्हेन्डर-चंपा-केवडा-गुलाब मिक्स लडी होलसेल दरात उपलब्ध.",
    featured: true,
  },
];

export function getProductBySlug(slug: string): AgarbattiProduct | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}
