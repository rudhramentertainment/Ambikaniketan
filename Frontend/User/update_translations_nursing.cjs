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
  schoolSection: {
    title: "School",
    desc: "Pujya Ma always believed that for the true development of society, it is essential to nurture both religion and culture while seeking the blessings of Goddess Saraswati, the goddess of knowledge. With this vision, she laid the foundation of a school dedicated to providing education to underprivileged children. The institution is not just a school but a temple of learning, where every child is given an equal opportunity to grow and excel. It has been developed as a modern school, equipped with all the necessary facilities, so that children from needy backgrounds can receive the same standard of education that large and reputed schools provide. Along with academics, the school also focuses on discipline, values, and overall personality development. Through this initiative, Pujya Ma fulfilled her belief that Vidyadaan is the greatest donation. We invite you to join hands in this noble service of spreading knowledge and empowering the future.",
    exploreBtn: "Explore Now"
  },
  nursingSection: {
    title: "Nursing College",
    desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
    exploreBtn: "Explore Now"
  },
  aboutNursing: {
    title: "About Nursing College",
    p1: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Quis ipsum suspendisse ultrices gravida. Risus commodo viverra maecenas accumsan lacus vel facilisis. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Quis ipsum suspendisse ultrices gravida. Risus commodo viverra maecenas accumsan lacus vel facilisis.",
    p2: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Quis ipsum suspendisse ultrices gravida. Risus commodo viverra maecenas accumsan lacus vel facilisis. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    p3: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Quis ipsum suspendisse ultrices gravida. Risus commodo viverra maecenas accumsan lacus vel facilisis."
  },
  nursingStats: {
    stat1: "We have 150+ Nursing Students",
    stat2: "Modern Lab & Classroom Facility",
    stat3: "Skilled Faculty and Practical Training",
    exp1: "Library & Books",
    exp2: "Hostel Facility",
    exp3: "Lab Equipment Maintenance",
    exp4: "Scholarships & Fee Support",
    req1Name: "Books & Study Material",
    req1Amt: "₹50,000/month",
    req2Name: "Hostel Food & Utilities",
    req2Amt: "₹80,000/month",
    req3Name: "Lab Equipment",
    req3Amt: "As Required",
    req4Name: "Scholarship Support",
    req4Amt: "Open",
    expTitle: "Additional Facilities & Requirements"
  },
  nursingDonation: {
    purpose1: "Sponsor a Student",
    purpose2: "Provide Study Material",
    purpose3: "Support Hostel Facility",
    purpose4: "Lab Equipment Support",
    term2: "2. Donations are used to support education, infrastructure, and student welfare."
  }
};

const newHi = {
  schoolSection: {
    title: "विद्यालय",
    desc: "पूज्य माँ का हमेशा यह मानना था कि समाज के सच्चे विकास के लिए धर्म और संस्कृति दोनों को संवारते हुए विद्या की देवी माँ सरस्वती का आशीर्वाद प्राप्त करना आवश्यक है। इसी दृष्टि के साथ, उन्होंने वंचित बच्चों को शिक्षा प्रदान करने के लिए समर्पित एक स्कूल की नींव रखी। यह संस्था केवल एक स्कूल नहीं है बल्कि विद्या का मंदिर है, जहां हर बच्चे को बढ़ने और उत्कृष्टता प्राप्त करने का समान अवसर दिया जाता है। इसे एक आधुनिक स्कूल के रूप में विकसित किया गया है, जो सभी आवश्यक सुविधाओं से सुसज्जित है, ताकि जरूरतमंद पृष्ठभूमि के बच्चे भी शिक्षा का वही स्तर प्राप्त कर सकें जो बड़े और प्रतिष्ठित स्कूल प्रदान करते हैं। शिक्षा के साथ-साथ, स्कूल अनुशासन, मूल्यों और समग्र व्यक्तित्व विकास पर भी ध्यान केंद्रित करता है। इस पहल के माध्यम से, पूज्य माँ ने अपना यह विश्वास पूरा किया कि विद्यादान सबसे बड़ा दान है। हम आपको ज्ञान फैलाने और भविष्य को सशक्त बनाने की इस नेक सेवा में हाथ मिलाने के लिए आमंत्रित करते हैं।",
    exploreBtn: "अभी खोजें"
  },
  nursingSection: {
    title: "नर्सिंग कॉलेज",
    desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
    exploreBtn: "अभी खोजें"
  },
  aboutNursing: {
    title: "नर्सिंग कॉलेज के बारे में",
    p1: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Quis ipsum suspendisse ultrices gravida. Risus commodo viverra maecenas accumsan lacus vel facilisis. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Quis ipsum suspendisse ultrices gravida. Risus commodo viverra maecenas accumsan lacus vel facilisis.",
    p2: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Quis ipsum suspendisse ultrices gravida. Risus commodo viverra maecenas accumsan lacus vel facilisis. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    p3: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Quis ipsum suspendisse ultrices gravida. Risus commodo viverra maecenas accumsan lacus vel facilisis."
  },
  nursingStats: {
    stat1: "हमारे पास 150+ नर्सिंग छात्र हैं",
    stat2: "आधुनिक प्रयोगशाला और कक्षा सुविधा",
    stat3: "कुशल संकाय और व्यावहारिक प्रशिक्षण",
    exp1: "पुस्तकालय और किताबें",
    exp2: "छात्रावास की सुविधा",
    exp3: "प्रयोगशाला उपकरण रखरखाव",
    exp4: "छात्रवृत्ति और शुल्क सहायता",
    req1Name: "पुस्तकें और अध्ययन सामग्री",
    req1Amt: "₹50,000/माह",
    req2Name: "छात्रावास भोजन और उपयोगिताएँ",
    req2Amt: "₹80,000/माह",
    req3Name: "प्रयोगशाला उपकरण",
    req3Amt: "आवश्यकतानुसार",
    req4Name: "छात्रवृत्ति सहायता",
    req4Amt: "खुला",
    expTitle: "अतिरिक्त सुविधाएँ और आवश्यकताएँ"
  },
  nursingDonation: {
    purpose1: "एक छात्र को प्रायोजित करें",
    purpose2: "अध्ययन सामग्री प्रदान करें",
    purpose3: "छात्रावास सुविधा का समर्थन करें",
    purpose4: "प्रयोगशाला उपकरण समर्थन",
    term2: "2. दान का उपयोग शिक्षा, बुनियादी ढांचे और छात्र कल्याण के समर्थन के लिए किया जाता है।"
  }
};

const newGu = {
  schoolSection: {
    title: "શાળા",
    desc: "પૂજ્ય મા હંમેશા માનતા હતા કે સમાજના સાચા વિકાસ માટે જ્ઞાનની દેવી મા સરસ્વતીના આશીર્વાદ મેળવીને ધર્મ અને સંસ્કૃતિ બંનેનું સંવર્ધન કરવું આવશ્યક છે. આ વિઝન સાથે, તેણીએ વંચિત બાળકોને શિક્ષણ પ્રદાન કરવા માટે સમર્પિત શાળાનો પાયો નાખ્યો. સંસ્થા માત્ર એક શાળા નથી પરંતુ વિદ્યાનું મંદિર છે, જ્યાં દરેક બાળકને વિકાસ કરવાની અને શ્રેષ્ઠ બનવાની સમાન તક આપવામાં આવે છે. તેને એક આધુનિક શાળા તરીકે વિકસાવવામાં આવી છે, જેમાં તમામ જરૂરી સુવિધાઓ છે, જેથી જરૂરિયાતમંદ પૃષ્ઠભૂમિના બાળકોને પણ મોટા અને પ્રતિષ્ઠિત શાળાઓ જેવું શિક્ષણ મળી શકે. શૈક્ષણિક બાબતો સાથે, શાળા શિસ્ત, મૂલ્યો અને વ્યક્તિત્વના સમગ્ર વિકાસ પર પણ ધ્યાન કેન્દ્રિત કરે છે. આ પહેલ દ્વારા પૂજ્ય માએ તેમની માન્યતા પૂરી કરી કે વિદ્યાદાન સૌથી મોટું દાન છે. ભવિષ્યને સશક્ત બનાવવાની આ ઉમદા સેવામાં અમે તમને જોડાવા માટે આમંત્રણ આપીએ છીએ.",
    exploreBtn: "હવે અન્વેષણ કરો"
  },
  nursingSection: {
    title: "નર્સિંગ કૉલેજ",
    desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
    exploreBtn: "હવે અન્વેષણ કરો"
  },
  aboutNursing: {
    title: "નર્સિંગ કૉલેજ વિશે",
    p1: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Quis ipsum suspendisse ultrices gravida. Risus commodo viverra maecenas accumsan lacus vel facilisis. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Quis ipsum suspendisse ultrices gravida. Risus commodo viverra maecenas accumsan lacus vel facilisis.",
    p2: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Quis ipsum suspendisse ultrices gravida. Risus commodo viverra maecenas accumsan lacus vel facilisis. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    p3: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Quis ipsum suspendisse ultrices gravida. Risus commodo viverra maecenas accumsan lacus vel facilisis."
  },
  nursingStats: {
    stat1: "અમારી પાસે 150+ નર્સિંગના વિદ્યાર્થીઓ છે",
    stat2: "આધુનિક લેબ અને ક્લાસરૂમની સુવિધા",
    stat3: "કુશળ ફેકલ્ટી અને પ્રેક્ટિકલ તાલીમ",
    exp1: "પુસ્તકાલય અને પુસ્તકો",
    exp2: "હોસ્ટેલની સુવિધા",
    exp3: "લેબ સાધનોની જાળવણી",
    exp4: "શિષ્યવૃત્તિ અને ફી સપોર્ટ",
    req1Name: "પુસ્તકો અને અભ્યાસ સામગ્રી",
    req1Amt: "₹50,000/મહિનો",
    req2Name: "હોસ્ટેલ ફૂડ અને યુટિલિટીઝ",
    req2Amt: "₹80,000/મહિનો",
    req3Name: "લેબોરેટરી ઇક્વિપમેન્ટ",
    req3Amt: "જરૂરિયાત મુજબ",
    req4Name: "સ્કોલરશીપ સપોર્ટ",
    req4Amt: "ખુલ્લું",
    expTitle: "વધારાની સુવિધાઓ અને આવશ્યકતાઓ"
  },
  nursingDonation: {
    purpose1: "વિદ્યાર્થીને સ્પોન્સર કરો",
    purpose2: "અભ્યાસ સામગ્રી પ્રદાન કરો",
    purpose3: "હોસ્ટેલ સુવિધાને સમર્થન આપો",
    purpose4: "લેબ સાધનો સપોર્ટ",
    term2: "2. દાનનો ઉપયોગ શિક્ષણ, માળખાગત સુવિધાઓ અને વિદ્યાર્થીઓના કલ્યાણને ટેકો આપવા માટે થાય છે."
  }
};

Object.assign(enData, newEn); Object.assign(hiData, newHi); Object.assign(guData, newGu);
fs.writeFileSync(enPath, JSON.stringify(enData, null, 2)); fs.writeFileSync(hiPath, JSON.stringify(hiData, null, 2)); fs.writeFileSync(guPath, JSON.stringify(guData, null, 2));
console.log("Nursing and SchoolSection texts applied");
