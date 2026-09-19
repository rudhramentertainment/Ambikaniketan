const fs = require('fs');
const path = require('path');

const enPath = path.join(__dirname, 'src', 'locales', 'en', 'translation.json');
const hiPath = path.join(__dirname, 'src', 'locales', 'hi', 'translation.json');
const guPath = path.join(__dirname, 'src', 'locales', 'gu', 'translation.json');

const en = JSON.parse(fs.readFileSync(enPath, 'utf8'));
const hi = JSON.parse(fs.readFileSync(hiPath, 'utf8'));
const gu = JSON.parse(fs.readFileSync(guPath, 'utf8'));

// 1. Non-Discrimination Policy Page additions
en.nonDiscriminationPage.institutionsTagline = "Every institution operated under the stewardship of Shri Ambika Niketan Trust upholds strict equal-opportunity guidelines:";
hi.nonDiscriminationPage.institutionsTagline = "श्री अंबिका निकेतन ट्रस्ट के मार्गदर्शन में संचालित प्रत्येक संस्था सख्त समान अवसर दिशानिर्देशों का पालन करती है:";
gu.nonDiscriminationPage.institutionsTagline = "શ્રી અંબિકા નિકેતન ટ્રસ્ટના માર્ગદર્શન હેઠળ સંચાલિત દરેક સંસ્થા સમાન તકના કડક માર્ગદર્શિકાનું પાલન કરે છે:";

en.nonDiscriminationPage.tags = {
  oldAge: "Elderly Care Open to All",
  eye: "Universal Healthcare",
  physio: "Rehabilitation For All",
  school: "Inclusive Education",
  nursing: "Equal Opportunity Training",
  gaushala: "Animal Welfare & Compassion",
  annakshetra: "Hunger Relief For Everyone"
};

hi.nonDiscriminationPage.tags = {
  oldAge: "सभी के लिए वृद्ध सेवा",
  eye: "सार्वभौमिक स्वास्थ्य सेवा",
  physio: "सभी के लिए पुनर्वास",
  school: "समावेशी शिक्षा",
  nursing: "समान अवसर प्रशिक्षण",
  gaushala: "पशु कल्याण और करुणा",
  annakshetra: "सभी के लिए भोजन सेवा"
};

gu.nonDiscriminationPage.tags = {
  oldAge: "સૌ માટે વૃદ્ધ સેવા",
  eye: "સાર્વત્રિક આરોગ્ય સેવા",
  physio: "સૌ માટે પુનર્વસન",
  school: "સર્વસમાવેશક શિક્ષણ",
  nursing: "સમાન તક તાલીમ",
  gaushala: "પશુ કલ્યાણ અને કરુણા",
  annakshetra: "સૌ માટે અન્ન સેવા"
};

en.nonDiscriminationPage.labels = {
  organization: "Organization:",
  regNo: "Trust Reg No:",
  pan: "PAN:",
  email: "Official Email:"
};

hi.nonDiscriminationPage.labels = {
  organization: "संस्था:",
  regNo: "ट्रस्ट पंजीकरण सं.:",
  pan: "पैन:",
  email: "आधिकारिक ईमेल:"
};

gu.nonDiscriminationPage.labels = {
  organization: "સંસ્થા:",
  regNo: "ટ્રસ્ટ નોંધણી નં.:",
  pan: "પાન:",
  email: "સત્તાવાર ઇમેઇલ:"
};

// 2. Charitable Section (Homepage) additions
en.charitableSection.allActivitiesGrid = "All Activities (Grid)";
en.charitableSection.focusCarousel = "Focus Carousel";
en.charitableSection.equalOpportunityGuarantee = "Equal Opportunity Guarantee";
en.charitableSection.servingHumanity = "Serving Humanity Without Discrimination";
en.charitableSection.readPolicy = "Read Trust Policy";
en.charitableSection.supportBtn = "Support";

hi.charitableSection.allActivitiesGrid = "सभी गतिविधियाँ (ग्रिड)";
hi.charitableSection.focusCarousel = "फोकस हिंडोला";
hi.charitableSection.equalOpportunityGuarantee = "समान अवसर की गारंटी";
hi.charitableSection.servingHumanity = "बिना भेदभाव मानवता की सेवा";
hi.charitableSection.readPolicy = "ट्रस्ट नीति पढ़ें";
hi.charitableSection.supportBtn = "सहयोग दें";

gu.charitableSection.allActivitiesGrid = "તમામ પ્રવૃત્તિઓ (ગ્રીડ)";
gu.charitableSection.focusCarousel = "કેન્દ્રિત હિંચકો";
gu.charitableSection.equalOpportunityGuarantee = "સમાન તકની ખાતરી";
gu.charitableSection.servingHumanity = "ભેદભાવ વિના માનવ સેવા";
gu.charitableSection.readPolicy = "ટ્રસ્ટ નીતિ વાંચો";
gu.charitableSection.supportBtn = "સહયોગ આપો";

// Activity cards tags & descriptions
en.charitableSection.cards = {
  oldAgeBadge: "Elderly Care",
  oldAgeTag: "Serving All Elders Irrespective of Religion or Caste",
  oldAgeDesc: "Home to nearly 75 senior citizens providing dignified shelter, complete medical care, nutrition, and companionship in an atmosphere of warmth and unconditional respect.",

  eyeBadge: "Healthcare",
  eyeTag: "Universal & Subsidized Eye Care For All",
  eyeDesc: "Modern ophthalmic hospital offering cataract surgeries, retina care, diagnostic screenings, and free eye camps to prevent preventable blindness for all sections of society.",

  physioBadge: "Rehabilitation",
  physioTag: "Accessible Physical Rehabilitation",
  physioDesc: "Equipped with advanced therapeutic modalities, treating neuro-muscular conditions, joint pain, paralysis, and post-operative mobility issues for patients from all walks of life.",

  schoolBadge: "Inclusive Education",
  schoolTag: "Empowering Students of All Communities",
  schoolDesc: "Imparting quality academic education, sports training, and moral values to underprivileged children, fostering bright futures without any cultural or economic bias.",

  nursingBadge: "Vocational Training",
  nursingTag: "Healthcare Empowerment For Youth",
  nursingDesc: "Professional healthcare education preparing dedicated and compassionate nurses who serve in hospitals, medical camps, and community health centers across Gujarat.",

  gaushalaBadge: "Animal Welfare",
  gaushalaTag: "Humane Shelter & Medical Protection",
  gaushalaDesc: "Nurturing over 140 Gir cows and rescued animals with nutritious fodder, regular veterinary treatment, clean shelters, and peaceful lifetime care."
};

hi.charitableSection.cards = {
  oldAgeBadge: "वरिष्ठ नागरिक सेवा",
  oldAgeTag: "धर्म और जाति के भेदभाव बिना सभी बुजुर्गों की सेवा",
  oldAgeDesc: "लगभग 75 वरिष्ठ नागरिकों का घर, जहाँ सम्मानजनक आश्रय, पूर्ण चिकित्सा, पौष्टिक भोजन और पारिवारिक स्नेह बिना किसी भेदभाव के प्रदान किया जाता है।",

  eyeBadge: "स्वास्थ्य सेवा",
  eyeTag: "सभी के लिए सर्वसुलभ और रियायती नेत्र चिकित्सा",
  eyeDesc: "आधुनिक नेत्र अस्पताल जो मोतियाबिंद सर्जरी, रेटिना उपचार, जांच और मुफ्त नेत्र शिविरों के माध्यम से समाज के हर वर्ग की दृष्टि सुरक्षा करता है।",

  physioBadge: "पुनर्वास",
  physioTag: "सुलभ भौतिक पुनर्वास सेवा",
  physioDesc: "उन्नत फिजियोथेरेपी उपकरणों से सुसज्जित, जो हर वर्ग के मरीजों के जोड़ों के दर्द, पक्षाघात और गतिशीलता समस्याओं का प्रभावी उपचार करता है।",

  schoolBadge: "समावेशी शिक्षा",
  schoolTag: "सभी समुदायों के विद्यार्थियों का सशक्तिकरण",
  schoolDesc: "जरूरतमंद बच्चों को गुणवत्तापूर्ण शिक्षा, खेल प्रशिक्षण और नैतिक संस्कार प्रदान कर उज्ज्वल भविष्य का निर्माण करता है।",

  nursingBadge: "व्यावसायिक प्रशिक्षण",
  nursingTag: "युवाओं के लिए स्वास्थ्य सेवा सशक्तिकरण",
  nursingDesc: "समर्पित और कुशल नर्सों को प्रशिक्षित करता है जो गुजरात भर के अस्पतालों और स्वास्थ्य शिविरों में सेवा देती हैं।",

  gaushalaBadge: "पशु कल्याण",
  gaushalaTag: "करुणामयी आश्रय और चिकित्सा सुरक्षा",
  gaushalaDesc: "140 से अधिक गिर गायों और बेसहारा पशुओं को पौष्टिक आहार, नियमित पशु चिकित्सा और आजीवन सुरक्षित आश्रय प्रदान करता है।"
};

gu.charitableSection.cards = {
  oldAgeBadge: "વડીલોની સેવા",
  oldAgeTag: "ધર્મ કે જ્ઞાતિના ભેદભાવ વગર તમામ વડીલોની સેવા",
  oldAgeDesc: "લગભગ 75 વરિષ્ઠ નાગરિકોનું આશ્રયસ્થાન, જ્યાં ગૌરવપૂર્ણ આશ્રય, સંપૂર્ણ તબીબી સારવાર, પૌષ્ટિક ભોજન અને પારિવારિક સ્નેહ કોઈપણ ભેદભાવ વિના આપવામાં આવે છે.",

  eyeBadge: "આરોગ્ય સેવા",
  eyeTag: "સૌ માટે સાર્વત્રિક અને રાહતદરે નેત્ર સારવાર",
  eyeDesc: "આધુનિક આંખની હોસ્પિટલ જે મોતિયાના ઓપરેશન, રેટિના સારવાર, તપાસ અને વિનામૂલ્યે કેમ્પો દ્વારા સમાજના દરેક વર્ગની દૃષ્ટિ રક્ષણ કરે છે.",

  physioBadge: "પુનર્વસન",
  physioTag: "સુલભ ફિઝિયોથેરાપી પુનર્વસન",
  physioDesc: "અદ્યતન ઉપકરણોથી સજ્જ સેન્ટર, જે તમામ દર્દીઓના સાંધાના દુખાવા, પેરાલિસિસ અને મુવમેન્ટ સમસ્યાઓની અસરકારક સારવાર કરે છે.",

  schoolBadge: "સર્વસમાવેશક શિક્ષણ",
  schoolTag: "તમામ વર્ગના વિદ્યાર્થીઓનું સશક્તિકરણ",
  schoolDesc: "જરૂરિયાતમંદ બાળકોને ગુણવત્તાસભર શિક્ષણ, રમતગમત અને સંસ્કારો પૂરા પાડી તેમના ઉજ્જવળ ભવિષ્યનું ઘડતર કરે છે.",

  nursingBadge: "વ્યાવસાયિક તાલીમ",
  nursingTag: "યુવાનો માટે આરોગ્ય શિક્ષણ અને સશક્તિકરણ",
  nursingDesc: "સેવાભાવી નર્સોને તાલીમ આપી તૈયાર કરે છે જે હોસ્પિટલો અને આરોગ્ય કેન્દ્રોમાં સમર્પિત સેવા આપે છે.",

  gaushalaBadge: "પશુ કલ્યાણ",
  gaushalaTag: "કરુણામય આશ્રય અને તબીબી રક્ષણ",
  gaushalaDesc: "140 થી વધુ ગીર ગાયો અને પશુઓને પૌષ્ટિક ઘાસચારો, નિયમિત પશુચિકિત્સા અને સુરક્ષિત આજીવન આશ્રય આપે છે."
};

// 3. Footer additions
en.footer.equalOpportunityTitle = "Equal Opportunity & Inclusion";
en.footer.equalOpportunityDesc = "Charitable healthcare, elderly care, and education serving all people without discrimination.";
en.footer.readPolicyLink = "Read Non-Discrimination Policy →";
en.footer.adminContact = "Official Administrative Contact";

hi.footer.equalOpportunityTitle = "समान अवसर और समावेशन";
hi.footer.equalOpportunityDesc = "धर्मार्थ स्वास्थ्य सेवा, बुजुर्गों की देखभाल और शिक्षा बिना किसी भेदभाव के सभी की सेवा करती है।";
hi.footer.readPolicyLink = "गैर-भेदभाव नीति पढ़ें →";
hi.footer.adminContact = "आधिकारिक प्रशासनिक संपर्क";

gu.footer.equalOpportunityTitle = "સમાન તક અને સમાવેશ";
gu.footer.equalOpportunityDesc = "ચેરિટેબલ આરોગ્ય સેવા, વડીલોની સંભાળ અને શિક્ષણ કોઈપણ ભેદભાવ વિના દરેકની સેવા કરે છે.";
gu.footer.readPolicyLink = "બિન-ભેદભાવ નીતિ વાંચો →";
gu.footer.adminContact = "સત્તાવાર વહીવટી સંપર્ક";

// 4. Contact Page additions
en.contactPage.startFrom = "Start From:";
en.contactPage.customLocation = "Custom Location...";
en.contactPage.enterStartLocation = "Enter starting location...";
en.contactPage.setRoute = "Set Route";
en.contactPage.trustRegAndPan = "Trust Reg & PAN";
en.contactPage.bombayTrustsAct = "Bombay Public Trusts Act, 1950";
en.contactPage.sendAMessage = "Send a Message";
en.contactPage.getBackSoon = "We'll get back to you as soon as possible";

hi.contactPage.startFrom = "प्रारंभ स्थान:";
hi.contactPage.customLocation = "कस्टम स्थान...";
hi.contactPage.enterStartLocation = "प्रारंभिक स्थान दर्ज करें...";
hi.contactPage.setRoute = "मार्ग सेट करें";
hi.contactPage.trustRegAndPan = "ट्रस्ट पंजीकरण और पैन";
hi.contactPage.bombayTrustsAct = "बॉम्बे पब्लिक ट्रस्ट्स एक्ट, 1950";
hi.contactPage.sendAMessage = "संदेश भेजें";
hi.contactPage.getBackSoon = "हम जल्द से जल्द आपसे संपर्क करेंगे";

gu.contactPage.startFrom = "શરૂઆત સ્થાન:";
gu.contactPage.customLocation = "કસ્ટમ સ્થાન...";
gu.contactPage.enterStartLocation = "શરૂઆતનું સ્થાન દાખલ કરો...";
gu.contactPage.setRoute = "રૂટ સેટ કરો";
gu.contactPage.trustRegAndPan = "ટ્રસ્ટ નોંધણી અને પાન";
gu.contactPage.bombayTrustsAct = "બોમ્બે પબ્લિક ટ્રસ્ટ્સ એક્ટ, 1950";
gu.contactPage.sendAMessage = "સંદેશ મોકલો";
gu.contactPage.getBackSoon = "અમે શક્ય તેટલી વહેલી તકે તમારો સંપર્ક કરીશું";

fs.writeFileSync(enPath, JSON.stringify(en, null, 2));
fs.writeFileSync(hiPath, JSON.stringify(hi, null, 2));
fs.writeFileSync(guPath, JSON.stringify(gu, null, 2));

console.log("Updated all translation keys successfully!");
