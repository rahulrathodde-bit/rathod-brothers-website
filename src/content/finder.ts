import type { SeedEntry, T } from './types.ts';

/** What the holiday finder on Our Businesses shows for each place: region, kinds of trip, good months (season1 to season3 in ui.ts) and places to see. */
type Detail = { region: 'world' | 'india'; kinds: string; season: '1' | '2' | '3'; see: T };
const d = (region: Detail['region'], kinds: string, season: Detail['season'], ...see: T): Detail => ({ region, kinds, season, see });

const details: Record<string, Detail> = {
  london: d('world', 'culture family luxury', '3', 'Tower Bridge, Buckingham Palace, British Museum', 'टावर ब्रिज, बकिंघम पैलेस, ब्रिटिश म्यूज़ियम', 'ಟವರ್ ಸೇತುವೆ, ಬಕಿಂಗ್‌ಹ್ಯಾಮ್ ಅರಮನೆ, ಬ್ರಿಟಿಷ್ ಮ್ಯೂಸಿಯಂ'),
  'new-york': d('world', 'culture family luxury', '2', 'Statue of Liberty, Times Square, Central Park', 'स्टैच्यू ऑफ़ लिबर्टी, टाइम्स स्क्वेयर, सेंट्रल पार्क', 'ಸ್ಟ್ಯಾಚ್ಯೂ ಆಫ್ ಲಿಬರ್ಟಿ, ಟೈಮ್ಸ್ ಸ್ಕ್ವೇರ್, ಸೆಂಟ್ರಲ್ ಪಾರ್ಕ್'),
  dubai: d('world', 'luxury family honeymoon adventure', '1', 'Burj Khalifa, Desert safari, Dubai Marina', 'बुर्ज ख़लीफ़ा, डेज़र्ट सफ़ारी, दुबई मरीना', 'ಬುರ್ಜ್ ಖಲೀಫಾ, ಮರುಭೂಮಿ ಸಫಾರಿ, ದುಬೈ ಮರೀನಾ'),
  paris: d('world', 'culture honeymoon luxury', '2', 'Eiffel Tower, Louvre Museum, Seine river', 'एफ़िल टावर, लूव्र म्यूज़ियम, सीन नदी', 'ಐಫೆಲ್ ಗೋಪುರ, ಲೂವ್ರ್ ಮ್ಯೂಸಿಯಂ, ಸೀನ್ ನದಿ'),
  singapore: d('world', 'family luxury honeymoon', '1', 'Marina Bay, Sentosa Island, Gardens by the Bay', 'मरीना बे, सेंटोसा द्वीप, गार्डन्स बाय द बे', 'ಮರೀನಾ ಬೇ, ಸೆಂಟೋಸಾ ದ್ವೀಪ, ಗಾರ್ಡನ್ಸ್ ಬೈ ದ ಬೇ'),
  tokyo: d('world', 'culture family', '2', 'Tokyo Tower, Asakusa, Shibuya Crossing', 'टोक्यो टावर, असाकुसा, शिबुया क्रॉसिंग', 'ಟೋಕಿಯೋ ಗೋಪುರ, ಅಸಾಕುಸಾ, ಶಿಬುಯಾ ಕ್ರಾಸಿಂಗ್'),
  rome: d('world', 'culture honeymoon', '3', 'Colosseum, Vatican City, Trevi Fountain', 'कोलोसियम, वेटिकन सिटी, ट्रेवी फ़ाउंटेन', 'ಕೊಲೋಸಿಯಂ, ವ್ಯಾಟಿಕನ್ ಸಿಟಿ, ಟ್ರೆವಿ ಕಾರಂಜಿ'),
  sydney: d('world', 'beach family adventure', '1', 'Opera House, Harbour Bridge, Bondi Beach', 'ओपेरा हाउस, हार्बर ब्रिज, बॉन्डाई बीच', 'ಒಪೆರಾ ಹೌಸ್, ಹಾರ್ಬರ್ ಸೇತುವೆ, ಬಾಂಡೈ ಕಡಲತೀರ'),
  bangkok: d('world', 'beach culture family honeymoon', '1', 'Grand Palace, Wat Arun, Pattaya and Phuket', 'ग्रैंड पैलेस, वाट अरुण, पटाया और फुकेत', 'ಗ್ರ್ಯಾಂಡ್ ಪ್ಯಾಲೇಸ್, ವಾಟ್ ಅರುಣ್, ಪಟ್ಟಾಯ ಮತ್ತು ಫುಕೆಟ್'),
  istanbul: d('world', 'culture honeymoon adventure', '3', 'Hagia Sophia, Bosphorus, Cappadocia', 'हागिया सोफ़िया, बोस्फोरस, कप्पाडोकिया', 'ಹಾಗಿಯಾ ಸೋಫಿಯಾ, ಬಾಸ್ಫರಸ್, ಕಪ್ಪಡೋಕಿಯಾ'),
  bali: d('world', 'beach honeymoon family luxury adventure', '3', 'Ubud, Uluwatu Temple, Nusa Penida', 'उबुद, उलुवातु मंदिर, नुसा पेनिडा', 'ಉಬುದ್, ಉಲುವಾಟು ದೇವಾಲಯ, ನುಸಾ ಪೆನಿಡಾ'),
  'kuala-lumpur': d('world', 'family culture', '2', 'Petronas Towers, Batu Caves, Genting Highlands', 'पेट्रोनास टावर, बातू गुफाएँ, गेंटिंग हाइलैंड्स', 'ಪೆಟ್ರೋನಾಸ್ ಗೋಪುರಗಳು, ಬಾಟು ಗುಹೆಗಳು, ಗೆಂಟಿಂಗ್ ಹೈಲ್ಯಾಂಡ್ಸ್'),
  maldives: d('world', 'beach honeymoon luxury', '1', 'Malé, Coral reefs, Island resorts', 'माले, मूँगे की चट्टानें, द्वीप के रिसॉर्ट', 'ಮಾಲೆ, ಹವಳದ ದಿಬ್ಬಗಳು, ದ್ವೀಪದ ರೆಸಾರ್ಟ್‌ಗಳು'),
  switzerland: d('world', 'adventure honeymoon family luxury', '2', 'Lauterbrunnen, Interlaken, Lake Geneva', 'लाउटरब्रुनेन, इंटरलाकेन, जिनेवा झील', 'ಲಾಟರ್‌ಬ್ರುನೆನ್, ಇಂಟರ್‌ಲಾಕೆನ್, ಜಿನೀವಾ ಸರೋವರ'),
  santorini: d('world', 'beach honeymoon luxury', '2', 'Oia, Fira, The caldera', 'इया, फ़िरा, काल्डेरा', 'ಇಯಾ, ಫಿರಾ, ಕಾಲ್ಡೆರಾ'),
  kyoto: d('world', 'culture family', '2', 'Fushimi Inari, Kinkaku-ji, Arashiyama', 'फ़ुशिमी इनारी, किंकाकु-जी, अराशियामा', 'ಫುಶಿಮಿ ಇನಾರಿ, ಕಿಂಕಾಕು-ಜಿ, ಅರಾಶಿಯಾಮಾ'),
  kerala: d('india', 'beach honeymoon family wildlife', '1', 'Alappuzha, Munnar, Kovalam', 'अलप्पुझा, मुन्नार, कोवलम', 'ಆಲಪ್ಪುಳ, ಮುನ್ನಾರ್, ಕೋವಳಂ'),
  goa: d('india', 'beach honeymoon family', '1', 'Baga, Old Goa, Dudhsagar Falls', 'बागा, ओल्ड गोवा, दूधसागर झरना', 'ಬಾಗಾ, ಹಳೆ ಗೋವಾ, ದೂಧ್‌ಸಾಗರ ಜಲಪಾತ'),
  jaipur: d('india', 'culture luxury family honeymoon', '1', 'Amber Fort, Hawa Mahal, City Palace', 'आमेर क़िला, हवा महल, सिटी पैलेस', 'ಅಂಬರ್ ಕೋಟೆ, ಹವಾ ಮಹಲ್, ಸಿಟಿ ಪ್ಯಾಲೇಸ್'),
  agra: d('india', 'culture family', '1', 'Taj Mahal, Agra Fort, Fatehpur Sikri', 'ताजमहल, आगरा क़िला, फ़तेहपुर सीकरी', 'ತಾಜ್ ಮಹಲ್, ಆಗ್ರಾ ಕೋಟೆ, ಫತೇಪುರ ಸಿಕ್ರಿ'),
  shimla: d('india', 'adventure honeymoon family', '2', 'Shimla, Manali, Spiti Valley', 'शिमला, मनाली, स्पीति घाटी', 'ಶಿಮ್ಲಾ, ಮನಾಲಿ, ಸ್ಪಿತಿ ಕಣಿವೆ'),
  udaipur: d('india', 'culture luxury honeymoon', '1', 'Lake Pichola, City Palace, Sajjangarh', 'पिछोला झील, सिटी पैलेस, सज्जनगढ़', 'ಪಿಚೋಲಾ ಸರೋವರ, ಸಿಟಿ ಪ್ಯಾಲೇಸ್, ಸಜ್ಜನಗಢ'),
  ladakh: d('india', 'adventure culture', '3', 'Pangong Lake, Nubra Valley, Leh', 'पैंगोंग झील, नुब्रा घाटी, लेह', 'ಪ್ಯಾಂಗಾಂಗ್ ಸರೋವರ, ನುಬ್ರಾ ಕಣಿವೆ, ಲೇಹ್'),
  varanasi: d('india', 'culture family', '1', 'Kashi Vishwanath, Dashashwamedh Ghat, Sarnath', 'काशी विश्वनाथ, दशाश्वमेध घाट, सारनाथ', 'ಕಾಶಿ ವಿಶ್ವನಾಥ, ದಶಾಶ್ವಮೇಧ ಘಾಟ್, ಸಾರನಾಥ'),
  hampi: d('india', 'culture adventure', '1', 'Vittala Temple, Virupaksha Temple, Hampi Bazaar', 'विट्ठल मंदिर, विरुपाक्ष मंदिर, हम्पी बाज़ार', 'ವಿಠ್ಠಲ ದೇವಾಲಯ, ವಿರೂಪಾಕ್ಷ ದೇವಾಲಯ, ಹಂಪಿ ಬಜಾರ್'),
  vijayapura: d('india', 'culture family', '1', 'Gol Gumbaz, Ibrahim Rauza, Bara Kaman', 'गोल गुम्बज़, इब्राहिम रौज़ा, बारा कमान', 'ಗೋಲ ಗುಮ್ಮಟ, ಇಬ್ರಾಹಿಂ ರೋಜಾ, ಬಾರಾ ಕಮಾನ್'),
  kashmir: d('india', 'honeymoon family adventure luxury', '2', 'Dal Lake, Gulmarg, Pahalgam', 'डल झील, गुलमर्ग, पहलगाम', 'ದಾಲ್ ಸರೋವರ, ಗುಲ್ಮಾರ್ಗ್, ಪಹಲ್ಗಾಮ್'),
  andaman: d('india', 'beach honeymoon family adventure', '1', 'Havelock Island, Neil Island, Cellular Jail', 'हैवलॉक द्वीप, नील द्वीप, सेल्युलर जेल', 'ಹ್ಯಾವ್ಲಾಕ್ ದ್ವೀಪ, ನೀಲ್ ದ್ವೀಪ, ಸೆಲ್ಯುಲಾರ್ ಜೈಲು'),
  sikkim: d('india', 'adventure honeymoon culture', '2', 'Gangtok, Gurudongmar Lake, Tsomgo Lake', 'गंगटोक, गुरुडोंगमार झील, त्सोमगो झील', 'ಗ್ಯಾಂಗ್ಟಾಕ್, ಗುರುಡೊಂಗ್ಮಾರ್ ಸರೋವರ, ತ್ಸೊಮ್ಗೊ ಸರೋವರ'),
  'north-east': d('india', 'adventure culture wildlife', '1', 'Shillong, Cherrapunji, Kaziranga', 'शिलांग, चेरापूँजी, काज़ीरंगा', 'ಶಿಲ್ಲಾಂಗ್, ಚಿರಾಪುಂಜಿ, ಕಾಜಿರಂಗ'),
  chopta: d('india', 'adventure culture', '2', 'Tungnath, Chandrashila, Deoria Tal', 'तुंगनाथ, चंद्रशिला, देवरिया ताल', 'ತುಂಗನಾಥ್, ಚಂದ್ರಶಿಲಾ, ದೇವರಿಯಾ ತಾಲ್'),
  chhattisgarh: d('india', 'culture adventure wildlife family', '1', 'Chitrakote Falls, Bastar, Kanger Valley', 'चित्रकोट झरना, बस्तर, कांगेर घाटी', 'ಚಿತ್ರಕೋಟ್ ಜಲಪಾತ, ಬಸ್ತರ್, ಕಾಂಗೇರ್ ಕಣಿವೆ'),
  mahabaleshwar: d('india', 'honeymoon family', '1', 'Arthur’s Seat, Venna Lake, Panchgani', 'आर्थर सीट, वेण्णा झील, पंचगनी', 'ಆರ್ಥರ್ ಸೀಟ್, ವೆಣ್ಣಾ ಸರೋವರ, ಪಂಚಗಣಿ'),
  vietnam: d('world', 'culture adventure honeymoon family', '2', 'Ha Long Bay, Hanoi, Da Nang', 'हा लॉन्ग बे, हनोई, दा नांग', 'ಹಾ ಲಾಂಗ್ ಬೇ, ಹನೋಯಿ, ಡಾ ನಾಂಗ್'),
  'sri-lanka': d('world', 'beach culture wildlife family', '1', 'Sigiriya, Kandy, Bentota', 'सिगिरिया, कैंडी, बेंटोटा', 'ಸಿಗಿರಿಯ, ಕ್ಯಾಂಡಿ, ಬೆಂಟೋಟ'),
  mauritius: d('world', 'beach honeymoon luxury', '3', 'Le Morne, Chamarel, Port Louis', 'ले मॉर्न, शामारेल, पोर्ट लुई', 'ಲೆ ಮಾರ್ನ್, ಶಾಮರೆಲ್, ಪೋರ್ಟ್ ಲೂಯಿ'),
  cambodia: d('world', 'culture family', '1', 'Angkor Wat, Siem Reap, Phnom Penh', 'अंगकोर वाट, सिएम रीप, नोम पेन्ह', 'ಅಂಗ್ಕೋರ್ ವಾಟ್, ಸಿಯೆಮ್ ರೀಪ್, ನಾಮ್ ಪೆನ್'),
  bhutan: d('world', 'culture adventure honeymoon', '2', 'Tiger’s Nest, Thimphu, Punakha', 'टाइगर्स नेस्ट, थिम्फू, पुनाखा', 'ಟೈಗರ್ಸ್ ನೆಸ್ಟ್, ಥಿಂಫು, ಪುನಾಖಾ'),
  'hong-kong': d('world', 'family luxury', '1', 'Victoria Peak, Victoria Harbour, Lantau Island', 'विक्टोरिया पीक, विक्टोरिया हार्बर, लांताऊ द्वीप', 'ವಿಕ್ಟೋರಿಯಾ ಪೀಕ್, ವಿಕ್ಟೋರಿಯಾ ಬಂದರು, ಲಾಂಟೌ ದ್ವೀಪ'),
  brunei: d('world', 'culture wildlife luxury', '2', 'Omar Ali Saifuddien Mosque, Kampong Ayer, Ulu Temburong', 'उमर अली सैफ़ुद्दीन मस्जिद, कम्पोंग आयर, उलु तेम्बुरोंग', 'ಒಮರ್ ಅಲಿ ಸೈಫುದ್ದೀನ್ ಮಸೀದಿ, ಕಂಪೋಂಗ್ ಆಯರ್, ಉಲು ತೆಂಬುರಾಂಗ್'),
  kenya: d('world', 'wildlife adventure family luxury', '3', 'Masai Mara, Lake Nakuru, Amboseli', 'मसाई मारा, नाकुरु झील, एम्बोसेली', 'ಮಸಾಯಿ ಮಾರಾ, ನಕುರು ಸರೋವರ, ಅಂಬೋಸೆಲಿ'),
  brazil: d('world', 'beach adventure wildlife', '3', 'Rio de Janeiro, Iguazu Falls, The Amazon', 'रियो डी जेनेरो, इगुआज़ु झरना, अमेज़न', 'ರಿಯೊ ಡಿ ಜನೈರೊ, ಇಗುವಾಸು ಜಲಪಾತ, ಅಮೆಜಾನ್'),
  china: d('world', 'culture family', '2', 'Great Wall, Forbidden City, Shanghai', 'चीन की दीवार, फ़ॉरबिडन सिटी, शंघाई', 'ಚೀನಾದ ಮಹಾಗೋಡೆ, ಫರ್ಬಿಡನ್ ಸಿಟಿ, ಶಾಂಘೈ'),
};

const place = (slug: string, name: T, summary: T): SeedEntry => ({ slug, image: slug.replace('-', ''), shared: { group: 'finder' }, name, summary });

/** Places shown only in the holiday finder. */
export const finderPlaces: SeedEntry[] = [
  place('kashmir', ['Kashmir', 'कश्मीर', 'ಕಾಶ್ಮೀರ'], ['Shikaras, gardens and snow', 'शिकारे, बाग़ और बर्फ़', 'ಶಿಕಾರಾ, ಉದ್ಯಾನ ಮತ್ತು ಹಿಮ']),
  place('andaman', ['Andaman and Nicobar', 'अंडमान और निकोबार', 'ಅಂಡಮಾನ್ ಮತ್ತು ನಿಕೋಬಾರ್'], ['Quiet beaches and clear water', 'शांत समुद्र तट और साफ़ पानी', 'ಶಾಂತ ಕಡಲತೀರ ಮತ್ತು ತಿಳಿ ನೀರು']),
  place('sikkim', ['Sikkim', 'सिक्किम', 'ಸಿಕ್ಕಿಂ'], ['High lakes and monasteries', 'ऊँची झीलें और मठ', 'ಎತ್ತರದ ಸರೋವರ ಮತ್ತು ಮಠಗಳು']),
  place('north-east', ['North East India', 'पूर्वोत्तर भारत', 'ಈಶಾನ್ಯ ಭಾರತ'], ['Forests, bridges and waterfalls', 'जंगल, पुल और झरने', 'ಕಾಡು, ಸೇತುವೆ ಮತ್ತು ಜಲಪಾತಗಳು']),
  place('mahabaleshwar', ['Mahabaleshwar', 'महाबलेश्वर', 'ಮಹಾಬಲೇಶ್ವರ'], ['Hills of the Western Ghats', 'पश्चिमी घाट की पहाड़ियाँ', 'ಪಶ್ಚಿಮ ಘಟ್ಟದ ಬೆಟ್ಟಗಳು']),
  place('chopta', ['Chopta', 'चोपता', 'ಚೋಪ್ತಾ'], ['Mountain treks in Uttarakhand', 'उत्तराखंड के पहाड़ी ट्रेक', 'ಉತ್ತರಾಖಂಡದ ಬೆಟ್ಟದ ಚಾರಣ']),
  place('chhattisgarh', ['Chhattisgarh', 'छत्तीसगढ़', 'ಛತ್ತೀಸ್‌ಗಢ'], ['Waterfalls and Bastar culture', 'झरने और बस्तर की संस्कृति', 'ಜಲಪಾತ ಮತ್ತು ಬಸ್ತರ್ ಸಂಸ್ಕೃತಿ']),
  place('vietnam', ['Vietnam', 'वियतनाम', 'ವಿಯೆಟ್ನಾಂ'], ['Bays, old towns and street food', 'खाड़ियाँ, पुराने शहर और स्ट्रीट फ़ूड', 'ಕೊಲ್ಲಿ, ಹಳೆಯ ಪಟ್ಟಣ ಮತ್ತು ಬೀದಿ ತಿನಿಸು']),
  place('sri-lanka', ['Sri Lanka', 'श्रीलंका', 'ಶ್ರೀಲಂಕಾ'], ['Rock fortress, tea and beaches', 'चट्टानी क़िला, चाय और समुद्र तट', 'ಬಂಡೆ ಕೋಟೆ, ಚಹಾ ಮತ್ತು ಕಡಲತೀರ']),
  place('mauritius', ['Mauritius', 'मॉरीशस', 'ಮಾರಿಷಸ್'], ['Lagoons under Le Morne', 'ले मॉर्न के नीचे लैगून', 'ಲೆ ಮಾರ್ನ್ ಕೆಳಗಿನ ಲಗೂನ್']),
  place('cambodia', ['Cambodia', 'कंबोडिया', 'ಕಾಂಬೋಡಿಯಾ'], ['The temples of Angkor', 'अंगकोर के मंदिर', 'ಅಂಗ್ಕೋರ್ ದೇವಾಲಯಗಳು']),
  place('bhutan', ['Bhutan', 'भूटान', 'ಭೂತಾನ್'], ['Cliff monasteries and valleys', 'चट्टानों पर मठ और घाटियाँ', 'ಬಂಡೆಯ ಮೇಲಿನ ಮಠ ಮತ್ತು ಕಣಿವೆಗಳು']),
  place('hong-kong', ['Hong Kong', 'हांगकांग', 'ಹಾಂಗ್ ಕಾಂಗ್'], ['Harbour lights and island views', 'बंदरगाह की रोशनी और द्वीप के नज़ारे', 'ಬಂದರಿನ ಬೆಳಕು ಮತ್ತು ದ್ವೀಪ ನೋಟ']),
  place('brunei', ['Brunei', 'ब्रुनेई', 'ಬ್ರೂನೈ'], ['Golden domes and rainforest', 'सुनहरे गुंबद और वर्षावन', 'ಚಿನ್ನದ ಗುಮ್ಮಟ ಮತ್ತು ಮಳೆಕಾಡು']),
  place('kenya', ['Kenya', 'केन्या', 'ಕೀನ್ಯಾ'], ['Safaris on the savanna', 'सवाना में सफ़ारी', 'ಸವನ್ನಾದಲ್ಲಿ ಸಫಾರಿ']),
  place('brazil', ['Brazil', 'ब्राज़ील', 'ಬ್ರೆಜಿಲ್'], ['Rio, waterfalls and rainforest', 'रियो, झरने और वर्षावन', 'ರಿಯೊ, ಜಲಪಾತ ಮತ್ತು ಮಳೆಕಾಡು']),
  place('china', ['China', 'चीन', 'ಚೀನಾ'], ['The Great Wall and old palaces', 'चीन की दीवार और पुराने महल', 'ಮಹಾಗೋಡೆ ಮತ್ತು ಹಳೆಯ ಅರಮನೆಗಳು']),
];

export function withDetails(e: SeedEntry): SeedEntry {
  const x = details[e.slug];
  if (!x) return e;
  const parts = x.see.map((s) => s.split(', '));
  return { ...e, shared: { ...e.shared, region: x.region, kinds: x.kinds, season: x.season }, see: parts[0].map((_, i): T => [parts[0][i], parts[1][i], parts[2][i]]) };
}
