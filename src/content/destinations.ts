import { cityPlaces } from './cities.ts';
import { finderPlaces, withDetails } from './finder.ts';
import type { SeedEntry } from './types.ts';

/** Places shown on the home page: the city cards in the opening panel, more places abroad, places in India, and kinds of holiday. */
const place = (group: 'hero' | 'world' | 'india' | 'theme', slug: string, image: string, name: [string, string, string], summary: [string, string, string]): SeedEntry => ({ slug, image, shared: { group }, name, summary });

const places: SeedEntry[] = [
  place('hero', 'london', 'london', ['London', 'लंदन', 'ಲಂಡನ್'], ['United Kingdom', 'ब्रिटेन', 'ಬ್ರಿಟನ್']),
  place('hero', 'new-york', 'newyork', ['New York', 'न्यूयॉर्क', 'ನ್ಯೂಯಾರ್ಕ್'], ['United States', 'अमेरिका', 'ಅಮೆರಿಕ']),
  place('hero', 'dubai', 'dubai', ['Dubai', 'दुबई', 'ದುಬೈ'], ['UAE', 'यूएई', 'ಯುಎಇ']),
  place('hero', 'paris', 'paris', ['Paris', 'पेरिस', 'ಪ್ಯಾರಿಸ್'], ['France', 'फ़्रांस', 'ಫ್ರಾನ್ಸ್']),
  place('hero', 'singapore', 'singapore', ['Singapore', 'सिंगापुर', 'ಸಿಂಗಾಪುರ'], ['South-East Asia', 'दक्षिण-पूर्व एशिया', 'ಆಗ್ನೇಯ ಏಷ್ಯಾ']),
  place('hero', 'tokyo', 'tokyo', ['Tokyo', 'टोक्यो', 'ಟೋಕಿಯೋ'], ['Japan', 'जापान', 'ಜಪಾನ್']),
  place('hero', 'rome', 'rome', ['Rome', 'रोम', 'ರೋಮ್'], ['Italy', 'इटली', 'ಇಟಲಿ']),
  place('hero', 'sydney', 'sydney', ['Sydney', 'सिडनी', 'ಸಿಡ್ನಿ'], ['Australia', 'ऑस्ट्रेलिया', 'ಆಸ್ಟ್ರೇಲಿಯಾ']),
  place('hero', 'bangkok', 'bangkok', ['Bangkok', 'बैंकॉक', 'ಬ್ಯಾಂಕಾಕ್'], ['Thailand', 'थाईलैंड', 'ಥೈಲ್ಯಾಂಡ್']),
  place('hero', 'istanbul', 'istanbul', ['Istanbul', 'इस्तांबुल', 'ಇಸ್ತಾಂಬುಲ್'], ['Türkiye', 'तुर्किये', 'ತುರ್ಕಿಯೆ']),
  place('hero', 'bali', 'bali', ['Bali', 'बाली', 'ಬಾಲಿ'], ['Indonesia', 'इंडोनेशिया', 'ಇಂಡೋನೇಷ್ಯಾ']),
  place('hero', 'kuala-lumpur', 'kualalumpur', ['Kuala Lumpur', 'कुआलालंपुर', 'ಕ್ವಾಲಾಲಂಪುರ'], ['Malaysia', 'मलेशिया', 'ಮಲೇಷ್ಯಾ']),
  place('world', 'maldives', 'maldives', ['Maldives', 'मालदीव', 'ಮಾಲ್ಡೀವ್ಸ್'], ['Clear lagoons and island villas', 'साफ़ लैगून और द्वीप के विला', 'ತಿಳಿ ಲಗೂನ್ ಮತ್ತು ದ್ವೀಪದ ವಿಲ್ಲಾಗಳು']),
  place('world', 'switzerland', 'alps', ['Switzerland', 'स्विट्ज़रलैंड', 'ಸ್ವಿಟ್ಜರ್ಲೆಂಡ್'], ['Alpine valleys', 'आल्प्स की घाटियाँ', 'ಆಲ್ಪ್ಸ್ ಕಣಿವೆಗಳು']),
  place('world', 'santorini', 'santorini', ['Santorini', 'सेंटोरिनी', 'ಸ್ಯಾಂಟೊರಿನಿ'], ['Greece', 'ग्रीस', 'ಗ್ರೀಸ್']),
  place('world', 'kyoto', 'kyoto', ['Kyoto', 'क्योटो', 'ಕ್ಯೋಟೋ'], ['Japan', 'जापान', 'ಜಪಾನ್']),
  place('india', 'kerala', 'kerala', ['Kerala', 'केरल', 'ಕೇರಳ'], ['Houseboats and backwaters', 'हाउसबोट और बैकवॉटर', 'ಹೌಸ್‌ಬೋಟ್ ಮತ್ತು ಹಿನ್ನೀರು']),
  place('india', 'goa', 'goa', ['Goa', 'गोवा', 'ಗೋವಾ'], ['Beaches and palm trees', 'समुद्र तट और नारियल के पेड़', 'ಕಡಲತೀರ ಮತ್ತು ತೆಂಗಿನ ಮರಗಳು']),
  place('india', 'jaipur', 'jaipur', ['Jaipur', 'जयपुर', 'ಜೈಪುರ'], ['The pink city of Rajasthan', 'राजस्थान का गुलाबी शहर', 'ರಾಜಸ್ಥಾನದ ಗುಲಾಬಿ ನಗರ']),
  place('india', 'agra', 'agra', ['Agra', 'आगरा', 'ಆಗ್ರಾ'], ['Home of the Taj Mahal', 'ताजमहल का शहर', 'ತಾಜ್ ಮಹಲ್ ಇರುವ ನಗರ']),
  place('india', 'shimla', 'shimla', ['Himachal', 'हिमाचल', 'ಹಿಮಾಚಲ'], ['Hill towns and pine forests', 'पहाड़ी शहर और चीड़ के जंगल', 'ಗಿರಿಧಾಮಗಳು ಮತ್ತು ಪೈನ್ ಕಾಡುಗಳು']),
  place('india', 'udaipur', 'udaipur', ['Udaipur', 'उदयपुर', 'ಉದಯಪುರ'], ['Lakes and palaces', 'झीलें और महल', 'ಸರೋವರ ಮತ್ತು ಅರಮನೆಗಳು']),
  place('india', 'ladakh', 'pangong', ['Ladakh', 'लद्दाख', 'ಲಡಾಖ್'], ['High passes and blue lakes', 'ऊँचे दर्रे और नीली झीलें', 'ಎತ್ತರದ ಪರ್ವತ ಮಾರ್ಗಗಳು ಮತ್ತು ನೀಲಿ ಸರೋವರಗಳು']),
  place('india', 'varanasi', 'varanasi', ['Varanasi', 'वाराणसी', 'ವಾರಾಣಸಿ'], ['Ghats on the Ganga', 'गंगा के घाट', 'ಗಂಗೆಯ ಘಾಟ್\u200cಗಳು']),
  place('india', 'hampi', 'hampi', ['Hampi', 'हम्पी', 'ಹಂಪಿ'], ['Temples in stone, Karnataka', 'पत्थर के मंदिर, कर्नाटक', 'ಕಲ್ಲಿನ ದೇವಾಲಯಗಳು, ಕರ್ನಾಟಕ']),
  place('india', 'vijayapura', 'golgumbaz', ['Vijayapura', 'विजयपुरा', 'ವಿಜಯಪುರ'], ['Gol Gumbaz, close to our office', 'गोल गुम्बज़, हमारे कार्यालय के पास', 'ಗೋಲ ಗುಮ್ಮಟ, ನಮ್ಮ ಕಚೇರಿ ಇರುವ ನಗರ']),
  place('theme', 'honeymoon', 'island', ['Honeymoons', 'हनीमून', 'ಮಧುಚಂದ್ರ'], ['Time for the two of you', 'आप दोनों के लिए समय', 'ನಿಮ್ಮಿಬ್ಬರಿಗಾಗಿ ಸಮಯ']),
  place('theme', 'family-holiday', 'family', ['Family holidays', 'पारिवारिक छुट्टियाँ', 'ಕುಟುಂಬ ಪ್ರವಾಸ'], ['Easy days for every age', 'हर उम्र के लिए आरामदायक दिन', 'ಎಲ್ಲ ವಯಸ್ಸಿನವರಿಗೂ ಆರಾಮದ ದಿನಗಳು']),
  place('theme', 'beach', 'resort', ['Beach stays', 'समुद्र तट पर ठहराव', 'ಕಡಲತೀರ ವಾಸ'], ['Sun, sand and sea', 'धूप, रेत और समुद्र', 'ಬಿಸಿಲು, ಮರಳು ಮತ್ತು ಕಡಲು']),
  place('theme', 'hills', 'teahills', ['Hill stations', 'पहाड़ी स्थल', 'ಗಿರಿಧಾಮಗಳು'], ['Cool air and green slopes', 'ठंडी हवा और हरी ढलानें', 'ತಂಪು ಗಾಳಿ ಮತ್ತು ಹಸಿರು ಇಳಿಜಾರು']),
  place('theme', 'pilgrimage', 'ghats', ['Pilgrimages', 'तीर्थ यात्रा', 'ತೀರ್ಥಯಾತ್ರೆ'], ['Sacred cities and temples', 'पवित्र नगर और मंदिर', 'ಪುಣ್ಯಕ್ಷೇತ್ರ ಮತ್ತು ದೇವಾಲಯಗಳು']),
  place('theme', 'heritage', 'temple', ['Heritage tours', 'विरासत यात्राएँ', 'ಪರಂಪರೆಯ ಪ್ರವಾಸ'], ['Forts, palaces and old cities', 'क़िले, महल और पुराने शहर', 'ಕೋಟೆ, ಅರಮನೆ ಮತ್ತು ಹಳೆಯ ನಗರಗಳು']),
];

export const destinations = [...[...places, ...finderPlaces].map(withDetails), ...cityPlaces];

/** Questions at the foot of the home page. The answers describe how the enquiry service on this website works. */
export const faqs: SeedEntry[] = [
  { slug: 'how-to-book', name: ['How do I plan a trip with you?', 'आपके साथ यात्रा की योजना कैसे बनाऊँ?', 'ನಿಮ್ಮೊಂದಿಗೆ ಪ್ರವಾಸ ಯೋಜಿಸುವುದು ಹೇಗೆ?'], body: ['Send an enquiry with your places, dates and number of travellers. We reply with options and prices. Nothing is booked until you confirm.', 'अपनी जगह, तारीख़ और यात्रियों की संख्या के साथ पूछताछ भेजें। हम विकल्प और मूल्य भेजते हैं। आपकी पुष्टि के बिना कुछ बुक नहीं होता।', 'ಸ್ಥಳ, ದಿನಾಂಕ ಮತ್ತು ಪ್ರಯಾಣಿಕರ ಸಂಖ್ಯೆಯೊಂದಿಗೆ ವಿಚಾರಣೆ ಕಳುಹಿಸಿ. ನಾವು ಆಯ್ಕೆ ಮತ್ತು ದರ ತಿಳಿಸುತ್ತೇವೆ. ನೀವು ಖಚಿತಪಡಿಸುವವರೆಗೆ ಏನೂ ಬುಕ್ ಆಗುವುದಿಲ್ಲ.'] },
  { slug: 'pay-online', name: ['Can I pay on this website?', 'क्या इस वेबसाइट पर भुगतान किया जा सकता है?', 'ಈ ಜಾಲತಾಣದಲ್ಲಿ ಪಾವತಿಸಬಹುದೇ?'], body: ['No. This website never asks for card or bank details. We agree the price and the way to pay with you directly.', 'नहीं। यह वेबसाइट कभी कार्ड या बैंक विवरण नहीं माँगती। मूल्य और भुगतान का तरीक़ा हम सीधे आपके साथ तय करते हैं।', 'ಇಲ್ಲ. ಈ ಜಾಲತಾಣ ಎಂದಿಗೂ ಕಾರ್ಡ್ ಅಥವಾ ಬ್ಯಾಂಕ್ ವಿವರ ಕೇಳುವುದಿಲ್ಲ. ದರ ಮತ್ತು ಪಾವತಿ ವಿಧಾನವನ್ನು ನೇರವಾಗಿ ನಿಮ್ಮೊಂದಿಗೆ ನಿರ್ಧರಿಸುತ್ತೇವೆ.'] },
  { slug: 'visa-help', name: ['Do you help with visas and passports?', 'क्या आप वीज़ा और पासपोर्ट में मदद करते हैं?', 'ವೀಸಾ ಮತ್ತು ಪಾಸ್‌ಪೋರ್ಟ್‌ಗೆ ನೆರವಾಗುತ್ತೀರಾ?'], body: ['Yes, we help you prepare the documents and the application. The embassy or passport office makes the decision, so no one can promise an approval.', 'हाँ, हम दस्तावेज़ और आवेदन तैयार करने में मदद करते हैं। निर्णय दूतावास या पासपोर्ट कार्यालय का होता है, इसलिए स्वीकृति का वादा कोई नहीं कर सकता।', 'ಹೌದು, ದಾಖಲೆ ಮತ್ತು ಅರ್ಜಿ ಸಿದ್ಧಪಡಿಸಲು ನೆರವಾಗುತ್ತೇವೆ. ನಿರ್ಧಾರ ರಾಯಭಾರ ಕಚೇರಿ ಅಥವಾ ಪಾಸ್‌ಪೋರ್ಟ್ ಕಚೇರಿಯದು, ಆದ್ದರಿಂದ ಅನುಮೋದನೆಯ ಭರವಸೆ ಯಾರೂ ನೀಡಲಾಗದು.'] },
  { slug: 'visit-office', name: ['Can I meet you in person?', 'क्या आपसे आमने-सामने मिला जा सकता है?', 'ನಿಮ್ಮನ್ನು ನೇರವಾಗಿ ಭೇಟಿಯಾಗಬಹುದೇ?'], body: ['Yes. We have offices in Pune and Vijayapura. Call or send a WhatsApp message first so that the right person is there to meet you.', 'हाँ। हमारे कार्यालय पुणे और विजयपुरा में हैं। पहले फ़ोन या व्हाट्सऐप करें ताकि सही व्यक्ति आपसे मिल सके।', 'ಹೌದು. ಪುಣೆ ಮತ್ತು ವಿಜಯಪುರದಲ್ಲಿ ನಮ್ಮ ಕಚೇರಿಗಳಿವೆ. ಸರಿಯಾದ ವ್ಯಕ್ತಿ ನಿಮ್ಮನ್ನು ಭೇಟಿಯಾಗಲು ಮೊದಲು ಕರೆ ಅಥವಾ ವಾಟ್ಸ್‌ಆ್ಯಪ್ ಮಾಡಿ.'] },
];
