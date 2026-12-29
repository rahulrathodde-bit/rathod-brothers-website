import type { SeedEntry, T } from './types.ts';

// Eligibility, duration, curriculum and learning outcomes are left empty on purpose: they have not been
// confirmed. The course page says so and invites an enquiry. Fill them in from the dashboard.
const career = (...c: T[]) => c;

export const courses: SeedEntry[] = [
  {
    slug: 'diploma-airlines-travel-management', image: 'terminal', shared: { group: 'diploma' },
    name: ['Diploma in Airlines & Travel Management', 'एयरलाइंस और ट्रैवल मैनेजमेंट में डिप्लोमा', 'ಏರ್‌ಲೈನ್ಸ್ ಮತ್ತು ಟ್ರಾವೆಲ್ ಮ್ಯಾನೇಜ್‌ಮೆಂಟ್ ಡಿಪ್ಲೊಮಾ'],
    summary: ['For students drawn to airlines and the travel trade around them.', 'एयरलाइन और यात्रा उद्योग में रुचि रखने वाले विद्यार्थियों के लिए।', 'ವಿಮಾನಯಾನ ಮತ್ತು ಪ್ರವಾಸ ಉದ್ಯಮದಲ್ಲಿ ಆಸಕ್ತಿಯುಳ್ಳ ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ.'],
    body: ['Airlines and travel companies depend on each other: one operates the flight, the other brings the passenger to it. This diploma looks at both sides, and at the customer who moves between them.', 'एयरलाइन और ट्रैवल कंपनियाँ एक-दूसरे पर निर्भर हैं: एक उड़ान चलाती है, दूसरी यात्री को उस तक लाती है। यह डिप्लोमा दोनों पक्षों को और उनके बीच के ग्राहक को समझाता है।', 'ವಿಮಾನಯಾನ ಮತ್ತು ಪ್ರವಾಸ ಸಂಸ್ಥೆಗಳು ಪರಸ್ಪರ ಅವಲಂಬಿತ: ಒಂದು ವಿಮಾನ ಹಾರಿಸುತ್ತದೆ, ಇನ್ನೊಂದು ಪ್ರಯಾಣಿಕರನ್ನು ಅಲ್ಲಿಗೆ ತರುತ್ತದೆ. ಈ ಡಿಪ್ಲೊಮಾ ಎರಡೂ ಬದಿಗಳನ್ನು ಮತ್ತು ನಡುವಿನ ಗ್ರಾಹಕರನ್ನು ಪರಿಚಯಿಸುತ್ತದೆ.'],
    careers: career(['Airline passenger services', 'एयरलाइन यात्री सेवा', 'ವಿಮಾನಯಾನ ಪ್ರಯಾಣಿಕ ಸೇವೆ'], ['Reservations and ticketing', 'आरक्षण और टिकटिंग', 'ಕಾಯ್ದಿರಿಸುವಿಕೆ ಮತ್ತು ಟಿಕೆಟಿಂಗ್'], ['Travel agency operations', 'ट्रैवल एजेंसी संचालन', 'ಟ್ರಾವೆಲ್ ಏಜೆನ್ಸಿ ಕಾರ್ಯಾಚರಣೆ']),
  },
  {
    slug: 'diploma-travel-tourism-management', image: 'jaipur', shared: { group: 'diploma' },
    name: ['Diploma in Travel & Tourism Management', 'ट्रैवल और टूरिज़्म मैनेजमेंट में डिप्लोमा', 'ಟ್ರಾವೆಲ್ ಮತ್ತು ಟೂರಿಸಂ ಮ್ಯಾನೇಜ್‌ಮೆಂಟ್ ಡಿಪ್ಲೊಮಾ'],
    summary: ['For those who want to plan journeys and run tours.', 'जो यात्राओं की योजना बनाना और टूर चलाना चाहते हैं, उनके लिए।', 'ಪ್ರವಾಸ ಯೋಜಿಸಲು ಮತ್ತು ನಡೆಸಲು ಬಯಸುವವರಿಗೆ.'],
    body: ['Tourism turns places into livelihoods. The programme introduces how tours are designed, sold and delivered, and what makes a traveller recommend them to others.', 'पर्यटन स्थानों को आजीविका में बदलता है। यह कार्यक्रम बताता है कि टूर कैसे बनाए, बेचे और चलाए जाते हैं और यात्री उन्हें दूसरों को क्यों सुझाते हैं।', 'ಪ್ರವಾಸೋದ್ಯಮ ಸ್ಥಳಗಳನ್ನು ಜೀವನೋಪಾಯವಾಗಿಸುತ್ತದೆ. ಪ್ರವಾಸಗಳನ್ನು ಹೇಗೆ ರೂಪಿಸಿ, ಮಾರಿ, ನಡೆಸುತ್ತಾರೆ ಮತ್ತು ಪ್ರವಾಸಿಗರು ಅವುಗಳನ್ನು ಇತರರಿಗೆ ಏಕೆ ಶಿಫಾರಸು ಮಾಡುತ್ತಾರೆ ಎಂಬುದನ್ನು ಈ ಕಾರ್ಯಕ್ರಮ ಪರಿಚಯಿಸುತ್ತದೆ.'],
    careers: career(['Tour planning and operations', 'टूर योजना और संचालन', 'ಪ್ರವಾಸ ಯೋಜನೆ ಮತ್ತು ಕಾರ್ಯಾಚರಣೆ'], ['Holiday sales and advice', 'हॉलिडे बिक्री और सलाह', 'ಪ್ರವಾಸ ಮಾರಾಟ ಮತ್ತು ಸಲಹೆ'], ['Destination services', 'गंतव्य सेवाएँ', 'ಸ್ಥಳೀಯ ಪ್ರವಾಸ ಸೇವೆಗಳು']),
  },
  {
    slug: 'diploma-hospitality-management', image: 'hotel', shared: { group: 'diploma' },
    name: ['Diploma in Hospitality Management', 'हॉस्पिटैलिटी मैनेजमेंट में डिप्लोमा', 'ಹಾಸ್ಪಿಟಾಲಿಟಿ ಮ್ಯಾನೇಜ್‌ಮೆಂಟ್ ಡಿಪ್ಲೊಮಾ'],
    summary: ['For people who enjoy looking after guests.', 'जिन्हें अतिथियों की सेवा करना पसंद है, उनके लिए।', 'ಅತಿಥಿ ಸತ್ಕಾರವನ್ನು ಇಷ್ಟಪಡುವವರಿಗೆ.'],
    body: ['Good hospitality looks effortless because the work behind it is organised. This diploma introduces the departments of a hotel, the standards guests expect and the manner that puts people at ease.', 'अच्छा आतिथ्य सहज लगता है क्योंकि उसके पीछे का काम व्यवस्थित होता है। यह डिप्लोमा होटल के विभागों, अतिथियों की अपेक्षाओं और सहज व्यवहार से परिचय कराता है।', 'ಉತ್ತಮ ಆತಿಥ್ಯ ಸರಳವಾಗಿ ಕಾಣುತ್ತದೆ, ಏಕೆಂದರೆ ಅದರ ಹಿಂದಿನ ಕೆಲಸ ವ್ಯವಸ್ಥಿತವಾಗಿರುತ್ತದೆ. ಹೋಟೆಲ್‌ನ ವಿಭಾಗಗಳು, ಅತಿಥಿಗಳ ನಿರೀಕ್ಷೆ ಮತ್ತು ಸೌಜನ್ಯದ ನಡವಳಿಕೆಯನ್ನು ಈ ಡಿಪ್ಲೊಮಾ ಪರಿಚಯಿಸುತ್ತದೆ.'],
    careers: career(['Front office and guest relations', 'फ़्रंट ऑफ़िस और अतिथि संबंध', 'ಫ್ರಂಟ್ ಆಫೀಸ್ ಮತ್ತು ಅತಿಥಿ ಸಂಬಂಧ'], ['Food and beverage service', 'खाद्य एवं पेय सेवा', 'ಆಹಾರ ಮತ್ತು ಪಾನೀಯ ಸೇವೆ'], ['Events and banquets', 'आयोजन और बैंक्वेट', 'ಸಮಾರಂಭ ಮತ್ತು ಬ್ಯಾಂಕ್ವೆಟ್']),
  },
  {
    slug: 'gds-galileo-level-1', image: 'computer', shared: { group: 'certificate' },
    name: ['GDS Galileo Level 1', 'जीडीएस गैलीलियो लेवल 1', 'ಜಿಡಿಎಸ್ ಗೆಲಿಲಿಯೊ ಲೆವೆಲ್ 1'],
    summary: ['A first course in the reservation system used by travel agents.', 'ट्रैवल एजेंटों के आरक्षण सिस्टम का पहला पाठ्यक्रम।', 'ಟ್ರಾವೆಲ್ ಏಜೆಂಟರು ಬಳಸುವ ಕಾಯ್ದಿರಿಸುವ ವ್ಯವಸ್ಥೆಯ ಮೊದಲ ಕೋರ್ಸ್.'],
    body: ['A global distribution system connects travel agents to airline seats and fares. Level 1 is the starting point for people who have not used one before.', 'ग्लोबल डिस्ट्रिब्यूशन सिस्टम ट्रैवल एजेंटों को एयरलाइन सीटों और किरायों से जोड़ता है। लेवल 1 उन लोगों के लिए शुरुआत है जिन्होंने इसे पहले इस्तेमाल नहीं किया।', 'ಗ್ಲೋಬಲ್ ಡಿಸ್ಟ್ರಿಬ್ಯೂಷನ್ ಸಿಸ್ಟಂ ಟ್ರಾವೆಲ್ ಏಜೆಂಟರನ್ನು ವಿಮಾನ ಆಸನ ಮತ್ತು ದರಗಳೊಂದಿಗೆ ಸಂಪರ್ಕಿಸುತ್ತದೆ. ಇದನ್ನು ಮೊದಲು ಬಳಸದವರಿಗೆ ಲೆವೆಲ್ 1 ಆರಂಭದ ಹಂತ.'],
    careers: career(['Reservations assistant', 'आरक्षण सहायक', 'ಕಾಯ್ದಿರಿಸುವಿಕೆ ಸಹಾಯಕ'], ['Travel desk executive', 'ट्रैवल डेस्क एग्ज़ीक्यूटिव', 'ಟ್ರಾವೆಲ್ ಡೆಸ್ಕ್ ಎಕ್ಸಿಕ್ಯೂಟಿವ್']),
  },
  {
    slug: 'gds-galileo-level-2', image: 'consultation', shared: { group: 'certificate' },
    name: ['GDS Galileo Level 2', 'जीडीएस गैलीलियो लेवल 2', 'ಜಿಡಿಎಸ್ ಗೆಲಿಲಿಯೊ ಲೆವೆಲ್ 2'],
    summary: ['The next step for those who know the basics.', 'जो मूल बातें जानते हैं, उनके लिए अगला चरण।', 'ಮೂಲಭೂತ ಅಂಶ ತಿಳಿದವರಿಗೆ ಮುಂದಿನ ಹಂತ.'],
    body: ['Level 2 builds on the first course for learners who want to handle more demanding bookings with confidence.', 'लेवल 2 पहले पाठ्यक्रम को आगे बढ़ाता है, उन विद्यार्थियों के लिए जो जटिल बुकिंग आत्मविश्वास से सँभालना चाहते हैं।', 'ಹೆಚ್ಚು ಸಂಕೀರ್ಣ ಬುಕಿಂಗ್‌ಗಳನ್ನು ಆತ್ಮವಿಶ್ವಾಸದಿಂದ ನಿರ್ವಹಿಸಲು ಬಯಸುವವರಿಗೆ ಲೆವೆಲ್ 2 ಮೊದಲ ಕೋರ್ಸ್ ಅನ್ನು ಮುಂದುವರಿಸುತ್ತದೆ.'],
    careers: career(['Ticketing executive', 'टिकटिंग एग्ज़ीक्यूटिव', 'ಟಿಕೆಟಿಂಗ್ ಎಕ್ಸಿಕ್ಯೂಟಿವ್'], ['Travel consultant', 'ट्रैवल कंसल्टेंट', 'ಟ್ರಾವೆಲ್ ಕನ್ಸಲ್ಟೆಂಟ್']),
  },
  {
    slug: 'air-cargo-logistics', image: 'cargo', shared: { group: 'certificate' },
    name: ['Air Cargo & Logistics', 'एयर कार्गो और लॉजिस्टिक्स', 'ಏರ್ ಕಾರ್ಗೋ ಮತ್ತು ಲಾಜಿಸ್ಟಿಕ್ಸ್'],
    summary: ['How goods move by air, from warehouse to aircraft.', 'गोदाम से विमान तक, सामान हवाई मार्ग से कैसे जाता है।', 'ಗೋದಾಮಿನಿಂದ ವಿಮಾನದವರೆಗೆ ಸರಕು ಸಾಗುವ ಬಗೆ.'],
    body: ['Behind every air shipment is a chain of people, papers and handling rules. This course introduces that chain and the discipline it needs.', 'हर हवाई खेप के पीछे लोगों, काग़ज़ात और हैंडलिंग नियमों की एक कड़ी होती है। यह पाठ्यक्रम उस कड़ी और उसमें लगने वाले अनुशासन से परिचय कराता है।', 'ಪ್ರತಿ ವಾಯು ಸರಕಿನ ಹಿಂದೆ ಜನರು, ದಾಖಲೆಗಳು ಮತ್ತು ನಿರ್ವಹಣಾ ನಿಯಮಗಳ ಸರಪಳಿ ಇರುತ್ತದೆ. ಈ ಕೋರ್ಸ್ ಆ ಸರಪಳಿ ಮತ್ತು ಅದಕ್ಕೆ ಬೇಕಾದ ಶಿಸ್ತನ್ನು ಪರಿಚಯಿಸುತ್ತದೆ.'],
    careers: career(['Cargo operations', 'कार्गो संचालन', 'ಕಾರ್ಗೋ ಕಾರ್ಯಾಚರಣೆ'], ['Freight forwarding', 'फ्रेट फ़ॉरवर्डिंग', 'ಸರಕು ಸಾಗಣೆ ಸೇವೆ'], ['Warehouse coordination', 'गोदाम समन्वय', 'ಗೋದಾಮು ಸಂಯೋಜನೆ']),
  },
  {
    slug: 'cabin-crew-hospitality', image: 'trainees', shared: { group: 'certificate' },
    name: ['Cabin Crew & Hospitality', 'केबिन क्रू और हॉस्पिटैलिटी', 'ಕ್ಯಾಬಿನ್ ಕ್ರೂ ಮತ್ತು ಹಾಸ್ಪಿಟಾಲಿಟಿ'],
    summary: ['Service, presence and composure in the cabin.', 'केबिन में सेवा, व्यक्तित्व और संयम।', 'ಕ್ಯಾಬಿನ್‌ನಲ್ಲಿ ಸೇವೆ, ವ್ಯಕ್ತಿತ್ವ ಮತ್ತು ಸಂಯಮ.'],
    body: ['Cabin crew look after both the comfort and the safety of passengers. The course introduces the role and develops the communication and guest care it calls for. Airlines set their own selection standards.', 'केबिन क्रू यात्रियों की सुविधा और सुरक्षा दोनों का ध्यान रखते हैं। यह पाठ्यक्रम इस भूमिका से परिचय कराता है और ज़रूरी संवाद तथा अतिथि-सेवा विकसित करता है। चयन के मानक एयरलाइन स्वयं तय करती हैं।', 'ಕ್ಯಾಬಿನ್ ಸಿಬ್ಬಂದಿ ಪ್ರಯಾಣಿಕರ ಸೌಕರ್ಯ ಮತ್ತು ಸುರಕ್ಷತೆ ಎರಡನ್ನೂ ನೋಡಿಕೊಳ್ಳುತ್ತಾರೆ. ಈ ಕೋರ್ಸ್ ಆ ಪಾತ್ರವನ್ನು ಪರಿಚಯಿಸಿ, ಸಂವಹನ ಮತ್ತು ಅತಿಥಿ ಸೇವೆಯನ್ನು ಬೆಳೆಸುತ್ತದೆ. ಆಯ್ಕೆಯ ಮಾನದಂಡಗಳನ್ನು ವಿಮಾನಯಾನ ಸಂಸ್ಥೆಗಳೇ ನಿರ್ಧರಿಸುತ್ತವೆ.'],
    careers: career(['Airline cabin crew', 'एयरलाइन केबिन क्रू', 'ವಿಮಾನಯಾನ ಕ್ಯಾಬಿನ್ ಸಿಬ್ಬಂದಿ'], ['Airport lounges', 'एयरपोर्ट लाउंज', 'ವಿಮಾನ ನಿಲ್ದಾಣ ಲೌಂಜ್'], ['Hotels and guest services', 'होटल और अतिथि सेवाएँ', 'ಹೋಟೆಲ್ ಮತ್ತು ಅತಿಥಿ ಸೇವೆ']),
  },
  {
    slug: 'airport-ground-handling', image: 'airportvisit', shared: { group: 'certificate' },
    name: ['Airport Ground Handling', 'एयरपोर्ट ग्राउंड हैंडलिंग', 'ಏರ್‌ಪೋರ್ಟ್ ಗ್ರೌಂಡ್ ಹ್ಯಾಂಡ್ಲಿಂಗ್'],
    summary: ['What happens between landing and the next take-off.', 'उतरने और अगली उड़ान के बीच क्या-क्या होता है।', 'ಇಳಿದ ಮೇಲೆ ಮುಂದಿನ ಹಾರಾಟದವರೆಗೆ ನಡೆಯುವ ಕೆಲಸ.'],
    body: ['An aircraft on the ground needs passengers, baggage, equipment and time to be coordinated closely. This course introduces the teams that make a departure happen.', 'ज़मीन पर खड़े विमान के लिए यात्रियों, सामान, उपकरण और समय का सटीक तालमेल चाहिए। यह पाठ्यक्रम उन टीमों से परिचय कराता है जो उड़ान को संभव बनाती हैं।', 'ನೆಲದ ಮೇಲಿರುವ ವಿಮಾನಕ್ಕೆ ಪ್ರಯಾಣಿಕರು, ಲಗೇಜ್, ಉಪಕರಣ ಮತ್ತು ಸಮಯದ ನಿಕಟ ಹೊಂದಾಣಿಕೆ ಬೇಕು. ಹಾರಾಟವನ್ನು ಸಾಧ್ಯವಾಗಿಸುವ ತಂಡಗಳನ್ನು ಈ ಕೋರ್ಸ್ ಪರಿಚಯಿಸುತ್ತದೆ.'],
    careers: career(['Passenger and check-in services', 'यात्री और चेक-इन सेवाएँ', 'ಪ್ರಯಾಣಿಕ ಮತ್ತು ಚೆಕ್-ಇನ್ ಸೇವೆ'], ['Ramp and baggage operations', 'रैंप और सामान संचालन', 'ರ‍್ಯಾಂಪ್ ಮತ್ತು ಲಗೇಜ್ ಕಾರ್ಯಾಚರಣೆ'], ['Airport customer support', 'एयरपोर्ट ग्राहक सहायता', 'ವಿಮಾನ ನಿಲ್ದಾಣ ಗ್ರಾಹಕ ನೆರವು']),
  },
  ...[9, 10, 11, 12].map((n): SeedEntry => ({
    slug: `course-slot-${n}`, draft: true, shared: { group: 'certificate' },
    name: [`Course ${n} (title to be confirmed)`, '', ''],
    summary: ['Reserved slot. Add the confirmed title and publish.', '', ''],
  })),
];

export const facilities: SeedEntry[] = [
  { slug: 'classroom', image: 'trainees', name: ['Aviation-inspired classroom', 'विमानन-प्रेरित कक्षा', 'ವಿಮಾನ ಮಾದರಿಯ ತರಗತಿ'], summary: ['A room designed to feel like the industry students are preparing for.', 'ऐसी कक्षा जो उसी उद्योग का एहसास कराए जिसकी तैयारी हो रही है।', 'ವಿದ್ಯಾರ್ಥಿಗಳು ಸಿದ್ಧರಾಗುತ್ತಿರುವ ಉದ್ಯಮದ ಅನುಭವ ನೀಡುವ ತರಗತಿ.'] },
  { slug: 'seating', image: 'seats', name: ['Aircraft-style cushioned seating', 'विमान-शैली की गद्देदार सीटें', 'ವಿಮಾನ ಶೈಲಿಯ ಮೆತ್ತನೆಯ ಆಸನಗಳು'], summary: ['Comfortable seats arranged in the manner of a cabin.', 'केबिन की तरह सजी आरामदायक सीटें।', 'ಕ್ಯಾಬಿನ್‌ನಂತೆ ಜೋಡಿಸಿದ ಆರಾಮದಾಯಕ ಆಸನಗಳು.'] },
  { slug: 'smart-board', name: ['Smart board', 'स्मार्ट बोर्ड', 'ಸ್ಮಾರ್ಟ್ ಬೋರ್ಡ್'], summary: ['Interactive lessons with maps, video and live examples.', 'नक्शों, वीडियो और उदाहरणों के साथ संवादात्मक पाठ।', 'ನಕ್ಷೆ, ವೀಡಿಯೊ ಮತ್ತು ಉದಾಹರಣೆಗಳೊಂದಿಗೆ ಸಂವಾದಾತ್ಮಕ ಪಾಠ.'] },
  { slug: 'digital-learning', name: ['Digital learning', 'डिजिटल शिक्षण', 'ಡಿಜಿಟಲ್ ಕಲಿಕೆ'], summary: ['Course material supported by digital resources.', 'डिजिटल संसाधनों से समर्थित पाठ्य सामग्री।', 'ಡಿಜಿಟಲ್ ಸಂಪನ್ಮೂಲಗಳ ಬೆಂಬಲವಿರುವ ಪಠ್ಯ.'] },
  { slug: 'practical-training', image: 'computer', name: ['Computer-based practical training', 'कंप्यूटर आधारित व्यावहारिक प्रशिक्षण', 'ಕಂಪ್ಯೂಟರ್ ಆಧಾರಿತ ಪ್ರಾಯೋಗಿಕ ತರಬೇತಿ'], summary: ['Time at the keyboard as well as in the classroom.', 'कक्षा के साथ-साथ कंप्यूटर पर अभ्यास।', 'ತರಗತಿಯ ಜೊತೆಗೆ ಕಂಪ್ಯೂಟರ್‌ನಲ್ಲಿ ಅಭ್ಯಾಸ.'] },
  { slug: 'career-guidance', name: ['Professional career guidance', 'पेशेवर करियर मार्गदर्शन', 'ವೃತ್ತಿ ಮಾರ್ಗದರ್ಶನ'], summary: ['Advice on roles, applications and interviews.', 'भूमिकाओं, आवेदन और साक्षात्कार पर सलाह।', 'ಹುದ್ದೆ, ಅರ್ಜಿ ಮತ್ತು ಸಂದರ್ಶನದ ಬಗ್ಗೆ ಸಲಹೆ.'] },
  { slug: 'industry-training', image: 'airportvisit', name: ['Industry-oriented training', 'उद्योग-केंद्रित प्रशिक्षण', 'ಉದ್ಯಮ ಆಧಾರಿತ ತರಬೇತಿ'], summary: ['Teaching that keeps the working day in view.', 'ऐसा शिक्षण जो वास्तविक कार्य को ध्यान में रखे।', 'ನೈಜ ಕೆಲಸವನ್ನು ಗಮನದಲ್ಲಿಟ್ಟ ಬೋಧನೆ.'] },
];
