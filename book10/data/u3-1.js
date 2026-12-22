/* Grade 10B Classbook, Unit 3 The Future of Transport, Lesson 1: Overview (Classbook pages 26-27).
   Source: English for Me Grade 10 Semester B Classbook, pages 26-27:
     Activity 1 Look and discuss (6 pictures: 1 hover bike, 2 time machine, 3 flying car, 4 electrical tram, 5 smart pod vehicle,
       6 horse carriage; 1 Which ones exist now? Have you seen or used them? 2 Which one would you like to use in the future? Why?),
     Activity 2 Read and discuss (the text "The Future of Transport"; questions 1-3; words in bold: transport, automated,
       self-driving, hyperloops, hovercrafts, efficient, non-stop, distances),
     Activity 3 Discuss (the prediction "In the near future, people won't drive normal cars anymore." with
       I don't think people will… / I think we might… / There might not be…).
   The text is described here in our own words.
   Activity 1 is a discussion: the lesson sorts the vehicles carefully (in everyday use / being developed or tested / not real),
     without claiming more than general knowledge.
   Question shapes (book10/book.js): the first option of a multiple choice is the right one (the player shuffles).
   ex = the rule shown after the answer, why = what is wrong with a chosen option, retry = another question on the same idea, shown after a mistake. */
(function () {
  var P1 = "Over time, the ways people travel have developed and changed. In the next few years, we will probably see even more changes in transport.";
  var P2 = "The main reason is technology. Most kinds of transport will be automated: self-driving cars, hyperloops and hovercrafts will take the place of most of the vehicles we use today.";
  var P3 = "Air travel will become more efficient. We will fly faster, and there will be non-stop flights over long distances. Modern transport also wants to make flights more comfortable and safer for passengers, and to protect the environment.";
  var TEXT = { title: "The Future of Transport (based on Classbook page 27)", body: [P1, P2, P3, "*Written in different words for EPZ. Read the real text in your Classbook, page 27.*"] };

  // written for EPZ: predictions for the readiness challenge
  var CITY = { title: "Challenge text: Muscat in 2050? (not from the Classbook)", body: [
    "Some experts think that Muscat will look very different in 2050. Most cars will probably be electric, and many of them will be self-driving.",
    "There might be a hyperloop between Muscat and Dubai, so the journey could take less than an hour. Buses won't need drivers.",
    "But not everyone agrees. Some people think that flying cars will be too expensive, and that there might not be enough space in the sky for them."
  ] };

  EPZ_B10.add({
    id: "u3-1",
    title: "Overview",
    skill: "reading",
    intro: "Welcome to **Unit 3: The Future of Transport**! Look at vehicles from the past, today and the future, read a short text about how **technology** will change the way we travel, and learn to **make predictions** with *will, won't* and *might*. This gets you ready for Activities 1 to 3 on pages 26 and 27.",
    goals: [
      "**Activity 1:** name six kinds of transport (hover bike, time machine, flying car, electrical tram, smart pod vehicle, horse carriage) and say which exist now.",
      "**Activity 2:** read *The Future of Transport* and answer questions 1–3.",
      "Understand the words in bold: **transport, automated, self-driving, hyperloop, hovercraft, efficient, non-stop, distance**.",
      "**Activity 3:** discuss a prediction with *I think… will / I don't think… will / might / There might not be…*"
    ],
    ready: "In class you can now talk about the six pictures, answer the questions about the text, explain the bold words and give your opinion about the future of cars.",

    words: {
      transport: { w: "transport", ipa: "ˈtrænspɔːt", pos: "noun (verb: transport /trænˈspɔːt/)", def: "ways of moving people or things from one place to another", ar: "النَّقل / المُواصَلات", ex: "Buses and trains are public *transport*.", pic: "🚌", src: "book", note: "*means of transport* = a kind of transport (car, bus, plane…)." },
      automated: { w: "automated", ipa: "ˈɔːtəmeɪtɪd", pos: "adjective", def: "working by itself, with machines or computers and no person controlling it", ar: "آلي / مُؤَتمَت", ex: "The new metro trains are *automated*: they have no driver.", pic: "🤖", src: "book" },
      selfdriving: { w: "self-driving", ipa: "ˌself ˈdraɪvɪŋ", pos: "adjective", def: "(of a car) able to drive itself without a human driver", ar: "ذاتي القِيادة", ex: "A *self-driving* car uses cameras and computers.", pic: "🚗", src: "book" },
      hyperloop: { w: "hyperloop", ipa: "ˈhaɪpəluːp", pos: "noun", def: "a planned transport system where passenger pods travel very fast through a long tube", ar: "الهايبرلوب (قطار أنبوبي فائق السرعة)", ex: "A *hyperloop* could carry people between cities in minutes.", pic: "🚄", src: "book" },
      hovercraft: { w: "hovercraft", ipa: "ˈhɒvəkrɑːft", pos: "noun (plural: hovercraft or hovercrafts)", def: "a vehicle that travels over water or land on a cushion of air", ar: "الحَوّامة", ex: "The *hovercraft* crossed the sea to the island.", pic: "🛥️", src: "book" },
      efficient: { w: "efficient", ipa: "ɪˈfɪʃnt", pos: "adjective", def: "working well and quickly without wasting time, energy or money", ar: "فَعّال / كُفء", ex: "Trains are more *efficient* than cars for long journeys.", pic: "⚡", src: "book" },
      nonstop: { w: "non-stop", ipa: "ˌnɒn ˈstɒp", pos: "adjective / adverb", def: "without stopping on the way", ar: "بِدون تَوَقُّف (رحلة مُباشِرة)", ex: "We took a *non-stop* flight from Muscat to London.", pic: "✈️", src: "book" },
      distance: { w: "distance", ipa: "ˈdɪstəns", pos: "noun (plural: distances)", def: "how far it is between two places", ar: "مَسافة", ex: "Planes are best for long *distances*.", pic: "📏", src: "book" },
      vehicle: { w: "vehicle", ipa: "ˈviːəkl", pos: "noun", def: "a machine that carries people or things, for example a car, bus or truck", ar: "مَركَبة", ex: "A smart pod *vehicle* has no steering wheel.", pic: "🚐", src: "text", note: "In your Classbook: picture 5, *smart pod vehicle*." },
      passenger: { w: "passenger", ipa: "ˈpæsɪndʒə", pos: "noun", def: "a person who travels in a vehicle but is not driving it", ar: "راكِب", ex: "The plane carries 300 *passengers*.", pic: "🧳", src: "text" },
      environment: { w: "environment", ipa: "ɪnˈvaɪrənmənt", pos: "noun", def: "the air, water and land around us, where people, animals and plants live", ar: "البيئة", ex: "Electric cars are better for the *environment*.", pic: "🌍", src: "text" },
      prediction: { w: "prediction", ipa: "prɪˈdɪkʃn", pos: "noun (verb: predict)", def: "something you say will happen in the future", ar: "تَنَبُّؤ / تَوَقُّع", ex: "My *prediction* is that cars will drive themselves.", pic: "🔮", src: "text", note: "In your Classbook: Activity 3." }
    },

    stages: [
      /* ---------------------------------------------------------------- Stage 1 */
      { id: "s1", title: "Lesson introduction", skill: "speaking", about: "Welcome to Unit 3: the six kinds of transport in Activity 1.", steps: [
        { k: "learn", tag: "Unit 3: The Future of Transport", h: "Past, present and future", body: [
          "This unit is about **how we travel** and how it will change. Activity 1 shows six pictures:",
          { cards: [["🏍️", "1 hover bike", "a motorbike that flies above the ground"], ["⏳", "2 time machine", "a machine for travelling in time"], ["🚁", "3 flying car", "a car that can fly"], ["🚋", "4 electrical tram", "an electric train in the street"], ["🚐", "5 smart pod vehicle", "a small self-driving car"], ["🐎", "6 horse carriage", "a carriage pulled by horses"]] }
        ] },
        { k: "words", ids: ["transport", "vehicle"] },
        { k: "q", q: { type: "sort", sk: "speaking", topic: "pictures", prompt: "Activity 1, question 1: Which ones exist now?",
          groups: [{ name: "Used today", items: ["electrical tram", "horse carriage"] }, { name: "Being developed or tested, not common", items: ["hover bike", "flying car", "smart pod vehicle"] }, { name: "Not real (science fiction)", items: ["time machine"] }],
          ex: "Trams carry people in many cities, and horse carriages are old but still used. Hover bikes, flying cars and smart pods exist as **tests and prototypes**, but people don't use them every day. A time machine only exists in stories!" } },
        { k: "q", q: { type: "mcq", sk: "vocabulary", topic: "pictures", prompt: "Which of the six is the **oldest** kind of transport?",
          options: ["horse carriage", "electrical tram", "hover bike"],
          why: { "electrical tram": "Trams came after horses: they need electricity.", "hover bike": "Hover bikes are very new." },
          ex: "People travelled by **horse carriage** long before cars and trams." } },
        { k: "q", q: { type: "build", sk: "building", topic: "predict", prompt: "Activity 1, question 2: build an answer.", answer: "I would like to use a flying car because it is fast.",
          ex: "**I would like to** + verb + **because** + reason." } }
      ] },

      /* ---------------------------------------------------------------- Stage 2 */
      { id: "s2", title: "Vocabulary: the words in bold", skill: "vocabulary", about: "The eight words in bold on page 27 and other key words.", steps: [
        { k: "learn", tag: "Activity 2", h: "The words in bold", body: [
          "Activity 2 asks you to discuss the meanings of the **words in bold** in the text. Here they are."
        ] },
        { k: "words", ids: ["automated", "selfdriving", "hyperloop", "hovercraft"] },
        { k: "q", q: { type: "match", sk: "vocabulary", topic: "vocab", prompt: "Match each word with its meaning.",
          pairs: [["automated", "works by itself, with computers"], ["self-driving", "a car that drives itself"], ["hyperloop", "pods that travel very fast in a tube"], ["hovercraft", "travels on a cushion of air over water"]] } },
        { k: "words", ids: ["efficient", "nonstop", "distance"] },
        { k: "q", q: { type: "mcq", sk: "vocabulary", topic: "vocab", img: "✈️", prompt: "The plane flies from Muscat to New York without landing anywhere. It's a ___ flight.",
          options: ["non-stop", "self-driving", "automated"],
          why: { "self-driving": "Self-driving is about cars that drive themselves.", automated: "This is about **not stopping**, not about computers." },
          ex: "Without stopping = **non-stop**." } },
        { k: "q", q: { type: "fill", sk: "vocabulary", topic: "vocab", prompt: "This new machine does the job faster and uses less energy. It's very ___ .", hint: "e f f _ _ _ _ _ _", answer: "efficient",
          ex: "**efficient** = works well without wasting time or energy.",
          retry: { type: "fill", sk: "vocabulary", prompt: "Muscat to Salalah is a long ___ : about 1,000 km.", answer: "distance", ex: "**distance**." } } },
        { k: "words", ids: ["passenger", "environment", "prediction"] },
        { k: "q", q: { type: "mcq", sk: "vocabulary", topic: "vocab", prompt: "The driver was fine, but one ___ in the back of the taxi was hurt.",
          options: ["passenger", "vehicle", "distance"], why: { vehicle: "A vehicle is the car itself.", distance: "Distance is how far." },
          ex: "A person travelling but not driving = a **passenger**." } },
        { k: "q", q: { type: "mcq", sk: "listening", topic: "vocab", prompt: "Press **Listen**. Which word do you hear?", listen: "vehicle",
          whyAll: "Press **Listen** again: the *h* is silent: VEE-uh-kl.", options: ["vehicle", "valuable", "visible"], ex: "**vehicle** /ˈviːəkl/." } }
      ] },

      /* ---------------------------------------------------------------- Stage 3 */
      { id: "s3", title: "Reading The Future of Transport", skill: "reading", about: "Read the text and answer Activity 2, questions 1-3.", steps: [
        { k: "read", tag: "Activity 2", h: "The Future of Transport", body: TEXT.body.slice(0, 3), src: "Written in different words for EPZ, based on the text on page 27. Read the real text in your Classbook too." },
        { k: "q", q: { type: "mcq", sk: "reading", topic: "text", read: TEXT, prompt: "Activity 2, question 1: What is the text about?",
          options: ["how transport will change in the future", "the history of horse carriages", "how to drive a car safely"],
          why: { "the history of horse carriages": "The text talks about the **future**, not the past.", "how to drive a car safely": "The text says cars will drive **themselves**!" },
          ex: "The text is about **the future of transport**: the changes technology will bring." } },
        { k: "q", q: { type: "sort", sk: "reading", topic: "text", read: TEXT, prompt: "Activity 2, question 2: Which future means of transport does the text name?",
          groups: [{ name: "In the text", items: ["self-driving cars", "hyperloops", "hovercrafts"] }, { name: "Not in the text", items: ["horse carriages", "time machines"] }],
          ex: "Self-driving cars, hyperloops and hovercrafts **will replace** most of today's transport. (Faster air travel is also mentioned.)" } },
        { k: "q", q: { type: "mcq", sk: "reading", topic: "text", read: TEXT, prompt: "Activity 2, question 3: What is the main reason for the change in transport?",
          options: ["technology", "the weather", "the price of horses"],
          whyAll: "Read the first sentence of the second paragraph.",
          ex: "*Technology* will play a **key role** in bringing about this change." } },
        { k: "q", q: { type: "sort", sk: "reading", topic: "text", read: TEXT, prompt: "What will be better about future air travel?",
          groups: [{ name: "In the text", items: ["it will be faster", "non-stop flights over long distances", "more comfort and safety for passengers", "protecting the environment"] }, { name: "Not in the text", items: ["it will be free"] }],
          ex: "Air travel will be **more efficient**: faster, non-stop, comfortable, safe and better for the environment." } },
        { k: "q", q: { type: "truefalse", sk: "reading", topic: "text", read: TEXT, prompt: "The text says that most means of transport will be automated.", answer: true,
          ex: "*Most means of transport will be **automated**.*" } }
      ] },

      /* ---------------------------------------------------------------- Stage 4 */
      { id: "s4", title: "Guided practice: making predictions", skill: "grammar", about: "will, won't, might and be likely to for predictions (Activity 3), with hints.", steps: [
        { k: "learn", tag: "Activity 3", h: "Talking about the future", body: [
          { table: [["How sure?", "Language", "Example"], ["very sure ✔", "**will / won't** + base verb", "Most transport **will be** automated. People **won't drive** normal cars."], ["probably", "**be likely to** + base verb", "We **are likely to see** many more changes."], ["not sure (maybe)", "**might / might not** + base verb", "We **might** use flying cars. There **might not be** any drivers."], ["opinion", "**I think… will** / **I don't think… will**", "**I don't think** people **will** stop driving soon."]] },
          { note: "Say ***I don't think** people will…*, not *I think people won't…*: it sounds more natural." }
        ] },
        { k: "q", q: { type: "mcq", sk: "grammar", topic: "predict", prompt: "You are **not sure**. Choose the best sentence. *(Hint: maybe = might.)*",
          options: ["We might travel by hyperloop one day.", "We will travel by hyperloop tomorrow.", "We travel by hyperloop."],
          why: { "We will travel by hyperloop tomorrow.": "**will** sounds very sure, and *tomorrow* is too soon!", "We travel by hyperloop.": "That's the present simple: a fact now." },
          ex: "Not sure → **might** + base verb." } },
        { k: "q", q: { type: "fill", sk: "grammar", topic: "predict", prompt: "In the near future, people ___ drive normal cars anymore. *(Hint: the negative of will.)*", answer: "won't|will not",
          ex: "**won't** = will not.",
          retry: { type: "fill", sk: "grammar", prompt: "Most means of transport ___ be automated. *(Hint: sure about the future.)*", answer: "will", ex: "**will** be automated." } } },
        { k: "q", q: { type: "mcq", sk: "grammar", topic: "predict", prompt: "We are likely ___ many more changes. *(Hint: be likely + to…)*",
          options: ["to see", "see", "seeing"], why: { see: "After **likely** we need **to**.", seeing: "**be likely to** + base verb." },
          ex: "**be likely to + base verb**." } },
        { k: "q", q: { type: "spot", sk: "correction", topic: "predict", sentence: "I think we might used flying cars.", wrong: 4, fix: "use",
          ex: "**might + base verb**: *we might **use***." } },
        { k: "q", q: { type: "build", sk: "building", topic: "predict", prompt: "Build the opinion. *(Hint: start with I don't think.)*", answer: "I don't think people will stop driving soon.",
          ex: "**I don't think** + subject + **will** + base verb." } }
      ] },

      /* ---------------------------------------------------------------- Stage 5 */
      { id: "s5", title: "Independent practice", skill: "vocabulary", about: "The words and predictions without hints.", steps: [
        { k: "q", q: { type: "mcq", sk: "vocabulary", topic: "vocab", prompt: "A ___ can travel over the sea and then drive onto the beach.",
          options: ["hovercraft", "hyperloop", "tram"], why: { hyperloop: "A hyperloop travels inside a tube.", tram: "A tram runs on rails in the street." },
          ex: "On a cushion of air over water **and** land = **hovercraft**." } },
        { k: "q", q: { type: "fill", sk: "vocabulary", topic: "vocab", prompt: "Write the word: The metro has no driver: it's completely ___ . (works by itself)", answer: "automated",
          ex: "**automated**.",
          retry: { type: "fill", sk: "vocabulary", prompt: "Electric cars produce less pollution, so they are better for the ___ .", answer: "environment", ex: "**environment**." } } },
        { k: "q", q: { type: "find", sk: "vocabulary", topic: "vocab", text: P3, prompt: "Tap the word that means **without stopping**.", answer: ["non-stop"],
          ex: "**non-stop** flights." } },
        { k: "q", q: { type: "sort", sk: "grammar", topic: "predict", prompt: "How sure is the speaker?",
          groups: [{ name: "Very sure", items: ["Cars will be electric.", "People won't need tickets."] }, { name: "Not sure", items: ["We might fly to school.", "There might not be any buses."] }],
          ex: "**will / won't** = sure. **might / might not** = maybe." } },
        { k: "q", q: { type: "mcq", sk: "grammar", topic: "predict", prompt: "Activity 3: Which sentence **disagrees** with *In the near future, people won't drive normal cars anymore*?",
          options: ["I don't think that will happen soon: cars are still very popular.", "I think we might all use self-driving cars.", "There might not be any normal cars in 2040."],
          whyAll: "Which speaker thinks people **will** still drive normal cars?",
          ex: "*I don't think that will happen…* disagrees. The others agree." } },
        { k: "q", q: { type: "spot", sk: "correction", topic: "predict", sentence: "Hovercrafts will replacing most boats.", wrong: 2, fix: "replace",
          ex: "**will + base verb**: *will **replace***." } }
      ] },

      /* ---------------------------------------------------------------- Stage 6 */
      { id: "s6", title: "Lesson readiness challenge", skill: "reading", about: "Read predictions about Muscat in 2050, then write your own opinion (Activity 3).", steps: [
        { k: "read", tag: "Challenge text", h: "Muscat in 2050?", body: CITY.body.concat(["*Written for EPZ. This text is not in your Classbook.*"]) },
        { k: "q", q: { type: "mcq", sk: "reading", topic: "text", read: CITY, prompt: "What might there be between Muscat and Dubai?",
          options: ["a hyperloop", "a horse carriage road", "a hovercraft"], whyAll: "Read paragraph 2.", ex: "*There might be a **hyperloop**…*" } },
        { k: "q", q: { type: "sort", sk: "grammar", topic: "predict", read: CITY, prompt: "Find the predictions in the text. How sure are they?",
          groups: [{ name: "Sure (will / won't)", items: ["Buses won't need drivers.", "Muscat will look very different."] }, { name: "Not sure (might / could)", items: ["There might be a hyperloop.", "The journey could take less than an hour."] }],
          ex: "will/won't = sure; might/could = possible." } },
        { k: "q", q: { type: "mcq", sk: "reading", topic: "text", read: CITY, prompt: "Why do some people think there won't be many flying cars?",
          options: ["They will be too expensive, and there might not be enough space in the sky.", "They will be too slow.", "People don't like flying."],
          whyAll: "Read the last paragraph.", ex: "Too **expensive** + not enough **space** in the sky." } },
        { k: "write", h: "Activity 3: your prediction", body: [
          "Do you agree with the prediction *In the near future, people won't drive normal cars anymore*? Write 4–6 sentences. Use **I think… will**, **I don't think… will**, **might** and **There might not be…**, and give reasons."
        ], checks: [{ t: "At least 45 words", min: 45 }, { t: "You use will or won't", re: "\\bwill\\b|won't" }, { t: "You use might", re: "\\bmight\\b" }, { t: "You give a reason (because / so)", re: "because|\\bso\\b" }],
          model: "I don't think people will stop driving normal cars soon, because self-driving cars are still very expensive. I think we might see more electric cars in Oman in the next ten years. There might not be many petrol cars in 2050. However, I think some people will always enjoy driving, so normal cars won't disappear completely." }
      ] }
    ],

    /* ---------------------------------------------------------------- final assessment: no hints, no second tries */
    assess: {
      topics: {
        vocab: { name: "The words in bold (automated, self-driving, efficient, non-stop…)", stage: "words" },
        pictures: { name: "Kinds of transport, now and in the future (Activity 1)", stage: "s1" },
        text: { name: "Understanding the text (Activity 2)", stage: "s3" },
        predict: { name: "Making predictions: will, won't, might (Activity 3)", stage: "s4" }
      },
      qs: [
        { type: "match", sk: "vocabulary", topic: "vocab", prompt: "Match each word with its meaning.", pairs: [["automated", "works by itself"], ["efficient", "works well, wastes nothing"], ["non-stop", "without stopping"], ["distance", "how far it is"], ["passenger", "travels but doesn't drive"]] },
        { type: "mcq", sk: "vocabulary", topic: "vocab", prompt: "A car that drives itself is a ___ car.", why: { "non-stop": "Non-stop means without stopping." }, options: ["self-driving", "non-stop"], ex: "**self-driving**." },
        { type: "mcq", sk: "vocabulary", topic: "vocab", prompt: "Which travels on a cushion of air over water?", why: { "a hyperloop": "A hyperloop uses a tube." }, options: ["a hovercraft", "a hyperloop"], ex: "**hovercraft**." },
        { type: "fill", sk: "vocabulary", topic: "vocab", prompt: "Cars, buses and trucks are all ___ . (machines that carry people or things)", answer: "vehicles", ex: "**vehicles**." },
        { type: "mcq", sk: "speaking", topic: "pictures", prompt: "Which of the six pictures in Activity 1 is **not real**?", whyAll: "Which one can't be built at all?", options: ["time machine", "electrical tram", "horse carriage"], ex: "A time machine is science fiction." },
        { type: "mcq", sk: "speaking", topic: "pictures", prompt: "Which one carries people in many cities today?", why: { "hover bike": "Hover bikes are still being tested." }, options: ["electrical tram", "hover bike"], ex: "Trams are used today." },
        { type: "mcq", sk: "reading", topic: "text", prompt: "What is the text *The Future of Transport* about?", whyAll: "Think about the title.", options: ["how technology will change transport", "the history of the horse", "the price of petrol"], ex: "How transport will change." },
        { type: "mcq", sk: "reading", topic: "text", prompt: "According to the text, what is the main reason for the change?", why: { money: "The text says technology." }, options: ["technology", "money"], ex: "Technology." },
        { type: "sort", sk: "reading", topic: "text", prompt: "Which future means of transport are named in the text?", groups: [{ name: "In the text", items: ["self-driving cars", "hyperloops", "hovercrafts"] }, { name: "Not in the text", items: ["time machines"] }], ex: "Self-driving cars, hyperloops, hovercrafts." },
        { type: "truefalse", sk: "reading", topic: "text", prompt: "The text says air travel will be slower but cheaper.", answer: false, ex: "It will be **faster** and more efficient." },
        { type: "mcq", sk: "reading", topic: "text", prompt: "High-tech transport wants to protect the ___ .", whyAll: "Read the end of the text.", options: ["environment", "horses", "petrol"], ex: "the **environment**." },
        { type: "mcq", sk: "grammar", topic: "predict", prompt: "You're not sure. *We ___ travel by flying car one day.*", why: { will: "**will** sounds sure.", are: "*are travel* is not English." }, options: ["might", "will", "are"], ex: "**might**." },
        { type: "mcq", sk: "grammar", topic: "predict", prompt: "We are likely ___ more changes.", why: { see: "**likely to**.", seeing: "**likely to + base verb**." }, options: ["to see", "see", "seeing"], ex: "**to see**." },
        { type: "fill", sk: "grammar", topic: "predict", prompt: "In the future people ___ drive normal cars anymore. (will not)", answer: "won't|will not", ex: "**won't**." },
        { type: "spot", sk: "correction", topic: "predict", sentence: "There might not being any drivers.", wrong: 3, fix: "be", ex: "**might not + base verb**: *might not **be***." },
        { type: "build", sk: "building", topic: "predict", prompt: "Build the sentence.", answer: "I think we might use flying cars in the future.", ex: "**I think** + **might** + base verb." }
      ]
    }
  });
})();
