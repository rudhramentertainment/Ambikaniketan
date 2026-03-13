const fs = require('fs');
const path = require('path');

const localesPath = path.join(__dirname, 'src', 'locales');
const enPath = path.join(localesPath, 'en', 'translation.json');
const hiPath = path.join(localesPath, 'hi', 'translation.json');
const guPath = path.join(localesPath, 'gu', 'translation.json');

const enData = JSON.parse(fs.readFileSync(enPath, 'utf8'));
const hiData = JSON.parse(fs.readFileSync(hiPath, 'utf8'));
const guData = JSON.parse(fs.readFileSync(guPath, 'utf8'));

const newEn = { cowStatsFeed: { stat1: "We have 140+ Cows", stat2: "We Spend 8,00,000/Month On Maintenance", stat3: "60,000/Month Medical Expenses", feedTitle: "What We Feed Our Cows <br /> and How Much It Costs", feed1: "Silage 8/kg", feed2: "Green Grass 7.5/kg", feed3: "Dry Grass 11/kg", feed4: "Concentrate 40/kg", reqTitle: "Monthly Requirement", reqItem1: "Silage", reqItem2: "Green Grass", reqItem3: "Dry Grass", reqItem4: "Concentrate" } };
const newHi = { cowStatsFeed: { stat1: "हमारे पास 140+ गाएँ हैं", stat2: "हम रखरखाव पर 8,00,000/माह खर्च करते हैं", stat3: "60,000/माह चिकित्सा व्यय", feedTitle: "हम अपनी गायों को क्या खिलाते हैं <br /> और इसमें कितना खर्च आता है", feed1: "सिलेज 8/किलो", feed2: "हरी घास 7.5/किलो", feed3: "सूखी घास 11/किलो", feed4: "सांद्र चारा 40/किलो", reqTitle: "मासिक आवश्यकता", reqItem1: "सिलेज", reqItem2: "हरी घास", reqItem3: "सूखी घास", reqItem4: "सांद्र चारा" } };
const newGu = { cowStatsFeed: { stat1: "અમારી પાસે ૧૪૦+ ગાયો છે", stat2: "અમે જાળવણી પાછળ મહિને ૮,૦૦,૦૦૦ ખર્ચીએ છીએ", stat3: "૬૦,૦૦૦/મહિને તબીબી ખર્ચ", feedTitle: "અમે અમારી ગાયોને શું ખવડાવીએ છીએ <br /> અને તેનો ખર્ચ કેટલો છે", feed1: "સિલાજ ૮/કિગ્રા", feed2: "લીલું ઘાસ ૭.૫/કિગ્રા", feed3: "સૂકું ઘાસ ૧૧/કિગ્રા", feed4: "કોન્સન્ટ્રેટ ૪૦/કિગ્રા", reqTitle: "માસિક જરૂરિયાત", reqItem1: "સિલાજ", reqItem2: "લીલું ઘાસ", reqItem3: "સૂકું ઘાસ", reqItem4: "કોન્સન્ટ્રેટ" } };

Object.assign(enData, newEn); Object.assign(hiData, newHi); Object.assign(guData, newGu);
fs.writeFileSync(enPath, JSON.stringify(enData, null, 2)); fs.writeFileSync(hiPath, JSON.stringify(hiData, null, 2)); fs.writeFileSync(guPath, JSON.stringify(guData, null, 2));
