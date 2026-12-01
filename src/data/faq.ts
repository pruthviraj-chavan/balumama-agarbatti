export interface FaqEntry {
  id: string;
  category: "wholesale" | "quality" | "orders";
  questionEn: string;
  questionMr: string;
  answerEn: string;
  answerMr: string;
}

export const FAQS: FaqEntry[] = [
  {
    id: "moq-wholesale",
    category: "wholesale",
    questionEn: "What is the minimum order quantity (MOQ) for wholesale pricing?",
    questionMr: "होलसेल दरासाठी किमान ऑर्डर प्रमाण (MOQ) किती असते?",
    answerEn:
      "Retail stores and kirana merchants can begin with a starter trial assortment (10–12 dozen mixed Signature Boxes or 20 laminated pouches per bundle). Larger volume discounts apply for 25+ dozen cartons, temple trusts, and taluka distributors.",
    answerMr:
      "नवीन किरणा दुकानदार आणि पूजा भांडारांसाठी १० ते १२ डझन मिक्स बॉक्स पॅक किंवा २० पाऊच बंडलपासून होलसेल ऑर्डर सुरू करता येते. २५ डझनपेक्षा जास्त ऑर्डर, मंदिर ट्रस्ट आणि तालुका वितरकांसाठी विशेष कारखाना दर लागू राहतात.",
  },
  {
    id: "ingredients-smoke",
    category: "quality",
    questionEn: "Are Balumama Agarbatti sticks natural and low-smoke?",
    questionMr: "बाळूमामा अगरबत्ती नैसर्गिक आणि कमी धूर करणारी आहे का?",
    answerEn:
      "Yes. Our fragrances are blended using pure botanicals, dried temple rose petals, sandalwood dust, golden loban resin, and essential fragrance oils with a calm, low-smoke burn lasting 45–55 minutes per stick.",
    answerMr:
      "होय. आमच्या अगरबत्ती नैसर्गिक फुलांचे चूर्ण, चंदन, शुद्ध लोबान आणि सुगंधी अर्क वापरून तयार केल्या जातात. प्रत्येक काडी सुमारे ४५ ते ५५ मिनिटे शांतपणे जळते आणि घरातील पूजेसाठी सौम्य सुवास देते.",
  },
  {
    id: "box-vs-pouch",
    category: "quality",
    questionEn: "What is the difference between Signature Boxes and Natural Foil Pouches?",
    questionMr: "सिग्नेचर बॉक्स मालिका आणि नॅचरल झिपर पाऊचमध्ये काय फरक आहे?",
    answerEn:
      "Signature Boxes (Mogra, Chandan, Gulab, Kevda, Sugandhi, Promvedi) offer rigid presentation ideal for home prayer shelves and gifting. Natural Pouches (Loban, Gulab, Mogra, Chandan, Kasturi) feature moisture-lock metallic zipper sealing suited for fast-moving daily counters and monsoon humid climates.",
    answerMr:
      "सिग्नेचर बॉक्स मालिका (मोगरा, चंदन, गुलाब, केवडा, सुगंधी, प्रोम्वेदी) आकर्षक भेट व देवघरासाठी उत्तम आहे; तर नॅचरल पाऊच (लोबान, गुलाब, मोगरा, चंदन, कस्तुरी) ओलाव्यापासून सुरक्षित राहणाऱ्या झिपर पाऊचमध्ये दररोजच्या जलद विक्रीसाठी खास बनवले आहेत.",
  },
  {
    id: "dispatch-regions",
    category: "orders",
    questionEn: "Where do you deliver wholesale consignments from Gajargaon, Ajara?",
    questionMr: "गजरगाव (ता. आजरा, जि. कोल्हापूर) येथून माल कोठे कोठे पाठवला जातो?",
    answerEn:
      "We dispatch regularly across Ajara, Gadhinglaj, Chandgad, Kolhapur city, Sangli, Satara, Sindhudurg (Konkan), Goa, Belagavi, Pune, Mumbai, and across India via reliable transport carriers.",
    answerMr:
      "आमच्या गजरगाव, ता. आजरा केंद्रातून संपूर्ण कोल्हापूर जिल्हा (गडहिंग्लज, चंदगड, कोल्हापूर), कोकण-सिंधुदुर्ग, गोवा, बेळगाव, सांगली, सातारा, पुणे, मुंबई तसेच संपूर्ण भारतभरात ट्रान्सपोर्टद्वारे माल पाठवला जातो.",
  },
  {
    id: "temple-saptah",
    category: "wholesale",
    questionEn: "Do you supply bulk packs for mandirs, Hari Naam Saptah, and festivals?",
    questionMr: "मंदिर देवस्थान, हरिनाम सप्ताह आणि सणासुदीसाठी मोठ्या प्रमाणात माल मिळेल का?",
    answerEn:
      "Yes, we supply temple trusts, religious mandals, Ganeshotsav, Navratri, and Balumama Yatra festivals with custom assorted wholesale packs at special charitable and bulk rates.",
    answerMr:
      "होय, मंदिर ट्रस्ट, अखंड हरिनाम सप्ताह, गणेशोत्सव, नवरात्रोत्सव आणि बाळूमामा यात्रेसाठी आम्ही खास होलसेल दरात मागणीनुसार सर्व सुगंधांचा पुरवठा करतो.",
  },
  {
    id: "how-to-order",
    category: "orders",
    questionEn: "How can I check current wholesale rates and place an order?",
    questionMr: "होलसेल दरपत्रक पाहून ऑर्डर कशी नोंदवावी?",
    answerEn:
      "Add your preferred boxes or pouches to the Wholesale Quote Basket on this site to generate a formatted WhatsApp inquiry directly to +91 80072 74802, or call us on 8007274802, 9767800761, or 9146284772 between 8:00 AM and 8:30 PM.",
    answerMr:
      "या वेबसाइटवरील 'Wholesale Quote' यादीतून तुम्हाला हवे असलेले सुगंध निवडून थेट WhatsApp वर (+91 80072 74802) मेसेज पाठवा किंवा ८००७२७४८०२ / ९७६७८००७६१ / ९१४६२८४७७२ वर सकाळी ८ ते रात्री ८:३० दरम्यान थेट फोन करा.",
  },
];
