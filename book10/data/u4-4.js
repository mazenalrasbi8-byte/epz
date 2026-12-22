/* Grade 10B Classbook, Unit 4 Entrepreneurship, Lesson 4: Listening and Speaking (Classbook pages 44-45).
   Source: English for Me Grade 10 Semester B Classbook, pages 44-45:
     Activity 1 Discuss (pictures: a young Omani man holding a fruit, and a phone showing the "JA Products" app;
       1 What do the pictures show? 2 What do you think this App is used for?),
     Activity 2 Listen and answer (an interview with Muntasir Al Fahdi: part 1 table: study field, name of app, year started, purpose,
       challenges ("Lack of knowledge in IT and ..."); part 2 true/false: 1 people around Oman used the app to buy JA Products,
       2 young entrepreneurs must have enough money before starting a business, 3 Muntasir plans to only sell his products locally),
     Activity 3 Read and answer (dialogue: Safa wants to advertise her products, printing names, logos and photos on T-shirts and mugs;
       Noor persuades her to use social media (Instagram and Snapchat), offers to help create an account, and tells her to take
       good-quality photos first; questions: 1 What business does Safa want to start? 2 How does Noor convince her to market the products?
       then find the persuasive phrases),
     Useful Language: Persuasive Language (1 I can guarantee… = d I am certain…, 2 Believe me… = a Trust me…,
       3 Why don't you… = c How about…, 4 Obviously… = b Without a doubt…),
     Activity 4 Find and match (situations: 1 your friend is not sure which mobile brand to buy, 2 Muna is a designer and doesn't know
       how to advertise the clothes she wants to sell, 3 Tariq is not sure where to spend his summer holiday).
   IMPORTANT: the interview in Activity 2 is only on the class audio. This lesson does NOT give its answers (the table or T/F).
   Listening is practised with an interview written for EPZ about an invented entrepreneur, read aloud by the app.
   The Safa and Noor dialogue is retold in short lines; its facts and the persuasive phrases (which Activity 3 asks for) are kept.
   Question shapes (book10/book.js): the first option of a multiple choice is the right one (the player shuffles).
   ex = the rule shown after the answer, why = what is wrong with a chosen option, retry = another question on the same idea, shown after a mistake. */
(function () {
  // written for EPZ (not the class audio): an invented entrepreneur
  var INT1 = "Presenter: Welcome, Laila. Tell us about yourself. Laila: I studied computer science at university. In 2021 I started an app called Fresh Farm. Presenter: What is it for? Laila: It helps farmers sell their vegetables directly to families, without a shop in the middle. Presenter: Was it easy? Laila: Not at all. My biggest challenge was money: I didn't have enough to pay a designer at first.";
  var INT2 = "Presenter: Do many people use Fresh Farm now? Laila: Yes, families from Muscat to Salalah order vegetables every day. Presenter: What advice do you have for young people? Laila: Don't wait until you have lots of money. Start small and grow. Presenter: And your plans? Laila: Next year I want to sell in other Gulf countries too.";
  var DLG = { title: "Safa and Noor (retold for EPZ from Classbook page 45)", body: [
    "**Noor:** Hello Safa. How's everything?  **Safa:** Fine, thanks.",
    "**Noor:** You look confused! Is everything all right?",
    "**Safa:** I want to advertise my products, but I don't know how. I print names, logos and photos on T-shirts and mugs.",
    "**Noor:** Sounds interesting. **Why don't you** try selling online, using social media to market your products?",
    "**Safa:** I don't think it would help. I've never used social media and I don't have any accounts!",
    "**Noor:** **I can guarantee** that if you have Instagram and Snapchat accounts, lots of customers will buy your products. I can help you make an account.",
    "**Safa:** Really? That's very kind of you.",
    "**Noor:** No problem! **Obviously**, it's the best way for young people to market their products these days.",
    "**Safa:** OK, what should I do first?",
    "**Noor:** First, take some photos of your products. **Believe me**, when customers see good-quality photos online, they want to buy.",
    "**Safa:** OK, I'll get them ready this evening. Thank you, Noor!",
    "*Retold for EPZ. Read the real dialogue in your Classbook, page 45.*"
  ] };

  EPZ_B10.add({
    id: "u4-4",
    title: "Listening and Speaking",
    skill: "listening",
    intro: "Get ready to **listen to an interview with a young Omani entrepreneur** who started an app. Practise listening for **details** to complete a table and for **true/false** statements, then learn **persuasive language** (*I can guarantee…, Believe me…, Why don't you…, Obviously…*) to convince your friends.",
    goals: [
      "**Activity 1:** describe the pictures and guess what the app is for.",
      "**Activity 2:** listen for details (study field, name, year, purpose, challenges) and decide true/false.",
      "**Activity 3:** understand Safa and Noor's dialogue and find the persuasive phrases.",
      "**Useful Language:** match persuasive phrases with similar meanings.",
      "**Activity 4:** persuade a friend in three situations."
    ],
    ready: "In class you can now follow the interview with Muntasir Al Fahdi, complete the table, answer the true/false questions, explain how Noor persuades Safa and persuade your friends in the three situations.",

    words: {
      app: { w: "app (application)", ipa: "æp", pos: "noun", def: "a program you use on a phone or computer", ar: "تَطبيق", ex: "I ordered food with an *app*.", pic: "📱", src: "book" },
      interview: { w: "interview", ipa: "ˈɪntəvjuː", pos: "noun", def: "a meeting where someone asks a person questions, e.g. on radio or TV", ar: "مُقابَلة", ex: "The radio had an *interview* with a young entrepreneur.", pic: "🎙️", src: "book" },
      purpose: { w: "purpose", ipa: "ˈpɜːpəs", pos: "noun", def: "the reason why something is made or done", ar: "غَرَض / هَدَف", ex: "The *purpose* of the app is to sell fruit.", pic: "🎯", src: "book" },
      lack: { w: "lack (of)", ipa: "læk", pos: "noun", def: "not having enough of something", ar: "نَقص", ex: "A *lack of* money is a common challenge.", pic: "🕳️", src: "book" },
      locally: { w: "locally", ipa: "ˈləʊkəli", pos: "adverb", def: "in the area near you; in your own country or town", ar: "مَحَلِّيًّا", ex: "He sells his products *locally*.", pic: "📍", src: "book" },
      advertise: { w: "advertise", ipa: "ˈædvətaɪz", pos: "verb (noun: advertisement / advert)", def: "to tell people about a product so they buy it", ar: "يُعلِن", ex: "She wants to *advertise* her T-shirts.", pic: "📢", src: "book" },
      convince: { w: "convince", ipa: "kənˈvɪns", pos: "verb", def: "to make someone believe or agree with something", ar: "يُقنِع", ex: "Noor *convinced* Safa to use Instagram.", pic: "🤝", src: "book" },
      guarantee: { w: "guarantee", ipa: "ˌɡærənˈtiː", pos: "verb", def: "to promise that something will happen", ar: "يَضمَن", ex: "*I can guarantee* you'll like it.", pic: "✅", src: "book" },
      obviously: { w: "obviously", ipa: "ˈɒbviəsli", pos: "adverb", def: "clearly; everyone can see it", ar: "مِن الواضِح", ex: "*Obviously*, social media is useful.", pic: "👀", src: "book" },
      persuasive: { w: "persuasive language", ipa: "pəˈsweɪsɪv ˈlæŋɡwɪdʒ", pos: "noun", def: "words and phrases we use to make someone agree with us", ar: "لُغة الإقناع", ex: "*Believe me* is *persuasive language*.", pic: "🗣️", src: "book" }
    },

    stages: [
      /* ---------------------------------------------------------------- Stage 1 */
      { id: "s1", title: "Lesson introduction", skill: "speaking", about: "Activity 1: the pictures and the app.", steps: [
        { k: "learn", tag: "Activity 1", h: "Look and discuss", body: [
          "The pictures on page 44 show a young Omani man holding a **fruit** in a garden, and a **phone** with an app called **JA Products**. Discuss:",
          { ul: ["**1** What do the pictures show?", "**2** What do you think this app is used for?"] },
          "Make guesses with *might / could / I think*: *I think the app **might** sell farm products.* You'll find out the real answer when you listen in class."
        ] },
        { k: "words", ids: ["app", "interview", "purpose"] },
        { k: "q", q: { type: "mcq", sk: "speaking", topic: "vocab", prompt: "*The ___ of the app is to help farmers sell their fruit.*",
          options: ["purpose", "interview", "lack"], why: { interview: "An interview is a meeting with questions.", lack: "Lack = not having enough." },
          ex: "**purpose** = the reason why it's made." } }
      ] },

      /* ---------------------------------------------------------------- Stage 2 */
      { id: "s2", title: "Vocabulary", skill: "vocabulary", about: "Words for the interview (Activity 2) and the dialogue (Activity 3).", steps: [
        { k: "words", ids: ["lack", "locally", "advertise"] },
        { k: "q", q: { type: "fill", sk: "vocabulary", topic: "vocab", prompt: "He only sells in Oman, not abroad. He sells ___ .", answer: "locally",
          ex: "**locally** = in your own area or country.",
          retry: { type: "fill", sk: "vocabulary", prompt: "She didn't know much about computers: she had a ___ of knowledge in IT.", answer: "lack", ex: "**a lack of** = not enough." } } },
        { k: "words", ids: ["convince", "guarantee", "obviously", "persuasive"] },
        { k: "q", q: { type: "match", sk: "vocabulary", topic: "vocab", prompt: "Match each word with its meaning.",
          pairs: [["advertise", "tell people about a product"], ["convince", "make someone agree"], ["guarantee", "promise"], ["obviously", "clearly"], ["purpose", "the reason for something"]] } },
        { k: "q", q: { type: "mcq", sk: "listening", topic: "vocab", prompt: "Press **Listen**. Which word do you hear?", listen: "guarantee",
          whyAll: "Press **Listen** again: ga-ran-TEE.", options: ["guarantee", "garage", "guard"], ex: "**guarantee** /ˌɡærənˈtiː/: stress on the last syllable." } }
      ] },

      /* ---------------------------------------------------------------- Stage 3 */
      { id: "s3", title: "Listening for details", skill: "listening", about: "Practise the skill of Activity 2, part 1: completing a table.", steps: [
        { k: "learn", tag: "Activity 2, part 1", h: "Completing a table", body: [
          "In class you listen to an interview with **Muntasir Al Fahdi** and complete a table: **study field, name of app, year started, purpose, challenges**.",
          { ul: ["Before you listen, think about the **type** of answer: a subject, a name, a year, a reason, problems.", "Write **short notes**, not full sentences.", "Listen for signal words: *I studied…, It's called…, In 20…, It helps…, The biggest challenge…*"] },
          { note: "The real answers are on the class audio. Practise with **Laila's interview** below. It was written for EPZ: Laila and her app are invented." }
        ] },
        { k: "q", q: { type: "mcq", sk: "listening", topic: "table", listen: INT1, prompt: "Press **Listen**. Study field: Laila studied ___ .",
          options: ["computer science", "business", "farming"], whyAll: "Listen for *I studied…*", ex: "*I studied **computer science**.*" } },
        { k: "q", q: { type: "mcq", sk: "listening", topic: "table", listen: INT1, prompt: "Name of app and year started?",
          options: ["Fresh Farm, 2021", "Fresh Farm, 2012", "Green Farm, 2021"], whyAll: "Listen for *In 20…* and *called…*",
          ex: "*In **2021** I started an app called **Fresh Farm**.*" } },
        { k: "q", q: { type: "mcq", sk: "listening", topic: "table", listen: INT1, prompt: "Purpose of the app?",
          options: ["helps farmers sell vegetables directly to families", "teaches families to grow vegetables", "delivers food from restaurants"],
          whyAll: "Listen for *It helps…*", ex: "*It helps farmers sell their vegetables directly to families.*" } },
        { k: "q", q: { type: "fill", sk: "listening", topic: "table", listen: INT1, prompt: "Challenges: lack of ___ (one word).", answer: "money",
          ex: "*My biggest challenge was **money**.*" } }
      ] },

      /* ---------------------------------------------------------------- Stage 4 */
      { id: "s4", title: "Guided practice: true or false?", skill: "listening", about: "Practise the skill of Activity 2, part 2, with hints.", steps: [
        { k: "learn", tag: "Activity 2, part 2", h: "True or false?", body: [
          "Watch for strong words in the statements: **only**, **must**, **all**, **never**. They often make a statement false.",
          { ex: ["*Muntasir plans to **only** sell his products locally.* → listen: does he talk about other countries?", "*Young entrepreneurs **must** have enough money before starting.* → listen: what is his advice?"] }
        ] },
        { k: "q", q: { type: "truefalse", sk: "listening", topic: "tf", listen: INT2, prompt: "Press **Listen**. People from different parts of Oman use Fresh Farm. *(Hint: Muscat to Salalah.)*", answer: true,
          ex: "*families from Muscat to Salalah order vegetables.*" } },
        { k: "q", q: { type: "truefalse", sk: "listening", topic: "tf", listen: INT2, prompt: "Laila says young people must have lots of money before they start. *(Hint: listen for \"Don't wait\".)*", answer: false,
          ex: "*Don't wait until you have lots of money. Start small.*" } },
        { k: "q", q: { type: "truefalse", sk: "listening", topic: "tf", listen: INT2, prompt: "Laila plans to only sell in Oman. *(Hint: next year…)*", answer: false,
          ex: "*Next year I want to sell in **other Gulf countries** too.*" } }
      ] },

      /* ---------------------------------------------------------------- Stage 5 */
      { id: "s5", title: "Independent practice: persuading", skill: "speaking", about: "The Safa and Noor dialogue (Activity 3) and the persuasive phrases (Useful Language).", steps: [
        { k: "read", tag: "Activity 3, page 45", h: "Safa and Noor", body: DLG.body.slice(0, 11), src: "Retold for EPZ. Read the real dialogue on page 45." },
        { k: "q", q: { type: "mcq", sk: "reading", topic: "dialogue", read: DLG, prompt: "Question 1: What business does Safa want to start?",
          options: ["printing names, logos and photos on T-shirts and mugs", "a social media company", "a photography shop"],
          whyAll: "Read Safa's third line.", ex: "Printing on **T-shirts and mugs**." } },
        { k: "q", q: { type: "sort", sk: "reading", topic: "dialogue", read: DLG, prompt: "Question 2: How does Noor convince Safa? Sort the ideas.",
          groups: [{ name: "Noor does / says this", items: ["promises many customers on Instagram and Snapchat", "offers to help make an account", "says it's the best way for young people", "tells her to take good-quality photos"] }, { name: "Not in the dialogue", items: ["offers to pay for adverts", "tells her to open a shop"] }],
          ex: "A guarantee, an offer of help, a strong opinion and practical advice." } },
        { k: "learn", tag: "Useful Language", h: "Persuasive language", body: [
          { table: [["Phrase", "Similar meaning"], ["I can guarantee…", "I am certain…"], ["Believe me…", "Trust me…"], ["Why don't you…?", "How about…?"], ["Obviously…", "Without a doubt…"]] },
          { note: "*Why don't you* + base verb: *Why don't you **try**…?* · *How about* + verb-ing: *How about **trying**…?*" }
        ] },
        { k: "q", q: { type: "match", sk: "speaking", topic: "persuade", prompt: "Useful Language: match the phrases with similar meanings.",
          pairs: [["I can guarantee…", "I am certain…"], ["Believe me…", "Trust me…"], ["Why don't you…", "How about…"], ["Obviously…", "Without a doubt…"]] } },
        { k: "q", q: { type: "mcq", sk: "grammar", topic: "persuade", prompt: "How about ___ your clothes on Instagram?",
          options: ["selling", "sell", "to sell"], why: { sell: "*How about* + verb-**ing**.", "to sell": "*How about* + verb-**ing**." },
          ex: "**How about selling…?** (but *Why don't you **sell**…?*)" } },
        { k: "q", q: { type: "spot", sk: "correction", topic: "persuade", sentence: "Why don't you trying the new app?", wrong: 3, fix: "try",
          ex: "*Why don't you* + **base verb**: *try*." } }
      ] },

      /* ---------------------------------------------------------------- Stage 6 */
      { id: "s6", title: "Lesson readiness challenge", skill: "speaking", about: "Persuade your friends in the three situations of Activity 4.", steps: [
        { k: "q", q: { type: "mcq", sk: "speaking", topic: "persuade", prompt: "Situation 2: Muna is a designer, but she doesn't know how to advertise her clothes. Which is the most persuasive?",
          options: ["Believe me, Muna, if you post good photos on Instagram, lots of people will buy your clothes.", "Instagram exists.", "I don't know."],
          whyAll: "Use a persuasive phrase **and** a reason.", ex: "Phrase + clear result: *Believe me… if you… people will…*" } },
        { k: "q", q: { type: "build", sk: "building", topic: "persuade", prompt: "Situation 3: build the sentence for Tariq.", answer: "Why don't you spend your holiday in Salalah?",
          ex: "**Why don't you** + base verb + …?" } },
        { k: "write", h: "Activity 4: persuade your friends", body: [
          "Write a short persuasive message (50–80 words) for **one** of the situations: **1** your friend can't choose a mobile brand, **2** Muna doesn't know how to advertise her clothes, **3** Tariq doesn't know where to spend his summer holiday. Use at least **two** phrases from the Useful Language box and give reasons."
        ], checks: [{ t: "At least 50 words", min: 50 }, { t: "You use persuasive phrases", re: "guarantee|believe me|trust me|why don't you|how about|obviously|without a doubt|I am certain|I'm certain" }, { t: "You give a reason (because / if)", re: "because|\\bif\\b" }],
          model: "Tariq, why don't you spend your summer holiday in Salalah? Believe me, it's the best place in Oman in summer, because it's cool and green when everywhere else is hot. I can guarantee you'll love the waterfalls and the beaches. How about going with your family? Obviously, you'll need to book a hotel early, because it gets very busy in the Khareef season." }
      ] }
    ],

    /* ---------------------------------------------------------------- final assessment: no hints, no second tries */
    assess: {
      topics: {
        vocab: { name: "Words for the interview and dialogue", stage: "words" },
        table: { name: "Listening for details to complete a table (Activity 2, part 1)", stage: "s3" },
        tf: { name: "Listening for true/false (Activity 2, part 2)", stage: "s4" },
        dialogue: { name: "Safa and Noor's dialogue (Activity 3)", stage: "s5" },
        persuade: { name: "Persuasive language (Useful Language, Activity 4)", stage: "s5" }
      },
      qs: [
        { type: "match", sk: "vocabulary", topic: "vocab", prompt: "Match each word with its meaning.", pairs: [["purpose", "the reason for something"], ["lack", "not having enough"], ["locally", "in your own area"], ["advertise", "tell people about a product"], ["guarantee", "promise"]] },
        { type: "fill", sk: "vocabulary", topic: "vocab", prompt: "A program on your phone is an ___ .", answer: "app|application", ex: "**app**." },
        { type: "mcq", sk: "listening", topic: "table", prompt: "In a table, the row *Year started* needs…", whyAll: "Think about the type of answer.", options: ["a year, like 2019", "a name", "a reason"], ex: "A year." },
        { type: "mcq", sk: "listening", topic: "table", prompt: "Press **Listen**. What did the speaker study?", listen: "I studied business at Sultan Qaboos University, and then I started my own company.", whyAll: "Listen for *I studied…*", options: ["business", "medicine", "IT"], ex: "business." },
        { type: "mcq", sk: "listening", topic: "table", prompt: "Press **Listen**. What is the purpose of the app?", listen: "The app helps students find a private teacher near their home.", whyAll: "Listen for *helps…*", options: ["to help students find a teacher", "to sell books", "to teach English"], ex: "Find a teacher." },
        { type: "truefalse", sk: "listening", topic: "tf", prompt: "Press **Listen**. The speaker only sells in Oman.", listen: "Most of our customers are in Oman, but we also send orders to Kuwait and Bahrain.", answer: false, ex: "Also Kuwait and Bahrain." },
        { type: "mcq", sk: "listening", topic: "tf", prompt: "Which word in a statement often makes it **false**?", why: { "people": "This is not a strong word." }, options: ["only", "people"], ex: "Strong words: only, must, all, never." },
        { type: "mcq", sk: "reading", topic: "dialogue", prompt: "What does Safa print on T-shirts and mugs?", whyAll: "Read the dialogue again.", options: ["names, logos and photos", "only flowers", "prices"], ex: "Names, logos and photos." },
        { type: "truefalse", sk: "reading", topic: "dialogue", prompt: "At first, Safa already had Instagram and Snapchat accounts.", answer: false, ex: "She has **never** used social media and has **no** accounts." },
        { type: "mcq", sk: "reading", topic: "dialogue", prompt: "What should Safa do first?", why: { "open a shop": "Noor doesn't say that." }, options: ["take good-quality photos of her products", "open a shop"], ex: "Take photos." },
        { type: "match", sk: "speaking", topic: "persuade", prompt: "Which phrases have similar meanings?", pairs: [["I can guarantee…", "I am certain…"], ["Believe me…", "Trust me…"], ["Why don't you…", "How about…"], ["Obviously…", "Without a doubt…"]] },
        { type: "mcq", sk: "grammar", topic: "persuade", prompt: "*How about ___ a Samsung?*", why: { buy: "*How about* + verb-**ing**." }, options: ["buying", "buy"], ex: "**How about buying**." },
        { type: "mcq", sk: "grammar", topic: "persuade", prompt: "*Why don't you ___ an Instagram account?*", why: { making: "*Why don't you* + **base verb**." }, options: ["make", "making"], ex: "**Why don't you make**." },
        { type: "spot", sk: "correction", topic: "persuade", sentence: "Believe me, this phone are the best.", wrong: 4, fix: "is", ex: "*this phone **is***." },
        { type: "mcq", sk: "speaking", topic: "persuade", prompt: "Which sentence is the most persuasive?", whyAll: "Look for a phrase + a reason.", options: ["Trust me, this brand is the best because its battery lasts two days.", "This brand is OK.", "Maybe buy something."], ex: "Phrase + reason." },
        { type: "fill", sk: "speaking", topic: "persuade", prompt: "___ me, you'll love Salalah. (= Trust me)", answer: "Believe", ex: "**Believe me**." }
      ]
    }
  });
})();
