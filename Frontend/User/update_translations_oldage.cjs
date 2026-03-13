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
  aboutOldAge: {
    title: "Ananddham Vruddhashram",
    subtitle: "A Place of Dignity, Care, and Warmth for Our Elders",
    p1: "Ananddham Old Age Home, managed by Ambikaniketan Trust, is not merely a shelter but a family for nearly <strong>75 elderly residents</strong>. For decades, it has stood as a place where senior citizens are welcomed with warmth, respect, and security.",
    p2: "Each resident is provided with well-maintained and comfortable accommodation. The Trust ensures nutritious meals, proper daily care, and a structured routine that supports both physical and emotional well-being. Recreational activities and engagement programs are regularly organized so that residents continue to experience joy, connection, and purpose in their daily lives.",
    p3: "Medical care remains one of the highest priorities at Ananddham. Regular health check-ups, timely treatments, necessary medications, and continuous monitoring ensure that every resident feels safe and cared for. These services are offered either free of cost or at highly subsidized rates, making dignified living accessible even to those from economically weaker backgrounds.",
    commitTitle: "Our Continuing Commitment",
    commit1: "While Ananddham has already become a trusted home for many, the Trust envisions an even stronger and more modern future. Efforts are continuously being made to enhance technological facilities, improve healthcare systems, and upgrade living infrastructure to better understand and fulfill the individual needs of every elderly resident.",
    commit2: "Special emphasis is being placed on strengthening medical support systems, enhancing daily living facilities, expanding recreational and engagement activities, and ensuring emotional well-being and mental peace for all residents.",
    commit3: "Our goal is to ensure that every resident not only feels protected but also experiences happiness, dignity, and fulfillment in this meaningful phase of life.",
    socialTitle: "A Larger Social Responsibility",
    social1: "Beyond residential care, the Trust is also actively working to create social awareness. The vision is not to increase dependency on old age homes, but to encourage families to value, respect, and care for their elders within their own homes.",
    social2: "Ananddham stands as a message to society — that elders deserve love, honour, and belonging. And for those who do not have families or support systems, Ananddham will always remain a safe home and a compassionate family.",
    stat1: "No. of elders we care for",
    stat2: "Free facilities provided",
    stat3: "Yearly maintenance",
    donateBtn: "Donate"
  },
  oldAgeStats: {
    stat1: "We have 50 Senior Citizens",
    stat2: "We Spend 2,50,000/Month On Maintenance",
    stat3: "30,000/Month Medical Expenses",
    exp1: "House Keeping",
    exp2: "Entertainment",
    exp3: "Transportation",
    req1Name: "Food (kg)",
    req1Amt: "8,500 kg",
    req2Name: "Bedsheets",
    req2Amt: "250 pcs",
    req3Name: "Medicines",
    req3Amt: "Monthly supply",
    req4Name: "Utilities",
    req4Amt: "Electricity, Water"
  },
  oldAgeDonation: {
    subtitle: "Your kindness provides comfort and care to our elders",
    purpose1: "Food Donation",
    purpose2: "Medical Support",
    purpose3: "Building Maintenance",
    purpose4: "Entertainment Support",
    purpose5: "Transportation Support",
    purpose6: "General Welfare",
    term2: "2. Funds are used for the welfare of senior citizens (food, shelter, medical care)."
  }
};

const newHi = {
  aboutOldAge: {
    title: "आनंदधाम वृद्धाश्रम",
    subtitle: "हमारे बुजुर्गों के लिए सम्मान, देखभाल और गर्मजोशी का स्थान",
    p1: "अंबिकानिकेतन ट्रस्ट द्वारा प्रबंधित आनंदधाम वृद्धाश्रम, लगभग <strong>75 बुजुर्गों</strong> के लिए केवल एक आश्रय नहीं बल्कि एक परिवार है। दशकों से, यह एक ऐसे स्थान के रूप में खड़ा है जहां वरिष्ठ नागरिकों का गर्मजोशी, सम्मान और सुरक्षा के साथ स्वागत किया जाता है।",
    p2: "प्रत्येक निवासी को अच्छी तरह से सुसज्जित और आरामदायक आवास प्रदान किया जाता है। ट्रस्ट पौष्टिक भोजन, उचित दैनिक देखभाल और एक संरचित दिनचर्या सुनिश्चित करता है। मनोरंजक गतिविधियाँ नियमित रूप से आयोजित की जाती हैं।",
    p3: "आनंदधाम में चिकित्सा देखभाल सर्वोच्च प्राथमिकताओं में से एक है। नियमित स्वास्थ्य जांच, समय पर उपचार, आवश्यक दवाएं सुनिश्चित करती हैं कि प्रत्येक निवासी सुरक्षित महसूस करे।",
    commitTitle: "हमारी निरंतर प्रतिबद्धता",
    commit1: "तकनीकी सुविधाओं को बढ़ाने, स्वास्थ्य देखभाल प्रणालियों में सुधार करने और जीवन के बुनियादी ढांचे को उन्नत करने के लिए लगातार प्रयास किए जा रहे हैं।",
    commit2: "चिकित्सा सहायता प्रणालियों को मजबूत करने, दैनिक जीवन की सुविधाओं को बढ़ाने और मनोरंजक गतिविधियों के विस्तार पर विशेष जोर दिया जा रहा है।",
    commit3: "हमारा लक्ष्य यह सुनिश्चित करना है कि प्रत्येक निवासी न केवल सुरक्षित महसूस करे बल्कि खुशी और सम्मान का भी अनुभव करे।",
    socialTitle: "एक बड़ी सामाजिक जिम्मेदारी",
    social1: "आवासीय देखभाल के अलावा, ट्रस्ट सामाजिक जागरूकता पैदा करने के लिए भी सक्रिय रूप से काम कर रहा है। विजन परिवारों को अपने ही घरों में अपने बुजुर्गों को महत्व देने और उनकी देखभाल करने के लिए प्रोत्साहित करना है।",
    social2: "आनंदधाम समाज के लिए एक संदेश के रूप में खड़ा है - कि बुजुर्ग प्यार, सम्मान और अपनेपन के हकदार हैं। और जिनके पास परिवार नहीं हैं, उनके लिए आनंदधाम हमेशा एक सुरक्षित घर रहेगा।",
    stat1: "हम जिन बुजुर्गों की देखभाल करते हैं उनकी संख्या",
    stat2: "मुफ्त सुविधाएं प्रदान की गईं",
    stat3: "वार्षिक रखरखाव",
    donateBtn: "दान करें"
  },
  oldAgeStats: {
    stat1: "हमारे पास 50 वरिष्ठ नागरिक हैं",
    stat2: "हम रखरखाव पर 2,50,000/माह खर्च करते हैं",
    stat3: "30,000/माह चिकित्सा व्यय",
    exp1: "साफ़ - सफाई",
    exp2: "मनोरंजन",
    exp3: "परिवहन",
    req1Name: "भोजन (किग्रा)",
    req1Amt: "8,500 किग्रा",
    req2Name: "बेडशीट",
    req2Amt: "250 पीस",
    req3Name: "दवाइयाँ",
    req3Amt: "मासिक आपूर्ति",
    req4Name: "उपयोगिताएँ",
    req4Amt: "बिजली, पानी"
  },
  oldAgeDonation: {
    subtitle: "आपकी दयालुता हमारे बुजुर्गों को आराम और देखभाल प्रदान करती है",
    purpose1: "भोजन दान",
    purpose2: "चिकित्सा सहायता",
    purpose3: "भवन का रखरखाव",
    purpose4: "मनोरंजन सहायता",
    purpose5: "परिवहन सहायता",
    purpose6: "सामान्य कल्याण",
    term2: "2. धन का उपयोग वरिष्ठ नागरिकों के कल्याण (भोजन, आश्रय, चिकित्सा देखभाल) के लिए किया जाता है।"
  }
};

const newGu = {
  aboutOldAge: {
    title: "આનંદધામ વૃદ્ધાશ્રમ",
    subtitle: "આપણા વડીલો માટે સન્માન, સંભાળ અને હૂંફનું સ્થળ",
    p1: "અંબિકાનિકેતન ટ્રસ્ટ દ્વારા સંચાલિત આનંદધામ વૃદ્ધાશ્રમ, માત્ર એક આશ્રયસ્થાન નથી પરંતુ <strong>લગભગ 75 વડીલો</strong> માટે એક પરિવાર છે. દાયકાઓથી, આ એક એવું સ્થળ રહ્યું છે જ્યાં વરિષ્ઠ નાગરિકોનું હૂંફ, આદર અને સલામતી સાથે સ્વાગત કરવામાં આવે છે.",
    p2: "દરેક રહેવાસીને સારી રીતે જાળવવામાં આવતી અને આરામદાયક આવાસ પૂરા પાડવામાં આવે છે. ટ્રસ્ટ પૌષ્ટિક ભોજન, યોગ્ય દૈનિક સંભાળ અને આયોજનબદ્ધ દિનચર્યાની ખાતરી આપે છે. મનોરંજન પ્રવૃત્તિઓ નિયમિતપણે આયોજિત કરવામાં આવે છે.",
    p3: "આનંદધામમાં તબીબી સંભાળ ટોચની પ્રાથમિકતાઓમાંની એક છે. નિયમિત આરોગ્ય તપાસ, સમયસર સારવાર, જરૂરી દવાઓ ખાતરી કરે છે કે દરેક રહેવાસી સુરક્ષિત અને કાળજી અનુભવે છે.",
    commitTitle: "અમારી સતત પ્રતિબદ્ધતા",
    commit1: "તકનીકી સુવિધાઓ વધારવા, આરોગ્યસંભાળ પ્રણાલીઓને સુધારવા અને જીવનના માળખાને અપગ્રેડ કરવા માટે સતત પ્રયાસો કરવામાં આવી રહ્યા છે.",
    commit2: "તબીબી સહાય પ્રણાલીઓને મજબૂત કરવા, દૈનિક જીવનની સુવિધાઓ વધારવા અને મનોરંજન પ્રવૃત્તિઓને વિસ્તૃત કરવા પર વિશેષ ભાર મૂકવામાં આવી રહ્યો છે.",
    commit3: "અમારો ધ્યેય એ સુનિશ્ચિત કરવાનો છે કે દરેક રહેવાસીને માત્ર સુરક્ષિત જ ન લાગે પરંતુ તેમના જીવનના આ તબક્કામાં સુખ અને ગૌરવનો પણ અનુભવ થાય.",
    socialTitle: "એક મોટી સામાજિક જવાબદારી",
    social1: "રહેણાંક સંભાળ ઉપરાંત, ટ્રસ્ટ સામાજિક જાગૃતિ લાવવા માટે પણ સક્રિયપણે કામ કરી રહ્યું છે. પરિવારોને તેમના પોતાના ઘરમાં તેમના વડીલોનું સન્માન કરવા પ્રોત્સાહિત કરવાનો છે.",
    social2: "આનંદધામ સમાજ માટે એક સંદેશ તરીકે ઊભું છે - કે વડીલો પ્રેમ અને સન્માનના હકદાર છે. અને જેમની પાસે પરિવારો નથી, તેમના માટે આનંદધામ હંમેશા સુરક્ષિત ઘર રહેશે.",
    stat1: "વડીલોની સંખ્યા જેની અમે કાળજી રાખીએ છીએ",
    stat2: "મફત સુવિધાઓ પ્રદાન કરવામાં આવે છે",
    stat3: "વાર્ષિક જાળવણી",
    donateBtn: "દાન કરો"
  },
  oldAgeStats: {
    stat1: "અમારી પાસે 50 વરિષ્ઠ નાગરિકો છે",
    stat2: "અમે જાળવણી પર મહિને 2,50,000 ખર્ચીએ છીએ",
    stat3: "મહિને 30,000 તબીબી ખર્ચ",
    exp1: "ઘરની સફાઇ",
    exp2: "મનોરંજન",
    exp3: "પરિવહન",
    req1Name: "અનાજ (કિલો)",
    req1Amt: "8,500 કિલો",
    req2Name: "બહાર ઓઢવાની ચાદર",
    req2Amt: "250 ટુકડા",
    req3Name: "દવાઓ",
    req3Amt: "માસિક પુરવઠો",
    req4Name: "સુવિધાઓ",
    req4Amt: "વીજળી, પાણી"
  },
  oldAgeDonation: {
    subtitle: "તમારી દયા આપણા વડીલોને આરામ અને સંભાળ પૂરી પાડે છે",
    purpose1: "અન્ન દાન",
    purpose2: "તબીબી આધાર",
    purpose3: "બિલ્ડીંગ જાળવણી",
    purpose4: "મનોરંજન સપોર્ટ",
    purpose5: "પરિવહન સપોર્ટ",
    purpose6: "સામાન્ય કલ્યાણ",
    term2: "2. ભંડોળનો ઉપયોગ વરિષ્ઠ નાગરિકોના કલ્યાણ (ભોજન, આશ્રય, તબીબી સંભાળ) માટે થાય છે."
  }
};

Object.assign(enData, newEn); Object.assign(hiData, newHi); Object.assign(guData, newGu);
fs.writeFileSync(enPath, JSON.stringify(enData, null, 2)); fs.writeFileSync(hiPath, JSON.stringify(hiData, null, 2)); fs.writeFileSync(guPath, JSON.stringify(guData, null, 2));
console.log("Old Age texts applied");
