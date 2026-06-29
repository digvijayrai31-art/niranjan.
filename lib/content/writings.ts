import { Poetry, Story, PoetryCollection, StoryCollection, Quote, PoetryType, StoryCategory } from './types';

// Poetry Collection - Gazals and Shayaris
export const poems: Poetry[] = [
  // Gazals
  {
    id: 'gazal-1',
    type: 'gazal',
    title: 'Rakhi and DeshkBhakti',
    excerpt: 'A poem about bond of love between brother and sister, and the sacrifices made for the nation',
    date: '2024-01',
    featured: true,
    content: `ये जो भाई बहन का प्यार होता है ना बिलकुल टाम & जेरी जैसा, आपको तो पता ही होगा टाम और जैरी ? एक दूसरे के सबसे बड़े दुश्मन, हमेशा एक दूसरे को काट मरने वाले, पर........
पर उनमें से कोई एक भी ना रहे या उदास हो जाए ना, तो दूसरे की दुनिया उजड़ जाती है,
भाई और बहन....... एक दूसरे को देखना भी नही चाहते और देखे बिना रह भी नही पाते ! "आखिर ये कैसा प्यार है, कैसा रिश्ता है, भाई और बहन के अलावा कोई समझ नही सकता, खैर आगे बढ़ते हैं"
सरारते करते, साथ खेलते बड़े होते, खूब लड़ाइयां करते पर जरूरत पर एक दूसरे के मां और पिता बन कर खड़े होते । "वो अहसास आज भी मुझे झकझोर देता है, आज मुझे अहसास हुआ जब मैं सरहद पर आ रहा था तो तेरे चेहरे पर जो खुशी देखी थी ना मैंने, काश तब उसके भीतर उमड़ते दर्द के समंदर को समझ पाता काश...."
पर सरहद... अच्छा वही बहन जब भाई सरहद पर जाता है ना तो खूब रोती है अंदर ही अंदर, टूट जाती है दूर रहके पर अंदर ही अंदर ये अहसास जिंदा रखता है की......,  की आखिर एक मां और बहन को छोड़ कर अपनी मां और बहन की रक्षा के लिए गया है, और फिर.... और फिर हर साल राखियों मे खुद को भी तो भेजती है एक बहन, फिर उसी राखी को बांध कर वो साल भर बिता देता है जो कभी उसकी नाक, तो कभी बालों को पकड़ कर रुला दिया करता था, पर बहन आज तेरी चिट्ठी मिली मुझे अंदर एक सैलाब सा है अभी ये जो तूने क्या लिख दिया....
मेरे भाई तुम राखी की लाज उठा लेना,
सरहद पर सर रहे न रहे तुम पैर न पीछे हटा देना,
ये धागा है, सूते का नही तुम इसमें मुझे बसा लेना,
मेरे भाई तुम सरहद पर बहना की लाज बचा देना,
ये देश मेरा ना ही तेरा है, हम इसके है ये बसेरा है,
वो सरहद तेरी बहन है भाई, जो देख किसी ने छेड़ा है,
तू सर को हाथ लिए लड़ना, हाथों मे बहन का चेहरा है,
एक लाल रहे ना रहे घर में, कई लाल जने हैं बीहड़ ने,
मेरे भाई तुम आंखों मे आंसू ले थोड़ा सा मुस्का देना,
मां गोद मे तुझे सुला लेगी मैं मां को भी समझा दूंगी,
पापा भी दौड़े आएंगे मैं उनको गले लगा लूंगी,
हां खुद को भी समझा लूंगी,
मेरे भाई तुम,  राखी की लाज उठा लेना,
सरहद पर सर रहे न रहे तुम पैर न पीछे हटा देना ।
अब मेरी एक खामोशी लिख कर भेज रहा हूं और हां बस तू पढ़ना इसे जब मैं घर आऊंगा ना तो एक आखिरी दफा लड़ना मुझसे ।।
`
  },
  {
    id: 'gazal-2',
    type: 'gazal',
    title: 'जिस्म',
    excerpt: 'A gazal that explores the complexities of love, desire and human body',
    date: '2024-02',
    content: `उस रात की क्या बात थी तेरे जिस्म के मैं पास थी,
तू था नहीं मेरे पास मे तेरी जिस्म बस मेरे साथ थी,
वो जिस्म का जो खेल था क्या उसमें कोई प्रेम था,
गर प्रेम था तो आ जाना तू फिरसे प्यास बुझा जाना,
मेरी आह को मिटा जाना मेरे जिस्म को जला जाना,

मै बोल देती हूं अभी तू फिर बहुत पछताएगा,
मेरी जिस्म तो जल जाएगी और रूह हवा हो जाएगी,
तू पास मेरे फिर आएगा ना फिरसे मुझको पाएगा,
मैं दूर जाऊंगी वहीं जहां प्रेम ना होता हो कहीं,
ये प्रेम बहुत है आवारा जिसमें है मैंने सब हारा,
मैं फिर ना तुझे मिल पाऊंगी अब रूह को मैं बचाऊंगी,
मैं थी परिंदा पर अब नहीं मैं थी तो जिंदा पर अब नहीं।।

उस रात मे जो बात थी तू जो मेरे साथ थी,
मैं था तो तेरे पास मे तेरी सांसे तेरे जज्बात में ,
वो जिस्मों का बस मेल ना था कोई प्यार का गंदा खेल ना था ,
वो रूह की कोई आहट थी ना प्रेम की कोई सजावट थी ,
जो प्यार किया था हमने मिलकर उसमें मेरा कसूर क्या था ।

अहसास मुझे भी है उस पल का तू जन्नत की हूर जो थी,
अब तुझसे थी सब बाते मेरी तू मेरी तकदीर जो थी,
जो मिलना था हम मिले भी थे कुछ शिकवे और कुछ गिले भी थे ,
गर रोका होता तूने मुझको पर इसमें थोड़ा गुरूर जो था ,
मैं लौटा हूं फिर वापस अब हां प्यार मेरा कसूर जो था ,
गर है गुनाह तू प्यार मेरा तो गर्दन हाजिर हैं मेरी ,
तू थी परिंदा तू है परिंदा अब ले पंखे हाजिर है तेरी ।।`
  },
  {
    id: 'gazal-3',
    type: 'gazal',
    title: 'Phir se Sath main rhena ha kya?',
    excerpt: 'Seasons of love come and go, but memories bloom eternal.',
    date: '2023-12',
    content: `फिर से तुमको सुनना है क्या,
ओस की बूंदें चुनना है क्या,
सब कुछ कह के रोक दिया था,
बोलो फिर कुछ कहना है क्या,
अच्छे हैं सब पर तुम ना हो,
फिर से साथ में रहना है क्या,
तुम कहते थे ये पागल लड़का,
फिर से पागल कहना है क्या,
सस्ता सा एक घर था अपना, कमरे छोटे-छोटे थे,
बोलो अब तुम फिर उलझन में रहना है क्या,
कुछ तो बात बनाओ अब तुम, देखो रोना ठीक नहीं,
प्यार में धोखे मिल जाते हैं, मुझसे ये भी सुनना है क्या,
बोलो रोक लिए होते पर ऐसे कहना ठीक नहीं,
बस इतना कह दो माफ करो और मुझ संग तुमको रहना है क्या।।`
  },
  {
    id: 'gazal-4',
    type: 'gazal',
    title: 'Tanhaai Ki Raten',
    excerpt: 'In the depth of lonely nights, memories become our only companions.',
    date: '2024-03',
    content: `Tanhaai ki ratein kaati nahi jaati,
Teri yaad aati hai aur neend udd jaati hai.

Sillte nahin zakhmon ke nishan,
Par dard kam bhi nahi hota.

Waqt bitata hai har ghadi ka intezaar,
Par wo pal kabhi nahi aata.

Tanhaai mein shamil hai dard ki gehrai,
Phir bhi hum jeete rahte hain.`
  },
  // Shayaris
  {
    id: 'shayari-1',
    type: 'shayari',
    title: 'Khamoshi Ki Boli',
    excerpt: 'Sometimes silence speaks louder than words.',
    date: '2024-03',
    featured: true,
    content: `Khamoshi ki boli samjhe wo,
Jo apne dil ki awaazein sun sake.

Aaj kal log shabd se bhare hain,
Magar kehne ko kuch na saka karte hain.

Maine khamosh reh kar bahut kuch kaha,
Par koi sunne wala mila nahi.

Khamoshi bhi ek zubaan hai,
Jo samjhe uski kadar karne waala.`
  },
  {
    id: 'shayari-2',
    type: 'shayari',
    title: 'Zindagi Ke Rang',
    excerpt: 'Life paints its canvas with colors unknown.',
    date: '2024-01',
    content: `Zindagi ke rang alag alag hain,
Kabhi udaas to kabhi khush hain.

Har rang mein ek kahani hai,
Jo apni jagah pe akeli rehti hain.

Hum bhi rang badalte rahe
Aur zindagi humein rang deti rehni.

Kuch rang bane ki hum yaadein,
Kuch rang bane rahe sapne.`
  },
  {
    id: 'shayari-3',
    type: 'shayari',
    title: 'Tere Naam',
    excerpt: 'A name that echoes through the corridors of the heart.',
    date: '2023-11',
    content: `Tere naam dil mein basa ke,
Maine duniya bhula di.

Teri har baat yaad hai,
Par tu yaad nahi aati?

Ye kaisa ajeeb intezaar hai,
Jo aankhon mein nami le aata hai.

Tere naam likh ke mita dete hain,
Phir bhi wahin rehta hai.`
  },
  {
    id: 'shayari-4',
    type: 'shayari',
    title: 'Dil Ki Baat',
    excerpt: 'The heart speaks in whispers that only the soul understands.',
    date: '2024-02',
    content: `Dil ki baat zubaan pe aati nahi,
Aankhon se tapak jaati hai.

Jazbaat ko lafz milte nahi,
To khamoshi mein simat jaate hain.

Kuch rishte judte hain bin bole,
Kuch faasle reh jaate hain bin kahe.

Dil ki baat samjho wo,
Jo adhuri reh kar bhi poori hai.`
  },
  {
    id: 'shayari-5',
    type: 'shayari',
    title: 'Waqt Ka Dastak',
    excerpt: 'Time knocks on doors we thought were closed forever.',
    date: '2024-04',
    content: `Waqt ka dastak koi na rok sake,
Khwahish aankhon mein bhi reh gayi.

Kal ki yaadein aaj ki dastaak pe,
Par aaj bhi kal ka intezaar hai.

Waqt badalta hai, log badalte hain,
Par dil mein kuch purani cheezein rehti hain bani.`
  }
];

// Stories Collection
export const stories: Story[] = [
  {
    id: 'story-1',
    title: 'Ishq se Pare',
    excerpt: 'A tale of love beyond time and space.',
    date: '2024-02',
    category: 'long',
    featured: true,
    readTime: '15 min',
    content: `(इश्क से परे)
स्वरा:
आज ये चाँद कुछ कह रहा है,
जैसे कह रहा है कि मैं इसकी खूबसूरती को
अपने बाँहों में भर के उड़ जाऊँ...
जैसे ये लाल आसमां मुझे पुकार रहा हो...
तुम सुन रहे हो ना, निरंजन?
तुम किधर देख रहे हो?
इस नज़ारे को तो देखो,
जैसे मानो ये पल यहीं रुक गया हो...
सूरज की डूबती किरण और चाँद की शीतलता
मेरी मुट्ठी में कैद होना चाहती है...
निरंजन... निरंजन...
निरंजन (अचानक):
हाँ... जैसे...
जैसे मानो मणिकर्णिका के इस घाट पर
जलती चिताओं में एक अलग चमक पैदा हो रही हो...
स्वरा (चौंकते हुए):
ये क्या... निरंजन!
मानो पाँव तले ज़मीन ही खिसक गई हो...
कैसी बातें कर रहे हो!
ठीक तो हो ना?
निरंजन (संभलते हुए):
हाँ... मैं तो ठीक ही हूँ,
जैसे कुछ हुआ ही ना हो।
मैं तो बस इस शाम की खूबसूरती को निहार रहा था।
और हाँ, इसमें तुम...
तुम तो बेहद खूबसूरत लग रही हो,
जैसे कामदेव ने खुद अपने हाथों से तुम्हें बनाया हो।
तुम्हारे बिना मेरी हर शाम अधूरी है,
जैसे सांसों के बिना ज़िंदगी।
स्वरा (धीरे से):
हाँ-हाँ, समझ गई मैं... पर...
निरंजन (टोकते हुए):
पर! पर क्या, स्वरा?
स्वरा (मुस्कुराते हुए):
पर... तुम्हारे साथ।


(इश्क से परे – भाग 2)
स्वरा (धीरे से):
तुम्हारे साथ...
हाँ, यही तो मैं कहना चाहती थी।
ये चाँद, ये आसमान, ये बहती हवा—
सब अधूरे हैं अगर तुम मेरे पास ना हो।
जैसे नदी बिना किनारे,
जैसे गीत बिना सुर।
निरंजन (गंभीर स्वर में):
स्वरा...
तुम्हारे शब्द मुझे बाँध लेते हैं,
पर देखो, इस घाट की आग भी तो
कितनी सच्ची है।
हर लौ में एक कहानी,
हर राख में एक जीवन।
क्या प्रेम भी उतना ही शाश्वत है
जितना ये मृत्यु?
स्वरा (आँखें नम होकर):
प्रेम मृत्यु से परे है, निरंजन।
ये चाँद हर रात लौट आता है,
ये सूरज हर सुबह जगाता है।
तो क्यों न हम भी
अपने प्रेम को अमर बना दें?
जैसे सांसें कभी थमती नहीं,
वैसे ही मेरा दिल तुम्हारे लिए धड़कता रहेगा।
निरंजन (मुस्कुराते हुए):
तो फिर...
ये शाम, ये घाट, ये चाँद—
सब गवाह बनें हमारे वादे के।
मैं मानता हूँ,
इश्क से परे भी एक इश्क होता है,
जहाँ आत्माएँ मिलती हैं,
और समय ठहर जाता है।
स्वरा (हाथ थामते हुए):
हाँ, निरंजन...
इश्क से परे भी हम साथ हैं।

(इश्क से परे – भाग 3)
निरंजन (धीरे से):
स्वरा...
जब तुमने कहा तुम्हारे साथ,
तो लगा जैसे समय ठहर गया हो।
जैसे गंगा की धारा भी
हमारे वचन को सुनने लगी हो।
क्या तुम वादा करोगी
कि इस जन्म ही नहीं,
हर जन्म में मेरे साथ रहोगी?
स्वरा (आँखें बंद कर, मुस्कुराते हुए):
हाँ, निरंजन...
मैं वादा करती हूँ।
जैसे चाँद हर रात लौटता है,
जैसे सूरज हर सुबह जगाता है,
वैसे ही मैं हर जन्म में
तुम्हारे पास लौटूँगी।
मृत्यु भी हमें अलग नहीं कर पाएगी,
क्योंकि हमारा इश्क
इश्क से परे है।
निरंजन (हाथ जोड़कर आकाश की ओर):
तो आज ये घाट, ये चाँद, ये सितारे—
सब गवाह बनें।
हमारा प्रेम अब सिर्फ सांसों तक सीमित नहीं,
ये आत्माओं का मिलन है।
जैसे राख से उठती लौ,
वैसे ही हर अंत से
हमारा नया आरंभ होगा।
स्वरा (धीरे से उसका हाथ थामते हुए):
हाँ, निरंजन...
अब हम सिर्फ प्रेमी नहीं,
हम अनंत हैं।
इश्क से परे भी,
हम साथ हैं।


(इश्क से परे – भाग 4)
निरंजन (आकाश की ओर देखते हुए):
स्वरा...
क्या तुमने देखा,
ये सितारे भी हमारी ओर झुक आए हैं।
जैसे वे कह रहे हों,
कि प्रेम सिर्फ धरती तक सीमित नहीं,
ये तो आकाश का भी हिस्सा है।
स्वरा (धीरे से):
हाँ, निरंजन...
जब तुम्हारी आँखों में देखती हूँ,
तो लगता है जैसे ब्रह्मांड का हर रहस्य
मेरे सामने खुल रहा हो।
हमारा इश्क अब शरीर तक नहीं,
ये आत्मा का मिलन है।
निरंजन (गंभीर स्वर में):
तो चलो,
आज हम मृत्यु और जीवन की सीमाओं को तोड़ दें।
हमारा प्रेम अब समय से परे है,
जैसे गंगा की धारा अनंत है,
वैसे ही हमारी आत्माएँ भी अनंत हों।
स्वरा (हाथ जोड़कर):
हाँ, निरंजन...
अब हम सिर्फ प्रेमी नहीं,
हम ब्रह्मांड की धड़कन हैं।
हमारा इश्क अब इश्क से परे है,
जहाँ कोई अंत नहीं,
सिर्फ यात्रा है—
अनंत यात्रा।
(इश्क से परे – भाग 5 : अंतिम मोड़)
निरंजन (गंभीर स्वर में):
स्वरा...
क्या तुम महसूस कर रही हो?
ये घाट की लपटें अब हमें नहीं डरातीं,
बल्कि हमें पुकार रही हैं।
जैसे कह रही हों—
आओ, अपने प्रेम को अग्नि में तपाकर
अनंत बना दो।
स्वरा (काँपती आवाज़ में):
निरंजन...
ये अग्नि तो अंत का प्रतीक है,
पर अगर इसमें हमारा प्रेम
और भी उज्ज्वल हो जाए,
तो मैं तैयार हूँ।
क्योंकि मृत्यु से परे भी
हमारा इश्क जीवित रहेगा।
निरंजन (आँखें बंद कर):
तो आज,
हम इस घाट को अपना साक्षी बनाते हैं।
हमारा मिलन अब शरीर का नहीं,
आत्मा का है।
जैसे राख से उठती लौ,
वैसे ही हर जन्म में
हम फिर मिलेंगे।
स्वरा (हाथ थामते हुए):
हाँ, निरंजन...
आज हम मृत्यु को भी चुनौती देते हैं।
हमारा इश्क अब सिर्फ प्रेम नहीं,
ये मुक्ति है।
इश्क से परे भी,
हम साथ रहेंगे—
अनंत, अजर, अमर।
`
  },
  {
    id: 'story-2',
    title: 'The Watchmaker\'s Daughter',
    excerpt: 'In a dusty shop in old Lucknow, time moves differently for those who understand its secrets.',
    date: '2024-01',
    category: 'long',
    readTime: '18 min',
    content: `Nasreen learned to mend timepieces before she learned to read. Her father, Abdul Rasool, was the last of Lucknow's great watchmakers, a man who could hold a hundred delicate pieces in his mind, each gear and spring and pin finding its ordained place in the mechanism of existence.

"Time," he would say, adjusting the regulator on a grandfather clock, "is the only god that asks nothing of us but that we respect it."

Their shop sat on a narrow lane near the Chowk, unchanged for three generations. The front window displayed antique clocks in various states of repair—a cuckoo clock from the Black Forest, a brass ship's chronometer, a porcelain Viennese mantel clock. Inside, the walls lined with wooden shelves held watches of every era, and the air smelled perpetually of brass polish and machine oil.

Nasreen was fifteen when a man in a faded grey kurta appeared at their door one monsoon morning. He carried no watch, no clock, no broken mechanism seeking repair. He carried only a story.

"My father died yesterday," he said, sitting on the wooden stool Nasreen's father offered. "He left me nothing but a letter saying I should find you."

He handed over an envelope addressed in elegant Urdu script, sealed with green wax. Nasreen's father opened it and read silently, his face betraying nothing.

"My grandfather," the young man continued, "Amir Hussain. He said you would know the name."

Nasreen watched her father closely. For a moment—just one moment—something passed through his eyes, some recognition that seemed to age him ten years in a single breath. Then he rose and went to the back of the shop, to the locked cabinet that Nasreen had never been permitted to open.

He returned carrying a wooden box, carved with intricate floral patterns that Nasreen recognized from the old monuments in the old city. He set it on the counter between them and opened it.

Inside rested a pocket watch, unlike any Nasreen had ever seen. The case was silver, tarnished with age but still beautiful. The face bore an enamel painting—two lovers in a Mughal garden, surrounded by nightingales. And on the inside of the case, an inscription: "For A.H., who taught me that even broken things can be made to sing again. Your I.S."

"My father," Nasreen's father said softly, "was I.S. Ibrahim Shah, watchmaker to the nawabs of Awadh. Amir Hussain was his closest friend—until 1857, when everything changed."

He did not need to explain. Nasreen knew enough of history to understand: the British had exiled the last nawab, soldiers had razed whole neighborhoods, and the world that had supported two watchmakers—one Hindu, one Muslim—had collapsed.

"The watch was broken in the violence," her father continued. "My father promised to fix it. But then the family, they moved away, and the promise remained but the family did not."

"My father spent his whole life searching for this watch," the young man said, tears forming in his eyes. "He wanted to give it back to the man his grandfather had loved like a brother."

So Nasreen and her father worked through the night, repairing the watch. And when it finally ticked, when the lovers on the face seemed to breathe in the lamplight, Nasreen understood: time is not only what passes—it is what waits to be redeemed.`
  },
  {
    id: 'story-3',
    title: 'Letters to a Dead Man',
    excerpt: 'A writer keeps returning to the empty house where his mentor once lived, leaving letters in the mailbox that no one ever collects.',
    date: '2023-12',
    category: 'long',
    readTime: '20 min',
    content: `Every month, on the fifteenth, Vikram took the evening train to the small hill station where his mentor had lived. He walked the mile from the station to the white cottage on the edge of the pine forest. The cottage had been locked since the old man's death, sealed by the lawyers and the bank until the disputes could be settled, years now, with no resolution in sight.

Vikram carried a letter with him every time. He would slip it through the brass slot in the wooden door, listen to it fall onto the pile of unpaid bills and official notices inside, and then walk to the cafe on the hill where they used to sit together, discussing fiction and philosophy over tea.

Vikram had been twenty-two when he first wrote to Professor Ashok Chaudhary, asking for guidance on his first novel. He had expected, at most, a polite rejection or a brief word of encouragement. Instead, he received a ten-page letter, single-spaced, analyzing his chapters with a precision that was both devastating and life-giving. For the next decade, they exchanged letters—sometimes weekly, sometimes daily when the work was flowing. They met in person only after Ashok retired to the hills. By then, the letters had formed a language only the two of them understood.

Now Ashok was dead, and Vikram was a published author, acclaimed but empty. The letters he had written as a young man had shaped everything he became. But the letters he wrote now were different. They were not about craft. They were about the woman he had married and lost. They were about his daughter who had stopped calling. They were about the novel he could not finish, the one he knew would be his last.

"Dear Professor," he wrote in his latest letter, "I have been thinking about your theory of endings. You always said that stories do not end—writers simply stop telling them. But what if the writer does not know how to stop? What if every ending feels arbitrary, a betrayal of the truth that life simply continues?"

That evening, after leaving the letter at the cottage, Vikram sat at the cafe and watched the sun set behind the mountains. An elderly waiter, the only one who remained from the old days, brought him tea without being asked.

Vikram looked at the waiter. "The house is still sealed."

"Yes, sir. But someone comes to read the mail."

Vikram set down his cup. "What?"

"Once a month. A young woman. She has a key. She goes in, stays for an hour, and leaves."

Vikram's heart stopped—not from fear, but from something like joy. "A young woman?"

"Your daughter, maybe? Or a granddaughter? She looks a bit like the professor's photographs."

Vikram walked back to the cottage in the fading light. He did not have a key, but the small window in the back, the one that had always been loose, was still loose. He climbed through into the dust and the silence. On the floor, letters lay scattered like fallen leaves—his letters, dozens of them, every one he had left over the past year.

And on the small desk where Ashok used to write, there rested a stack of replies, written in a hand Vikram did not recognize. He picked up the topmost envelope and opened it.

"Dear Vikram," the letter began, "my grandfather asked me before he died to keep reading, because he believed you were still learning. I have been reading you all this time. And now I think it is time you wrote something new, not to him, but to yourself, or perhaps to whoever you need to hear it. He would have said that good stories can take any address, but great stories must find their own way home."

At the bottom of the letter, a phone number in Delhi. A name: "Anjali Chaudhary."

Vikram sat in the dark house among the letters as the night deepened, and for the first time since his mentor's death, he felt story beginning again.`
  },
  {
    id: 'story-4',
    title: 'The River\'s Memory',
    excerpt: "A fisherman finds a woman's belongings washed ashore, leading him on a journey to piece together a life lost.",
    date: '2024-03',
    category: 'short',
    readTime: '8 min',
    content: `The wooden box had been in the water a long time. Ram Prasad knew this by the way the wood had swollen, the brass hinges green with age. He found it caught in his nets one October morning, the river low enough to wade waist-deep, the water clean and cold.

Inside: a faded photograph of a young woman in a white sari, standing before a temple. A silver locket with a lock of hair inside. A bundle of letters tied with ribbon, the ink faded but the paper still holding. A small notebook, handwritten in Hindi, filled with what looked like poems.

Ram Prasad had lived sixty years by this river. He had found many things—bodies, sometimes, in the flood season; belongings that travelers lost on boats; once, a wooden chest of jewelry that the police had claimed. But never something that felt so personal, so deliberately preserved.

He took the box home. His wife, Lakshmi, examined the photograph. "That's the temple in Haridpur," she said. "Fifty years ago, maybe more."

The letters were dated 1972. Written to someone named Sunita, from a man named Anand. Love letters, full of poetry and promise. "I will return when the monsoon ends." "The railway strike cannot last forever." "Meet me where the river bends."

The notebook contained verses, each page dated. The last entry was incomplete: "If you find this, know that I—"

Ram Prasad and Lakshmi spent three months tracing the story. The temple in Haridpur led to an old priest who remembered a woman who came every evening to pray, waiting for someone who never came. The letters mentioned a village near the river's bend—Ram Prasad knew it, had fished those waters.

There, an elderly shopkeeper recalled the story. Sunita had waited thirty years for Anand, who had died in a railway accident in 1973, the news arriving too late. She had walked into the river one monsoon night, carrying only a wooden box. Her body was never found.

Ram Prasad took the box to the temple and gave it to the priest. "For whoever comes looking," he said.

The river keeps many memories. Some, it returns.`
  },
  {
    id: 'story-5',
    title: 'The Perfume of Old Paper',
    excerpt: 'A rare book collector finds a volume that holds more stories between its pages than within its text.',
    date: '2024-04',
    category: 'short',
    readTime: '6 min',
    content: `Hameeda had spent forty years building her collection of Urdu manuscripts. She knew the scent of every era—Mughal paper, with its thick cotton texture and rose-water residue; colonial paper, thin and brittle; the handmade sheets of the 1930s, when paper had become scarce and precious.

But the volume that arrived one Tuesday morning, wrapped in plain brown paper and left at her shop in Chandni Chowk, smelled of something she had never encountered: sandalwood and ink and something else, something like rain on dry earth.

The book was a divan of Ghalib, printed in 1860, rebound by hand. The text was ordinary enough—she had seen dozens like it. But pressed between the pages: train tickets from Lahore to Delhi, dated August 1947. A dried rose, still faintly red. A photograph of a woman reading in a garden. And folded into the back cover, a letter.

"My beloved Fatima,

When you read this, I will already have gone. The trains stop running tomorrow. I could not make you leave your family. I could not ask you to choose. So I leave you this book, and in it, everything I could not say.

Every poem in this divan, I have read imagining your voice. Every margin, I have touched thinking of your hands. The book is yours now. It always was.

I will find you on the other side. Or I will spend my life waiting for the train that brings you back.

Your A.

Hameeda traced the handwriting. She knew what waited for her: hours of searching archives, letters to libraries in Lahore and Delhi, perhaps a journey across the border if the answers led there.

But first, she opened to the first page and read. The perfume of old paper carried more than words. It carried the lives of everyone who had held the book before—their fingerprints, their tears, their hopes.

This book, she decided, would not be sold. It would be read.`
  }
];

export const poetryCollection: PoetryCollection = {
  title: 'Gazal & Shayari',
  description: 'Verses of the soul. This collection preserves handwritten poetry from a timeless tradition—gazals and shayaris that speak of love, loss, and the eternal beauty of the human heart. Each piece carries the weight of centuries of poetic refinement.',
  writings: poems
};

export const storyCollection: StoryCollection = {
  title: 'Stories',
  description: 'Narratives that transport. From partition-era letters to watchmakers in old Lucknow, from river memories to forgotten manuscripts. Each story is a window into lives that echo long after the last word.',
  stories: stories
};

export const quotes: Quote[] = [
  {
    id: 'quote-1',
    text: 'The wound is the place where the Light enters you.',
    author: 'Rumi'
  },
  {
    id: 'quote-2',
    text: 'Every word you write is a seed that someone else will water.',
    author: 'Niranjan'
  },
  {
    id: 'quote-3',
    text: 'We tell ourselves stories in order to live.',
    author: 'Joan Didion'
  },
  {
    id: 'quote-4',
    text: 'Poetry is when an emotion has found its thought and the thought has found words.',
    author: 'Robert Frost'
  },
  {
    id: 'quote-5',
    text: 'A story is a letter that the author writes to themselves, addressed to a time they have not yet reached.',
    author: 'Niranjan'
  },
  {
    id: 'quote-6',
    text: 'The world is not made of atoms; it is made of stories.',
    author: 'Muriel Rukeyser'
  },
  {
    id: 'quote-7',
    text: 'What is written without effort is in general read without pleasure.',
    author: 'Samuel Johnson'
  },
  {
    id: 'quote-8',
    text: 'Words are, in my not-so-humble opinion, our most inexhaustible source of magic.',
    author: 'J.K. Rowling'
  }
];

// Helper functions
export function getPoemById(id: string): Poetry | undefined {
  return poems.find(p => p.id === id);
}

export function getPoemsByType(type: PoetryType): Poetry[] {
  return poems.filter(p => p.type === type);
}

export function getStoryById(id: string): Story | undefined {
  return stories.find(s => s.id === id);
}

export function getStoriesByCategory(category: StoryCategory): Story[] {
  return stories.filter(s => s.category === category);
}

export function getFeaturedPoems(): Poetry[] {
  return poems.filter(p => p.featured);
}

export function getFeaturedStories(): Story[] {
  return stories.filter(s => s.featured);
}

export function getRandomQuote(): Quote {
  return quotes[Math.floor(Math.random() * quotes.length)];
}
