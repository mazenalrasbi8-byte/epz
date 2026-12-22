/* Grade 10B Classbook, Unit 3 The Future of Transport, Lesson 3: Grammar and Vocabulary (Classbook pages 30-31).
   Source: English for Me Grade 10 Semester B Classbook, pages 30-31:
     Activity 1 Order (four predictions: 1 People will not drive today's cars because fossil fuels won't be available any longer.
       2 Space is going to become a popular tourist destination. 3 In the future, people will be expected to drive electric vehicles.
       4 Within 10 years, flying cars might become a reality. Order them by possibility; 2 What do you notice about the tense?),
     Grammar Focus: Predicting the Future (going to: predictions based on evidence; will: predictions based on opinion;
       modal verbs of possibility may (not), might (not), could (not), with examples),
     Activity 2 Read and find (modal verbs in the Skills Book text, page 22: not available here, so practised with the Classbook texts on page 28),
     Activity 3 Read and guess (two dialogues; phrases in bold: "let the cat out of the bag", "Keep your fingers crossed"),
     Activity 4 Read and find (idioms in the texts on page 28; the Idioms box: definition, "miss the boat", "a piece of cake").
   Idioms in the page 28 texts: "just around the corner", "the best of both worlds".
   Activity 1 order is a discussion: the lesson shows which words make a prediction more or less certain, and that might is the least sure.
   The dialogues are described in our own words; only the idioms are quoted.
   Question shapes (book10/book.js): the first option of a multiple choice is the right one (the player shuffles).
   ex = the rule shown after the answer, why = what is wrong with a chosen option, retry = another question on the same idea, shown after a mistake. */
(function () {
  var D1 = "Majid wishes Hamzah luck in a transport competition for teenagers. Hamzah is surprised: the competition was meant to be a secret! Majid explains that Hamzah's brother was so excited that he told him everything. Hamzah says: “So he **let the cat out of the bag**, didn't he?”";
  var D2 = "Tony is going to a job interview and he is worried. His friend Derick says he is sure Tony will get the job. Tony says: “Let's hope so. **Keep your fingers crossed** for me.” Derick answers that he will, and wishes him good luck.";

  // written for EPZ: a short text for the readiness challenge
  var MUSEUM = { title: "Challenge text: A visit to the car museum (not from the Classbook)", body: [
    "Last week our class visited a car museum. We saw cars from 1920 to today. The guide told us that electric cars are **just around the corner** for everyone: prices are falling fast.",
    "Look at the sky! Those dark clouds… it's going to rain. We should go inside.",
    "Our teacher thinks that in 20 years most people will use autonomous cars. My friend Ali isn't sure: he says they might be too expensive, and some people may not trust them.",
    "For me, the electric bike was the best: it's fast **and** it's good for the environment, so it's **the best of both worlds**!"
  ] };

  EPZ_B10.add({
    id: "u3-3",
    title: "Grammar and Vocabulary",
    skill: "grammar",
    intro: "Learn how to **predict the future** with **will, going to, may, might** and **could**, and how sure each one is. Then discover **idioms**: phrases like *let the cat out of the bag* whose meaning is different from their words. This gets you ready for the Grammar Focus and Activities 1 to 4 on pages 30 and 31.",
    goals: [
      "**Activity 1:** order predictions by how likely they are, and notice their verb forms.",
      "**Grammar Focus:** *going to* (evidence), *will* (opinion) and *may, might, could* (possibility).",
      "**Activity 2:** find modal verbs in a text.",
      "**Activity 3:** guess the meaning of *let the cat out of the bag* and *keep your fingers crossed*.",
      "**Activity 4:** find the idioms in the texts on page 28 and guess their meanings."
    ],
    ready: "In class you can now order the predictions, explain going to vs will, find modal verbs and explain the idioms in the dialogues and on page 28.",

    words: {
      prediction: { w: "prediction", ipa: "prɪˈdɪkʃn", pos: "noun (verb: predict)", def: "something you say will happen in the future", ar: "تَنَبُّؤ", ex: "My *prediction* is that space travel will be popular.", pic: "🔮", src: "text" },
      evidence: { w: "evidence", ipa: "ˈevɪdəns", pos: "noun (uncountable)", def: "facts or signs that show something is true", ar: "دَليل", ex: "Look at those clouds: that's *evidence* it's going to rain.", pic: "🔎", src: "text", note: "In your Classbook: Grammar Focus (*going to*)." },
      possibility: { w: "possibility", ipa: "ˌpɒsəˈbɪləti", pos: "noun", def: "something that might happen", ar: "احتِمال / إمكانيّة", ex: "There is a *possibility* that flying cars will be cheap.", pic: "🎲", src: "text" },
      modal: { w: "modal verb", ipa: "ˈməʊdl vɜːb", pos: "noun (grammar)", def: "a helping verb like may, might, could, can, will, should, followed by a base verb", ar: "فِعل ناقِص / شِبه مُساعِد", ex: "*Might* is a *modal verb*: *we might fly*.", pic: "🧩", src: "text" },
      fossil: { w: "fossil fuels", ipa: "ˈfɒsl fjuːəlz", pos: "noun (plural)", def: "fuels like oil, petrol, coal and gas that come from under the ground", ar: "الوَقود الأحفوري", ex: "Most cars today use *fossil fuels*.", pic: "🛢️", src: "text", note: "In your Classbook: Activity 1, sentence 1." },
      idiom: { w: "idiom", ipa: "ˈɪdiəm", pos: "noun", def: "a group of words whose meaning is different from the meanings of the single words", ar: "تَعبير اصطِلاحي", ex: "*A piece of cake* is an *idiom* that means *very easy*.", pic: "💬", src: "text" },
      catbag: { w: "let the cat out of the bag", ipa: "let ðə kæt aʊt əv ðə bæɡ", pos: "idiom", def: "to tell a secret, often by mistake", ar: "يُفشي السِّرّ", ex: "We planned a surprise party, but my brother *let the cat out of the bag*.", pic: "🐱", src: "book" },
      fingers: { w: "keep your fingers crossed", ipa: "kiːp jɔː ˈfɪŋɡəz krɒst", pos: "idiom", def: "to hope that something will happen the way you want", ar: "يَتَمَنّى الحَظّ الجيّد", ex: "I have an exam tomorrow. *Keep your fingers crossed* for me!", pic: "🤞", src: "book" },
      corner: { w: "just around the corner", ipa: "dʒʌst əˈraʊnd ðə ˈkɔːnə", pos: "idiom", def: "going to happen very soon", ar: "على الأبواب / قَريب جِدّاً", ex: "Summer is *just around the corner*.", pic: "↪️", src: "text", note: "In your Classbook: page 28, text 2." },
      bothworlds: { w: "the best of both worlds", ipa: "ðə best əv bəʊθ wɜːldz", pos: "idiom", def: "the advantages of two different things at the same time", ar: "أفضَل ما في الأمرَين", ex: "A flying car gives you *the best of both worlds*.", pic: "🌗", src: "text", note: "In your Classbook: page 28, text 4." },
      missboat: { w: "miss the boat", ipa: "mɪs ðə bəʊt", pos: "idiom", def: "to lose a chance because you were too slow", ar: "تَفوته الفُرصة", ex: "The tickets sold out in an hour. I *missed the boat*.", pic: "⛴️", src: "text", note: "In your Classbook: the Idioms box." },
      cake: { w: "a piece of cake", ipa: "ə piːs əv keɪk", pos: "idiom", def: "very easy", ar: "سَهل جِدّاً", ex: "The test was *a piece of cake*.", pic: "🍰", src: "text", note: "In your Classbook: the Idioms box." }
    },

    stages: [
      /* ---------------------------------------------------------------- Stage 1 */
      { id: "s1", title: "Lesson introduction", skill: "grammar", about: "Four predictions about transport (Activity 1) and how sure they are.", steps: [
        { k: "learn", tag: "Activity 1", h: "Four predictions", body: [
          { ul: ["**1** People **will not drive** today's cars because fossil fuels **won't be** available any longer.", "**2** Space **is going to become** a popular tourist destination.", "**3** In the future, people **will be expected** to drive electric vehicles.", "**4** Within 10 years, flying cars **might become** a reality."] },
          "In class you put them in order: from the **most** to the **least** possible. There's no single right order, but the **verbs** help: *will* and *going to* sound sure; ***might*** sounds much less sure."
        ] },
        { k: "words", ids: ["prediction", "fossil"] },
        { k: "q", q: { type: "mcq", sk: "grammar", topic: "certainty", prompt: "Which prediction does the speaker feel **least sure** about?",
          options: ["Within 10 years, flying cars might become a reality.", "People will not drive today's cars.", "Space is going to become a popular tourist destination."],
          why: { "People will not drive today's cars.": "**will not** sounds sure.", "Space is going to become a popular tourist destination.": "**going to** sounds sure too." },
          ex: "**might** = maybe: the speaker isn't sure." } },
        { k: "q", q: { type: "mcq", sk: "grammar", topic: "certainty", prompt: "Activity 1, question 2: What do you notice about the verbs in the four sentences?",
          options: ["They all talk about the future: will, going to, might.", "They are all in the past simple.", "They are all in the present continuous."],
          whyAll: "Look at *will not drive, is going to become, will be expected, might become*.",
          ex: "All four use **future forms**: *will*, *going to* and the modal *might*." } }
      ] },

      /* ---------------------------------------------------------------- Stage 2 */
      { id: "s2", title: "Vocabulary: idioms", skill: "vocabulary", about: "What idioms are, the two idioms of Activity 3 and the idioms of the box and page 28.", steps: [
        { k: "words", ids: ["idiom"] },
        { k: "learn", tag: "Idioms box", h: "What is an idiom?", body: [
          "**Idioms** are words or phrases whose meaning is **different** from the meaning of each word, but people understand them because they are used a lot.",
          { ul: ["Some words in an idiom can **help** you: *miss the boat* → you missed a chance.", "Some are **difficult**: *a piece of cake* → something very easy (nothing to do with cake!)."] }
        ] },
        { k: "words", ids: ["missboat", "cake"] },
        { k: "q", q: { type: "mcq", sk: "vocabulary", topic: "idioms", prompt: "*The maths homework was a piece of cake.* What does it mean?",
          options: ["The homework was very easy.", "The homework was about cakes.", "The homework was delicious."],
          whyAll: "Idioms don't mean their single words!", ex: "**a piece of cake** = very easy." } },
        { k: "words", ids: ["catbag", "fingers", "corner", "bothworlds"] },
        { k: "q", q: { type: "match", sk: "vocabulary", topic: "idioms", prompt: "Match each idiom with its meaning.",
          pairs: [["let the cat out of the bag", "tell a secret by mistake"], ["keep your fingers crossed", "hope for a good result"], ["just around the corner", "going to happen very soon"], ["the best of both worlds", "the advantages of two things"], ["miss the boat", "lose a chance"]] } },
        { k: "q", q: { type: "mcq", sk: "listening", topic: "idioms", prompt: "Press **Listen**. Which idiom do you hear?", listen: "Keep your fingers crossed for me.",
          whyAll: "Press **Listen** again.", options: ["keep your fingers crossed", "let the cat out of the bag", "a piece of cake"], ex: "*Keep your fingers crossed for me.*" } }
      ] },

      /* ---------------------------------------------------------------- Stage 3 */
      { id: "s3", title: "Grammar Focus: predicting the future", skill: "grammar", about: "going to (evidence), will (opinion) and may, might, could (possibility).", steps: [
        { k: "learn", tag: "Grammar Focus", h: "Predicting the future", body: [
          { table: [["Form", "Use", "Example"], ["**(not) going to** + base verb", "a prediction based on **evidence** (something you can see or know now)", "You **are going to miss** the plane unless you hurry up."], ["**will (not)** + base verb", "a prediction based on **opinion** (what you think)", "Cars **will** shortly **be able** to communicate with each other."], ["**may (not)** + base verb", "possibility", "Cars **may** soon **become** autonomous."], ["**might (not)** + base verb", "possibility", "In ten years' time, we **might be using** flying cars."], ["**could (not)** + base verb", "possibility", "A passenger **could travel** between two cities in a few minutes."]] },
          { note: "**may, might, could** are **modal verbs**: no *to*, no *-s*, and a **base verb** after them." }
        ] },
        { k: "words", ids: ["evidence", "possibility", "modal"] },
        { k: "q", q: { type: "mcq", sk: "grammar", topic: "goingwill", prompt: "Look at those black clouds! It ___ rain.",
          options: ["is going to", "will", "might not"],
          why: { will: "You can **see** the clouds: that's **evidence**, so use *going to*.", "might not": "The clouds are evidence that it **will** rain, not that it won't." },
          ex: "Evidence you can see → **going to**." } },
        { k: "q", q: { type: "mcq", sk: "grammar", topic: "goingwill", prompt: "I think robots ___ drive all our buses one day.",
          options: ["will", "are going to", "may to"],
          why: { "are going to": "There's no evidence here: it's just **I think**, an opinion. Use *will*.", "may to": "No *to* after **may**." },
          ex: "Opinion (*I think…*) → **will**." } },
        { k: "q", q: { type: "sort", sk: "grammar", topic: "goingwill", prompt: "going to (evidence) or will (opinion)?",
          groups: [{ name: "going to (evidence)", items: ["The car's tyre is flat. We're going to be late.", "Look, she's running fast! She's going to win."] }, { name: "will (opinion)", items: ["I think space travel will be cheap.", "In my opinion, people won't use petrol."] }],
          ex: "Something you **see now** → going to. **I think / In my opinion** → will." } },
        { k: "q", q: { type: "fill", sk: "grammar", topic: "modals", prompt: "Cars ___ soon become autonomous. (possibility: m _ _)", answer: "may|might",
          ex: "**may / might** + base verb.",
          retry: { type: "fill", sk: "grammar", prompt: "A passenger ___ travel between two cities in a few minutes. (possibility: c _ _ _ _)", answer: "could", ex: "**could** + base verb." } } },
        { k: "q", q: { type: "spot", sk: "correction", topic: "modals", sentence: "Flying cars might becomes a reality.", wrong: 3, fix: "become",
          ex: "Modal + **base verb**: no **-s**. *might **become***." } }
      ] },

      /* ---------------------------------------------------------------- Stage 4 */
      { id: "s4", title: "Guided practice: idioms in context", skill: "vocabulary", about: "Guess idioms from the dialogues (Activity 3) and the texts on page 28 (Activity 4), with hints.", steps: [
        { k: "read", tag: "Activity 3", h: "Two dialogues", body: ["**Dialogue 1:** " + D1, "**Dialogue 2:** " + D2, "*Described in different words for EPZ. Read the real dialogues in your Classbook, page 31.*"] },
        { k: "q", q: { type: "mcq", sk: "vocabulary", topic: "idioms", read: { title: "Dialogue 1 (described for EPZ)", body: [D1] }, prompt: "Hamzah says his brother **let the cat out of the bag**. What did his brother do? *(Hint: the competition was meant to be a surprise.)*",
          options: ["He told a secret.", "He bought a cat.", "He lost his bag."],
          whyAll: "Think: what did the brother tell Majid?",
          ex: "He **told the secret** (about the competition) to Majid." } },
        { k: "q", q: { type: "mcq", sk: "vocabulary", topic: "idioms", read: { title: "Dialogue 2 (described for EPZ)", body: [D2] }, prompt: "Tony says **Keep your fingers crossed for me.** What does he want Derick to do? *(Hint: he's going to a job interview.)*",
          options: ["hope that he gets the job", "help him with his fingers", "cross the road with him"],
          whyAll: "What does Tony hope for?",
          ex: "**Keep your fingers crossed** = hope for good luck." } },
        { k: "learn", tag: "Activity 4", h: "Idioms on page 28", body: [
          "The texts on page 28 (Lesson 2) have two idioms:",
          { ul: ["Text 2 (self-driving vehicle): this kind of transport is ***just around the corner***.", "Text 4 (flying car): it has ***the best of both worlds***."] }
        ] },
        { k: "q", q: { type: "mcq", sk: "vocabulary", topic: "idioms", prompt: "*Self-driving vehicles are just around the corner.* What does it mean? *(Hint: the next sentence says they are expected in the coming years.)*",
          options: ["They will be available very soon.", "They are parked near the corner.", "They can't turn corners."],
          whyAll: "Use the context: *in the coming years*.",
          ex: "**just around the corner** = very soon." } },
        { k: "q", q: { type: "mcq", sk: "vocabulary", topic: "idioms", prompt: "Why does the flying car have **the best of both worlds**? *(Hint: two kinds of transport.)*",
          options: ["It has the advantages of a plane and a car.", "It can travel to two planets.", "It is the best car in the world."],
          whyAll: "Think: *flown in the sky or driven on roads*.",
          ex: "Plane + car → **the best of both worlds**." } },
        { k: "tip", h: "Don't translate idioms word by word", wrong: "The cat came out of the bag = there was a real cat.", right: "He let the cat out of the bag = he told the secret.", body: [
          "Read the **context** (the sentences around the idiom) and ask: *What does the situation tell me?*"
        ] }
      ] },

      /* ---------------------------------------------------------------- Stage 5 */
      { id: "s5", title: "Independent practice", skill: "grammar", about: "Find modal verbs (Activity 2), choose the right future form and use the idioms, without hints.", steps: [
        { k: "learn", tag: "Activity 2", h: "Finding modal verbs", body: [
          "Activity 2 asks you to find modal verbs in a text in your **Skills Book (page 22)**. Practise here with sentences from the texts on page 28:",
          { ul: ["It **could** make travel between cities faster.", "It **might** be more suited for firefighters.", "It **will** be able to avoid traffic jams."] }
        ] },
        { k: "q", q: { type: "find", sk: "grammar", topic: "modals", text: "Jetpacks could carry equipment, so they might be useful for rescue teams.", prompt: "Tap the **two** modal verbs.", answer: ["could", "might"],
          ex: "**could** carry, **might** be." } },
        { k: "q", q: { type: "mcq", sk: "grammar", topic: "goingwill", prompt: "The plane leaves in 5 minutes and you're still at home! You ___ miss it.",
          options: ["are going to", "might not", "may to"],
          why: { "might not": "The evidence says you **will** miss it.", "may to": "No *to* after **may**." },
          ex: "Clear evidence → **going to**." } },
        { k: "q", q: { type: "fill", sk: "grammar", topic: "modals", prompt: "Hyperloops ___ not be ready for many years. (possibility, starts with m)", answer: "may|might",
          ex: "**may not / might not**." } },
        { k: "q", q: { type: "mcq", sk: "vocabulary", topic: "idioms", prompt: "Sara told everyone about the surprise party. She ___ .",
          options: ["let the cat out of the bag", "kept her fingers crossed", "had the best of both worlds"],
          whyAll: "Which idiom means telling a secret?", ex: "**let the cat out of the bag**." } },
        { k: "q", q: { type: "fill", sk: "vocabulary", topic: "idioms", prompt: "My exam results come tomorrow. Keep your ___ crossed!", answer: "fingers",
          ex: "**Keep your fingers crossed**." } },
        { k: "q", q: { type: "spot", sk: "correction", topic: "modals", sentence: "In ten years we could travelling to the Moon.", wrong: 5, fix: "travel",
          ex: "**could + base verb**: *we could **travel***." } }
      ] },

      /* ---------------------------------------------------------------- Stage 6 */
      { id: "s6", title: "Lesson readiness challenge", skill: "grammar", about: "Find future forms and idioms in a new text, then write predictions.", steps: [
        { k: "read", tag: "Challenge text", h: "A visit to the car museum", body: MUSEUM.body.concat(["*Written for EPZ. This text is not in your Classbook.*"]) },
        { k: "q", q: { type: "mcq", sk: "grammar", topic: "goingwill", read: MUSEUM, prompt: "*It's going to rain.* Why does the writer use **going to**?",
          options: ["There is evidence: dark clouds.", "It's the writer's opinion.", "It's a possibility only."],
          whyAll: "What can the writer see?", ex: "Dark clouds = **evidence** → going to." } },
        { k: "q", q: { type: "sort", sk: "grammar", topic: "modals", read: MUSEUM, prompt: "Sort the predictions from the text.",
          groups: [{ name: "Opinion (will)", items: ["most people will use autonomous cars"] }, { name: "Possibility (may / might)", items: ["they might be too expensive", "some people may not trust them"] }],
          ex: "will = opinion; may / might = possibility." } },
        { k: "q", q: { type: "sort", sk: "vocabulary", topic: "idioms", read: MUSEUM, prompt: "Find the idioms in the text.",
          groups: [{ name: "Idioms in the text", items: ["just around the corner", "the best of both worlds"] }, { name: "Not in the text", items: ["a piece of cake", "miss the boat"] }],
          ex: "**just around the corner** (very soon) and **the best of both worlds** (two advantages)." } },
        { k: "write", h: "Your predictions about transport", body: [
          "Write 5 predictions about transport in Oman in 2040. Use **going to** (with evidence), **will** (your opinion), and **may / might / could** (possibility). Try to use one idiom from this lesson."
        ], checks: [{ t: "At least 40 words", min: 40 }, { t: "You use will", re: "\\bwill\\b|won't" }, { t: "You use may, might or could", re: "\\bmay\\b|\\bmight\\b|\\bcould\\b" }, { t: "You use going to", re: "going to" }, { t: "You use an idiom from this lesson", re: "around the corner|best of both worlds|fingers crossed|cat out of the bag|piece of cake|miss(ed)? the boat" }],
          model: "Oman is building new roads, so people are going to travel more easily between cities. I think most cars will be electric in 2040. Self-driving taxis might be common in Muscat, and a hyperloop could connect Muscat and Sohar. Some people may not like flying cars. For me, electric bikes give you the best of both worlds: they are fast and clean." }
      ] }
    ],

    /* ---------------------------------------------------------------- final assessment: no hints, no second tries */
    assess: {
      topics: {
        vocab: { name: "The new words (evidence, possibility, modal verb, fossil fuels)", stage: "words" },
        certainty: { name: "How sure a prediction is (Activity 1)", stage: "s1" },
        goingwill: { name: "going to (evidence) or will (opinion)", stage: "s3" },
        modals: { name: "may, might, could + base verb", stage: "s3" },
        idioms: { name: "Idioms (Activities 3 and 4)", stage: "s4" }
      },
      qs: [
        { type: "match", sk: "vocabulary", topic: "idioms", prompt: "Match each idiom with its meaning.", pairs: [["let the cat out of the bag", "tell a secret"], ["keep your fingers crossed", "hope for good luck"], ["just around the corner", "very soon"], ["a piece of cake", "very easy"], ["miss the boat", "lose a chance"]] },
        { type: "mcq", sk: "vocabulary", topic: "idioms", prompt: "A flying car has *the best of both worlds* because…", whyAll: "Think of the two kinds of transport.", options: ["it has the advantages of a plane and a car", "it is very expensive", "it can fly to space"], ex: "Plane + car." },
        { type: "mcq", sk: "vocabulary", topic: "idioms", prompt: "What is an idiom?", why: { "a very long word": "Idioms are groups of words." }, options: ["a phrase whose meaning is different from its single words", "a very long word"], ex: "Its meaning isn't the meaning of each word." },
        { type: "mcq", sk: "vocabulary", topic: "vocab", prompt: "Oil, petrol and gas are ___ .", why: { idioms: "Idioms are phrases." }, options: ["fossil fuels", "idioms"], ex: "**fossil fuels**." },
        { type: "fill", sk: "vocabulary", topic: "vocab", prompt: "Facts or signs that show something is true = ___ .", answer: "evidence", ex: "**evidence**." },
        { type: "mcq", sk: "grammar", topic: "certainty", prompt: "Which prediction is **least** sure?", whyAll: "Look at the verb.", options: ["Flying cars might become a reality.", "Space is going to become popular.", "People will drive electric cars."], ex: "**might**." },
        { type: "mcq", sk: "grammar", topic: "goingwill", prompt: "Look! That glass is near the edge. It ___ fall.", why: { will: "You can see it: evidence → going to." }, options: ["is going to", "will"], ex: "**going to**." },
        { type: "mcq", sk: "grammar", topic: "goingwill", prompt: "In my opinion, cars ___ communicate with each other soon.", why: { "are going to": "*In my opinion* = opinion → will." }, options: ["will", "are going to"], ex: "**will**." },
        { type: "mcq", sk: "grammar", topic: "goingwill", prompt: "We use **going to** for predictions based on ___ .", why: { opinion: "Opinion → will." }, options: ["evidence", "opinion"], ex: "**evidence**." },
        { type: "mcq", sk: "grammar", topic: "modals", prompt: "Cars ___ soon become autonomous.", why: { "may to": "No *to*.", "mays": "Modals have no *-s*." }, options: ["may", "may to", "mays"], ex: "**may** + base verb." },
        { type: "spot", sk: "correction", topic: "modals", sentence: "A passenger could travels between two cities.", wrong: 3, fix: "travel", ex: "*could **travel***." },
        { type: "find", sk: "grammar", topic: "modals", text: "Robots may drive buses, and we might not need drivers.", prompt: "Tap the two modal verbs.", answer: ["may", "might"], ex: "**may**, **might**." },
        { type: "build", sk: "building", topic: "modals", prompt: "Build the sentence.", answer: "In ten years' time, we might be using flying cars.", ex: "**might be + -ing**: an action in progress in the future." },
        { type: "mcq", sk: "vocabulary", topic: "idioms", prompt: "*My brother told Dad about his present before his birthday.* He ___ .", whyAll: "He told a secret.", options: ["let the cat out of the bag", "kept his fingers crossed", "missed the boat"], ex: "**let the cat out of the bag**." },
        { type: "fill", sk: "vocabulary", topic: "idioms", prompt: "Good luck in your exam! I'll keep my fingers ___ for you.", answer: "crossed", ex: "**crossed**." },
        { type: "truefalse", sk: "grammar", topic: "certainty", prompt: "*might* shows that the speaker is very sure.", answer: false, ex: "*might* = maybe, not sure." }
      ]
    }
  });
})();
