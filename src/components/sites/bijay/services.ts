import { CONTACT, usualPrices, type Lang } from "./content";

/**
 * The repair pages (/tv-repair, /fridge-repair, /washing-machine-repair, and the same under /ne): one page per
 * appliance, written around the faults people describe when they search. To add one: write it here, add it
 * to `repairPages` in content.ts, and add the two small route files. General repair facts only; prices and
 * our own warranty terms live in content.ts. He repairs every brand; never say or imply he is authorised by one.
 */
export type Fault = { q: string; why: string; first: string };
export type ServiceText = {
  title: string;
  description: string;
  name: string;
  eyebrow: string;
  h1: string;
  lead: string;
  faultsH: string;
  faultsLead: string;
  faults: readonly Fault[];
  stop: string;
  faq: readonly (readonly [string, string])[];
};
export type Service = { id: string; slug: string; en: ServiceText; ne: ServiceText };

export const services: readonly Service[] = [
  {
    id: "tv",
    slug: "tv-repair",
    en: {
      title: "TV Repair in Kathmandu, Lalitpur & Bhaktapur | Bijay Electronics",
      description: `TV not turning on, no picture, or lines on the screen? We repair TVs at your home in Kathmandu, Lalitpur and Bhaktapur. Price before work. Call ${CONTACT.phone}.`,
      name: "TV repair",
      eyebrow: "TV bigriyo? We fix it.",
      h1: "TV repair in Kathmandu, Lalitpur and Bhaktapur",
      lead: "TV not turning on, or sound with no picture? A technician can come to your home, find the fault and tell you the price before any work starts.",
      faultsH: "What is your TV doing?",
      faultsLead: "Find your problem below. Try the quick check first, because sometimes the TV itself is fine.",
      faults: [
        { q: "TV not turning on", why: "Often the power board inside the TV, especially after a voltage surge or a power cut. If the red light is on but nothing happens, the main board may be at fault.", first: "Try another wall socket, then the button on the TV instead of the remote." },
        { q: "Sound but no picture", why: "The backlight behind the screen has usually failed. The TV is still working, but there is no light to show the picture.", first: "In a dark room, shine a torch at the screen. If you can faintly see the picture, it is the backlight." },
        { q: "Picture but no sound", why: "Failed speakers, a fault on the main board, or sound being sent to another device.", first: "Check mute, then check in the settings that sound is not going to Bluetooth or a home theatre." },
        { q: "Lines or dark patches on the screen", why: "A loose or damaged screen connection, or a failing panel or backlight.", first: "Open the TV's own menu. If the lines cross the menu too, the fault is in the TV and not the cable or set-top box." },
        { q: "TV keeps turning off or restarting", why: "A weak power board, overheating, unstable voltage, or a software fault on a smart TV.", first: "Turn off the sleep timer, leave space behind the TV for air, and plug it straight into the wall." },
        { q: "Broken or cracked screen", why: "A cracked panel cannot be patched. It has to be replaced, and that is usually the most expensive TV repair.", first: "Send us a photo and the model number on WhatsApp. We will tell you whether it is worth repairing." },
      ],
      stop: "Smoke, a burning smell or a popping sound? Unplug the TV and do not open the back. Parts inside can hold a dangerous charge even when it is unplugged.",
      faq: [
        ["How much does TV repair cost?", `It depends on the fault and the part. ${usualPrices("tv", "en")} We check the TV, tell you the exact price, and start only if you agree. Sending the model number on WhatsApp helps us tell you more before we come.`],
        ["Which TV brands do you repair?", "Every brand, including Samsung, LG, Sony, CG, TCL, Hisense and Himstar. If yours is still under warranty, call the brand's own service centre first, because an outside repair can end the warranty."],
        ["Can you repair my TV at home?", "Many faults can be fixed at your home. If the TV has to come to our workshop, we tell you why first."],
        ["Is it worth repairing an old TV?", "Often yes, when the fault is in the power board or backlight. If the screen itself is broken, a new TV can make more sense, and we will say so."],
      ],
    },
    ne: {
      title: "काठमाडौं, ललितपुर र भक्तपुरमा टिभी मर्मत | बिजय इलेक्ट्रोनिक्स",
      description: `टिभी खुल्दैन, तस्बिर आउँदैन वा स्क्रिनमा धर्का देखिन्छ? काठमाडौं, ललितपुर र भक्तपुरमा घरमै टिभी मर्मत। काम अघि मूल्य। फोन: ${CONTACT.phone}।`,
      name: "टिभी मर्मत",
      eyebrow: "टिभी बिग्रियो? हामी बनाउँछौं।",
      h1: "काठमाडौं, ललितपुर र भक्तपुरमा टिभी मर्मत",
      lead: "टिभी खुल्दैन, वा आवाज आउँछ तर तस्बिर आउँदैन? प्राविधिक तपाईंको घरमै आएर गल्ती पत्ता लगाउँछन् र काम सुरु गर्नुअघि मूल्य बताउँछन्।",
      faultsH: "तपाईंको टिभीमा के समस्या छ?",
      faultsLead: "तल आफ्नो समस्या हेर्नुहोस्। पहिले सजिलो जाँच गर्नुहोस्, कहिलेकाहीँ टिभी ठिकै हुन्छ।",
      faults: [
        { q: "टिभी खुल्दैन", why: "प्रायः टिभीभित्रको पावर बोर्ड बिग्रिएको हुन्छ, विशेष गरी भोल्टेज बढेपछि वा बत्ती गएपछि। रातो बत्ती बलेको छ तर टिभी खुल्दैन भने मेन बोर्डमा समस्या हुन सक्छ।", first: "अर्को सकेटमा जोडेर हेर्नुहोस्, अनि रिमोटको सट्टा टिभीकै बटन थिच्नुहोस्।" },
        { q: "आवाज आउँछ तर तस्बिर आउँदैन", why: "प्रायः स्क्रिनपछाडिको ब्याकलाइट बिग्रिएको हुन्छ। टिभी चलिरहेको हुन्छ, तर तस्बिर देखाउने उज्यालो हुँदैन।", first: "अँध्यारो कोठामा स्क्रिनमा टर्च बाल्नुहोस्। तस्बिर मधुरो देखियो भने समस्या ब्याकलाइटको हो।" },
        { q: "तस्बिर आउँछ तर आवाज आउँदैन", why: "स्पिकर वा मेन बोर्ड बिग्रिएको, वा आवाज अर्को उपकरणमा गइरहेको हुन सक्छ।", first: "म्युट हेर्नुहोस्, अनि सेटिङमा आवाज ब्लुटुथ वा होम थियेटरमा गएको छ कि जाँच्नुहोस्।" },
        { q: "स्क्रिनमा धर्का वा कालो दाग", why: "स्क्रिनको जडान खुकुलो वा बिग्रिएको, वा प्यानल वा ब्याकलाइट बिग्रँदै गएको हुन सक्छ।", first: "टिभीकै मेनु खोल्नुहोस्। मेनुमा पनि धर्का देखियो भने समस्या केबल वा सेट-टप बक्सको होइन, टिभीको हो।" },
        { q: "टिभी आफैं बन्द हुन्छ वा रिस्टार्ट हुन्छ", why: "कमजोर पावर बोर्ड, धेरै तातिने, भोल्टेज घटबढ, वा स्मार्ट टिभीमा सफ्टवेयरको समस्या।", first: "स्लिप टाइमर बन्द गर्नुहोस्, टिभीपछाडि हावा जाने ठाउँ राख्नुहोस्, र सिधै भित्ताको सकेटमा जोड्नुहोस्।" },
        { q: "स्क्रिन फुटेको वा चर्केको", why: "फुटेको प्यानल टाल्न मिल्दैन, फेर्नै पर्छ। टिभी मर्मतमा प्रायः यही सबैभन्दा महँगो हुन्छ।", first: "फोटो र मोडल नम्बर ह्वाट्सएपमा पठाउनुहोस्। मर्मत गर्नु फाइदाजनक छ कि छैन हामी बताउँछौं।" },
      ],
      stop: "धुवाँ, जलेको गन्ध वा पड्केको आवाज आयो? टिभीको प्लग निकाल्नुहोस् र पछाडिको भाग नखोल्नुहोस्। प्लग निकालेपछि पनि भित्र खतरनाक करेन्ट बाँकी हुन सक्छ।",
      faq: [
        ["टिभी मर्मत गर्न कति खर्च लाग्छ?", `गल्ती र पार्टअनुसार फरक पर्छ। ${usualPrices("tv", "ne")} हामी टिभी जाँचेर ठ्याक्कै मूल्य बताउँछौं र तपाईंले हुन्छ भनेपछि मात्र काम सुरु गर्छौं। मोडल नम्बर ह्वाट्सएपमा पठाउनुभयो भने आउनुअघि नै धेरै कुरा बताउन सक्छौं।`],
        ["कुन-कुन ब्रान्डको टिभी मर्मत गर्नुहुन्छ?", "Samsung, LG, Sony, CG, TCL, Hisense र Himstar लगायत सबै ब्रान्डको। वारेन्टी बाँकी छ भने पहिले ब्रान्डकै सर्भिस सेन्टरमा फोन गर्नुहोस्, किनभने बाहिर मर्मत गराउँदा वारेन्टी सकिन सक्छ।"],
        ["घरमै टिभी मर्मत हुन्छ?", "धेरै समस्या घरमै बन्छन्। वर्कसपमा लैजानुपर्ने भए पहिले नै कारण बताउँछौं।"],
        ["पुरानो टिभी मर्मत गर्नु ठिक हो?", "पावर बोर्ड वा ब्याकलाइटको समस्या भए प्रायः ठिकै हुन्छ। स्क्रिन नै फुटेको भए नयाँ टिभी किन्नु उपयुक्त हुन सक्छ, र हामी त्यो पनि भन्छौं।"],
      ],
    },
  },
  {
    id: "fridge",
    slug: "fridge-repair",
    en: {
      title: "Fridge Repair in Kathmandu, Lalitpur & Bhaktapur | Bijay Electronics",
      description: `Fridge not cooling, leaking or icing up? Refrigerator repair and gas refill at your home in Kathmandu, Lalitpur and Bhaktapur. Price before work. Call ${CONTACT.phone}.`,
      name: "Fridge repair",
      eyebrow: "Fridge bigriyo? We fix it.",
      h1: "Fridge repair in Kathmandu, Lalitpur and Bhaktapur",
      lead: "Fridge not cooling, leaking or covered in ice? A technician can come to your home, find the fault and tell you the price before any work starts.",
      faultsH: "What is your fridge doing?",
      faultsLead: "Find your problem below. Try the quick check first, and keep the door closed so the food stays cold.",
      faults: [
        { q: "Fridge not cooling", why: "Dirty coils, a failed fan or thermostat, low gas from a leak, or a compressor that is not starting.", first: "Check the temperature setting and leave a gap behind the fridge. If the light inside is off too, try another socket." },
        { q: "Freezer is cold but the fridge is warm", why: "Cold air is not reaching the lower part. Usually ice is blocking the air path, or the fan has stopped.", first: "Move food away from the air vents at the back and make sure the door closes fully." },
        { q: "Too much ice in the freezer", why: "Warm air getting in through a worn door seal, or a fault in the automatic defrost.", first: "Close the door on a piece of paper. If it slides out easily, the seal is weak. Never chip the ice with a knife." },
        { q: "Water leaking from the fridge", why: "Most often a blocked drain at the back, so melted ice runs inside or onto the floor.", first: "Look for a small drain hole at the back inside the fridge and clear any food from it." },
        { q: "Fridge making a loud noise", why: "A worn fan, a loose part, or a compressor that is struggling. A soft hum and an occasional click are normal.", first: "Make sure the fridge stands level and is not touching the wall." },
        { q: "Fridge runs all the time or gives a shock", why: "Constant running can mean low gas, dirty coils or a weak door seal. A shock means an earthing or wiring fault.", first: "If you feel any shock, switch it off at the wall, do not touch it again, and call us." },
      ],
      stop: "Smell gas or something burning? Do not touch any switch near the fridge. Open the windows, turn off the main supply if you can reach it safely, and call us. Many newer fridges use a gas that can catch fire.",
      faq: [
        ["How much does fridge repair cost?", `It depends on the fault and the part. ${usualPrices("fridge", "en")} We check the fridge, tell you the exact price, and start only if you agree.`],
        ["Which fridge brands do you repair?", "Every brand, including Samsung, LG, Whirlpool, CG, Haier, Godrej and Himstar. If yours is still under warranty, call the brand's own service centre first, because an outside repair can end the warranty."],
        ["Does my fridge need a gas refill?", "Only if gas has leaked. A fridge does not use up its gas, so the leak has to be found and closed first. Otherwise the refill will not last."],
        ["Can you repair my fridge at home?", "Most fridge faults can be checked and fixed where the fridge stands. If it has to come to our workshop, we tell you why first."],
        ["What should I do with the food?", "Keep the door closed. Food stays cold for about 4 hours in a closed fridge, and longer in a full freezer. After that, move milk, meat and cooked food somewhere cold."],
      ],
    },
    ne: {
      title: "काठमाडौं, ललितपुर र भक्तपुरमा फ्रिज मर्मत | बिजय इलेक्ट्रोनिक्स",
      description: `फ्रिज चिसो हुँदैन, पानी चुहिन्छ वा बरफ जम्छ? काठमाडौं, ललितपुर र भक्तपुरमा घरमै फ्रिज मर्मत र ग्यास भर्ने सेवा। काम अघि मूल्य। फोन: ${CONTACT.phone}।`,
      name: "फ्रिज मर्मत",
      eyebrow: "फ्रिज बिग्रियो? हामी बनाउँछौं।",
      h1: "काठमाडौं, ललितपुर र भक्तपुरमा फ्रिज मर्मत",
      lead: "फ्रिज चिसो हुँदैन, पानी चुहिन्छ वा बरफ धेरै जम्छ? प्राविधिक तपाईंको घरमै आएर गल्ती पत्ता लगाउँछन् र काम सुरु गर्नुअघि मूल्य बताउँछन्।",
      faultsH: "तपाईंको फ्रिजमा के समस्या छ?",
      faultsLead: "तल आफ्नो समस्या हेर्नुहोस्। पहिले सजिलो जाँच गर्नुहोस्, र खाना चिसो राख्न ढोका बन्द राख्नुहोस्।",
      faults: [
        { q: "फ्रिज चिसो हुँदैन", why: "क्वाइलमा धुलो, पंखा वा थर्मोस्ट्याट बिग्रिएको, ग्यास चुहिएर कम भएको, वा कम्प्रेसर नचलेको हुन सक्छ।", first: "तापक्रमको सेटिङ हेर्नुहोस् र फ्रिजपछाडि खाली ठाउँ राख्नुहोस्। भित्रको बत्ती पनि बल्दैन भने अर्को सकेटमा जोडेर हेर्नुहोस्।" },
        { q: "फ्रिजर चिसो छ तर तल चिसो हुँदैन", why: "चिसो हावा तलसम्म पुगेको हुँदैन। प्रायः बरफले हावा जाने बाटो थुनेको वा पंखा रोकिएको हुन्छ।", first: "पछाडिको हावा आउने प्वालबाट खाना हटाउनुहोस् र ढोका राम्ररी बन्द भएको हेर्नुहोस्।" },
        { q: "फ्रिजरमा धेरै बरफ जम्छ", why: "ढोकाको रबर खिइएर तातो हावा पसेको, वा आफैं बरफ पगाल्ने प्रणाली बिग्रिएको हुन सक्छ।", first: "ढोकामा कागज च्यापेर बन्द गर्नुहोस्। कागज सजिलै निस्कियो भने रबर कमजोर छ। चक्कुले बरफ कहिल्यै नखोप्नुहोस्।" },
        { q: "फ्रिजबाट पानी चुहिन्छ", why: "प्रायः पछाडिको पानी जाने प्वाल थुनिएर पग्लेको बरफको पानी भित्र वा भुइँमा बग्छ।", first: "फ्रिजभित्र पछाडिपट्टिको सानो प्वाल हेर्नुहोस् र त्यहाँ अड्किएको खाना हटाउनुहोस्।" },
        { q: "फ्रिजबाट ठूलो आवाज आउँछ", why: "पंखा खिइएको, कुनै भाग खुकुलो भएको, वा कम्प्रेसरलाई गाह्रो भएको हुन सक्छ। हल्का आवाज र कहिलेकाहीँको क्लिक सामान्य हो।", first: "फ्रिज सिधा बसेको र भित्तामा नछोएको हेर्नुहोस्।" },
        { q: "फ्रिज लगातार चल्छ वा करेन्ट लाग्छ", why: "लगातार चल्नुको कारण कम ग्यास, क्वाइलमा धुलो वा कमजोर रबर हुन सक्छ। करेन्ट लाग्नु अर्थिङ वा वायरिङको समस्या हो।", first: "अलिकति पनि करेन्ट लाग्यो भने भित्ताको स्विच बन्द गर्नुहोस्, फेरि नछुनुहोस्, र हामीलाई फोन गर्नुहोस्।" },
      ],
      stop: "ग्यास वा केही जलेको गन्ध आयो? फ्रिजनजिकको कुनै स्विच नछुनुहोस्। झ्याल खोल्नुहोस्, सुरक्षित रूपमा पुग्न सकिन्छ भने मेन स्विच बन्द गर्नुहोस्, र हामीलाई फोन गर्नुहोस्। धेरै नयाँ फ्रिजमा आगो लाग्न सक्ने ग्यास हुन्छ।",
      faq: [
        ["फ्रिज मर्मत गर्न कति खर्च लाग्छ?", `गल्ती र पार्टअनुसार फरक पर्छ। ${usualPrices("fridge", "ne")} हामी फ्रिज जाँचेर ठ्याक्कै मूल्य बताउँछौं र तपाईंले हुन्छ भनेपछि मात्र काम सुरु गर्छौं।`],
        ["कुन-कुन ब्रान्डको फ्रिज मर्मत गर्नुहुन्छ?", "Samsung, LG, Whirlpool, CG, Haier, Godrej र Himstar लगायत सबै ब्रान्डको। वारेन्टी बाँकी छ भने पहिले ब्रान्डकै सर्भिस सेन्टरमा फोन गर्नुहोस्, किनभने बाहिर मर्मत गराउँदा वारेन्टी सकिन सक्छ।"],
        ["मेरो फ्रिजमा ग्यास भर्नुपर्छ?", "ग्यास चुहिएको भए मात्र। फ्रिजको ग्यास चलाउँदैमा सकिँदैन, त्यसैले पहिले चुहिएको ठाउँ पत्ता लगाएर बन्द गर्नुपर्छ। नत्र भरेको ग्यास टिक्दैन।"],
        ["घरमै फ्रिज मर्मत हुन्छ?", "फ्रिजका धेरैजसो समस्या घरमै जाँचेर बनाउन सकिन्छ। वर्कसपमा लैजानुपर्ने भए पहिले नै कारण बताउँछौं।"],
        ["भित्रको खाना के गर्ने?", "ढोका बन्द राख्नुहोस्। बन्द फ्रिजमा खाना करिब ४ घण्टा चिसो रहन्छ, भरिएको फ्रिजरमा अझ बढी। त्यसपछि दूध, मासु र पकाएको खाना अर्को चिसो ठाउँमा सार्नुहोस्।"],
      ],
    },
  },
  {
    id: "washing",
    slug: "washing-machine-repair",
    en: {
      title: "Washing Machine Repair in Kathmandu & Bhaktapur | Bijay Electronics",
      description: `Washing machine not spinning, draining or starting? We repair it at your home in Kathmandu, Lalitpur and Bhaktapur. Price before work. Call ${CONTACT.phone}.`,
      name: "Washing machine repair",
      eyebrow: "Washing machine bigriyo? We fix it.",
      h1: "Washing machine repair in Kathmandu, Lalitpur and Bhaktapur",
      lead: "Machine not spinning, or stopped with water inside? A technician can come to your home, find the fault and tell you the price before any work starts.",
      faultsH: "What is your washing machine doing?",
      faultsLead: "Find your problem below. Try the quick check first, and unplug the machine before you touch any pipe or filter.",
      faults: [
        { q: "Washing machine not spinning", why: "A worn belt, a faulty lid or door switch, a motor fault, or water that has not drained. Most machines will not spin while they are full.", first: "Take out some clothes, spread the rest evenly and run spin only." },
        { q: "Water not draining", why: "A blocked filter or drain pipe, or a failed drain pump.", first: "Straighten the drain pipe. If your machine has a filter at the bottom, put a towel down and clean it." },
        { q: "Washing machine not starting", why: "The door or lid lock, the power supply or the control board.", first: "Close the door until it clicks, open the water tap, and try another socket." },
        { q: "Water not filling, or filling slowly", why: "Low water pressure, a blocked inlet filter, or a faulty inlet valve.", first: "Check that the tank has water and the tap is fully open, then look for a bend in the inlet pipe." },
        { q: "Leaking water", why: "A loose pipe, a worn door seal, or a leaking pump or tub.", first: "Tighten the pipe at the tap by hand and use less detergent. Too much foam can overflow." },
        { q: "Loud noise or heavy shaking", why: "Worn bearings, weak suspension, or a coin or button caught near the drum.", first: "Check that all four feet touch the floor and the clothes are not bunched on one side." },
      ],
      stop: "Getting a shock from the machine, or is there water near the plug? Do not touch the machine. Switch off the main supply first, then call us.",
      faq: [
        ["How much does washing machine repair cost?", `It depends on the fault and the part. ${usualPrices("washing", "en")} We check the machine, tell you the exact price, and start only if you agree.`],
        ["Which washing machine brands do you repair?", "Every brand, including Samsung, LG, Whirlpool, IFB, Haier, CG and Bosch. If yours is still under warranty, call the brand's own service centre first, because an outside repair can end the warranty."],
        ["Can you repair my washing machine at home?", "Most faults can be fixed where the machine stands. If it has to come to our workshop, we tell you why first."],
        ["My machine shows an error code. What should I do?", "Write the code down, or send us a photo of it on WhatsApp with the brand and model. It helps us find the fault faster."],
        ["My clothes are stuck inside. How do I open the door?", "Switch the machine off, unplug it and wait a few minutes, because many doors unlock on their own. If there is still water inside, do not force the door. Call us."],
      ],
    },
    ne: {
      title: "काठमाडौं र भक्तपुरमा वासिङ मेसिन मर्मत | बिजय इलेक्ट्रोनिक्स",
      description: `वासिङ मेसिन घुम्दैन, पानी निस्कँदैन वा चल्दैन? काठमाडौं, ललितपुर र भक्तपुरमा घरमै मर्मत। काम अघि मूल्य। फोन: ${CONTACT.phone}।`,
      name: "वासिङ मेसिन मर्मत",
      eyebrow: "वासिङ मेसिन बिग्रियो? हामी बनाउँछौं।",
      h1: "काठमाडौं, ललितपुर र भक्तपुरमा वासिङ मेसिन मर्मत",
      lead: "मेसिन घुम्दैन, वा भित्र पानी भरिएरै रोकियो? प्राविधिक तपाईंको घरमै आएर गल्ती पत्ता लगाउँछन् र काम सुरु गर्नुअघि मूल्य बताउँछन्।",
      faultsH: "तपाईंको वासिङ मेसिनमा के समस्या छ?",
      faultsLead: "तल आफ्नो समस्या हेर्नुहोस्। पहिले सजिलो जाँच गर्नुहोस्, र पाइप वा फिल्टर छुनुअघि प्लग निकाल्नुहोस्।",
      faults: [
        { q: "वासिङ मेसिन घुम्दैन", why: "बेल्ट खिइएको, ढोकाको स्विच वा मोटर बिग्रिएको, वा पानी ननिस्किएको हुन सक्छ। पानी भरिएको बेला धेरैजसो मेसिन स्पिन हुँदैनन्।", first: "केही लुगा निकाल्नुहोस्, बाँकी बराबर फैलाउनुहोस् र स्पिन मात्र चलाएर हेर्नुहोस्।" },
        { q: "पानी निस्कँदैन", why: "फिल्टर वा पानी जाने पाइप थुनिएको, वा ड्रेन पम्प बिग्रिएको हुन सक्छ।", first: "पाइप बाङ्गिएको भए सिधा गर्नुहोस्। मेसिनको तल फिल्टर छ भने तौलिया ओछ्याएर सफा गर्नुहोस्।" },
        { q: "वासिङ मेसिन चल्दैन", why: "ढोकाको लक, बिजुली वा कन्ट्रोल बोर्डको समस्या हुन सक्छ।", first: "क्लिक आवाज आउने गरी ढोका बन्द गर्नुहोस्, धारा खोल्नुहोस् र अर्को सकेटमा जोडेर हेर्नुहोस्।" },
        { q: "पानी भरिँदैन वा ढिलो भरिन्छ", why: "पानीको प्रेसर कम, पानी आउने फिल्टर थुनिएको, वा भल्भ बिग्रिएको हुन सक्छ।", first: "ट्याङ्कीमा पानी छ र धारा पूरै खुला छ कि हेर्नुहोस्, अनि पाइप बाङ्गिएको छ कि जाँच्नुहोस्।" },
        { q: "पानी चुहिन्छ", why: "पाइप खुकुलो, ढोकाको रबर खिइएको, वा पम्प वा टब चुहिएको हुन सक्छ।", first: "धारामा जोडिएको पाइप हातले कस्नुहोस् र साबुन कम हाल्नुहोस्। धेरै फिँज भए बाहिर पोखिन सक्छ।" },
        { q: "ठूलो आवाज आउँछ वा धेरै हल्लिन्छ", why: "बेरिङ खिइएको, सस्पेन्सन कमजोर, वा ड्रमनजिक सिक्का वा टाँक अड्किएको हुन सक्छ।", first: "चारै खुट्टा भुइँमा टेकेको र लुगा एकातिर नथुप्रिएको हेर्नुहोस्।" },
      ],
      stop: "मेसिनबाट करेन्ट लाग्छ, वा प्लगनजिक पानी छ? मेसिन नछुनुहोस्। पहिले मेन स्विच बन्द गर्नुहोस्, अनि हामीलाई फोन गर्नुहोस्।",
      faq: [
        ["वासिङ मेसिन मर्मत गर्न कति खर्च लाग्छ?", `गल्ती र पार्टअनुसार फरक पर्छ। ${usualPrices("washing", "ne")} हामी मेसिन जाँचेर ठ्याक्कै मूल्य बताउँछौं र तपाईंले हुन्छ भनेपछि मात्र काम सुरु गर्छौं।`],
        ["कुन-कुन ब्रान्डको वासिङ मेसिन मर्मत गर्नुहुन्छ?", "Samsung, LG, Whirlpool, IFB, Haier, CG र Bosch लगायत सबै ब्रान्डको। वारेन्टी बाँकी छ भने पहिले ब्रान्डकै सर्भिस सेन्टरमा फोन गर्नुहोस्, किनभने बाहिर मर्मत गराउँदा वारेन्टी सकिन सक्छ।"],
        ["घरमै वासिङ मेसिन मर्मत हुन्छ?", "धेरैजसो समस्या घरमै बन्छन्। वर्कसपमा लैजानुपर्ने भए पहिले नै कारण बताउँछौं।"],
        ["मेसिनमा एरर कोड देखिन्छ, के गर्ने?", "कोड टिप्नुहोस्, वा ब्रान्ड र मोडलसहित त्यसको फोटो ह्वाट्सएपमा पठाउनुहोस्। गल्ती छिटो पत्ता लगाउन सजिलो हुन्छ।"],
        ["लुगा भित्रै अड्कियो, ढोका कसरी खोल्ने?", "मेसिन बन्द गर्नुहोस्, प्लग निकाल्नुहोस् र केही मिनेट पर्खनुहोस्, धेरै ढोका आफैं खुल्छन्। भित्र पानी बाँकी छ भने जबर्जस्ती नखोल्नुहोस्। हामीलाई फोन गर्नुहोस्।"],
      ],
    },
  },
];

export function getService(slug: string): Service {
  const s = services.find((x) => x.slug === slug);
  if (!s) throw new Error(`No service page called ${slug}`);
  return s;
}

/** The address of a repair page in one language. */
export const servicePath = (slug: string, lang: Lang) => (lang === "ne" ? `/ne/${slug}` : `/${slug}`);
