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
  aboutUsPage: {
    bm_p1: "Pujya Bharti Maiya was a deeply revered saint and the divine founder of Shri Ambika Niketan Trust, Surat. Guided by her unwavering devotion to Maa Ambika, she received a divine vision in 1969 and laid the foundation of the Ambika Niketan Temple on the serene banks of the River Tapi.",
    bm_p2: "Her entire life was a reflection of selfless service — Nishkaam Seva. She believed that true devotion to God is expressed through compassion for fellow human beings. Under her sacred guidance, the Trust grew from a small temple into a large spiritual and social welfare institution touching millions of lives.",
    bm_p3: "Even today, the spirit of Pujya Bharti Maiya lives on in every prayer offered, every meal served, and every life touched through the charitable activities of Shri Ambika Niketan Trust. Her blessings continue to guide the institution and all its devotees."
  },
  imageCarousel: {
    title: "TEMPLE GALLERY"
  },
  notFound: {
    badge: "404",
    title: "Jai Ambe!",
    subtitle: "Page Not Found",
    desc: "The page you are looking for might have been moved, removed, or had its name changed.",
    backBtn: "Back to Home"
  },
  langModal: {
    title: "Select Language",
    subtitle: "Choose your preferred language to continue",
    continueBtn: "Continue"
  }
};

const newHi = {
  aboutUsPage: {
    bm_p1: "पूज्य भारती मैया एक अत्यंत श्रद्धेय संत और श्री अंबिका निकेतन ट्रस्ट, सूरत की दिव्य संस्थापक थीं। माँ अंबिका के प्रति अपनी अटूट भक्ति से प्रेरित होकर, उन्हें 1969 में एक दिव्य दृष्टि प्राप्त हुई और उन्होंने तापी नदी के शांत तट पर अंबिका निकेतन मंदिर की नींव रखी।",
    bm_p2: "उनका पूरा जीवन निस्वार्थ सेवा—निष्काम सेवा—का प्रतिबिंब था। उनका मानना था कि भगवान के प्रति सच्ची भक्ति साथी मनुष्यों के प्रति करुणा के माध्यम से व्यक्त की जाती है। उनके पवित्र मार्गदर्शन में, यह ट्रस्ट एक छोटे मंदिर से बढ़कर एक बड़े आध्यात्मिक और सामाजिक कल्याण संस्थान में बदल गया, जिसने लाखों लोगों के जीवन को छुआ।",
    bm_p3: "आज भी, पूज्य भारती मैया की भावना श्री अंबिका निकेतन ट्रस्ट की धर्मार्थ गतिविधियों के माध्यम से प्रस्तुत की जाने वाली हर प्रार्थना, परोसे जाने वाले हर भोजन और स्पर्श किए जाने वाले हर जीवन में जीवित है। उनका आशीर्वाद संस्था और उसके सभी भक्तों का मार्गदर्शन करता रहता है।"
  },
  imageCarousel: {
    title: "मंदिर गैलरी"
  },
  notFound: {
    badge: "404",
    title: "जय अम्बे!",
    subtitle: "पृष्ठ नहीं मिला",
    desc: "हो सकता है कि आप जिस पृष्ठ को खोज रहे हैं उसे स्थानांतरित कर दिया गया हो, हटा दिया गया हो या उसका नाम बदल दिया गया हो।",
    backBtn: "होम पर वापस जाएँ"
  },
  langModal: {
    title: "भाषा चुनें",
    subtitle: "जारी रखने के लिए अपनी पसंदीदा भाषा चुनें",
    continueBtn: "जारी रखें"
  }
};

const newGu = {
  aboutUsPage: {
    bm_p1: "પૂજ્ય ભારતી મૈયા એક અત્યંત આદરણીય સંત અને શ્રી અંબિકા નિકેતન ટ્રસ્ટ, સુરતના દિવ્ય સ્થાપક હતા. માં અંબિકા પ્રત્યેની તેમની અતૂટ ભક્તિથી પ્રેરિત થઈને, તેઓને 1969 માં એક દિવ્ય દર્શન પ્રાપ્ત થયું અને તાપી નદીના શાંત કિનારે અંબિકા નિકેતન મંદિરનો પાયો નાખ્યો.",
    bm_p2: "તેમનું સમગ્ર જીવન નિઃસ્વાર્થ સેવા — નિષ્કામ સેવાનું પ્રતિબિંબ હતું. તેઓ માનતા હતા કે ભગવાન પ્રત્યેની સાચી ભક્તિ સાથી માણસો પ્રત્યેની કરુણા દ્વારા વ્યક્ત થાય છે. તેમના પવિત્ર માર્ગદર્શન હેઠળ, આ ટ્રસ્ટ એક નાના મંદિરમાંથી એક મોટી આધ્યાત્મિક અને સામાજિક કલ્યાણ સંસ્થામાં વિકસ્યું જેણે લાખો લોકોના જીવનને સ્પર્શ કર્યો.",
    bm_p3: "આજે પણ, પૂજ્ય ભારતી મૈયાની ભાવના શ્રી અંબિકા નિકેતન ટ્રસ્ટની સખાવતી પ્રવૃત્તિઓ દ્વારા પ્રસ્તુત કરવામાં આવતી દરેક પ્રાર્થના, પીરસવામાં આવતા દરેક ભોજન અને સ્પર્શ કરવામાં આવતા દરેક જીવનમાં જીવંત છે. તેમના આશીર્વાદ સંસ્થા અને તેના તમામ ભક્તોને માર્ગદર્શન આપતા રહે છે."
  },
  imageCarousel: {
    title: "મંદિર ગેલેરી"
  },
  notFound: {
    badge: "404",
    title: "જય અંબે!",
    subtitle: "પૃષ્ઠ મળ્યું નથી",
    desc: "તમે શોધી રહ્યાં છો તે પૃષ્ઠ કદાચ ખસેડવામાં આવ્યું છે, દૂર કરવામાં આવ્યું છે અથવા તેનું નામ બદલવામાં આવ્યું છે.",
    backBtn: "હોમ પર પાછા ફરો"
  },
  langModal: {
    title: "ભાષા પસંદ કરો",
    subtitle: "આગળ વધવા માટે તમારી પસંદગીની ભાષા પસંદ કરો",
    continueBtn: "ચાલુ રાખો"
  }
};

Object.assign(enData, newEn); Object.assign(hiData, newHi); Object.assign(guData, newGu);
fs.writeFileSync(enPath, JSON.stringify(enData, null, 2)); fs.writeFileSync(hiPath, JSON.stringify(hiData, null, 2)); fs.writeFileSync(guPath, JSON.stringify(guData, null, 2));
console.log("Extra translations applied!");
