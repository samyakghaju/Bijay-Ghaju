/* Bijay Electronics: every word on the page (English and Nepali), the repairs and the contact details.
   A plain module, so server code (metadata, structured data, llms.txt) and browser code read the same text. */

/** Bijay Electronics' contact details: every call, WhatsApp, area and address on the page reads from here. */
export const CONTACT = {
  phone: "9840051000",
  whatsapp: "9779840051000", // with Nepal's country code, for wa.me links
  areas: { en: "Kathmandu, Lalitpur and Bhaktapur", ne: "काठमाडौं, ललितपुर र भक्तपुर" },
  office: { en: "Near Himchuli Academy, Madhyapur Thimi, Bhaktapur", ne: "हिमचुली एकेडेमी नजिक, मध्यपुर थिमि, भक्तपुर" },
  officeMap: "https://share.google/rYQYcVro8bQdv3sx8", // the Google Business listing
  facebook: "https://www.facebook.com/bijayrepair/",
  opens: "07:00", // the same hours as below, in the form search engines read
  closes: "20:00",
  hours: { en: "7 AM to 8 PM", ne: "बिहान ७ बजेदेखि बेलुका ८ बजेसम्म" },
};

export type Lang = "en" | "ne";

/** What a home visit and check usually costs, in rupees: the price list and the FAQ both read it. */
const VISIT_NPR = "500";

export const dict = {
  en: {
    skip: "Skip to content",
    nav: { repairs: "Repairs", how: "How it works", prices: "Prices", about: "About", faq: "FAQ", areas: "Areas", contact: "Contact" },
    langSwitch: "नेपाली",
    langSwitchLabel: "नेपालीमा हेर्नुहोस् (View in Nepali)",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    onThisPage: "On this page",
    book: "Book a repair",
    call: "Call us",
    contactBtn: "Contact",
    hero: {
      eyebrow: "20+ years of TV, fridge and washing machine repair",
      h1a: "Broken TV or fridge?",
      h1b: "We fix it.",
      lead: "Bring it to our shop or book a technician to your home. We check it, quote it, then repair it.",
      ticks: ["Price agreed before work starts", "30-day repair warranty", "Home visits across Kathmandu, Lalitpur and Bhaktapur"],
    },
    booking: {
      h2: "Book a repair",
      lead: "Fill this in and we'll call you back to confirm the price. It takes less than a minute.",
      name: "Your name",
      phone: "Mobile number",
      phoneHint: "We'll call you on this number",
      device: "What needs fixing?",
      devicePick: "Choose a device",
      deviceOther: "Something else",
      problem: "What's wrong with it?",
      placeholder: 'e.g. "It turns on but there is no picture"',
      area: "Your area",
      areas: { Kathmandu: "Kathmandu", Lalitpur: "Lalitpur", Bhaktapur: "Bhaktapur" },
      visit: "Where should we fix it?",
      visitHome: "Come to my home",
      visitShop: "I'll bring it to the shop",
      when: "When suits you?",
      whenOpts: { today: "Today", tomorrow: "Tomorrow", week: "This week", any: "Any time" },
      address: "Address or nearby landmark",
      optional: "optional",
      submit: "Send booking",
      sending: "Sending…",
      err: {
        name: "Write your name.",
        phone: "Enter a 10-digit mobile number starting with 9.",
        device: "Choose what needs fixing.",
        problem: "Tell us briefly what's wrong.",
        fix: "Please check the fields marked in red.",
      },
      doneTitle: "Booking sent",
      doneBody: "Thank you, {name}. We'll call you on {phone} soon to confirm the price.",
      doneFaster: "Need it sooner? Call us on",
      another: "Book another repair",
      failed: "We couldn't send your booking just now. Call or WhatsApp us and we'll book it straight away:",
      whatsapp: "Send on WhatsApp",
    },
    repairs: {
      h2: "What we repair",
      lead: "Home appliances, gadgets and electrical work. If it runs on electricity, ask us. Prices show where a repair usually starts.",
      bookThis: "Book",
      from: (npr: string) => `From NPR ${npr}`,
      groups: { home: "Home appliances", gadgets: "Electronics and gadgets", electrical: "Electrical work" },
      emergencyTitle: "Emergency electrical support",
      emergencyText: "Sparks, a burning smell, power gone in part of the house, or a main switch that keeps tripping. Switch off the main supply first, then call us.",
      emergencyCall: "Call for emergency help",
      emergencyNoPhone: "Get emergency help",
      missing: "Don't see your device?",
      missingAsk: "Ask us",
    },
    service: { crumbs: "You are here", home: "Home", first: "Check first:", more: "Something else broken?", all: "All repairs", guides: "Common problems and what to check first:" },
    proof: [
      ["20+", "years fixing electronics"],
      ["20,000+", "repairs done"],
      ["14", "kinds of repair"],
      ["3", "districts: Kathmandu, Lalitpur, Bhaktapur"],
    ],
    about: {
      h2: "20 years of fixing things properly",
      p1: "Bijay Electronics is run by Bijay Ghaju, who has repaired electronics for more than 20 years. We fix the TVs, fridges, washing machines and wiring of homes and shops across Kathmandu, Lalitpur and Bhaktapur.",
      p2: "That time shows in the work. We find the real fault instead of guessing, we tell you the price before we start, and we would rather repair a part than sell you a new machine.",
      points: [
        ["Found, not guessed", "Two decades of seeing the same faults means we know where to look."],
        ["Price before work", "You hear the cost first, and you decide."],
        ["Repair before replace", "A new machine only when a repair truly isn't worth it."],
      ],
      years: "years",
    },
    areasSec: {
      h2: "Electronics repair across the valley",
      lead: "We come to homes, offices and shops all over Kathmandu, Lalitpur and Bhaktapur. These are some of the places we visit most.",
      more: "…and everywhere else in the district.",
      districts: [
        ["Kathmandu", "TV, fridge and electrical repair in Kathmandu", "Koteshwor, Baneshwor, Kalanki, Chabahil, Boudha, Maharajgunj, Balaju, Kirtipur, Budhanilkantha, Thamel"],
        ["Lalitpur", "Electronics and appliance repair in Lalitpur", "Patan, Jawalakhel, Pulchowk, Kupondole, Satdobato, Imadol, Lubhu, Godawari"],
        ["Bhaktapur", "Repairs in Bhaktapur, from our office in Thimi", "Madhyapur Thimi, Lokanthali, Kausaltar, Gatthaghar, Sallaghari, Suryabinayak, Bhaktapur Durbar Square area, Changunarayan"],
      ],
    },
    faq: {
      h2: "Questions people ask",
      items: [
        ["Do I pay before you fix it?", "No. We check the fault and tell you the price first. You pay once the repair is done and tested in front of you."],
        ["Is there a charge just to check it?", `A home visit and check is usually NPR ${VISIT_NPR}. We confirm the exact amount on the phone first, and nobody comes until you say yes to it.`],
        ["Is there a warranty on the repair?", "Yes, 30 days. If the same fault comes back in that time, we fix it again free, including the part we fitted. New faults, water damage and voltage damage are not covered."],
        ["Which areas do you come to?", "Anywhere in Kathmandu, Lalitpur and Bhaktapur. You can also bring your device to our office near Himchuli Academy, Madhyapur Thimi, Bhaktapur. Please call before you come."],
        ["How long does a repair take?", "Small faults are often fixed on the spot. If a part has to be ordered, we tell you how long it will take before we start."],
        ["Which brands do you repair?", "Every brand, including older and less common models. Tell us the make and model when you book and we'll tell you straight away."],
        ["What if it can't be repaired?", "We tell you honestly and explain your options, including whether a replacement makes more sense."],
        ["When are you open?", "From 7 AM to 8 PM. Call 9840051000 or send a WhatsApp message any time and we'll reply in opening hours."],
      ],
    },
    reviews: { h2: "What customers say" },
    prices: {
      h2: "What repairs usually cost",
      lead: "Usual prices, with the part and the work. Your exact price depends on the model and the fault. We tell you before we start.",
      warrantyH: "30-day repair warranty",
      warranty: "If the same fault comes back within 30 days, we fix it again free, including the part we fitted. New faults, water damage and voltage damage are not covered.",
    },
    how: {
      h2: "How a repair works",
      lead: "No guessing about the cost. You say yes to the price before we start.",
      steps: [
        ["Tell us the problem", "Book online, call us, or bring it to the shop."],
        ["We find the fault", "A technician checks it at your home or in our workshop."],
        ["You approve the price", "We tell you the cost first. No surprise charges."],
        ["Fixed and tested", "We test it with you before you pay."],
      ],
    },
    contact: {
      h2: "Talk to Bijay Ghaju",
      lead: "Call, message, or visit the shop. Tell us what's broken and we'll tell you what it takes to fix it.",
      phone: "Phone",
      whatsapp: "WhatsApp",
      areas: "We come to",
      office: "Office",
      officeNote: "Please call before you come.",
      hours: "Opening hours",
      map: "Open in Google Maps",
      chat: "Chat on WhatsApp",
      facebook: "Facebook page",
      photo: "Bijay Ghaju on the phone",
    },
    foot: {
      statement: "Electronics and electrical repair, at our shop or at your home.",
      links: "On this page",
      reach: "Reach us",
      rights: "Bijay Electronics",
    },
    waLabel: "Chat with Bijay Electronics on WhatsApp",
  },
  ne: {
    skip: "मुख्य भागमा जानुहोस्",
    nav: { repairs: "मर्मत सेवा", how: "प्रक्रिया", prices: "मूल्य", about: "हाम्रोबारे", faq: "प्रश्नोत्तर", areas: "सेवा क्षेत्र", contact: "सम्पर्क" },
    langSwitch: "English",
    langSwitchLabel: "View in English (अंग्रेजीमा हेर्नुहोस्)",
    openMenu: "मेनु खोल्नुहोस्",
    closeMenu: "मेनु बन्द गर्नुहोस्",
    onThisPage: "यस पेजमा",
    book: "मर्मत बुक गर्नुहोस्",
    call: "फोन गर्नुहोस्",
    contactBtn: "सम्पर्क",
    hero: {
      eyebrow: "२० वर्षभन्दा बढी टिभी, फ्रिज र वासिङ मेसिन मर्मत",
      h1a: "टिभी वा फ्रिज बिग्रियो?",
      h1b: "हामी बनाउँछौं।",
      lead: "हाम्रो पसलमा ल्याउनुहोस् वा घरमै प्राविधिक बोलाउनुहोस्। हामी जाँच्छौं, मूल्य बताउँछौं, अनि मर्मत गर्छौं।",
      ticks: ["काम सुरु गर्नुअघि नै मूल्य तय", "३० दिनको मर्मत वारेन्टी", "काठमाडौं, ललितपुर र भक्तपुरभरि घरमै सेवा"],
    },
    booking: {
      h2: "मर्मत बुक गर्नुहोस्",
      lead: "यो फारम भर्नुहोस्, मूल्य पक्का गर्न हामी फोन गर्छौं। एक मिनेट पनि लाग्दैन।",
      name: "तपाईंको नाम",
      phone: "मोबाइल नम्बर",
      phoneHint: "हामी यही नम्बरमा फोन गर्छौं",
      device: "के मर्मत गर्नुपर्छ?",
      devicePick: "उपकरण छान्नुहोस्",
      deviceOther: "अरू केही",
      problem: "के समस्या छ?",
      placeholder: 'जस्तै: "खुल्छ तर तस्बिर आउँदैन"',
      area: "तपाईंको क्षेत्र",
      areas: { Kathmandu: "काठमाडौं", Lalitpur: "ललितपुर", Bhaktapur: "भक्तपुर" },
      visit: "कहाँ मर्मत गर्ने?",
      visitHome: "मेरो घरमा आउनुहोस्",
      visitShop: "म पसलमा ल्याउँछु",
      when: "कहिले मिल्छ?",
      whenOpts: { today: "आज", tomorrow: "भोलि", week: "यो हप्ता", any: "जुनसुकै बेला" },
      address: "ठेगाना वा नजिकको चिनारी",
      optional: "ऐच्छिक",
      submit: "बुकिङ पठाउनुहोस्",
      sending: "पठाउँदै…",
      err: {
        name: "आफ्नो नाम लेख्नुहोस्।",
        phone: "९ बाट सुरु हुने १० अङ्कको मोबाइल नम्बर लेख्नुहोस्।",
        device: "के मर्मत गर्नुपर्छ, छान्नुहोस्।",
        problem: "के समस्या छ, छोटकरीमा लेख्नुहोस्।",
        fix: "रातो देखाइएका ठाउँ जाँच्नुहोस्।",
      },
      doneTitle: "बुकिङ पठाइयो",
      doneBody: "धन्यवाद, {name}। मूल्य पक्का गर्न हामी छिट्टै {phone} मा फोन गर्छौं।",
      doneFaster: "अझ छिटो चाहिन्छ? यो नम्बरमा फोन गर्नुहोस्:",
      another: "अर्को मर्मत बुक गर्नुहोस्",
      failed: "अहिले बुकिङ पठाउन सकिएन। फोन वा ह्वाट्सएप गर्नुहोस्, हामी तुरुन्तै बुक गरिदिन्छौं:",
      whatsapp: "ह्वाट्सएपमा पठाउनुहोस्",
    },
    repairs: {
      h2: "हामी के-के मर्मत गर्छौं",
      lead: "घरायसी उपकरण, ग्याजेट र बिजुलीको काम। बिजुलीले चल्ने जे पनि हो, हामीलाई सोध्नुहोस्। यहाँ सुरु हुने सामान्य मूल्य छ।",
      bookThis: "बुक",
      from: (npr: string) => `रु ${npr} देखि`,
      groups: { home: "घरायसी उपकरण", gadgets: "इलेक्ट्रोनिक्स र ग्याजेट", electrical: "बिजुलीको काम" },
      emergencyTitle: "आपत्कालीन बिजुली सेवा",
      emergencyText: "स्पार्क, जलेको गन्ध, घरको केही भागमा बत्ती गएको, वा मेन स्विच बारम्बार ट्रिप हुने। पहिले मेन स्विच बन्द गर्नुहोस्, अनि हामीलाई फोन गर्नुहोस्।",
      emergencyCall: "आपत्कालीन सहयोगका लागि फोन गर्नुहोस्",
      emergencyNoPhone: "आपत्कालीन सहयोग लिनुहोस्",
      missing: "तपाईंको उपकरण यहाँ छैन?",
      missingAsk: "हामीलाई सोध्नुहोस्",
    },
    service: { crumbs: "तपाईं यहाँ हुनुहुन्छ", home: "गृहपृष्ठ", first: "पहिले जाँच्नुहोस्:", more: "अरू केही बिग्रियो?", all: "सबै मर्मत सेवा", guides: "सामान्य समस्या र पहिले के जाँच्ने:" },
    proof: [
      ["२०+", "वर्षदेखि इलेक्ट्रोनिक्स मर्मत"],
      ["२०,०००+", "मर्मत सम्पन्न"],
      ["१४", "प्रकारका मर्मत सेवा"],
      ["३", "जिल्ला: काठमाडौं, ललितपुर, भक्तपुर"],
    ],
    about: {
      h2: "२० वर्षदेखि भरपर्दो मर्मत",
      p1: "बिजय इलेक्ट्रोनिक्स बिजय घजुले चलाउनुहुन्छ, जो २० वर्षभन्दा बढी समयदेखि इलेक्ट्रोनिक्स मर्मत गर्दै आउनुभएको छ। हामी काठमाडौं, ललितपुर र भक्तपुरका घर र पसलका टिभी, फ्रिज, वासिङ मेसिन र वायरिङ मर्मत गर्छौं।",
      p2: "यो अनुभव कामैमा देखिन्छ। हामी अन्दाज होइन, साँचो गल्ती पत्ता लगाउँछौं; काम सुरु गर्नुअघि मूल्य बताउँछौं; र नयाँ मेसिन बेच्नुभन्दा पार्ट मर्मत गर्न रुचाउँछौं।",
      points: [
        ["अन्दाज होइन, जाँचेर", "दुई दशकमा उस्तै समस्या धेरैपटक देखेकाले कहाँ हेर्ने भन्ने थाहा छ।"],
        ["काम अघि मूल्य", "पहिले खर्च सुन्नुहोस्, अनि तपाईं निर्णय गर्नुहोस्।"],
        ["पहिले मर्मत, अनि मात्र फेर्ने", "मर्मत साँच्चै फाइदाजनक नभए मात्र नयाँ मेसिनको सल्लाह।"],
      ],
      years: "वर्ष",
    },
    areasSec: {
      h2: "उपत्यकाभरि इलेक्ट्रोनिक्स मर्मत",
      lead: "काठमाडौं, ललितपुर र भक्तपुरभरिका घर, कार्यालय र पसलमा हामी आउँछौं। हामी धेरै जाने केही ठाउँहरू यी हुन्।",
      more: "…र जिल्लाका अन्य सबै ठाउँमा।",
      districts: [
        ["काठमाडौं", "काठमाडौंमा टिभी, फ्रिज र बिजुली मर्मत", "कोटेश्वर, बानेश्वर, कलंकी, चाबहिल, बौद्ध, महाराजगन्ज, बालाजु, कीर्तिपुर, बुढानीलकण्ठ, ठमेल"],
        ["ललितपुर", "ललितपुरमा इलेक्ट्रोनिक्स र घरायसी उपकरण मर्मत", "पाटन, जावलाखेल, पुल्चोक, कुपण्डोल, सातदोबाटो, इमाडोल, लुभु, गोदावरी"],
        ["भक्तपुर", "थिमिस्थित कार्यालयबाट भक्तपुरभरि मर्मत", "मध्यपुर थिमि, लोकन्थली, कौशलटार, गट्ठाघर, सल्लाघारी, सूर्यविनायक, भक्तपुर दरबार क्षेत्र, चाँगुनारायण"],
      ],
    },
    faq: {
      h2: "धेरैले सोध्ने प्रश्न",
      items: [
        ["मर्मत गर्नुअघि नै पैसा तिर्नुपर्छ?", "पर्दैन। पहिले गल्ती जाँचेर मूल्य बताउँछौं। मर्मत सकिएर तपाईंकै अगाडि चलाएर जाँचेपछि मात्र तिर्नुहुन्छ।"],
        ["जाँच्न मात्रै पनि शुल्क लाग्छ?", `घरमै आएर जाँचेको प्रायः रु ${VISIT_NPR} लाग्छ। ठ्याक्कै रकम पहिले नै फोनमा बताउँछौं, तपाईंले हुन्छ भनेपछि मात्र आउँछौं।`],
        ["मर्मतको वारेन्टी छ?", "छ, ३० दिनको। त्यसभित्र उही समस्या फेरि आए, हामीले राखेको पार्ट सहित निःशुल्क बनाइदिन्छौं। नयाँ समस्या, पानी वा भोल्टेजले भएको क्षति यसमा पर्दैन।"],
        ["कुन-कुन ठाउँमा आउनुहुन्छ?", "काठमाडौं, ललितपुर र भक्तपुरभरि। उपकरण मध्यपुर थिमि, भक्तपुरको हिमचुली एकेडेमी नजिकैको हाम्रो कार्यालयमा पनि ल्याउन सक्नुहुन्छ। आउनुअघि फोन गर्नुहोस्।"],
        ["मर्मत गर्न कति समय लाग्छ?", "साना समस्या प्रायः तुरुन्तै बन्छन्। पार्ट मगाउनुपर्ने भए, काम सुरु गर्नुअघि नै कति समय लाग्छ बताउँछौं।"],
        ["कुन-कुन ब्रान्डको मर्मत गर्नुहुन्छ?", "पुराना र कम पाइने मोडलसहित सबै ब्रान्डको। बुक गर्दा ब्रान्ड र मोडल भन्नुहोस्, हामी तुरुन्तै बताउँछौं।"],
        ["मर्मत गर्नै नसकिने भए के हुन्छ?", "हामी इमानदारीपूर्वक भन्छौं र नयाँ किन्नु उपयुक्त हुन्छ कि हुँदैन सहित विकल्पहरू बुझाउँछौं।"],
        ["कति बजे खुल्छ?", "बिहान ७ बजेदेखि बेलुका ८ बजेसम्म। जुनसुकै बेला 9840051000 मा फोन वा ह्वाट्सएप गर्नुहोस्, खुल्ने समयमा जवाफ दिन्छौं।"],
      ],
    },
    reviews: { h2: "ग्राहकहरू के भन्छन्" },
    prices: {
      h2: "मर्मतमा प्रायः कति लाग्छ",
      lead: "पार्ट र काम सहितको सामान्य मूल्य। ठ्याक्कै मूल्य मोडल र समस्यामा भर पर्छ। काम सुरु गर्नुअघि नै बताउँछौं।",
      warrantyH: "३० दिनको मर्मत वारेन्टी",
      warranty: "३० दिनभित्र उही समस्या फेरि आए, हामीले राखेको पार्ट सहित निःशुल्क बनाइदिन्छौं। नयाँ समस्या, पानी वा भोल्टेजले भएको क्षति यसमा पर्दैन।",
    },
    how: {
      h2: "मर्मत कसरी हुन्छ",
      lead: "खर्चबारे अन्दाज गर्नु पर्दैन। काम सुरु गर्नुअघि तपाईंले मूल्य स्वीकार गर्नुहुन्छ।",
      steps: [
        ["समस्या बताउनुहोस्", "अनलाइन बुक गर्नुहोस्, फोन गर्नुहोस्, वा पसलमा ल्याउनुहोस्।"],
        ["हामी गल्ती पत्ता लगाउँछौं", "प्राविधिकले घरमै वा हाम्रो वर्कसपमा जाँच्छन्।"],
        ["तपाईं मूल्य स्वीकार गर्नुहुन्छ", "पहिले नै खर्च बताउँछौं। पछि थप शुल्क लाग्दैन।"],
        ["मर्मत र जाँच सम्पन्न", "पैसा तिर्नुअघि तपाईंसँगै चलाएर जाँच्छौं।"],
      ],
    },
    contact: {
      h2: "बिजय घजुसँग कुरा गर्नुहोस्",
      lead: "फोन गर्नुहोस्, म्यासेज गर्नुहोस्, वा पसलमै आउनुहोस्। के बिग्रियो भन्नुहोस्, बनाउन के लाग्छ हामी बताउँछौं।",
      phone: "फोन",
      whatsapp: "ह्वाट्सएप",
      areas: "सेवा क्षेत्र",
      office: "कार्यालय",
      officeNote: "आउनुअघि फोन गर्नुहोस्।",
      hours: "खुल्ने समय",
      map: "गुगल म्यापमा हेर्नुहोस्",
      chat: "ह्वाट्सएपमा कुरा गर्नुहोस्",
      facebook: "फेसबुक पेज",
      photo: "फोनमा कुरा गर्दै बिजय घजु",
    },
    foot: {
      statement: "इलेक्ट्रोनिक्स र बिजुली मर्मत, हाम्रो पसलमा वा तपाईंको घरमै।",
      links: "यस पेजमा",
      reach: "सम्पर्क",
      rights: "बिजय इलेक्ट्रोनिक्स",
    },
    waLabel: "बिजय इलेक्ट्रोनिक्ससँग ह्वाट्सएपमा कुरा गर्नुहोस्",
  },
};

/**
 * The repairs, grouped. Names and lines in both languages; icons live with the Repairs section.
 * `from` is the usual starting price in rupees. For the TV, fridge and washing machine it is the lowest in `prices` below.
 * To show a photo on a card instead of its icon, put the file in public/sites/bijay/repairs/ and set
 * photo, e.g. photo: "/sites/bijay/repairs/washing.webp" (a square picture, 800px wide, works best).
 */
export type Repair = { id: string; group: "home" | "gadgets" | "electrical"; from: string; en: readonly [string, string]; ne: readonly [string, string]; photo?: string };

export const repairs: readonly Repair[] = [
  { id: "washing", group: "home", from: "1,000", en: ["Washing machine", "Not spinning, not draining, leaking, noisy drum"], ne: ["वासिङ मेसिन", "घुम्दैन, पानी निस्कँदैन, चुहिन्छ, आवाज आउँछ"], photo: "/sites/bijay/repairs/washing.webp" },
  { id: "fridge", group: "home", from: "1,200", en: ["Fridge", "Not cooling, ice build-up, gas refill, leaking"], ne: ["फ्रिज", "चिसो हुँदैन, बरफ जम्छ, ग्यास भर्ने, चुहिन्छ"], photo: "/sites/bijay/repairs/fridge.webp" },
  { id: "oven", group: "home", from: "1,000", en: ["Oven and microwave", "Not heating, sparking, buttons or timer dead"], ne: ["ओभन र माइक्रोवेभ", "तातो हुँदैन, स्पार्क गर्छ, बटन वा टाइमर चल्दैन"], photo: "/sites/bijay/repairs/oven.webp" },
  { id: "geyser", group: "home", from: "1,500", en: ["Geyser and water heater", "No hot water, tripping, leaking tank"], ne: ["गिजर र वाटर हिटर", "तातो पानी आउँदैन, ट्रिप हुन्छ, ट्याङ्की चुहिन्छ"], photo: "/sites/bijay/repairs/geyser.webp" },
  { id: "pump", group: "home", from: "1,000", en: ["Water pump and motor", "Won't start, weak pressure, overheating"], ne: ["पानी तान्ने मोटर", "चल्दैन, प्रेसर कम छ, धेरै तात्छ"], photo: "/sites/bijay/repairs/pump.webp" },
  { id: "tv", group: "gadgets", from: "1,500", en: ["TV", "No picture, no sound, broken screen, power faults"], ne: ["टिभी", "तस्बिर आउँदैन, आवाज आउँदैन, स्क्रिन फुटेको, पावरको समस्या"], photo: "/sites/bijay/repairs/tv.webp" },
  { id: "phone", group: "gadgets", from: "800", en: ["Mobile phone", "Screen, battery, charging port, water damage"], ne: ["मोबाइल फोन", "स्क्रिन, ब्याट्री, चार्जिङ पोर्ट, पानी पसेको"], photo: "/sites/bijay/repairs/phone.webp" },
  { id: "laptop", group: "gadgets", from: "1,000", en: ["Laptop and computer", "Won't start, slow, screen, keyboard, battery"], ne: ["ल्यापटप र कम्प्युटर", "खुल्दैन, ढिलो चल्छ, स्क्रिन, किबोर्ड, ब्याट्री"], photo: "/sites/bijay/repairs/laptop.webp" },
  { id: "inverter", group: "gadgets", from: "1,500", en: ["Inverter, UPS and battery", "Not charging, short backup, battery change"], ne: ["इन्भर्टर, युपिएस र ब्याट्री", "चार्ज हुँदैन, ब्याकअप छोटो, ब्याट्री फेर्ने"], photo: "/sites/bijay/repairs/inverter.webp" },
  { id: "sound", group: "gadgets", from: "800", en: ["Speaker and home theatre", "No sound, crackling, amplifier faults"], ne: ["स्पिकर र होम थियेटर", "आवाज आउँदैन, खरखर गर्छ, एम्प्लिफायरको समस्या"], photo: "/sites/bijay/repairs/sound.webp" },
  { id: "cctv", group: "gadgets", from: "1,000", en: ["CCTV cameras", "Camera installation, DVR setup, no signal, repairs"], ne: ["सीसीटीभी क्यामेरा", "क्यामेरा जडान, डीभीआर सेटअप, सिग्नल नआउने, मर्मत"], photo: "/sites/bijay/repairs/cctv.webp" },
  { id: "wiring", group: "electrical", from: "500", en: ["Wiring and switchboards", "Short circuits, sockets, MCB and DB boards"], ne: ["वायरिङ र स्विचबोर्ड", "सर्ट सर्किट, सकेट, एमसीबी र डीबी बोर्ड"], photo: "/sites/bijay/repairs/wiring.webp" },
  { id: "voltage", group: "electrical", from: "1,000", en: ["Earthing and voltage problems", "Low voltage, shocks from appliances, stabilizer setup"], ne: ["अर्थिङ र भोल्टेज समस्या", "कम भोल्टेज, उपकरणबाट करेन्ट लाग्ने, स्टेबिलाइजर जडान"], photo: "/sites/bijay/repairs/voltage.webp" },
  { id: "install", group: "electrical", from: "1,500", en: ["Installation", "TV wall mounts, geysers and stabilizers fitted safely"], ne: ["जडान सेवा", "टिभी भित्तामा राख्ने, गिजर र स्टेबिलाइजरको सुरक्षित जडान"], photo: "/sites/bijay/repairs/install.webp" },
] as const;

/** Repairs with a page of their own (its text is in services.ts), for the links in the footer and the repairs list. */
export const repairPages = [
  { slug: "tv-repair", en: "TV repair", ne: "टिभी मर्मत" },
  { slug: "fridge-repair", en: "Fridge repair", ne: "फ्रिज मर्मत" },
  { slug: "washing-machine-repair", en: "Washing machine repair", ne: "वासिङ मेसिन मर्मत" },
] as const;

/**
 * Usual prices in rupees. First set 2026-12-29 from other Kathmandu shops' prices; the warranty is
 * `prices` in both languages above. Change either only with Bijay's agreement. `job` is a repair id; the visit shows on every page.
 */
export const prices: readonly { job?: string; en: string; ne: string; npr: string }[] = [
  { en: "Home visit and check", ne: "घरमै आएर जाँच", npr: VISIT_NPR },
  { job: "tv", en: "TV backlight", ne: "टिभीको ब्याकलाइट", npr: "2,500–6,000" },
  { job: "tv", en: "TV power board", ne: "टिभीको पावर बोर्ड", npr: "1,500–4,500" },
  { job: "fridge", en: "Fridge gas refill", ne: "फ्रिजमा ग्यास भर्ने", npr: "2,000–4,500" },
  { job: "fridge", en: "Fridge thermostat", ne: "फ्रिजको थर्मोस्ट्याट", npr: "1,200–2,500" },
  { job: "washing", en: "Washing machine belt", ne: "वासिङ मेसिनको बेल्ट", npr: "1,000–2,000" },
  { job: "washing", en: "Washing machine drain pump", ne: "वासिङ मेसिनको ड्रेन पम्प", npr: "2,500–5,500" },
];

/** One repair's usual prices as a sentence, for the cost question on its page. */
export const usualPrices = (job: string, lang: Lang) => {
  const list = prices.filter((p) => p.job === job).map((p) => `${p[lang]} ${lang === "ne" ? "रु" : "NPR"} ${p.npr}`).join(", ");
  return lang === "ne" ? `सामान्य मूल्य: ${list}।` : `Usual prices: ${list}.`;
};

/**
 * Customer reviews, in the customer's own words and language. Real customers only, with their permission: never
 * written by us, family or staff. The section stays off the page until there is at least one. For example:
 *   { name: "Customer's name", place: "Thimi", job: "tv", text: "What they wrote", lang: "en" }
 */
export type Review = { name: string; place?: string; job?: string; text: string; lang: Lang };

export const reviews: readonly Review[] = [
  { name: "Binay Pathak", job: "washing", text: "My Washing Machine stopped working, and he fixed it in an hour. It has worked well since then", lang: "en" },
  { name: "Nishanta Kayastha", text: "He explained the problem clearly and told me the price before starting. I paid good amount, with no hidden charges.", lang: "en" },
  { name: "Jaya Dhungana", text: "I called on Monday, and he arrived quick. He was polite and cleaned up after the work.", lang: "en" },
  { name: "Amira Nakarmi", job: "washing", text: "Washing machine problem kept coming back until he found the real cause. I'd call him again.", lang: "en" },
];

export type Dict = (typeof dict)["en"];
