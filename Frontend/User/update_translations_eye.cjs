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
  aboutEyeHospital: {
    title: "K.P. Sanghvi Eye Institute",
    subtitle: "Restoring Vision with Compassion & Quality Care",
    p1: "Founded in 2009 in a small room with a noble vision — to serve those suffering from eye diseases — <strong className=\"text-[#8D2032]\">K.P. Sanghvi Eye Institute</strong>, an initiative of Ambikaniketan Trust, has today evolved into a modern and well-equipped eye care hospital dedicated to restoring sight and transforming lives.",
    p2: "From humble beginnings, the institute has grown into an advanced medical facility where nearly <strong>10,000 patients receive treatment every year</strong>. A wide range of specialized services are provided, including cataract surgeries, complex eye operations, and comprehensive treatment for various vision-related disorders.",
    p3: "Special attention is given to children born with vision impairments. Through structured screening programs, early diagnosis, and timely intervention, the institute works towards correcting vision problems and giving young patients the gift of clear sight and a brighter future.",
    p4: "Extending its services beyond hospital walls, the medical team regularly conducts eye check-up and awareness camps in rural and underserved villages. By reaching communities directly, the institute ensures that quality eye care becomes accessible to those who may otherwise not have access to medical facilities. Most services are provided free of cost or at highly subsidized rates, reflecting a deep commitment to affordable and compassionate healthcare.",
    visionTitle: "Our Vision for the Future",
    visionP1: "While the institute has already restored sight to thousands, the journey forward is guided by an even stronger vision. The future focus is on upgrading to more advanced diagnostic and surgical technologies, expanding super-specialty eye care services, strengthening pediatric and preventive eye care programs, and enhancing rural outreach and awareness initiatives.",
    visionP2: "The goal is not only to treat eye diseases but to build a comprehensive center of excellence in eye care — where innovation, compassion, and accessibility go hand in hand. By combining medical excellence with humanitarian values, K.P. Sanghvi Eye Institute aspires to ensure that no individual is deprived of the gift of sight due to lack of awareness or financial limitations.",
    stat1: "No. of patients treated every year",
    stat2: "No. of surgeries carried out every year",
    stat3: "Eye testing camps conducted every year",
    stat4: "Yearly maintenance",
    donateBtn: "Donate"
  },
  eyeStats: {
    stat1: "We do 1000+ Free Surgeries every year",
    stat2: "We Conduct Free Checkup Camps",
    stat3: "We provide free Medicines and Supplies",
    otherExpensesTitle: "We have other expenses also",
    exp1: "Building Maintenance",
    exp2: "Equipment Maintenance",
    exp3: "Children Eye Checkup",
    exp4: "Other Expenses",
    reqTitle: "Monthly Requirement",
    req1Name: "Surgeries (kits)",
    req1Amt: "1,200 kits",
    req2Name: "Medicines",
    req2Amt: "Monthly supply",
    req3Name: "Camps",
    req3Amt: "10+ camps/month",
    req4Name: "Equipment Spares",
    req4Amt: "As required"
  },
  eyeDonation: {
    subtitle: "Your contribution helps restore vision and hope",
    purpose1: "Sponsor a treatment",
    purpose2: "Eye Checkup",
    purpose3: "Free Medicine Support",
    purpose4: "Sponsor a Surgery",
    visitFacility: "I would like to visit the Hospital Facility",
    term2: "2. Funds are used for eye care (surgeries, medicines, camps)."
  }
};

const newHi = {
  aboutEyeHospital: {
    title: "के.पी. संघवी नेत्र संस्थान",
    subtitle: "करुणा और गुणवत्तापूर्ण देखभाल के साथ दृष्टि बहाल करना",
    p1: "2009 में एक छोटे से कमरे में एक नेक विजन के साथ स्थापित - नेत्र रोगों से पीड़ित लोगों की सेवा करने के लिए - <strong className=\"text-[#8D2032]\">के.पी. संघवी नेत्र संस्थान</strong>, अंबिकानिकेतन ट्रस्ट की एक पहल है, जो आज एक आधुनिक और अच्छी तरह से सुसज्जित नेत्र देखभाल अस्पताल में विकसित हो गया है।",
    p2: "विनम्र शुरुआत से, संस्थान एक उन्नत चिकित्सा सुविधा के रूप में विकसित हुआ है जहाँ हर साल लगभग <strong>10,000 रोगियों का इलाज किया जाता है</strong>। मोतियाबिंद सर्जरी, जटिल नेत्र संचालन सहित विशेष सेवाओं की एक विस्तृत श्रृंखला प्रदान की जाती है।",
    p3: "दृष्टि दोष के साथ जन्म लेने वाले बच्चों पर विशेष ध्यान दिया जाता है। संरचित जांच कार्यक्रमों, प्रारंभिक निदान और समय पर हस्तक्षेप के माध्यम से, संस्थान दृष्टि समस्याओं को ठीक करने की दिशा में काम करता है।",
    p4: "अस्पताल की दीवारों से परे अपनी सेवाओं का विस्तार करते हुए, चिकित्सा दल नियमित रूप से ग्रामीण और वंचित गांवों में नेत्र जांच और जागरूकता शिविर आयोजित करता है।",
    visionTitle: "भविष्य के लिए हमारा दृष्टिकोण",
    visionP1: "जबकि संस्थान पहले ही हजारों लोगों की दृष्टि बहाल कर चुका है, आगे की यात्रा एक और भी मजबूत दृष्टिकोण द्वारा निर्देशित है। भविष्य का ध्यान अधिक उन्नत नैदानिक ​​और सर्जिकल तकनीकों के उन्नयन पर है।",
    visionP2: "लक्ष्य न केवल नेत्र रोगों का इलाज करना है बल्कि नेत्र देखभाल में उत्कृष्टता का एक व्यापक केंद्र बनाना है। के.पी. संघवी नेत्र संस्थान यह सुनिश्चित करने की आकांक्षा रखता है कि जागरूकता या वित्तीय सीमाओं की कमी के कारण कोई भी व्यक्ति दृष्टि के उपहार से वंचित न रहे।",
    stat1: "हर साल इलाज किए गए मरीजों की संख्या",
    stat2: "हर साल की जाने वाली सर्जरी की संख्या",
    stat3: "हर साल आयोजित नेत्र जांच शिविर",
    stat4: "वार्षिक रखरखाव",
    donateBtn: "दान करें"
  },
  eyeStats: {
    stat1: "हम हर साल 1000+ मुफ़्त सर्जरी करते हैं",
    stat2: "हम मुफ़्त चेकअप शिविर आयोजित करते हैं",
    stat3: "हम मुफ़्त दवाइयाँ और आपूर्ति प्रदान करते हैं",
    otherExpensesTitle: "हमारे अन्य खर्चे भी हैं",
    exp1: "भवन का रखरखाव",
    exp2: "उपकरणों का रखरखाव",
    exp3: "बच्चों की आँखों की जाँच",
    exp4: "अन्य खर्चे",
    reqTitle: "मासिक आवश्यकता",
    req1Name: "सर्जरी (किट)",
    req1Amt: "1,200 किट",
    req2Name: "दवाइयाँ",
    req2Amt: "मासिक आपूर्ति",
    req3Name: "कैंप",
    req3Amt: "10+ कैंप/माह",
    req4Name: "उपकरण के पुर्जे",
    req4Amt: "आवश्यकतानुसार"
  },
  eyeDonation: {
    subtitle: "आपका योगदान दृष्टि और आशा बहाल करने में मदद करता है",
    purpose1: "एक उपचार प्रायोजित करें",
    purpose2: "आँखों की जाँच",
    purpose3: "मुफ़्त दवा सहायता",
    purpose4: "एक सर्जरी प्रायोजित करें",
    visitFacility: "मैं अस्पताल जाने की इच्छा रखता हूँ",
    term2: "2. धन का उपयोग नेत्र देखभाल (सर्जरी, दवाएं, शिविर) के लिए किया जाता है।"
  }
};

const newGu = {
  aboutEyeHospital: {
    title: "કે.પી. સંઘવી આઇ ઇન્સ્ટિટ્યૂટ",
    subtitle: "કરુણા અને ગુણવત્તાયુક્ત સંભાળ સાથે દ્રષ્ટિ પુનઃસ્થાપિત કરવી",
    p1: "2009 માં એક નાના રૂમમાં એક ઉમદા વિઝન સાથે સ્થપાયેલી - આંખના રોગોથી પીડિત લોકોની સેવા કરવા માટે - <strong className=\"text-[#8D2032]\">કે.પી. સંઘવી આઇ ઇન્સ્ટિટ્યૂટ</strong>, અંબિકાનિકેતન ટ્રસ્ટની એક પહેલ છે, જે આજે આંખની સંભાળ માટે આધુનિક અને સુસજ્જ હોસ્પિટલમાં પરિવર્તિત થઈ છે.",
    p2: "નમ્ર શરૂઆતથી, સંસ્થા એક અદ્યતન તબીબી સુવિધા બની ગઈ છે જ્યાં દર વર્ષે <strong>લગભગ 10,000 દર્દીઓની સારવાર કરવામાં આવે છે</strong>. મોતિયાની શસ્ત્રક્રિયાઓ અને જટિલ આંખના ઑપરેશન સહિત અનેક વિશેષ સેવાઓ પ્રદાન કરવામાં આવે છે.",
    p3: "દ્રષ્ટિની ક્ષતિ સાથે જન્મેલા બાળકો પર વિશેષ ધ્યાન આપવામાં આવે છે. માળખાગત ઍક્સેસ કાર્યક્રમો દ્વારા સંસ્થા દ્રષ્ટિની સમસ્યાઓ સુધારવાની દિશામાં કામ કરે છે.",
    p4: "હોસ્પિટલની દિવાલોની બહાર તેની સેવાઓનો વિસ્તાર કરતા, તબીબી ટીમ ડૉક્ટરો દ્વારા વારંવાર ગ્રામીણ અને વંચિત ગામડાઓમાં આંખની તપાસ અને જાગૃતિ શિબિરોનું આયોજન કરવામાં આવે છે.",
    visionTitle: "ભવિષ્ય માટે અમારું વિઝન",
    visionP1: "સંસ્થાએ હજારો લોકોની દ્રષ્ટિ પાછી આપી છે, આગળની યાત્રા વધુ મજબૂત વિઝન દ્વારા માર્ગદર્શિત છે. ભવિષ્યનું ધ્યાન વધુ અદ્યતન ડાયગ્નોસ્ટિક અને સર્જિકલ તકનીકોમાં સુધારો કરવા પર છે.",
    visionP2: "ધ્યેય માત્ર આંખના રોગોની સારવાર કરવાનો નથી પણ આંખની સંભાળમાં ઉત્કૃષ્ટતાનું વ્યાપક કેન્દ્ર બનાવવાનો છે. કે.પી. સંઘવી આઈ ઈન્સ્ટિટ્યૂટ એ સુનિશ્ચિત કરવાની ઈચ્છા રાખે છે કે જાગૃતિ અથવા આર્થિક મર્યાદાઓને લીધે કોઈ દાતા દ્રષ્ટિની ભેટથી વંચિત ન રહે.",
    stat1: "દર વર્ષે સારવાર પામેલા દર્દીઓની સંખ્યા",
    stat2: "દર વર્ષે થતી સર્જરીની સંખ્યા",
    stat3: "દર વર્ષે નેત્ર ચકાસણી શિબિરો",
    stat4: "વાર્ષિક જાળવણી",
    donateBtn: "દાન કરો"
  },
  eyeStats: {
    stat1: "અમે દર વર્ષે 1000+ મફત સર્જરી કરીએ છીએ",
    stat2: "અમે મફત ચેકઅપ કેમ્પ ચલાવીએ છીએ",
    stat3: "અમે મફત દવાઓ અને સપ્લાય પ્રદાન કરીએ છીએ",
    otherExpensesTitle: "અમારી પાસે અન્ય ખર્ચ પણ છે",
    exp1: "બિલ્ડીંગ જાળવણી",
    exp2: "સાધનોની જાળવણી",
    exp3: "બાળકોની આંખની તપાસ",
    exp4: "અન્ય ખર્ચ",
    reqTitle: "માસિક જરૂરિયાત",
    req1Name: "સર્જરી (કિટ્સ)",
    req1Amt: "1,200 કિટ્સ",
    req2Name: "દવાઓ",
    req2Amt: "માસિક સપ્લાય",
    req3Name: "કેમ્પ",
    req3Amt: "10+ કેમ્પ/મહિનો",
    req4Name: "સાધનોના સ્પેરપાર્ટ્સ",
    req4Amt: "જરૂર મુજબ"
  },
  eyeDonation: {
    subtitle: "તમારું યોગદાન દ્રષ્ટિ અને આશાને પુનઃસ્થાપિત કરવામાં મદદ કરે છે",
    purpose1: "સારવારને પ્રાયોજિત કરો",
    purpose2: "આંખની તપાસ",
    purpose3: "મફત દવા સપોર્ટ",
    purpose4: "સર્જરીને પ્રાયોજિત કરો",
    visitFacility: "હું હોસ્પિટલની સુવિધાની મુલાકાત લેવા ઈચ્છું છું",
    term2: "2. ભંડોળનો ઉપયોગ આંખની સંભાળ (સર્જરી, દવાઓ, કેમ્પ) માટે થાય છે."
  }
};

Object.assign(enData, newEn); Object.assign(hiData, newHi); Object.assign(guData, newGu);
fs.writeFileSync(enPath, JSON.stringify(enData, null, 2)); fs.writeFileSync(hiPath, JSON.stringify(hiData, null, 2)); fs.writeFileSync(guPath, JSON.stringify(guData, null, 2));
