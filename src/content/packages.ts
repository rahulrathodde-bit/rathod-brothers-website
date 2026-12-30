import { cityMore, cityNights, cityPhotos } from './cities.ts';
import type { SeedEntry, T } from './types.ts';

/**
 * Sample holiday plans for every place in the travel section. They carry no prices, because the owner fills those in.
 * Day plans are built from the places to see, so each plan stays consistent in the three languages.
 */
const t = (...x: T): T => x;
const photos: Record<string, string[]> = {
  ...cityPhotos,
  kashmir: ['kashmir', 'gulmargmeadow', 'gondola', 'gulmarghorses', 'skilift'], bali: ['bali', 'riceterrace', 'penida', 'ulundanu', 'poolresort'],
  kerala: ['kerala', 'munnarstream', 'munnar', 'teahills'], goa: ['goabeach', 'goa', 'goahuts', 'goaloungers'], jaipur: ['jaipur', 'hawamahal', 'amber'],
  shimla: ['manalipeaks', 'shimla', 'manaliriver'], ladakh: ['pangong', 'ladakhroad', 'ladakhlake', 'sangam'], bangkok: ['bangkok', 'longtail', 'phuket', 'pileh'],
  singapore: ['singapore', 'baysunset', 'supertrees'], dubai: ['dubai', 'camels', 'burjalarab', 'dunes'], vietnam: ['vietnam', 'hoian', 'hoianboats'],
  istanbul: ['istanbul', 'balloonfield', 'balloons'], maldives: ['maldives', 'seaplane', 'sandbar', 'noonu'], 'sri-lanka': ['srilanka', 'ninearches', 'sigiriyarock'],
  switzerland: ['alps', 'swissvillage', 'swisslake', 'swisschalets'], andaman: ['andaman', 'andamanpalms', 'andamanboat'], agra: ['agra', 'tajgold', 'tajmist'],
  udaipur: ['udaipur', 'picholaboat', 'citypalace'], varanasi: ['varanasi', 'gangaboats', 'aarti'], hampi: ['hampi', 'elephantstables', 'hampiruins'],
  vijayapura: ['golgumbaz', 'ibrahimrauza', 'gumbaztower'], sikkim: ['sikkim', 'sikkimbuddha', 'sikkimlake'], 'north-east': ['northeast', 'meghafalls', 'hangingbridge'],
  chopta: ['chopta', 'choptasun', 'choptapath'], mahabaleshwar: ['mahabaleshwar', 'sahyadri', 'sahyadrilake'], chhattisgarh: ['chhattisgarh', 'chitrakoteboat'],
  mauritius: ['mauritius', 'mauritiuspalms', 'mauritiuswaterfall'], cambodia: ['cambodia', 'angkorpath', 'angkorwater'], bhutan: ['bhutan', 'bhutanroof', 'bhutanbridge'],
  'hong-kong': ['hongkong', 'hkharbour', 'hkneon'], brunei: ['brunei', 'bruneiboat', 'bruneiforest'], kenya: ['kenya', 'maraballoon', 'maralions'],
  brazil: ['brazil', 'rioaerial', 'rioredeemer'], china: ['china', 'forbiddencity', 'templeofheaven'], london: ['london', 'londonriver', 'bigben'],
  'new-york': ['newyork', 'brooklyn', 'centralpark'], paris: ['paris', 'eiffelday', 'pontalexandre'], tokyo: ['tokyo', 'shibuya', 'tokyotower'],
  kyoto: ['kyoto', 'yasaka', 'kimonos'], rome: ['rome', 'stpeters', 'romearch'], sydney: ['sydney', 'sydneyopera', 'sydneyharbour'],
  'kuala-lumpur': ['kualalumpur', 'klnight', 'batucaves'], santorini: ['santorini', 'santoriniblue', 'oiasunset'],
};

/** Places to see beyond the three on each destination. */
const more: Record<string, T[]> = {
  ...cityMore,
  kashmir: [t('Shikara ride', 'शिकारा सवारी', 'ಶಿಕಾರಾ ವಿಹಾರ'), t('Mughal Gardens', 'मुग़ल बाग़', 'ಮೊಘಲ್ ಉದ್ಯಾನ'), t('Sonamarg', 'सोनमर्ग', 'ಸೋನಾಮಾರ್ಗ್'), t('Betaab Valley', 'बेताब घाटी', 'ಬೇತಾಬ್ ಕಣಿವೆ')],
  bali: [t('Tegallalang rice terraces', 'तेगलालांग के धान के खेत', 'ತೆಗಲಾಲಾಂಗ್ ಭತ್ತದ ಗದ್ದೆಗಳು'), t('Ulun Danu temple', 'उलुन दानु मंदिर', 'ಉಲುನ್ ದಾನು ದೇವಾಲಯ'), t('Seminyak', 'सेमिन्याक', 'ಸೆಮಿನ್ಯಾಕ್'), t('Tanah Lot', 'तनाह लोट', 'ತನಾಹ್ ಲಾಟ್')],
  kerala: [t('Thekkady', 'थेक्कडी', 'ತೇಕ್ಕಡಿ'), t('Kochi', 'कोच्चि', 'ಕೊಚ್ಚಿ')],
  goa: [t('Palolem Beach', 'पालोलेम बीच', 'ಪಾಲೊಲೆಮ್ ಕಡಲತೀರ'), t('Fort Aguada', 'अगुआड़ा क़िला', 'ಅಗ್ವಾಡಾ ಕೋಟೆ')],
  jaipur: [t('Nahargarh Fort', 'नाहरगढ़ क़िला', 'ನಹರ್‌ಗಢ್ ಕೋಟೆ'), t('Jantar Mantar', 'जंतर मंतर', 'ಜಂತರ್ ಮಂತರ್')],
  shimla: [t('Solang Valley', 'सोलंग घाटी', 'ಸೋಲಂಗ್ ಕಣಿವೆ'), t('Kufri', 'कुफ़री', 'ಕುಫ್ರಿ')],
  ladakh: [t('Khardung La', 'खारदुंग ला', 'ಖಾರ್ದುಂಗ್ ಲಾ'), t('Sangam', 'संगम', 'ಸಂಗಮ')],
  bangkok: [t('Phi Phi Islands', 'फ़ी फ़ी द्वीप', 'ಫಿ ಫಿ ದ್ವೀಪಗಳು'), t('Floating market', 'तैरता बाज़ार', 'ತೇಲುವ ಮಾರುಕಟ್ಟೆ')],
  singapore: [t('Universal Studios', 'यूनिवर्सल स्टूडियोज़', 'ಯೂನಿವರ್ಸಲ್ ಸ್ಟುಡಿಯೋಸ್'), t('Singapore Zoo', 'सिंगापुर चिड़ियाघर', 'ಸಿಂಗಾಪುರ ಮೃಗಾಲಯ')],
  dubai: [t('Palm Jumeirah', 'पाम जुमेराह', 'ಪಾಮ್ ಜುಮೇರಾ'), t('Abu Dhabi', 'अबू धाबी', 'ಅಬುಧಾಬಿ')],
  vietnam: [t('Hoi An', 'होई आन', 'ಹೋಯಿ ಆನ್'), t('Ba Na Hills', 'बा ना हिल्स', 'ಬಾ ನಾ ಹಿಲ್ಸ್')],
  istanbul: [t('Pamukkale', 'पामुक्कले', 'ಪಾಮುಕ್ಕಲೆ'), t('Grand Bazaar', 'ग्रैंड बाज़ार', 'ಗ್ರ್ಯಾಂಡ್ ಬಜಾರ್')],
  maldives: [t('Sandbank picnic', 'रेत के टापू पर पिकनिक', 'ಮರಳು ದ್ವೀಪದಲ್ಲಿ ಪಿಕ್‌ನಿಕ್'), t('Snorkelling', 'स्नॉर्कलिंग', 'ಸ್ನಾರ್ಕ್ಲಿಂಗ್')],
  'sri-lanka': [t('Ella', 'एला', 'ಎಲಾ'), t('Yala National Park', 'याला राष्ट्रीय उद्यान', 'ಯಾಲ ರಾಷ್ಟ್ರೀಯ ಉದ್ಯಾನ')],
  switzerland: [t('Jungfraujoch', 'युंगफ़्राउयोख़', 'ಯುಂಗ್‌ಫ್ರಾವ್ಯೋಖ್'), t('Lucerne', 'लूसर्न', 'ಲೂಸರ್ನ್')],
  andaman: [t('Radhanagar Beach', 'राधानगर बीच', 'ರಾಧಾನಗರ ಕಡಲತೀರ'), t('Ross Island', 'रॉस द्वीप', 'ರಾಸ್ ದ್ವೀಪ')],
};

const themes = {
  classic: { name: t('Classic {p}', 'क्लासिक {p}', 'ಕ್ಲಾಸಿಕ್ {p}'), line: t('The best known sights at an easy pace', 'प्रसिद्ध जगहें, आराम की रफ़्तार से', 'ಪ್ರಸಿದ್ಧ ಸ್ಥಳಗಳು, ನಿಧಾನದ ಗತಿಯಲ್ಲಿ'), stay: 'hotel', features: 'stay breakfast transfers sightseeing', extra: 0 },
  honeymoon: { name: t('{p} honeymoon', '{p} हनीमून', '{p} ಮಧುಚಂದ್ರ'), line: t('Private time, good views and slow mornings', 'साथ का समय, सुंदर नज़ारे और फ़ुर्सत की सुबह', 'ಖಾಸಗಿ ಸಮಯ, ಸುಂದರ ನೋಟ, ಬಿಡುವಿನ ಬೆಳಗು'), stay: 'resort', features: 'stay breakfast transfers sightseeing dinner', extra: 1 },
  family: { name: t('{p} with family', 'परिवार के साथ {p}', 'ಕುಟುಂಬದೊಂದಿಗೆ {p}'), line: t('Short drives and time for the children', 'कम सफ़र और बच्चों के लिए समय', 'ಕಡಿಮೆ ಪ್ರಯಾಣ, ಮಕ್ಕಳಿಗೆ ಸಮಯ'), stay: 'hotel', features: 'stay breakfast transfers sightseeing activity', extra: 0 },
  adventure: { name: t('{p} adventure', '{p} रोमांच यात्रा', '{p} ಸಾಹಸ ಪ್ರವಾಸ'), line: t('Outdoor days for people who like to move', 'बाहर घूमने के शौक़ीनों के लिए', 'ಹೊರಾಂಗಣ ಚಟುವಟಿಕೆ ಇಷ್ಟಪಡುವವರಿಗೆ'), stay: 'camp', features: 'stay breakfast transfers activity', extra: 1 },
  luxury: { name: t('Luxury {p}', '{p} लग्ज़री यात्रा', '{p} ಐಷಾರಾಮಿ ಪ್ರವಾಸ'), line: t('Better rooms, private cars and more free time', 'बेहतर कमरे, निजी कार और ज़्यादा ख़ाली समय', 'ಉತ್ತಮ ಕೊಠಡಿ, ಖಾಸಗಿ ಕಾರು, ಹೆಚ್ಚು ಬಿಡುವು'), stay: 'resort', features: 'stay breakfast dinner transfers sightseeing', extra: 1 },
  wildlife: { name: t('{p} wildlife', '{p} वन्यजीव यात्रा', '{p} ವನ್ಯಜೀವಿ ಪ್ರವಾಸ'), line: t('Early starts, forests and open country', 'जल्दी सुबह, जंगल और खुले मैदान', 'ಮುಂಜಾನೆ ಸಫಾರಿ, ಕಾಡು ಮತ್ತು ಬಯಲು'), stay: 'camp', features: 'stay breakfast transfers activity', extra: 0 },
  beach: { name: t('{p} beach days', '{p} में समुद्र तट के दिन', '{p} ಕಡಲತೀರ ದಿನಗಳು'), line: t('Sea, sand and very little planning', 'समुद्र, रेत और बेफ़िक्र दिन', 'ಕಡಲು, ಮರಳು ಮತ್ತು ನೆಮ್ಮದಿ'), stay: 'resort', features: 'stay breakfast transfers activity', extra: 0 },
  short: { name: t('{p} short break', '{p}: छोटी यात्रा', '{p}: ಕಿರು ಪ್ರವಾಸ'), line: t('The main sights in a few days', 'कुछ दिनों में मुख्य जगहें', 'ಕೆಲವೇ ದಿನಗಳಲ್ಲಿ ಮುಖ್ಯ ಸ್ಥಳಗಳು'), stay: 'hotel', features: 'stay breakfast transfers sightseeing', extra: 0 },
};
type Theme = keyof typeof themes;

const arrive = t('Arrive, transfer to your stay and rest', 'पहुँचना, ठहरने की जगह तक ट्रांसफ़र और आराम', 'ಆಗಮನ, ವಾಸ್ತವ್ಯದ ಸ್ಥಳಕ್ಕೆ ಪ್ರಯಾಣ ಮತ್ತು ವಿಶ್ರಾಂತಿ');
const leave = t('Breakfast, then transfer for the journey home', 'नाश्ता, फिर वापसी के लिए ट्रांसफ़र', 'ಉಪಾಹಾರ, ನಂತರ ಊರಿಗೆ ಮರಳಲು ನಿಲ್ದಾಣಕ್ಕೆ ಪ್ರಯಾಣ');
const free = t('A free day to rest, shop or explore', 'आराम, ख़रीदारी या घूमने का ख़ाली दिन', 'ವಿಶ್ರಾಂತಿ, ಖರೀದಿ ಅಥವಾ ಸುತ್ತಾಟಕ್ಕೆ ಬಿಡುವಿನ ದಿನ');
const special: Partial<Record<Theme, T>> = {
  honeymoon: t('A slow day for two, with a quiet dinner', 'आप दोनों का दिन और शांत रात्रिभोज', 'ಇಬ್ಬರಿಗಾಗಿ ಬಿಡುವಿನ ದಿನ ಮತ್ತು ಶಾಂತ ಭೋಜನ'),
  family: t('A day planned around the children', 'बच्चों की पसंद का दिन', 'ಮಕ್ಕಳ ಇಷ್ಟದ ದಿನ'),
  adventure: t('Outdoor activities chosen with you', 'आपकी पसंद की आउटडोर गतिविधियाँ', 'ನೀವು ಆರಿಸಿದ ಹೊರಾಂಗಣ ಚಟುವಟಿಕೆ'),
  luxury: t('A day at leisure at your resort or hotel', 'रिसॉर्ट या होटल में आराम का दिन', 'ರೆಸಾರ್ಟ್ ಅಥವಾ ಹೋಟೆಲ್‌ನಲ್ಲಿ ವಿರಾಮದ ದಿನ'),
  beach: t('A whole day by the sea', 'पूरा दिन समुद्र के किनारे', 'ಇಡೀ ದಿನ ಕಡಲ ಬದಿಯಲ್ಲಿ'),
  wildlife: t('Morning and evening in nature', 'सुबह और शाम प्रकृति के बीच', 'ಬೆಳಿಗ್ಗೆ ಮತ್ತು ಸಂಜೆ ಪ್ರಕೃತಿಯ ನಡುವೆ'),
};
function days(nights: number, sights: T[], theme?: Theme): T[] {
  const gift = theme && special[theme];
  const middle = sights.slice(0, nights - 1 - (gift ? 1 : 0));
  if (gift) middle.splice(Math.ceil(middle.length / 2), 0, gift);
  while (middle.length < nights - 1) middle.push(free);
  return [arrive, ...middle, leave];
}

/** Plans made for one place only. */
type Extra = { slug: string; name: T; line: T; nights: number; kinds: string; stay: string; features: string; image: string; see: T[] };
const x = (slug: string, nights: number, kinds: string, stay: string, image: string, name: T, line: T, see: T[], features = 'stay breakfast transfers sightseeing'): Extra => ({ slug, name, line, nights, kinds, stay, features, image, see });
const extras: Record<string, Extra[]> = {
  kashmir: [
    x('tulip', 4, 'family culture', 'houseboat', 'gulmargmeadow', t('Kashmir in tulip season', 'ट्यूलिप के मौसम में कश्मीर', 'ಟ್ಯುಲಿಪ್ ಋತುವಿನ ಕಾಶ್ಮೀರ'), t('Spring flowers, usually from late March to April', 'बसंत के फूल, आमतौर पर मार्च अंत से अप्रैल', 'ವಸಂತದ ಹೂವು, ಸಾಮಾನ್ಯವಾಗಿ ಮಾರ್ಚ್ ಕೊನೆಯಿಂದ ಏಪ್ರಿಲ್'), [t('Tulip Garden, Srinagar', 'ट्यूलिप गार्डन, श्रीनगर', 'ಟ್ಯುಲಿಪ್ ಉದ್ಯಾನ, ಶ್ರೀನಗರ'), t('Shikara ride on Dal Lake', 'डल झील पर शिकारा', 'ದಾಲ್ ಸರೋವರದಲ್ಲಿ ಶಿಕಾರಾ'), t('Gulmarg', 'गुलमर्ग', 'ಗುಲ್ಮಾರ್ಗ್')]),
    x('ski', 3, 'adventure', 'resort', 'skilift', t('Gulmarg snow and ski', 'गुलमर्ग में बर्फ़ और स्कीइंग', 'ಗುಲ್ಮಾರ್ಗ್‌ನಲ್ಲಿ ಹಿಮ ಮತ್ತು ಸ್ಕೀಯಿಂಗ್'), t('Winter days on the slopes', 'सर्दियों में बर्फ़ की ढलानें', 'ಚಳಿಗಾಲದ ಹಿಮದ ಇಳಿಜಾರು'), [t('Gondola ride', 'गोंडोला सवारी', 'ಗೊಂಡೋಲ ಸವಾರಿ'), t('Skiing or snow play', 'स्कीइंग या बर्फ़ में खेल', 'ಸ್ಕೀಯಿಂಗ್ ಅಥವಾ ಹಿಮದಾಟ')], 'stay breakfast transfers activity'),
    x('trek', 3, 'adventure', 'camp', 'gulmarghorses', t('Sonamarg and Thajiwas walk', 'सोनमर्ग और थाजीवास पैदल यात्रा', 'ಸೋನಾಮಾರ್ಗ್ ಮತ್ತು ಥಾಜಿವಾಸ್ ನಡಿಗೆ'), t('A walk towards the glacier', 'हिमनद की ओर पैदल', 'ಹಿಮನದಿಯ ಕಡೆಗೆ ನಡಿಗೆ'), [t('Thajiwas Glacier walk', 'थाजीवास हिमनद की सैर', 'ಥಾಜಿವಾಸ್ ಹಿಮನದಿ ನಡಿಗೆ'), t('Sonamarg meadows', 'सोनमर्ग के मैदान', 'ಸೋನಾಮಾರ್ಗ್ ಹುಲ್ಲುಗಾವಲು')], 'stay breakfast transfers activity'),
    x('yatra', 6, 'culture', 'camp', 'gondola', t('Amarnath Yatra with Srinagar', 'अमरनाथ यात्रा और श्रीनगर', 'ಅಮರನಾಥ ಯಾತ್ರೆ ಮತ್ತು ಶ್ರೀನಗರ'), t('In the yatra season, with official registration and a health certificate', 'यात्रा के मौसम में, सरकारी पंजीकरण और स्वास्थ्य प्रमाणपत्र के साथ', 'ಯಾತ್ರೆಯ ಋತುವಿನಲ್ಲಿ, ಅಧಿಕೃತ ನೋಂದಣಿ ಮತ್ತು ಆರೋಗ್ಯ ಪ್ರಮಾಣಪತ್ರದೊಂದಿಗೆ'), [t('Pahalgam', 'पहलगाम', 'ಪಹಲ್ಗಾಮ್'), t('Sheshnag', 'शेषनाग', 'ಶೇಷನಾಗ್'), t('Panchtarni', 'पंचतरणी', 'ಪಂಚತರಣಿ'), t('Amarnath cave', 'अमरनाथ गुफा', 'ಅಮರನಾಥ ಗುಹೆ'), t('Srinagar', 'श्रीनगर', 'ಶ್ರೀನಗರ')], 'stay meals transfers'),
    x('hidden', 3, 'family adventure', 'hotel', 'gulmargmeadow', t('Doodhpathri and Yusmarg', 'दूधपथरी और यूसमर्ग', 'ದೂಧ್‌ಪಥ್ರಿ ಮತ್ತು ಯೂಸ್‌ಮಾರ್ಗ್'), t('Quiet meadows away from the crowd', 'भीड़ से दूर शांत मैदान', 'ಜನಸಂದಣಿಯಿಂದ ದೂರದ ಶಾಂತ ಬಯಲು'), [t('Doodhpathri', 'दूधपथरी', 'ದೂಧ್‌ಪಥ್ರಿ'), t('Yusmarg', 'यूसमर्ग', 'ಯೂಸ್‌ಮಾರ್ಗ್')]),
    x('photo', 5, 'culture adventure', 'houseboat', 'kashmir', t('Kashmir for photographers', 'फ़ोटोग्राफ़रों के लिए कश्मीर', 'ಛಾಯಾಗ್ರಾಹಕರಿಗೆ ಕಾಶ್ಮೀರ'), t('Early light on the lake and in the valleys', 'झील और घाटियों में सुबह की रोशनी', 'ಸರೋವರ ಮತ್ತು ಕಣಿವೆಯ ಮುಂಜಾನೆ ಬೆಳಕು'), [t('Sunrise on Dal Lake', 'डल झील पर सूर्योदय', 'ದಾಲ್ ಸರೋವರದ ಸೂರ್ಯೋದಯ'), t('Floating market', 'तैरता बाज़ार', 'ತೇಲುವ ಮಾರುಕಟ್ಟೆ'), t('Old Srinagar', 'पुराना श्रीनगर', 'ಹಳೆ ಶ್ರೀನಗರ'), t('Pahalgam', 'पहलगाम', 'ಪಹಲ್ಗಾಮ್')]),
    x('overland', 7, 'adventure', 'hotel', 'ladakhroad', t('Srinagar to Leh by road', 'श्रीनगर से लेह सड़क मार्ग से', 'ಶ್ರೀನಗರದಿಂದ ಲೇಹ್‌ಗೆ ರಸ್ತೆ ಪ್ರಯಾಣ'), t('A summer road trip over high passes', 'गर्मियों में ऊँचे दर्रों से सड़क यात्रा', 'ಬೇಸಿಗೆಯಲ್ಲಿ ಎತ್ತರದ ಪರ್ವತ ಮಾರ್ಗಗಳಲ್ಲಿ ರಸ್ತೆ ಪ್ರಯಾಣ'), [t('Sonamarg', 'सोनमर्ग', 'ಸೋನಾಮಾರ್ಗ್'), t('Kargil', 'कारगिल', 'ಕಾರ್ಗಿಲ್'), t('Lamayuru', 'लामायुरु', 'ಲಾಮಾಯುರು'), t('Leh', 'लेह', 'ಲೇಹ್'), t('Pangong Lake', 'पैंगोंग झील', 'ಪ್ಯಾಂಗಾಂಗ್ ಸರೋವರ')]),
  ],
  bali: [
    x('budget', 4, 'beach family', 'hotel', 'ulundanu', t('Bali on a budget', 'कम बजट में बाली', 'ಕಡಿಮೆ ಬಜೆಟ್‌ನಲ್ಲಿ ಬಾಲಿ'), t('Simple stays and shared trips', 'सादा ठहराव और साझा यात्राएँ', 'ಸರಳ ವಾಸ್ತವ್ಯ ಮತ್ತು ಹಂಚಿಕೆಯ ಪ್ರವಾಸ'), [t('Ubud', 'उबुद', 'ಉಬುದ್'), t('Tanah Lot', 'तनाह लोट', 'ತನಾಹ್ ಲಾಟ್'), t('Kuta Beach', 'कूटा बीच', 'ಕೂಟಾ ಕಡಲತೀರ')]),
    x('solo', 5, 'culture beach', 'hotel', 'riceterrace', t('Bali on your own', 'बाली की अकेले यात्रा', 'ಒಬ್ಬರೇ ಬಾಲಿಗೆ'), t('For one traveller, with help on call', 'अकेले यात्री के लिए, फ़ोन पर सहायता के साथ', 'ಒಬ್ಬ ಪ್ರಯಾಣಿಕರಿಗೆ, ಫೋನ್ ನೆರವಿನೊಂದಿಗೆ'), [t('Ubud', 'उबुद', 'ಉಬುದ್'), t('Rice terraces', 'धान के खेत', 'ಭತ್ತದ ಗದ್ದೆಗಳು'), t('Canggu', 'चांगु', 'ಚಾಂಗು')]),
    x('gili', 6, 'beach honeymoon', 'resort', 'penida', t('Bali and the Gili Islands', 'बाली और गिली द्वीप', 'ಬಾಲಿ ಮತ್ತು ಗಿಲಿ ದ್ವೀಪಗಳು'), t('Island time after Ubud', 'उबुद के बाद द्वीपों पर समय', 'ಉಬುದ್ ನಂತರ ದ್ವೀಪದಲ್ಲಿ ಸಮಯ'), [t('Ubud', 'उबुद', 'ಉಬುದ್'), t('Boat to Gili Trawangan', 'गिली त्रावांगन के लिए नाव', 'ಗಿಲಿ ತ್ರಾವಾಂಗನ್‌ಗೆ ದೋಣಿ'), t('Snorkelling', 'स्नॉर्कलिंग', 'ಸ್ನಾರ್ಕ್ಲಿಂಗ್')], 'stay breakfast transfers boat activity'),
    x('penida', 4, 'beach adventure', 'resort', 'penida', t('Nusa Penida getaway', 'नुसा पेनिडा यात्रा', 'ನುಸಾ ಪೆನಿಡಾ ಪ್ರವಾಸ'), t('Cliffs, clear water and boat rides', 'चट्टानें, साफ़ पानी और नाव', 'ಬಂಡೆ, ತಿಳಿ ನೀರು ಮತ್ತು ದೋಣಿ'), [t('Kelingking Beach', 'केलिंगकिंग बीच', 'ಕೆಲಿಂಗ್‌ಕಿಂಗ್ ಕಡಲತೀರ'), t('Crystal Bay', 'क्रिस्टल बे', 'ಕ್ರಿಸ್ಟಲ್ ಬೇ')], 'stay breakfast transfers boat sightseeing'),
    x('batur', 5, 'adventure', 'hotel', 'balidawn', t('Mount Batur sunrise and Ubud', 'माउंट बातूर सूर्योदय और उबुद', 'ಮೌಂಟ್ ಬಾಟೂರ್ ಸೂರ್ಯೋದಯ ಮತ್ತು ಉಬುದ್'), t('A night climb and a hot spring', 'रात की चढ़ाई और गर्म पानी का सोता', 'ರಾತ್ರಿ ಚಾರಣ ಮತ್ತು ಬಿಸಿನೀರಿನ ಬುಗ್ಗೆ'), [t('Ubud', 'उबुद', 'ಉಬುದ್'), t('Mount Batur sunrise walk', 'माउंट बातूर सूर्योदय चढ़ाई', 'ಮೌಂಟ್ ಬಾಟೂರ್ ಸೂರ್ಯೋದಯ ಚಾರಣ'), t('Hot springs', 'गर्म पानी के सोते', 'ಬಿಸಿನೀರಿನ ಬುಗ್ಗೆಗಳು')], 'stay breakfast transfers activity'),
    x('surf', 5, 'beach adventure', 'hotel', 'bali', t('Learn to surf in Bali', 'बाली में सर्फ़िंग सीखें', 'ಬಾಲಿಯಲ್ಲಿ ಸರ್ಫಿಂಗ್ ಕಲಿಯಿರಿ'), t('Lessons in the morning, beach in the evening', 'सुबह सीखना, शाम को समुद्र तट', 'ಬೆಳಿಗ್ಗೆ ಪಾಠ, ಸಂಜೆ ಕಡಲತೀರ'), [t('First surf lesson', 'सर्फ़िंग का पहला पाठ', 'ಸರ್ಫಿಂಗ್ ಮೊದಲ ಪಾಠ'), t('Second surf lesson', 'सर्फ़िंग का दूसरा पाठ', 'ಸರ್ಫಿಂಗ್ ಎರಡನೇ ಪಾಠ'), t('Uluwatu Temple', 'उलुवातु मंदिर', 'ಉಲುವಾಟು ದೇವಾಲಯ')], 'stay breakfast transfers activity'),
    x('yoga', 6, 'culture luxury', 'villa', 'riceterrace', t('Yoga and rest in Ubud', 'उबुद में योग और आराम', 'ಉಬುದ್‌ನಲ್ಲಿ ಯೋಗ ಮತ್ತು ವಿಶ್ರಾಂತಿ'), t('Daily yoga among the rice fields', 'धान के खेतों के बीच रोज़ योग', 'ಭತ್ತದ ಗದ್ದೆಗಳ ನಡುವೆ ದಿನವೂ ಯೋಗ'), [t('Morning yoga', 'सुबह का योग', 'ಬೆಳಗಿನ ಯೋಗ'), t('Balinese massage', 'बाली मालिश', 'ಬಾಲಿ ಮಸಾಜ್'), t('Temple visit', 'मंदिर दर्शन', 'ದೇವಾಲಯ ಭೇಟಿ')], 'stay breakfast transfers activity'),
  ],
  kerala: [x('houseboat', 5, 'honeymoon family', 'houseboat', 'kerala', t('Tea hills and a houseboat', 'चाय की पहाड़ियाँ और हाउसबोट', 'ಚಹಾ ಬೆಟ್ಟ ಮತ್ತು ಹೌಸ್‌ಬೋಟ್'), t('Munnar first, then a night on the water', 'पहले मुन्नार, फिर पानी पर एक रात', 'ಮೊದಲು ಮುನ್ನಾರ್, ನಂತರ ನೀರಿನ ಮೇಲೆ ಒಂದು ರಾತ್ರಿ'), [t('Munnar', 'मुन्नार', 'ಮುನ್ನಾರ್'), t('Tea gardens', 'चाय के बाग़', 'ಚಹಾ ತೋಟಗಳು'), t('Night on an Alappuzha houseboat', 'अलप्पुझा हाउसबोट पर रात', 'ಆಲಪ್ಪುಳ ಹೌಸ್‌ಬೋಟ್‌ನಲ್ಲಿ ರಾತ್ರಿ')], 'stay meals transfers boat')],
  ladakh: [x('bike', 6, 'adventure', 'camp', 'ladakhroad', t('Ladakh by motorcycle', 'मोटरसाइकिल से लद्दाख', 'ಬೈಕ್‌ನಲ್ಲಿ ಲಡಾಖ್'), t('For riders who have the licence and the time', 'जिन सवारों के पास लाइसेंस और समय है, उनके लिए', 'ಪರವಾನಗಿ ಮತ್ತು ಸಮಯವಿರುವ ಸವಾರರಿಗೆ'), [t('Rest day in Leh for the altitude', 'ऊँचाई के अनुकूल होने के लिए लेह में आराम', 'ಎತ್ತರಕ್ಕೆ ಹೊಂದಿಕೊಳ್ಳಲು ಲೇಹ್‌ನಲ್ಲಿ ವಿಶ್ರಾಂತಿ'), t('Khardung La and Nubra Valley', 'खारदुंग ला और नुब्रा घाटी', 'ಖಾರ್ದುಂಗ್ ಲಾ ಮತ್ತು ನುಬ್ರಾ ಕಣಿವೆ'), t('Hunder dunes', 'हुंडर के रेत के टीले', 'ಹುಂಡರ್ ಮರಳು ದಿಬ್ಬ'), t('Pangong Lake', 'पैंगोंग झील', 'ಪ್ಯಾಂಗಾಂಗ್ ಸರೋವರ')], 'stay breakfast activity')],
  istanbul: [x('balloon', 7, 'adventure honeymoon culture', 'hotel', 'balloons', t('Istanbul and Cappadocia', 'इस्तांबुल और कप्पाडोकिया', 'ಇಸ್ತಾಂಬುಲ್ ಮತ್ತು ಕಪ್ಪಡೋಕಿಯಾ'), t('Balloons fly only when the weather allows', 'गुब्बारे मौसम ठीक होने पर ही उड़ते हैं', 'ಹವಾಮಾನ ಅನುಮತಿಸಿದರೆ ಮಾತ್ರ ಬಲೂನು ಹಾರಾಟ'), [t('Hagia Sophia', 'हागिया सोफ़िया', 'ಹಾಗಿಯಾ ಸೋಫಿಯಾ'), t('Bosphorus', 'बोस्फोरस', 'ಬಾಸ್ಫರಸ್'), t('Flight to Cappadocia', 'कप्पाडोकिया की उड़ान', 'ಕಪ್ಪಡೋಕಿಯಾಗೆ ವಿಮಾನ'), t('Balloon ride', 'गुब्बारे की सवारी', 'ಬಲೂನು ಸವಾರಿ'), t('Göreme', 'गोरेमे', 'ಗೊರೆಮೆ')], 'stay breakfast transfers sightseeing activity')],
  bangkok: [x('islands', 6, 'beach honeymoon', 'resort', 'longtail', t('Phuket and the islands', 'फुकेत और द्वीप', 'ಫುಕೆಟ್ ಮತ್ತು ದ್ವೀಪಗಳು'), t('Boat days in clear water', 'साफ़ पानी में नाव के दिन', 'ತಿಳಿ ನೀರಿನಲ್ಲಿ ದೋಣಿ ದಿನಗಳು'), [t('Patong Beach', 'पाटोंग बीच', 'ಪಟಾಂಗ್ ಕಡಲತೀರ'), t('Phi Phi Islands', 'फ़ी फ़ी द्वीप', 'ಫಿ ಫಿ ದ್ವೀಪಗಳು'), t('Phang Nga Bay', 'फांग न्गा खाड़ी', 'ಫಾಂಗ್ ನ್ಗಾ ಕೊಲ್ಲಿ')], 'stay breakfast transfers boat')],
};

const nightsFor: Record<string, number> = { ...cityNights, 'new-york': 7, sydney: 7, brazil: 8, kenya: 6, switzerland: 6, london: 6, china: 7, ladakh: 6, 'north-east': 6, sikkim: 5, agra: 2, varanasi: 3, hampi: 2, vijayapura: 2, mahabaleshwar: 2, brunei: 4, singapore: 5, 'hong-kong': 4, dubai: 5, chopta: 3 };

/** Up to five plans for each place, then the plans made only for it. */
export function buildPackages(places: SeedEntry[]): SeedEntry[] {
  return places.filter((p) => p.shared?.region).flatMap((p) => {
    const { region, kinds: words } = p.shared as Record<string, string>;
    const kinds = words.split(' ');
    const name = p.name as T, sights = [...(p.see as T[]), ...(more[p.slug] ?? [])], base = nightsFor[p.slug] ?? (region === 'india' ? 4 : 5);
    const pool = photos[p.slug];
    if (!pool) throw new Error(`No photos listed for ${p.slug}`);
    const wanted = (['honeymoon', 'family', 'adventure', 'luxury', 'wildlife', 'beach'] as Theme[]).filter((k) => kinds.includes(k)).slice(0, 3);
    const plans = (['classic', ...wanted, ...(base > 2 ? ['short'] : [])] as Theme[]).map((key, i): SeedEntry => {
      const th = themes[key];
      const nights = key === 'short' ? base - (base > 4 ? 2 : 1) : base + th.extra;
      const own = sights.slice(0, nights - 1 - (special[key] ? 1 : 0));
      return {
        slug: `${p.slug}-${key}`, image: pool[i % pool.length],
        shared: { place: p.slug, nights: String(nights), kinds: key === 'classic' ? words : key === 'short' ? 'culture' : key, stay: key === 'classic' && kinds.includes('beach') && p.slug === 'maldives' ? 'resort' : th.stay, features: th.features },
        name: th.name.map((n, l) => n.replace('{p}', name[l])) as T, summary: th.line, highlights: own, days: days(nights, own, key),
      };
    });
    const only = (extras[p.slug] ?? []).map((e): SeedEntry => ({
      slug: `${p.slug}-${e.slug}`, image: e.image, shared: { place: p.slug, nights: String(e.nights), kinds: e.kinds, stay: e.stay, features: e.features },
      name: e.name, summary: e.line, highlights: e.see, days: days(e.nights, e.see),
    }));
    return [...plans, ...only];
  });
}

const s = (slug: string, place: string, region: 'india' | 'world', style: string, board: string, image: string, name: T, summary: T, points: T[]): SeedEntry => ({ slug, image, shared: { place, region, style, board }, name, summary, points });
const pool = t('Pool', 'पूल', 'ಈಜುಕೊಳ'), spa = t('Spa', 'स्पा', 'ಸ್ಪಾ'), view = t('View', 'नज़ारा', 'ನೋಟ'), sea = t('Near the sea', 'समुद्र के पास', 'ಕಡಲ ಬಳಿ'), food = t('Restaurant', 'रेस्तराँ', 'ರೆಸ್ಟೋರೆಂಟ್'), quiet = t('Quiet area', 'शांत जगह', 'ಶಾಂತ ಸ್ಥಳ');
/** Kinds of stay by place. They name no hotel, because hotel choices and rates come with the quote. */
export const stays: SeedEntry[] = [
  s('maldives-villa', 'maldives', 'world', 'beach', 'all', 'noonu', t('Water villas', 'वॉटर विला', 'ನೀರಿನ ಮೇಲಿನ ವಿಲ್ಲಾಗಳು'), t('A room above the lagoon', 'लैगून के ऊपर कमरा', 'ಲಗೂನ್ ಮೇಲಿನ ಕೊಠಡಿ'), [sea, spa, food]),
  s('dubai-beach', 'dubai', 'world', 'city', 'breakfast', 'burjalarab', t('City and beach hotels', 'शहर और समुद्र तट के होटल', 'ನಗರ ಮತ್ತು ಕಡಲತೀರ ಹೋಟೆಲ್'), t('Close to shops, towers and sand', 'दुकानों, इमारतों और तट के पास', 'ಅಂಗಡಿ, ಗೋಪುರ ಮತ್ತು ಮರಳಿನ ಹತ್ತಿರ'), [pool, spa, food]),
  s('singapore-city', 'singapore', 'world', 'city', 'breakfast', 'singapore', t('Marina and city hotels', 'मरीना और शहर के होटल', 'ಮರೀನಾ ಮತ್ತು ನಗರ ಹೋಟೆಲ್'), t('Within reach of the main sights', 'मुख्य जगहों के क़रीब', 'ಮುಖ್ಯ ಸ್ಥಳಗಳ ಹತ್ತಿರ'), [pool, view, food]),
  s('udaipur-palace', 'udaipur', 'india', 'heritage', 'breakfast', 'citypalace', t('Palace and lake hotels', 'महल और झील के होटल', 'ಅರಮನೆ ಮತ್ತು ಸರೋವರ ಹೋಟೆಲ್'), t('Old buildings beside the water', 'पानी के किनारे पुरानी इमारतें', 'ನೀರಿನ ಬದಿಯ ಹಳೆಯ ಕಟ್ಟಡಗಳು'), [view, food, quiet]),
  s('goa-beach', 'goa', 'india', 'beach', 'breakfast', 'goahuts', t('Beach resorts and huts', 'बीच रिसॉर्ट और हट', 'ಕಡಲತೀರ ರೆಸಾರ್ಟ್ ಮತ್ತು ಗುಡಿಸಲು'), t('From simple huts to full resorts', 'सादे हट से पूरे रिसॉर्ट तक', 'ಸರಳ ಗುಡಿಸಲಿನಿಂದ ಪೂರ್ಣ ರೆಸಾರ್ಟ್‌ವರೆಗೆ'), [sea, pool, food]),
  s('bali-villa', 'bali', 'world', 'resort', 'breakfast', 'poolresort', t('Pool villas and resorts', 'पूल विला और रिसॉर्ट', 'ಪೂಲ್ ವಿಲ್ಲಾ ಮತ್ತು ರೆಸಾರ್ಟ್'), t('Rice fields or sea, as you like', 'धान के खेत या समुद्र, जैसा आप चाहें', 'ಗದ್ದೆ ಅಥವಾ ಕಡಲು, ನಿಮ್ಮ ಇಷ್ಟ'), [pool, spa, quiet]),
  s('kerala-boat', 'kerala', 'india', 'houseboat', 'all', 'kerala', t('Houseboats', 'हाउसबोट', 'ಹೌಸ್‌ಬೋಟ್‌ಗಳು'), t('A night on the backwaters', 'बैकवॉटर पर एक रात', 'ಹಿನ್ನೀರಿನ ಮೇಲೆ ಒಂದು ರಾತ್ರಿ'), [view, food, quiet]),
  s('mahabaleshwar-hill', 'mahabaleshwar', 'india', 'resort', 'breakfast', 'hillresort', t('Hill resorts', 'पहाड़ी रिसॉर्ट', 'ಗಿರಿ ರೆಸಾರ್ಟ್‌ಗಳು'), t('Cool air for a weekend', 'सप्ताहांत के लिए ठंडी हवा', 'ವಾರಾಂತ್ಯಕ್ಕೆ ತಂಪು ಗಾಳಿ'), [view, pool, food]),
  s('kashmir-boat', 'kashmir', 'india', 'houseboat', 'breakfast', 'kashmir', t('Dal Lake houseboats', 'डल झील के हाउसबोट', 'ದಾಲ್ ಸರೋವರದ ಹೌಸ್‌ಬೋಟ್'), t('Carved wood and still water', 'नक़्क़ाशीदार लकड़ी और शांत पानी', 'ಕೆತ್ತನೆಯ ಮರ ಮತ್ತು ಶಾಂತ ನೀರು'), [view, food, quiet]),
  s('kenya-camp', 'kenya', 'world', 'camp', 'all', 'kenya', t('Safari camps', 'सफ़ारी कैंप', 'ಸಫಾರಿ ಶಿಬಿರಗಳು'), t('Tents close to the animals', 'जानवरों के क़रीब तंबू', 'ಪ್ರಾಣಿಗಳ ಹತ್ತಿರದ ಡೇರೆಗಳು'), [view, food, quiet]),
  s('switzerland-chalet', 'switzerland', 'world', 'resort', 'breakfast', 'swisschalets', t('Alpine hotels and chalets', 'आल्प्स के होटल और शैले', 'ಆಲ್ಪ್ಸ್ ಹೋಟೆಲ್ ಮತ್ತು ಶ್ಯಾಲೆ'), t('Villages reached by train', 'ट्रेन से पहुँचने वाले गाँव', 'ರೈಲಿನಲ್ಲಿ ತಲುಪುವ ಹಳ್ಳಿಗಳು'), [view, food, quiet]),
  s('dubai-desert', 'dubai', 'world', 'camp', 'all', 'courtyard', t('Desert stays', 'रेगिस्तान में ठहराव', 'ಮರುಭೂಮಿ ವಾಸ್ತವ್ಯ'), t('Courtyards, dunes and dark skies', 'आँगन, रेत के टीले और तारों भरा आसमान', 'ಅಂಗಳ, ಮರಳು ದಿಬ್ಬ ಮತ್ತು ನಕ್ಷತ್ರದ ಆಕಾಶ'), [pool, view, quiet]),
];
