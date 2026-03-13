const fs = require('fs');
const path = require('path');

const localesPath = path.join(__dirname, 'src', 'locales');
const enPath = path.join(localesPath, 'en', 'translation.json');
const hiPath = path.join(localesPath, 'hi', 'translation.json');
const guPath = path.join(localesPath, 'gu', 'translation.json');

const enData = JSON.parse(fs.readFileSync(enPath, 'utf8'));
const hiData = JSON.parse(fs.readFileSync(hiPath, 'utf8'));
const guData = JSON.parse(fs.readFileSync(guPath, 'utf8'));

if (!enData.aboutPage) enData.aboutPage = {};
if (!hiData.aboutPage) hiData.aboutPage = {};
if (!guData.aboutPage) guData.aboutPage = {};

enData.aboutPage.pujyaTitle = "Pujya Bharti Maiya";
hiData.aboutPage.pujyaTitle = "पूज्य भारती मैया";
guData.aboutPage.pujyaTitle = "પૂજ્ય ભારતી મૈયા";

fs.writeFileSync(enPath, JSON.stringify(enData, null, 2));
fs.writeFileSync(hiPath, JSON.stringify(hiData, null, 2));
fs.writeFileSync(guPath, JSON.stringify(guData, null, 2));
console.log("Aligned pujyaTitle to aboutPage object!");
