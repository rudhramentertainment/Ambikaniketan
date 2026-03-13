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
  aboutPhysio: {
    title: "OPD & Physiotherapy and Rehabilitation Center",
    subtitle: "Healing, Mobility & Wellness Through Expert Care",
    p1: "The Physiotherapy & Rehabilitation Center, an initiative of Shri Ambika Niketan Trust, is dedicated to providing professional, affordable, and effective physiotherapy care to individuals of all age groups.",
    p2: "Guided by experienced therapists, the center offers advanced treatments including pain management, post-surgery rehabilitation, sports injury care, and mobility restoration. With modern equipment and a patient-focused approach, personalized treatment plans are designed to reduce pain, improve strength, and restore natural movement.",
    p3: "Each therapy session is structured not only to address immediate concerns but also to promote long-term health, independence, and overall well-being. The focus remains holistic — because true healing is not only about medication, but also about care, encouragement, and a supportive environment.",
    p4: "The objective of the Trust has always been clear: to ensure that quality medical services are accessible to every individual at the lowest possible cost. With this commitment, the center continues to serve the community with compassion and responsibility.",
    futureTitle: "Our Vision for the Future",
    future1: "Looking ahead, the Trust is committed to further strengthening and expanding OPD and physiotherapy services. Future plans include equipping OPD services with state-of-the-art medical technology, expanding the Physiotherapy & Rehabilitation Center on a larger scale, introducing advanced rehabilitation techniques and modern therapy systems, and enhancing patient care systems with improved infrastructure and supportive facilities.",
    future2: "The vision is to build a healthcare environment where technology and human sensitivity work together. By combining modern medical advancements with compassionate service, the Trust aims to ensure that individuals from every section of society receive comprehensive and dignified healthcare. With this resolve, Shri Ambika Niketan Trust pledges to continue serving the community — making healthcare more accessible, more advanced, and more humane in the years to come.",
    stat1: "No. of patients we treat every year",
    stat2: "Free supplies we provide every year",
    stat3: "Camps we conduct every year",
    stat4: "Yearly maintenance",
    donateBtn: "Donate"
  },
  physioStats: {
    stat1: "We Help 500+ Patients Every Month",
    stat2: "Special Exercise & Rehab Programs",
    stat3: "Latest Physiotherapy Equipment",
    exp1: "Equipment Maintenance",
    exp2: "Electricity & Facility Costs",
    exp3: "Staff Salaries & Training",
    exp4: "Other Operating Costs",
    req1Name: "Physiotherapy Sessions",
    req1Amt: "1200+/month",
    req2Name: "Exercise Kits",
    req2Amt: "As required",
    req3Name: "Maintenance",
    req3Amt: "Monthly basis",
    req4Name: "Medical Supplies",
    req4Amt: "Regular replenishment",
    expTitle: "Our Monthly Expenses"
  },
  physioDonation: {
    title: "Physiotherapy Donation",
    subtitle: "Your contribution helps restore mobility and health",
    purpose1: "Sponsor 5 Sessions",
    purpose2: "Sponsor 10 Sessions",
    purpose3: "Support Equipment Maintenance",
    purpose4: "General Physiotherapy Support",
    term2: "2. Funds are used for physiotherapy care (sessions, equipment, maintenance)."
  }
};

const newHi = {
  aboutPhysio: {
    title: "ओपीडी एवं फिजियोथेरेपी व पुनर्वास केंद्र",
    subtitle: "विशेषज्ञ देखभाल के माध्यम से उपचार, गतिशीलता और कल्याण",
    p1: "श्री अंबिकानिकेतन ट्रस्ट की एक पहल, फिजियोथेरेपी और पुनर्वास केंद्र, सभी आयु समूहों के व्यक्तियों को पेशेवर, सस्ती और प्रभावी फिजियोथेरेपी देखभाल प्रदान करने के लिए समर्पित है।",
    p2: "अनुभवी चिकित्सकों द्वारा निर्देशित, केंद्र दर्द प्रबंधन और गतिशीलता बहाली सहित उन्नत उपचार प्रदान करता है।",
    p3: "प्रत्येक चिकित्सा सत्र न केवल तत्काल चिंताओं को दूर करने के लिए बल्कि दीर्घकालिक स्वास्थ्य को बढ़ावा देने के लिए भी संरचित है।",
    p4: "ट्रस्ट का उद्देश्य हमेशा से स्पष्ट रहा है: यह सुनिश्चित करना कि हर व्यक्ति को न्यूनतम संभव लागत पर गुणवत्तापूर्ण चिकित्सा सेवाएं सुलभ हों।",
    futureTitle: "भविष्य के लिए हमारा दृष्टिकोण",
    future1: "आगे देखते हुए, ट्रस्ट ओपीडी और फिजियोथेरेपी सेवाओं को और मजबूत और विस्तारित करने के लिए प्रतिबद्ध है।",
    future2: "दृष्टिकोण एक ऐसा स्वास्थ्य सेवा वातावरण बनाने का है जहां प्रौद्योगिकी और मानवीय संवेदना एक साथ काम करें।",
    stat1: "हर साल इलाज किए जाने वाले मरीजों की संख्या",
    stat2: "हम हर साल मुफ्त आपूर्ति प्रदान करते हैं",
    stat3: "हर साल हम जो कैंप लगाते हैं",
    stat4: "वार्षिक रखरखाव",
    donateBtn: "दान करें"
  },
  physioStats: {
    stat1: "हम हर महीने 500+ मरीजों की मदद करते हैं",
    stat2: "विशेष व्यायाम और रिहैब कार्यक्रम",
    stat3: "नवीनतम फिजियोथेरेपी उपकरण",
    exp1: "उपकरण रखरखाव",
    exp2: "बिजली और सुविधा लागत",
    exp3: "कर्मचारी वेतन और प्रशिक्षण",
    exp4: "अन्य परिचालन लागत",
    req1Name: "फिजियोथेरेपी सत्र",
    req1Amt: "1200+/माह",
    req2Name: "व्यायाम किट",
    req2Amt: "आवश्यकतानुसार",
    req3Name: "रखरखाव",
    req3Amt: "मासिक आधार पर",
    req4Name: "चिकित्सा आपूर्ति",
    req4Amt: "नियमित पुनःपूर्ति",
    expTitle: "हमारे मासिक खर्च"
  },
  physioDonation: {
    title: "फिजियोथेरेपी दान",
    subtitle: "आपका योगदान गतिशीलता और स्वास्थ्य को बहाल करने में मदद करता है",
    purpose1: "5 सत्र प्रायोजित करें",
    purpose2: "10 सत्र प्रायोजित करें",
    purpose3: "उपकरण रखरखाव का समर्थन करें",
    purpose4: "सामान्य फिजियोथेरेपी सहायता",
    term2: "2. धन का उपयोग फिजियोथेरेपी देखभाल (सत्र, उपकरण, रखरखाव) के लिए किया जाता है।"
  }
};

const newGu = {
  aboutPhysio: {
    title: "ઓપીડી અને ફિઝિયોથેરાપી અને પુનર્વસન કેન્દ્ર",
    subtitle: "નિષ્ણાત સંભાળ દ્વારા ઉપચાર, ગતિશીલતા અને સુખાકારી",
    p1: "શ્રી અંબિકાનિકેતન ટ્રસ્ટની પહેલ, ફિઝિયોથેરાપી એન્ડ રિહેબિલિટેશન સેન્ટર, તમામ વયજૂથની વ્યક્તિઓને વ્યાવસાયિક, સસ્તું અને અસરકારક ફિઝિયોથેરાપી સંભાળ પૂરી પાડવા માટે સમર્પિત છે.",
    p2: "અનુભવી ચિકિત્સકો દ્વારા માર્ગદર્શિત, કેન્દ્ર પીડા વ્યવસ્થાપન અને ગતિશીલતા પુનઃસ્થાપિત કરવા સહિત અદ્યતન સારવાર પ્રદાન કરે છે.",
    p3: "દરેક ઉપચાર સત્ર માત્ર તાત્કાલિક ચિંતાઓને દૂર કરવા માટે જ નહીં પરંતુ લાંબા ગાળાના સ્વાસ્થ્યને પ્રોત્સાહન આપવા માટે પણ રચાયેલ છે.",
    p4: "ટ્રસ્ટનો ઉદ્દેશ્ય હંમેશા સ્પષ્ટ રહ્યો છે: દરેક વ્યક્તિને ન્યૂનતમ શક્ય ખર્ચે ગુણવત્તાયુક્ત તબીબી સેવાઓ સુલભ મળી રહે તેની ખાતરી કરવી.",
    futureTitle: "ભવિષ્ય માટેની અમારી વિઝન",
    future1: "ભવિષ્ય તરફ નજર કરીએ તો, ટ્રસ્ટ ઓપીડી અને ફિઝિયોથેરાપી સેવાઓને વધુ મજબૂત અને વિસ્તારવા માટે પ્રતિબદ્ધ છે.",
    future2: "એક એવું હેલ્થકેર વાતાવરણ બનાવવાની વિઝન છે જ્યાં ટેક્નોલોજી અને માનવીય સંવેદનશીલતા એકસાથે કામ કરે.",
    stat1: "દર વર્ષે અમે સારવાર કરીએ છીએ તે દર્દીઓની સંખ્યા",
    stat2: "દર વર્ષે અમે મફત પુરવઠો પ્રદાન કરીએ છીએ",
    stat3: "દર વર્ષે અમે કૅમ્પ્સ કરીએ છીએ",
    stat4: "વાર્ષિક જાળવણી",
    donateBtn: "દાન કરો"
  },
  physioStats: {
    stat1: "અમે દર મહિને 500+ દર્દીઓને મદદ કરીએ છીએ",
    stat2: "વિશેષ કસરત અને રિહેબ કાર્યક્રમો",
    stat3: "નવીનતમ ફિઝિયોથેરાપી સાધનો",
    exp1: "સાધનસામગ્રી જાળવણી",
    exp2: "વીજળી અને સુવિધા ખર્ચ",
    exp3: "સ્ટાફનો પગાર અને તાલીમ",
    exp4: "અન્ય સંચાલન ખર્ચ",
    req1Name: "ફિઝિયોથેરાપી સત્રો",
    req1Amt: "1200+/મહિનો",
    req2Name: "વ્યાયામ કિટ્સ",
    req2Amt: "જરૂર મુજબ",
    req3Name: "જાળવણી",
    req3Amt: "માસિક ધોરણે",
    req4Name: "તબીબી પુરવઠો",
    req4Amt: "નિયમિત રિપ્લેસમેન્ટ",
    expTitle: "અમારો માસિક ખર્ચ"
  },
  physioDonation: {
    title: "ફિઝિયોથેરાપી દાન",
    subtitle: "તમારું યોગદાન ગતિશીલતા અને આરોગ્યને પુનઃસ્થાપિત કરવામાં મદદ કરે છે",
    purpose1: "5 સત્રો સ્પોન્સર કરો",
    purpose2: "10 સત્રો સ્પોન્સર કરો",
    purpose3: "સાધનોની જાળવણીને સમર્થન આપો",
    purpose4: "સામાન્ય ફિઝિયોથેરાપી સપોર્ટ",
    term2: "2. ભંડોળનો ઉપયોગ ફિઝિયોથેરાપી સંભાળ (સત્રો, સાધનો, જાળવણી) માટે થાય છે."
  }
};

Object.assign(enData, newEn); Object.assign(hiData, newHi); Object.assign(guData, newGu);
fs.writeFileSync(enPath, JSON.stringify(enData, null, 2)); fs.writeFileSync(hiPath, JSON.stringify(hiData, null, 2)); fs.writeFileSync(guPath, JSON.stringify(guData, null, 2));
console.log("Physio texts applied");
