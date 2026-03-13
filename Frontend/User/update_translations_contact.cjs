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
  contactPage: {
    title: "Get In Touch",
    desc: "We'd love to hear from you! Send us a message and we'll respond as soon as possible.",
    nameLabel: "Name",
    namePlaceholder: "Enter your name",
    emailLabel: "Email",
    emailPlaceholder: "Enter your email",
    subjectLabel: "Subject",
    subjectPlaceholder: "Enter subject",
    messageLabel: "Message",
    messagePlaceholder: "Enter your message",
    submitBtn: "Submit",
    templeLocation: "Temple Location",
    trustName: "Shri Ambika Niketan Trust",
    address: "Parle Point, Athwalines, \n Dumas Road, Surat-395007, Gujarat, India.",
    phoneLabel: "Phone:",
    emailLabelContact: "Email:"
  },
  liveDonationBtn: "LIVE DONATE"
};

const newHi = {
  contactPage: {
    title: "संपर्क में रहें",
    desc: "हम आपसे सुनना पसंद करेंगे! हमें एक संदेश भेजें और हम जल्द से जल्द जवाब देंगे।",
    nameLabel: "नाम",
    namePlaceholder: "अपना नाम दर्ज करें",
    emailLabel: "ईमेल",
    emailPlaceholder: "अपना ईमेल दर्ज करें",
    subjectLabel: "विषय",
    subjectPlaceholder: "विषय दर्ज करें",
    messageLabel: "संदेश",
    messagePlaceholder: "अपना संदेश दर्ज करें",
    submitBtn: "जमा करें",
    templeLocation: "मंदिर का स्थान",
    trustName: "श्री अंबिका निकेतन ट्रस्ट",
    address: "पार्ले पॉइंट, अठवालाइन्स, \n डुमास रोड, सूरत-395007, गुजरात, भारत।",
    phoneLabel: "फ़ोन:",
    emailLabelContact: "ईमेल:"
  },
  liveDonationBtn: "सीधा दान करें"
};

const newGu = {
  contactPage: {
    title: "સંપર્કમાં રહો",
    desc: "અમે તમારી પાસેથી સાંભળવાનું પસંદ કરીશું! અમને એક સંદેશ મોકલો અને અમે શક્ય તેટલી વહેલી તકે જવાબ આપીશું.",
    nameLabel: "નામ",
    namePlaceholder: "તમારું નામ દાખલ કરો",
    emailLabel: "ઇમેઇલ",
    emailPlaceholder: "તમારું ઇમેઇલ દાખલ કરો",
    subjectLabel: "વિષય",
    subjectPlaceholder: "વિષય દાખલ કરો",
    messageLabel: "સંદેશ",
    messagePlaceholder: "તમારો સંદેશ દાખલ કરો",
    submitBtn: "સબમિટ કરો",
    templeLocation: "મંદિરનું સ્થાન",
    trustName: "શ્રી અંબિકા નિકેતન ટ્રસ્ટ",
    address: "પાર્લે પોઇન્ટ, અઠવાલાઇન્સ, \n ડુમસ રોડ, સુરત-395007, ગુજરાત, ભારત.",
    phoneLabel: "ફોન:",
    emailLabelContact: "ઇમેઇલ:"
  },
  liveDonationBtn: "લાઇવ દાન"
};

Object.assign(enData, newEn); Object.assign(hiData, newHi); Object.assign(guData, newGu);
fs.writeFileSync(enPath, JSON.stringify(enData, null, 2)); fs.writeFileSync(hiPath, JSON.stringify(hiData, null, 2)); fs.writeFileSync(guPath, JSON.stringify(guData, null, 2));
console.log("Contact and Live texts applied");
