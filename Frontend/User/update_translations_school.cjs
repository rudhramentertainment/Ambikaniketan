const fs = require('fs');
const path = require('path');

const localesPath = path.join(__dirname, 'src', 'locales');
const enPath = path.join(localesPath, 'en', 'translation.json');
const hiPath = path.join(localesPath, 'hi', 'translation.json');
const guPath = path.join(localesPath, 'gu', 'translation.json');

const enData = JSON.parse(fs.readFileSync(enPath, 'utf8'));
const hiData = JSON.parse(fs.readFileSync(hiPath, 'utf8'));
const guData = JSON.parse(fs.readFileSync(guPath, 'utf8'));

const newEn = {
  aboutSchool: {
    title: "About School",
    p1: "<span class='font-semibold'>Pujya Bharatimayya</span> always believed that the true development of society could only be achieved by nurturing both religion and culture while seeking the divine blessings of <span class='font-semibold'>Maa Saraswati</span>, the goddess of knowledge. Guided by this vision, she laid the foundation of a school dedicated to providing quality education to children from underprivileged and needy backgrounds.",
    p2: "This institution is not merely a school, but a <span class='font-semibold'>temple of learning</span> — a place where every child is given an equal opportunity to learn, grow, and excel. Over the years, the school has been developed into a <span class='font-semibold'>modern educational hub</span>, equipped with all the necessary facilities so that children from less privileged families receive the same standard of education as those studying in larger and reputed institutions.",
    p3: "Along with academic excellence, the school focuses on instilling discipline, values, and overall personality development. Here, students are nurtured to become not only knowledgeable but also responsible and compassionate individuals.",
    p4: "Through this noble initiative, Pujya Ma fulfilled her belief that <span class='font-semibold'>Vidyadaan</span> — the act of giving knowledge — is the greatest of all donations. We invite you to join us in this sacred mission of spreading education and empowering the future of countless children."
  },
  schoolStats: {
    stat1: "We have 100 Underprivileged Children",
    stat2: "We Spend 3,00,000/Month",
    stat3: "80,000/Month Education Expenses",
    exp1: "Building Maintenance",
    exp2: "Lab equipments",
    exp3: "Hostel Expenses",
    exp4: "Medical Camp",
    req1Name: "Meals (kg)",
    req1Amt: "5,000 kg",
    req2Name: "Books",
    req2Amt: "1,200 pcs",
    req3Name: "Stationary Kits",
    req3Amt: "800 kits",
    req4Name: "Hostel Supplies",
    req4Amt: "Monthly supply"
  },
  schoolDonation: {
    purpose1: "Sponsor a child",
    purpose2: "Books Donation",
    purpose3: "Hostel Support",
    term2: "2. Donations are used for welfare and education of children."
  }
};

const newHi = {
  aboutSchool: {
    title: "स्कूल के बारे में",
    p1: "<span class='font-semibold'>पूज्य भारतीमैया</span> का हमेशा यह मानना था कि समाज का सच्चा विकास धर्म और संस्कृति दोनों को पोषित करके ही प्राप्त किया जा सकता है, जबकि <span class='font-semibold'>मां सरस्वती</span>, ज्ञान की देवी का ईश्वरीय आशीर्वाद प्राप्त किया जाता है। इस दृष्टिकोण द्वारा निर्देशित, उन्होंने वंचित और जरूरतमंद पृष्ठभूमि केबच्चों को गुणवत्तापूर्ण शिक्षा प्रदान करने के लिए समर्पित एक स्कूल की नींव रखी।",
    p2: "यह संस्था केवल एक स्कूल नहीं है, बल्कि <span class='font-semibold'>सीखने का मंदिर</span> है - एक ऐसा स्थान जहां प्रत्येक बच्चे को सीखने, बढ़ने और उत्कृष्टता प्राप्त करने का समान अवसर दिया जाता है। पिछले कुछ वर्षों में, स्कूल को एक <span class='font-semibold'>आधुनिक शैक्षिक केंद्र</span> के रूप में विकसित किया गया है।",
    p3: "शैक्षणिक उत्कृष्टता के साथ-साथ, स्कूल अनुशासन, मूल्यों और समग्र व्यक्तित्व विकास को विकसित करने पर केंद्रित है।",
    p4: "इस महान पहल के माध्यम से, पूज्य माँ ने अपना यह विश्वास पूरा किया कि <span class='font-semibold'>विद्यादान</span> - ज्ञान देने का कार्य - सभी दान में सबसे बड़ा है।"
  },
  schoolStats: {
    stat1: "हमारे पास 100 वंचित बच्चे हैं",
    stat2: "हम 3,00,000/माह खर्च करते हैं",
    stat3: "80,000/माह शिक्षा व्यय",
    exp1: "भवन का रखरखाव",
    exp2: "प्रयोगशाला उपकरण",
    exp3: "छात्रावास व्यय",
    exp4: "चिकित्सा शिविर",
    req1Name: "भोजन (किग्रा)",
    req1Amt: "5,000 किग्रा",
    req2Name: "किताबें",
    req2Amt: "1,200 पीसी",
    req3Name: "स्टेशनरी किट",
    req3Amt: "800 किट",
    req4Name: "छात्रावास आपूर्ति",
    req4Amt: "मासिक आपूर्ति"
  },
  schoolDonation: {
    purpose1: "एक बच्चे को प्रायोजित करें",
    purpose2: "किताबों का दान",
    purpose3: "छात्रावास सहायता",
    term2: "2. दान का उपयोग बच्चों के कल्याण और शिक्षा के लिए किया जाता है।"
  }
};

const newGu = {
  aboutSchool: {
    title: "શાળા વિશે",
    p1: "<span class='font-semibold'>પૂજ્ય ભારતીમૈયા</span> હંમેશા માનતા હતા કે સમાજનો સાચો વિકાસ જ્ઞાનની દેવી <span class='font-semibold'>મા સરસ્વતીના</span> આશીર્વાદ મેળવીને ધર્મ અને સંસ્કૃતિ બંનેનું સંવર્ધન કરીને જ પ્રાપ્ત કરી શકાય છે. આ વિઝનથી માર્ગદર્શન મેળવીને, તેણીએ વંચિત અને જરૂરિયાતમંદ પૃષ્ઠભૂમિના બાળકોને ગુણવત્તાયુક્ત શિક્ષણ પ્રદાન કરવા માટે સમર્પિત શાળાનો પાયો નાખ્યો.",
    p2: "આ સંસ્થા માત્ર એક શાળા નથી, પરંતુ એક <span class='font-semibold'>શિક્ષણનું મંદિર</span> છે — એક એવી જગ્યા જ્યાં દરેક બાળકને શીખવાની, વૃદ્ધિ પામવાની અને શ્રેષ્ઠ બનવાની સમાન તક આપવામાં આવે છે. વર્ષોથી, શાળાને <span class='font-semibold'>આધુનિક શૈક્ષણિક હબ</span> તરીકે વિકસાવવામાં આવી છે.",
    p3: "શૈક્ષણિક શ્રેષ્ઠતાની સાથે, શાળા શિસ્ત, મૂલ્યો અને વ્યક્તિત્વના સમગ્ર વિકાસ પર ધ્યાન કેન્દ્રિત કરે છે.",
    p4: "આ ઉમદા પહેલ દ્વારા, પૂજ્ય માએ તેમની માન્યતા પૂર્ણ કરી કે <span class='font-semibold'>વિદ્યાદાન</span> - જ્ઞાન આપવાનું કાર્ય - તમામ દાનમાં મહાન છે."
  },
  schoolStats: {
    stat1: "અમારી પાસે 100 વંચિત બાળકો છે",
    stat2: "અમે મહિને 3,00,000 ખર્ચીએ છીએ",
    stat3: "મહિને 80,000 શિક્ષણ ખર્ચ",
    exp1: "બિલ્ડીંગ જાળવણી",
    exp2: "પ્રયોગશાળાના સાધનો",
    exp3: "છાત્રાલય ખર્ચ",
    exp4: "તબીબી શિબિર",
    req1Name: "ભોજન (કિલો)",
    req1Amt: "5,000 કિલો",
    req2Name: "પુસ્તકો",
    req2Amt: "1,200 પીસી",
    req3Name: "સ્ટેશનરી કિટ્સ",
    req3Amt: "800 કીટ",
    req4Name: "છાત્રાલય પુરવઠો",
    req4Amt: "માસિક પુરવઠો"
  },
  schoolDonation: {
    purpose1: "બાળકને સ્પોન્સર કરો",
    purpose2: "પુસ્તક દાન",
    purpose3: "હોસ્ટેલ સપોર્ટ",
    term2: "2. દાનનો ઉપયોગ બાળકોના કલ્યાણ અને શિક્ષણ માટે થાય છે."
  }
};

Object.assign(enData, newEn); Object.assign(hiData, newHi); Object.assign(guData, newGu);
fs.writeFileSync(enPath, JSON.stringify(enData, null, 2)); fs.writeFileSync(hiPath, JSON.stringify(hiData, null, 2)); fs.writeFileSync(guPath, JSON.stringify(guData, null, 2));
console.log("School texts applied");
