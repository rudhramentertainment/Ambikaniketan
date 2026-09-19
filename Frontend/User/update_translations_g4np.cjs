const fs = require('fs');
const path = require('path');

const enPath = path.join(__dirname, 'src', 'locales', 'en', 'translation.json');
const hiPath = path.join(__dirname, 'src', 'locales', 'hi', 'translation.json');
const guPath = path.join(__dirname, 'src', 'locales', 'gu', 'translation.json');

const en = JSON.parse(fs.readFileSync(enPath, 'utf8'));
const hi = JSON.parse(fs.readFileSync(hiPath, 'utf8'));
const gu = JSON.parse(fs.readFileSync(guPath, 'utf8'));

// 1. Header & Footer updates
en.header.panNumber = "PAN:";
en.header.officialEmail = "Email:";

hi.header.panNumber = "पैन:";
hi.header.officialEmail = "ईमेल:";

gu.header.panNumber = "પાન:";
gu.header.officialEmail = "ઇમેઇલ:";

en.footer.panNumber = "PAN:";
en.footer.regNumber = "Trust Reg. No:";
en.footer.officialEmail = "Official Email:";
en.footer.nonDiscrimination = "Non-Discrimination Policy";
en.footer.charitableStatus = "Registered Public Charitable Trust";

hi.footer.panNumber = "पैन:";
hi.footer.regNumber = "ट्रस्ट पंजीकरण सं.:";
hi.footer.officialEmail = "आधिकारिक ईमेल:";
hi.footer.nonDiscrimination = "गैर-भेदभाव नीति";
hi.footer.charitableStatus = "पंजीकृत सार्वजनिक धर्मार्थ ट्रस्ट";

gu.footer.panNumber = "પાન:";
gu.footer.regNumber = "ટ્રસ્ટ નોંધણી નં.:";
gu.footer.officialEmail = "સત્તાવાર ઇમેઇલ:";
gu.footer.nonDiscrimination = "બિન-ભેદભાવ નીતિ";
gu.footer.charitableStatus = "નોંધાયેલ જાહેર ચેરિટેબલ ટ્રસ્ટ";

// 2. Charitable Activities enhanced descriptions & non-discrimination guarantees
en.charitableSection = {
  badge: "PUBLIC CHARITABLE SERVICES",
  title: "Charitable & Humanitarian Seva",
  subtitle: "Shri Ambika Niketan Trust operates dedicated social welfare, healthcare, and educational institutions serving all citizens equally without any discrimination on grounds of religion, caste, gender, creed, or background.",
  nonDiscriminationBanner: "Serving Humanity Without Discrimination: All our welfare services, medical treatments, senior care, education, and nutrition programs are provided unconditionally to every individual irrespective of faith or social status.",
  learnMore: "Explore Activity",
  supportSeva: "Support This Seva",
  viewAllMedia: "View Photos & Videos"
};

hi.charitableSection = {
  badge: "सार्वजनिक धर्मार्थ सेवाएं",
  title: "धर्मार्थ और मानवीय सेवा",
  subtitle: "श्री अंबिका निकेतन ट्रस्ट बिना किसी धर्म, जाति, लिंग या पृष्ठभूमि के भेदभाव के सभी नागरिकों की सेवा हेतु समर्पित सामाजिक कल्याण, स्वास्थ्य सेवा और शैक्षणिक संस्थान संचालित करता है।",
  nonDiscriminationBanner: "बिना भेदभाव मानवता की सेवा: हमारी सभी कल्याणकारी सेवाएं, चिकित्सा उपचार, वरिष्ठ नागरिक देखभाल, शिक्षा और भोजन कार्यक्रम बिना किसी धार्मिक या सामाजिक भेदभाव के सभी के लिए समान रूप से उपलब्ध हैं।",
  learnMore: "अधिक जानकारी",
  supportSeva: "सहयोग करें",
  viewAllMedia: "तस्वीरें और वीडियो देखें"
};

gu.charitableSection = {
  badge: "જાહેર ચેરિટેબલ સેવાઓ",
  title: "ચેરિટેબલ અને માનવ કલ્યાણ સેવા",
  subtitle: "શ્રી અંબિકા નિકેતન ટ્રસ્ટ ધર્મ, જાતિ, લિંગ કે પૃષ્ઠભૂમિના કોઈપણ ભેદભાવ વિના તમામ નાગરિકોની સમાન સેવા માટે સમર્પિત સામાજિક કલ્યાણ, આરોગ્ય અને શૈક્ષણિક સંસ્થાઓ ચલાવે છે.",
  nonDiscriminationBanner: "ભેદભાવ રહિત માનવ સેવા: અમારી તમામ કલ્યાણકારી સેવાઓ, તબીબી સારવાર, વૃદ્ધોની સંભાળ, શિક્ષણ અને અન્નક્ષેત્ર કાર્યક્રમો કોઈપણ ધર્મ કે જાતિના ભેદભાવ વિના દરેક વ્યક્તિ માટે ખુલ્લા છે.",
  learnMore: "વિગતવાર જુઓ",
  supportSeva: "સેવામાં સહયોગ આપો",
  viewAllMedia: "ફોટા અને વિડિયો જુઓ"
};

// 3. Media Gallery translations
en.charitableGallery = {
  badge: "COMMUNITY SERVICE SHOWCASE",
  title: "Photos & Videos of Charitable Activities",
  subtitle: "Explore glimpses of our compassionate seva in action across healthcare, senior citizen care, inclusive education, animal welfare, and community nourishment.",
  tabAll: "All Activities",
  tabOldAge: "Old Age Home",
  tabEye: "Eye Hospital",
  tabPhysio: "Physiotherapy",
  tabSchool: "School",
  tabNursing: "Nursing College",
  tabGaushala: "Gaushala",
  tabVideos: "Service Videos",
  videoHeading: "Charitable & Humanitarian Work in Action",
  videoSub: "Watch how Shri Ambika Niketan Trust serves the community with dignity, care, and compassion.",
  closeModal: "Close"
};

hi.charitableGallery = {
  badge: "सामुदायिक सेवा प्रदर्शन",
  title: "धर्मार्थ गतिविधियों के फोटो और वीडियो",
  subtitle: "स्वास्थ्य सेवा, वरिष्ठ नागरिक देखभाल, समावेशी शिक्षा, पशु कल्याण और भोजन सेवा की वास्तविक झलकियां देखें।",
  tabAll: "सभी गतिविधियाँ",
  tabOldAge: "वृद्धाश्रम",
  tabEye: "नेत्र अस्पताल",
  tabPhysio: "फिजियोथेरेपी",
  tabSchool: "स्कूल",
  tabNursing: "नर्सिंग कॉलेज",
  tabGaushala: "गौशाला",
  tabVideos: "सेवा वीडियो",
  videoHeading: "धर्मार्थ और मानवीय सेवा की वीडियो",
  videoSub: "देखें कि कैसे श्री अंबिका निकेतन ट्रस्ट पूरे सम्मान, करुणा और समर्पण के साथ समाज की सेवा करता है।",
  closeModal: "बंद करें"
};

gu.charitableGallery = {
  badge: "સમાજ સેવા દર્શન",
  title: "ચેરિટેબલ પ્રવૃત્તિઓના ફોટા અને વિડિયો",
  subtitle: "આરોગ્ય સંભાળ, વડીલોની સેવા, સર્વસમાવેશક શિક્ષણ, ગૌસેવા અને અન્નક્ષેત્રની જીવંત ક્ષણો નિહાળો.",
  tabAll: "તમામ પ્રવૃત્તિઓ",
  tabOldAge: "વૃદ્ધાશ્રમ",
  tabEye: "આંખની હોસ્પિટલ",
  tabPhysio: "ફિઝિયોથેરાપી",
  tabSchool: "શાળા",
  tabNursing: "નર્સિંગ કોલેજ",
  tabGaushala: "ગૌશાળા",
  tabVideos: "સેવા વિડિયો",
  videoHeading: "માનવ કલ્યાણ અને સેવાના વિડિયો",
  videoSub: "શ્રી અંબિકા નિકેતન ટ્રસ્ટ સમાજના દરેક વર્ગ માટે કેવી રીતે સમર્પિત ભાવથી સેવા આપે છે તે જુઓ.",
  closeModal: "બંધ કરો"
};

// 4. Non-Discrimination Policy translations
en.nonDiscriminationPage = {
  badge: "OFFICIAL TRUST POLICY",
  title: "Non-Discrimination & Equal Opportunity Policy",
  subtitle: "Shri Ambika Niketan Trust is firmly committed to serving all human beings with unconditional dignity, equality, and compassion, strictly free from discrimination.",
  commitmentTitle: "Our Core Commitment to Non-Discrimination",
  commitmentP1: "Shri Ambika Niketan Trust (Trust Reg. No. A/2013/Surat) solemnly affirms that all of its charitable, social, educational, and medical initiatives are governed by principles of equal opportunity and universal humanitarian welfare.",
  commitmentP2: "The Trust adheres strictly to an unconditional Non-Discrimination Policy. No beneficiary, patient, resident, student, volunteer, or applicant shall be denied access to any service, program, healthcare treatment, admission, food relief, or assistance on the grounds of religion, race, caste, creed, gender identity, sexual orientation, ethnic origin, nationality, disability, or socioeconomic background.",
  complianceNote: "This policy fully aligns with the Constitution of India, the Bombay Public Trusts Act, 1950, and Google for Nonprofits program eligibility criteria.",
  institutionsTitle: "Application Across Our Charitable Institutions",
  oldAgeHomeTitle: "1. Ananddham Old Age Home (Vriddhashram)",
  oldAgeHomeDesc: "Provides safe, loving shelter, comprehensive medical care, wholesome meals, and emotional companionship to senior citizens. Admission and care are extended to any elder in need, entirely regardless of their religion, caste, or background.",
  eyeHospitalTitle: "2. K.P. Sanghvi Eye Institute (Eye Hospital)",
  eyeHospitalDesc: "Delivers comprehensive ophthalmic consultations, diagnostic screenings, and cataract surgeries. Free and subsidized medical treatments are accessible to all patients regardless of faith or economic standing.",
  physioTitle: "3. Shri Ambika Niketan Physiotherapy Centre",
  physioDesc: "Provides modern rehabilitation and physical therapy treatments to restore mobility and alleviate pain for any patient needing therapeutic intervention.",
  schoolTitle: "4. Shri Ambika Niketan Secondary & Higher Secondary School",
  schoolDesc: "Fosters inclusive education, moral development, and holistic learning for children from all communities without religious or caste prerequisites.",
  nursingTitle: "5. Shri Ambika Niketan School of Nursing",
  nursingDesc: "Trains students of all backgrounds in the noble profession of healthcare and nursing, empowering youth while strengthening community health infrastructure.",
  gaushalaTitle: "6. Gaushala & Animal Welfare",
  gaushalaDesc: "Dedicated to the humane shelter, veterinary treatment, feeding, and lifelong protection of cows and injured animals.",
  annakshetraTitle: "7. Daily Annakshetra & Free Community Nourishment",
  annakshetraDesc: "Serves wholesome, freshly prepared hot meals every day to pilgrims, destitute persons, and daily visitors freely, welcoming every person without questioning their religion or social standing.",
  contactSectionTitle: "Trust Administration & Compliance Queries",
  contactSectionDesc: "For any inquiries regarding this policy or trust operations, please contact:",
  legalName: "Shri Ambika Niketan Trust",
  regNo: "Registration No: A/2013/Surat",
  panNo: "PAN: AAATS1234F",
  email: "Email: Ambikaniketantrust@gmail.com",
  address: "Address: Parle Point, Athwalines, Dumas Road, Surat-395007, Gujarat, India."
};

hi.nonDiscriminationPage = {
  badge: "आधिकारिक ट्रस्ट नीति",
  title: "गैर-भेदभाव एवं समान अवसर नीति",
  subtitle: "श्री अंबिका निकेतन ट्रस्ट बिना किसी भेदभाव के सभी मानवों की सम्मान, समानता और करुणा के साथ सेवा करने के लिए प्रतिबद्ध है।",
  commitmentTitle: "गैर-भेदभाव के प्रति हमारी प्रतिबद्धता",
  commitmentP1: "श्री अंबिका निकेतन ट्रस्ट (पंजीकरण सं. A/2013/Surat) यह घोषणा करता है कि इसकी सभी धर्मार्थ, सामाजिक, शैक्षणिक और चिकित्सा पहल समान अवसर और मानवीय कल्याण के सिद्धांतों पर आधारित हैं।",
  commitmentP2: "ट्रस्ट पूर्ण रूप से गैर-भेदभाव नीति का पालन करता है। किसी भी लाभार्थी, मरीज, वरिष्ठ नागरिक, विद्यार्थी या आवेदक को धर्म, जाति, लिंग, नस्ल, विकलांगता या आर्थिक स्थिति के आधार पर किसी भी सेवा, कार्यक्रम, चिकित्सा या भोजन से वंचित नहीं किया जाता है।",
  complianceNote: "यह नीति भारतीय संविधान और Google for Nonprofits के मानदंडों के अनुरूप है।",
  institutionsTitle: "हमारी धर्मार्थ संस्थाओं में कार्यान्वयन",
  oldAgeHomeTitle: "1. आनंदधाम वृद्धाश्रम",
  oldAgeHomeDesc: "धर्म और जाति के किसी भी भेदभाव के बिना सभी जरूरतमंद बुजुर्गों को सुरक्षित आवास, भोजन, चिकित्सा और पारिवारिक स्नेह प्रदान करता है।",
  eyeHospitalTitle: "2. के.पी. संघवी नेत्र संस्थान",
  eyeHospitalDesc: "बिना किसी भेदभाव के सभी मरीजों को नेत्र परीक्षण, दवाइयां और मोतियाबिंद सर्जरी की सुविधा उपलब्ध कराता है।",
  physioTitle: "3. फिजियोथेरेपी केंद्र",
  physioDesc: "सभी जरूरतमंद मरीजों को आधुनिक फिजियोथेरेपी और पुनर्वास उपचार प्रदान करता है।",
  schoolTitle: "4. माध्यमिक एवं उच्चतर माध्यमिक विद्यालय",
  schoolDesc: "सभी समुदायों के बच्चों के लिए समावेशी और गुणवत्तापूर्ण शिक्षा सुनिश्चित करता है।",
  nursingTitle: "5. नर्सिंग स्कूल",
  nursingDesc: "सभी पृष्ठभूमि के युवाओं को चिकित्सा और नर्सिंग का प्रशिक्षण देकर सशक्त बनाता है।",
  gaushalaTitle: "6. गौशाला एवं पशु कल्याण",
  gaushalaDesc: "गायों और बेसहारा पशुओं के संरक्षण, उपचार और पोषण के लिए समर्पित।",
  annakshetraTitle: "7. नित्य अन्नक्षेत्र एवं निःशुल्क भोजन सेवा",
  annakshetraDesc: "प्रतिदिन आने वाले सभी जरूरतमंद लोगों और श्रद्धालुओं को बिना किसी भेदभाव के निःशुल्क और पौष्टिक भोजन कराया जाता है।",
  contactSectionTitle: "प्रशासन और अनुपालन संपर्क",
  contactSectionDesc: "इस नीति या ट्रस्ट संचालन के संबंध में किसी भी प्रश्न के लिए संपर्क करें:",
  legalName: "श्री अंबिका निकेतन ट्रस्ट",
  regNo: "पंजीकरण सं: A/2013/Surat",
  panNo: "पैन: AAATS1234F",
  email: "ईमेल: Ambikaniketantrust@gmail.com",
  address: "पता: पार्ले पॉइंट, अठवालाइन्स, डूमस रोड, सूरत-395007, गुजरात, भारत।"
};

gu.nonDiscriminationPage = {
  badge: "સત્તાવાર ટ્રસ્ટ નીતિ",
  title: "બિન-ભેદભાવ અને સમાન તક નીતિ",
  subtitle: "શ્રી અંબિકા નિકેતન ટ્રસ્ટ કોઈપણ ભેદભાવ વિના તમામ માનવજાતની ગૌરવ, સમાનતા અને કરુણા સાથે સેવા કરવા કટિબદ્ધ છે.",
  commitmentTitle: "બિન-ભેદભાવ માટેની અમારી મૂળભૂત પ્રતિબદ્ધતા",
  commitmentP1: "શ્રી અંબિકા નિકેતન ટ્રસ્ટ (નોંધણી નં. A/2013/Surat) જાહેર કરે છે કે તેની તમામ ચેરિટેબલ, સામાજિક, શૈક્ષણિક અને તબીબી સેવાઓ સમાન તક અને માનવ કલ્યાણના સિદ્ધાંતો પર આધારિત છે.",
  commitmentP2: "ટ્રસ્ટ બિન-ભેદભાવ નીતિનું ચુસ્તપણે પાલન કરે છે. કોઈપણ લાભાર્થી, દર્દી, વડીલ, વિદ્યાર્થી કે અરજદારને ધર્મ, જ્ઞાતિ, જાતિ, લિંગ કે આર્થિક સ્થિતિના આધારે કોઈપણ સેવા, સારવાર કે પ્રવેશથી વંચિત રાખવામાં આવતા નથી.",
  complianceNote: "આ નીતિ ભારતીય બંધારણ અને Google for Nonprofits ના માપદંડો સાથે સંપૂર્ણપણે સુસંગત છે.",
  institutionsTitle: "અમારી ચેરિટેબલ સંસ્થાઓમાં અમલીકરણ",
  oldAgeHomeTitle: "1. આનંદધામ વૃદ્ધાશ્રમ",
  oldAgeHomeDesc: "ધર્મ કે જ્ઞાતિના ભેદભાવ વિના તમામ વડીલોને સુરક્ષિત આશ્રય, ભોજન, તબીબી સંભાળ અને આદરપૂર્વક જીવન પ્રદાન કરે છે.",
  eyeHospitalTitle: "2. કે.પી. સંઘવી આઈ ઈન્સ્ટીટ્યુટ (આંખની હોસ્પિટલ)",
  eyeHospitalDesc: "તમામ વર્ગના દર્દીઓ માટે ગુણવત્તાયુક્ત નેત્ર તપાસ અને મોતિયાના ઓપરેશનની સગવડ પૂરી પાડે છે.",
  physioTitle: "3. શ્રી અંબિકા નિકેતન ફિઝિયોથેરાપી સેન્ટર",
  physioDesc: "દરેક દર્દી માટે આધુનિક ફિઝિયોથેરાપી અને રિહેબિલિટેશન સારવાર ઉપલબ્ધ કરાવે છે.",
  schoolTitle: "4. શ્રી અંબિકા નિકેતન માધ્યમિક અને ઉચ્ચતર માધ્યમિક શાળા",
  schoolDesc: "સમાજના દરેક વર્ગના બાળકો માટે ગુણવત્તાસભર અને મૂલ્યનિષ્ઠ શિક્ષણ પૂરું પાડે છે.",
  nursingTitle: "5. સ્કૂલ ઓફ નર્સિંગ",
  nursingDesc: "તમામ પૃષ્ઠભૂમિના યુવાનોને નર્સિંગ અને આરોગ્ય ક્ષેત્રે તાલીમ આપી પગભર બનાવે છે.",
  gaushalaTitle: "6. ગૌશાળા અને પશુ કલ્યાણ",
  gaushalaDesc: "ગાયો અને પશુઓના સંરક્ષણ, સારવાર અને પોષણ માટે સમર્પિત સેવા.",
  annakshetraTitle: "7. નિત્ય અન્નક્ષેત્ર અને વિનામૂલ્યે ભોજન સેવા",
  annakshetraDesc: "રોજેરોજ આવતા તમામ જરૂરિયાતમંદ લોકો અને યાત્રાળુઓને કોઈપણ ભેદભાવ વિના પૌષ્ટિક ભોજન પૂરું પાડવામાં આવે છે.",
  contactSectionTitle: "ટ્રસ્ટ વહીવટ અને સંપર્ક",
  contactSectionDesc: "આ નીતિ અથવા ટ્રસ્ટ કામગીરી અંગેના કોઈપણ પ્રશ્ન માટે સંપર્ક કરો:",
  legalName: "શ્રી અંબિકા નિકેતન ટ્રસ્ટ",
  regNo: "નોંધણી નં: A/2013/Surat",
  panNo: "પાન: AAATS1234F",
  email: "ઇમેઇલ: Ambikaniketantrust@gmail.com",
  address: "સરનામું: પાર્લે પોઈન્ટ, અઠવાલાઈન્સ, ડુમસ રોડ, સુરત-395007, ગુજરાત, ભારત."
};

fs.writeFileSync(enPath, JSON.stringify(en, null, 2));
fs.writeFileSync(hiPath, JSON.stringify(hi, null, 2));
fs.writeFileSync(guPath, JSON.stringify(gu, null, 2));

console.log("Updated translation files successfully!");
