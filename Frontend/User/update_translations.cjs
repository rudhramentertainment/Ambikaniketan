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
  sevaCards: {
    gaushala: "Gaushala",
    gaushalaDesc: "Taking care of 140+ Gir cows at our Gaushala.",
    oldAgeHome: "Vriddhashram",
    oldAgeDesc: "A home of dignity, care, and peace for the elderly.",
    school: "School",
    schoolDesc: "Providing quality education to underprivileged children.",
    eyeHospital: "Eye Hospital",
    eyeDesc: "Affordable eye care services for everyone.",
    physiotherapy: "Physiotherapy Center",
    physioDesc: "Helping patients recover mobility with expert therapy.",
    nursing: "Nursing College",
    nursingDesc: "Training compassionate nurses to serve society.",
    readMore: "Read More"
  },
  aboutGaushala: {
    title: "Gaushala",
    subtitle: "A Sanctuary of Care, Compassion & Gau Seva",
    donateBtn: "Donate",
    p1: "Founded by the late Pujya Bharatimayya, the Gaushala of Shri Ambika Niketan Trust began humbly with just two cows. Over the years, it has grown into a serene and well-maintained sanctuary that now provides a safe and nurturing home to more than 140 healthy and well-cared-for cows.",
    p2: "Rooted deeply in India's spiritual and cultural traditions, the Gaushala is dedicated to Gau Seva — preserving the sacred bond between humans and cows while promoting compassion towards all living beings.",
    p3: "Each cow at the Gaushala receives nutritious and balanced feed, clean and spacious shelter, regular veterinary care and medical attention, and a peaceful, stress-free environment. This ongoing service reflects the Trust's unwavering commitment to animal welfare, cultural values, and responsible caretaking.",
    visionTitle: "Our Vision for the Future",
    visionP1: "Looking ahead, the Trust envisions transforming the Gaushala into a model center that harmoniously blends tradition with modern innovation. In the coming years, we aim to equip the Gaushala with advanced dairy farm technologies, improve nutritional planning and health monitoring systems, and expand the infrastructure to accommodate more cows in safe, hygienic, and well-organized spaces.",
    visionP2: "We also plan to adopt data-driven management systems to digitally maintain records of each cow's health, nutrition, and daily activities. A dedicated Research and Learning Center is also envisioned, where students, researchers, and livestock farmers can study and understand the balance between modern agricultural technologies and traditional cow care practices.",
    visionP3: "By integrating innovation with devotion, the Gaushala aspires to become not only a shelter for cows but a center of knowledge, sustainability, and compassionate living.",
    stat1: "No. of cows we feed everyday",
    stat2: "Maintenance of Gaushala per month",
    stat3: "Medical expenses of Gaushala per month",
    stat4: "Feed (Food) expenses per month"
  },
  donationForm: {
    amountPlaceholder: "Amount (e.g. 2000/-)",
    selectPurpose: "Select Purpose",
    anyAmountPlaceholder: "Any amount of your choice",
    purposePlaceholder: "Purpose / Note (Optional)",
    donorDetails: "Donor Details",
    donorName: "Donor Name",
    emailId: "Email ID",
    mobileNumber: "Mobile Number",
    receive80G: "I would like to receive 80(G) Certificate",
    visitFacility: "I would like to visit the Facility",
    receiveUpdates: "I wish to receive updates from the Trust",
    termsConsentText: "By continuing, you agree to our",
    termsLink: "Terms & Privacy Policy",
    donateNow: "Donate Now",
    termsTitle: "Terms & Conditions",
    term1: "1. Donations to Shri Ambika Niketan Trust are non-refundable.",
    term2: "2. Funds are used for the respective welfare activities.",
    term3: "3. Tax exemption under section 80(G) requires valid PAN details.",
    term4: "4. We reserve the right to update these terms at any time.",
    closeBtn: "Close"
  },
  gaushalaDonation: {
    title: "Gaushala Donation",
    subtitle: "Your contribution supports a life of dignity for our cows",
    purpose1: "Feed a cow for a week",
    purpose2: "Feed a cow for a month",
    purpose3: "Feed all cows for one day",
    purpose4: "Support medical expenses",
    purpose5: "General Gaushala Support"
  }
};

const newHi = {
  sevaCards: {
    gaushala: "गौशाला",
    gaushalaDesc: "हमारी गौशाला में 140+ गिर गायों की देखभाल।",
    oldAgeHome: "वृद्धाश्रम",
    oldAgeDesc: "बुजुर्गों के लिए गरिमा, शांति और देखभाल का घर।",
    school: "विद्यालय",
    schoolDesc: "वंचित बच्चों को गुणवत्तापूर्ण शिक्षा प्रदान करना।",
    eyeHospital: "नेत्र चिकित्सालय",
    eyeDesc: "सभी के लिए सस्ती और सुलभ नेत्र देखभाल।",
    physiotherapy: "फिजियोथेरेपी केंद्र",
    physioDesc: "विशेषज्ञ थेरेपी के साथ मरीजों को गतिशीलता वापस पाने में मदद।",
    nursing: "नर्सिंग कॉलेज",
    nursingDesc: "समाज की सेवा के लिए दयालु नर्सों का प्रशिक्षण।",
    readMore: "और पढ़ें"
  },
  aboutGaushala: {
    title: "गौशाला",
    subtitle: "देखभाल, करुणा और गौ सेवा का एक अभयारण्य",
    donateBtn: "दान करें",
    p1: "स्वर्गीय पूज्य भारती मैया द्वारा स्थापित, श्री अंबिका निकेतन ट्रस्ट की गौशाला की शुरुआत सिर्फ दो गायों के साथ विनम्रता से हुई थी। वर्षों से, यह एक शांत और अच्छी तरह से प्रबंधित अभयारण्य में विकसित हुआ है जो अब 140 से अधिक स्वस्थ और अच्छी तरह से देखभाल की जाने वाली गायों को एक सुरक्षित और पोषण घर प्रदान करता है।",
    p2: "भारत की आध्यात्मिक और सांस्कृतिक परंपराओं में गहराई से निहित, गौशाला गौ सेवा को समर्पित है - मनुष्यों और गायों के बीच पवित्र बंधन को संरक्षित करते हुए सभी जीवित प्राणियों के प्रति करुणा को बढ़ावा देना।",
    p3: "गौशाला में प्रत्येक गाय को पौष्टिक और संतुलित भोजन, स्वच्छ और विशाल आश्रय, नियमित पशु चिकित्सा देखभाल और चिकित्सा ध्यान, और एक शांतिपूर्ण, तनाव मुक्त वातावरण मिलता है। यह चल रही सेवा पशु कल्याण, सांस्कृतिक मूल्यों और जिम्मेदार देखभाल के प्रति ट्रस्ट की अटूट प्रतिबद्धता को दर्शाती है।",
    visionTitle: "भविष्य के लिए हमारा दृष्टिकोण",
    visionP1: "आगे देखते हुए, ट्रस्ट गौशाला को एक ऐसे मॉडल केंद्र में बदलने की कल्पना करता है जो आधुनिक नवाचार के साथ परंपरा को सामंजस्यपूर्ण रूप से मिलाता है। आने वाले वर्षों में, हमारा लक्ष्य गौशाला को उन्नत डेयरी फार्म प्रौद्योगिकियों से लैस करना, पोषण योजना और स्वास्थ्य निगरानी प्रणालियों में सुधार करना और सुरक्षित, स्वच्छ और सुव्यवस्थित स्थानों में अधिक गायों को समायोजित करने के लिए बुनियादी ढांचे का विस्तार करना है।",
    visionP2: "हम प्रत्येक गाय के स्वास्थ्य, पोषण और दैनिक गतिविधियों के रिकॉर्ड को डिजिटल रूप से बनाए रखने के लिए डेटा-संचालित प्रबंधन प्रणालियों को अपनाने की भी योजना बना रहे हैं। एक समर्पित अनुसंधान और शिक्षण केंद्र की भी परिकल्पना की गई है, जहां छात्र, शोधकर्ता और पशुपालक आधुनिक कृषि प्रौद्योगिकियों और पारंपरिक गोपालन प्रथाओं के बीच संतुलन का अध्ययन और समझ सकते हैं।",
    visionP3: "भक्ति के साथ नवाचार को एकीकृत करके, गौशाला न केवल गायों के लिए एक आश्रय बनने की आकांक्षा रखती है, बल्कि ज्ञान, स्थिरता और दयालु जीवन का केंद्र भी है।",
    stat1: "प्रतिदिन खिलाई जाने वाली गायों की संख्या",
    stat2: "प्रति माह गौशाला का रखरखाव",
    stat3: "प्रति माह गौशाला का चिकित्सा खर्च",
    stat4: "प्रति माह चारा (भोजन) खर्च"
  },
  donationForm: {
    amountPlaceholder: "राशि (उदा. 2000/-)",
    selectPurpose: "उद्देश्य चुनें",
    anyAmountPlaceholder: "अपनी पसंद की कोई भी राशि",
    purposePlaceholder: "उद्देश्य / नोट (वैकल्पिक)",
    donorDetails: "दाता विवरण",
    donorName: "दाता का नाम",
    emailId: "ईमेल आईडी",
    mobileNumber: "मोबाइल नंबर",
    receive80G: "मुझे 80(G) प्रमाणपत्र प्राप्त करना है",
    visitFacility: "मैं सुविधा का दौरा करना चाहता हूँ",
    receiveUpdates: "मैं ट्रस्ट से अपडेट प्राप्त करना चाहता हूँ",
    termsConsentText: "जारी रखकर, आप सहमत हैं",
    termsLink: "नियम और गोपनीयता नीति",
    donateNow: "अभी दान करें",
    termsTitle: "नियम एवं शर्तें",
    term1: "1. श्री अंबिका निकेतन ट्रस्ट को दिए गए दान वापसी योग्य नहीं हैं।",
    term2: "2. धन का उपयोग संबंधित कल्याणकारी गतिविधियों के लिए किया जाता है।",
    term3: "3. धारा 80(G) के तहत कर छूट के लिए वैध पैन विवरण आवश्यक है।",
    term4: "4. हम किसी भी समय इन शर्तों को अपडेट करने का अधिकार सुरक्षित रखते हैं।",
    closeBtn: "बंद करें"
  },
  gaushalaDonation: {
    title: "गौशाला दान",
    subtitle: "आपका योगदान हमारी गायों के लिए सम्मानजनक जीवन का समर्थन करता है",
    purpose1: "एक सप्ताह के लिए एक गाय को चारा खिलाएं",
    purpose2: "एक महीने के लिए एक गाय को चारा खिलाएं",
    purpose3: "एक दिन के लिए सभी गायों को चारा खिलाएं",
    purpose4: "चिकित्सा खर्च में सहायता करें",
    purpose5: "सामान्य गौशाला सहायता"
  }
};

const newGu = {
  sevaCards: {
    gaushala: "ગૌશાળા",
    gaushalaDesc: "અમારી ગૌશાળામાં ૧૪૦+ ગીર ગાયોની સંભાળ.",
    oldAgeHome: "વૃદ્ધાશ્રમ",
    oldAgeDesc: "વડીલો માટે ગરિમા, શાંતિ અને સંભાળનું ઘર.",
    school: "શાળા",
    schoolDesc: "વંચિત બાળકો માટે ગુણવત્તાયુક્ત શિક્ષણ પૂરું પાડવું.",
    eyeHospital: "આંખની હોસ્પિટલ",
    eyeDesc: "દરેક માટે સસ્તી અને સુલભ નેત્ર સંભાળ.",
    physiotherapy: "ફિઝિયોથેરાપી સેન્ટર",
    physioDesc: "નિષ્ણાત થેરાપી સાથે દર્દીઓને ગતિશીલતા પાછી મેળવવામાં મદદ.",
    nursing: "નર્સિંગ કૉલેજ",
    nursingDesc: "સમાજની સેવા માટે દયાળુ નર્સોની તાલીમ.",
    readMore: "વધુ વાંચો"
  },
  aboutGaushala: {
    title: "ગૌશાળા",
    subtitle: "સંભાળ, કરુણા અને ગૌસેવાનું અભયારણ્ય",
    donateBtn: "દાન કરો",
    p1: "સ્વર્ગસ્થ પૂજ્ય ભારતી મૈયા દ્વારા સ્થાપિત, શ્રી અંબિકા નિકેતન ટ્રસ્ટની ગૌશાળાની શરૂઆત માત્ર બે ગાયો સાથે નમ્રતાથી થઈ હતી. વર્ષોથી, તે એક શાંત અને સુવ્યવસ્થિત અભયારણ્યમાં વિકસ્યું છે જે હવે ૧૪૦ થી વધુ સ્વસ્થ અને સારી રીતે સંભાળ રાખવામાં આવતી ગાયોને સલામત અને પોષક ઘર પૂરું પાડે છે.",
    p2: "ભારતની આધ્યાત્મિક અને સાંસ્કૃતિક પરંપરાઓમાં ઊંડે મૂળ ધરાવે છે, ગૌશાળા ગૌસેવા માટે સમર્પિત છે - મનુષ્યો અને ગાયો વચ્ચેના પવિત્ર બંધનને જાળવી રાખીને તમામ જીવંત પ્રાણીઓ પ્રત્યે કરુણાને પ્રોત્સાહન આપે છે.",
    p3: "ગૌશાળામાં દરેક ગાયને પૌષ્ટિક અને સંતુલિત આહાર, સ્વચ્છ અને વિશાળ આશ્રય, નિયમિત પશુ ચિકિત્સા સંભાળ અને તબીબી ધ્યાન અને શાંતિપૂર્ણ, તણાવમુક્ત વાતાવરણ મળે છે. આ ચાલુ સેવા પ્રાણી કલ્યાણ, સાંસ્કૃતિક મૂલ્યો અને જવાબદાર સંભાળ પ્રત્યે ટ્રસ્ટની અતૂટ પ્રતિબદ્ધતા દર્શાવે છે.",
    visionTitle: "ભવિષ્ય માટે અમારું વિઝન",
    visionP1: "આગળ જોતાં, ટ્રસ્ટ ગૌશાળાને એક એવા મોડેલ સેન્ટરમાં પરિવર્તિત કરવાની કલ્પના કરે છે જે પરંપરાને આધુનિક નવીનતા સાથે સુમેળભર્યા રીતે જોડે છે. આવનારા વર્ષોમાં, અમારું લક્ષ્ય ગૌશાળાને અદ્યતન ડેરી ફાર્મ ટેકનોલોજીથી સજ્જ કરવાનું, પોષણ આયોજન અને આરોગ્ય દેખરેખ પ્રણાલીમાં સુધારો કરવાનું અને સલામત, આરોગ્યપ્રદ અને સુવ્યવસ્થિત જગ્યાઓમાં વધુ ગાયો સમાવવા માટે ઈન્ફ્રાસ્ટ્રક્ચરનું વિસ્તરણ કરવાનું છે.",
    visionP2: "અમે દરેક ગાયના સ્વાસ્થ્ય, પોષણ અને રોજિંદી પ્રવૃત્તિઓના રેકોર્ડને ડિજિટલ રીતે જાળવવા માટે ડેટા-સંચાલિત મેનેજમેન્ટ સિસ્ટમ્સ અપનાવવાની પણ યોજના બનાવીએ છીએ. એક સમર્પિત સંશોધન અને શિક્ષણ કેન્દ્રની પણ કલ્પના કરવામાં આવી છે, જ્યાં વિદ્યાર્થીઓ, સંશોધકો અને પશુપાલકો આધુનિક કૃષિ તકનીકો અને પરંપરાગત ગોપાલન પ્રથાઓ વચ્ચેના સંતુલનનો અભ્યાસ કરી શકે છે અને સમજી શકે છે.",
    visionP3: "ભક્તિ સાથે નવીનતાને એકીકૃત કરીને, ગૌશાળા માત્ર ગાયો માટે આશ્રય બનવાની જ નહીં, પરંતુ જ્ઞાન, ટકાઉપણું અને દયાળુ જીવનનું કેન્દ્ર બનવાની પણ ઈચ્છા રાખે છે.",
    stat1: "દરરોજ આપણે જે ગાયોને ખવડાવીએ છીએ તેની સંખ્યા",
    stat2: "દર મહિને ગૌશાળાની જાળવણી",
    stat3: "દર મહિને ગૌશાળાનો તબીબી ખર્ચ",
    stat4: "દર મહિને ઘાસચારો (આહાર) નો ખર્ચ"
  },
  donationForm: {
    amountPlaceholder: "રકમ (ઉદા. ૨૦૦૦/-)",
    selectPurpose: "હેતુ પસંદ કરો",
    anyAmountPlaceholder: "તમારી પસંદગીની કોઈપણ રકમ",
    purposePlaceholder: "હેતુ / નોંધ (વૈકલ્પિક)",
    donorDetails: "દાતાની વિગતો",
    donorName: "દાતાનું નામ",
    emailId: "ઈમેલ આઈડી",
    mobileNumber: "મોબાઇલ નંબર",
    receive80G: "મારે 80(G) પ્રમાણપત્ર મેળવવું છે",
    visitFacility: "હું સુવિધાની મુલાકાત લેવા માંગુ છું",
    receiveUpdates: "હું ટ્રસ્ટ તરફથી અપડેટ્સ મેળવવા માંગુ છું",
    termsConsentText: "ચાલુ રાખીને, તમે સંમત થાઓ છો",
    termsLink: "શરતો અને ગોપનીયતા નીતિ",
    donateNow: "હવે દાન કરો",
    termsTitle: "નિયમો અને શરતો",
    term1: "1. શ્રી અંબિકા નિકેતન ટ્રસ્ટને આપેલ દાન રિફંડપાત્ર નથી.",
    term2: "2. ભંડોળનો ઉપયોગ સંબંધિત કલ્યાણ પ્રવૃત્તિઓ માટે કરવામાં આવે છે.",
    term3: "3. કલમ 80(G) હેઠળ કર મુક્તિ માટે માન્ય PAN વિગતો જરૂરી છે.",
    term4: "4. અમે કોઈપણ સમયે આ શરતોને અપડેટ કરવાનો અધિકાર અનામત રાખીએ છીએ.",
    closeBtn: "બંધ કરો"
  },
  gaushalaDonation: {
    title: "ગૌશાળા દાન",
    subtitle: "તમારું યોગદાન અમારી ગાયો માટે સન્માનજનક જીવનનું સમર્થન કરે છે",
    purpose1: "એક અઠવાડિયા માટે ગાયને ખવડાવો",
    purpose2: "એક મહિના માટે ગાયને ખવડાવો",
    purpose3: "એક દિવસ માટે બધી ગાયોને ખવડાવો",
    purpose4: "તબીબી ખર્ચમાં સહાય કરો",
    purpose5: "સામાન્ય ગૌશાળા સહાય"
  }
};

Object.assign(enData, newEn);
Object.assign(hiData, newHi);
Object.assign(guData, newGu);

fs.writeFileSync(enPath, JSON.stringify(enData, null, 2));
fs.writeFileSync(hiPath, JSON.stringify(hiData, null, 2));
fs.writeFileSync(guPath, JSON.stringify(guData, null, 2));

console.log("Translations updated successfully!");
