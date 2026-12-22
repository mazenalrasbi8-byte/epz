/* Grade 10B Classbook, Unit 3 The Future of Transport, Lesson 5: Writing (Classbook pages 34-35).
   Source: English for Me Grade 10 Semester B Classbook, pages 34-35:
     Activity 1 Read and discuss (four statements about flying cars: T/F, your opinion then the text:
       1 can be time-saving T, 2 will demand less effort from drivers T (automated system), 3 are very cheap and everyone can afford them F,
       4 are safer than cars today F (might be more dangerous)),
     the essay "Flying Cars" (introduction; advantages: time-saving, no traffic jams or road accidents, easy to use with an automated system;
       disadvantages: expensive (technology of cars and planes, special materials), might be more dangerous (weather, falling, landing
       with many in the air); conclusion: they will be used in the near future, but the writer is not convinced about safety),
     Activity 2 Read and answer (advantages; disadvantages),
     Activity 3 Read and choose (1 a an opinion essay, 2 b general remarks, 3 a advantages, 4 b disadvantages,
       5 a a summary of both points of view and stating his/her opinion),
     Learning Strategy: in the introduction of an opinion essay (advantages and disadvantages) we make general remarks without our opinion,
     Activity 4 Read and find (linking words; future predictions).
   The essay is described here in our own words but keeps its paragraph plan, linking words and predictions, which Activity 4 asks for.
   Question shapes (book10/book.js): the first option of a multiple choice is the right one (the player shuffles).
   ex = the rule shown after the answer, why = what is wrong with a chosen option, retry = another question on the same idea, shown after a mistake. */
(function () {
  var P1 = "Introduction: Imagine flying your car over the road! It sounds amazing, but flying cars may soon be filling our skies. In fact, some companies have already started testing prototypes for value for money, efficiency and safety. Flying cars will help improve transport, but some challenges could affect how popular they become.";
  var P2 = "Advantages: To begin with, flying cars can save time, because they fly straight to the destination: no roads and no traffic lights. So they don't get stuck in traffic jams or have road accidents. Moreover, they are easy to use because they are automated. For example, the driver enters the address and the car goes there. Therefore, you will arrive easily and quickly.";
  var P3 = "Disadvantages: On the other hand, flying cars have some disadvantages. First, they will be expensive, as they use the technology of both cars and planes. Furthermore, they need special, expensive materials. Secondly, they might be more dangerous than today's cars: bad weather could affect them and they could fall. Also, with so many in the air, landing safely might be difficult.";
  var P4 = "Conclusion: In conclusion, I believe that flying cars will be used in the near future, because they have so many advantages. However, I am still not convinced that they are really safe.";
  var ESSAY = { title: "Flying Cars (described for EPZ from Classbook page 34)", body: [P1, P2, P3, P4, "*Described in different words for EPZ (with the same plan and linking words). Read the real essay in your Classbook, page 34.*"] };

  EPZ_B10.add({
    id: "u3-5",
    title: "Writing",
    skill: "writing",
    intro: "Learn to write an **opinion essay** about the **advantages and disadvantages** of something. Read an essay about **flying cars**, learn what goes in each of its **four paragraphs**, and find its **linking words** and **future predictions**. This gets you ready for Activities 1 to 4 on pages 34 and 35.",
    goals: [
      "**Activity 1:** decide if four statements about flying cars are true or false, then check with the text.",
      "**Activity 2:** list the advantages and disadvantages of flying cars.",
      "**Activity 3:** know the plan of an opinion essay: introduction, advantages, disadvantages, conclusion.",
      "**Activity 4:** find **linking words** (*To begin with, Moreover, On the other hand…*) and **future predictions** (*will, might, could*).",
      "Write your own advantages and disadvantages essay."
    ],
    ready: "In class you can now check the statements, list advantages and disadvantages, explain the essay plan and find its linking words and predictions. You're ready to write your own opinion essay!",

    words: {
      essay: { w: "opinion essay", ipa: "əˈpɪnjən ˈeseɪ", pos: "noun", def: "a short piece of writing that discusses a topic and gives the writer's opinion", ar: "مَقال رأي", ex: "*Flying Cars* is an *opinion essay*.", pic: "📝", src: "text" },
      advantage: { w: "advantage", ipa: "ədˈvɑːntɪdʒ", pos: "noun (opposite: disadvantage)", def: "something good that helps you", ar: "مِيزة / إيجابيّة", ex: "One *advantage* of flying cars is that they save time.", pic: "👍", src: "text" },
      disadvantage: { w: "disadvantage", ipa: "ˌdɪsədˈvɑːntɪdʒ", pos: "noun", def: "something bad that causes problems", ar: "عَيب / سَلبيّة", ex: "A *disadvantage* of flying cars is the price.", pic: "👎", src: "text" },
      timesaving: { w: "time-saving", ipa: "ˈtaɪm ˌseɪvɪŋ", pos: "adjective", def: "helping you to do something more quickly", ar: "مُوَفِّر للوَقت", ex: "Online shopping is *time-saving*.", pic: "⏱️", src: "text" },
      afford: { w: "afford", ipa: "əˈfɔːd", pos: "verb", def: "to have enough money to buy something", ar: "يَستَطيع تَحَمُّل ثَمَنه", ex: "Not everyone can *afford* a flying car.", pic: "💰", src: "text", note: "In your Classbook: Activity 1, statement 3." },
      prototype: { w: "prototype", ipa: "ˈprəʊtətaɪp", pos: "noun", def: "the first model of a new machine, made to test it", ar: "نَموذَج أوَّلي", ex: "Companies are testing *prototypes* of flying cars.", pic: "🛠️", src: "text" },
      challenge: { w: "challenge", ipa: "ˈtʃælɪndʒ", pos: "noun", def: "something difficult that you need to deal with", ar: "تَحَدٍّ", ex: "Safety is the biggest *challenge*.", pic: "⛰️", src: "text" },
      convinced: { w: "convinced", ipa: "kənˈvɪnst", pos: "adjective", def: "completely sure that something is true", ar: "مُقتَنِع", ex: "I'm not *convinced* that flying cars are safe.", pic: "🤔", src: "text" },
      linking: { w: "linking words", ipa: "ˈlɪŋkɪŋ wɜːdz", pos: "noun (plural)", def: "words that join ideas: Moreover, However, Therefore, In conclusion…", ar: "أدوات الرَّبط", ex: "Use *linking words* to make your essay clear.", pic: "🔗", src: "text", note: "In your Classbook: Activity 4." },
      remark: { w: "general remarks", ipa: "ˈdʒenrəl rɪˈmɑːks", pos: "noun (plural)", def: "general things you say about a topic, without details or your opinion", ar: "مُلاحَظات عامّة", ex: "The introduction makes *general remarks* about the topic.", pic: "💭", src: "text", note: "In your Classbook: Learning Strategy." }
    },

    stages: [
      /* ---------------------------------------------------------------- Stage 1 */
      { id: "s1", title: "Lesson introduction", skill: "reading", about: "Flying cars: your opinion before reading (Activity 1).", steps: [
        { k: "learn", tag: "Activity 1", h: "Flying cars: true or false?", body: [
          "Before you read, decide what **you** think. Are these statements about flying cars true or false?",
          { ul: ["**1** They can be time-saving.", "**2** They will demand less effort from drivers.", "**3** They are very cheap and everyone can afford them.", "**4** They are safer than cars as we know them today."] },
          "Then read the essay *Flying Cars* and check what **the text** says."
        ] },
        { k: "words", ids: ["advantage", "disadvantage", "afford"] },
        { k: "q", q: { type: "sort", sk: "vocabulary", topic: "advdis", prompt: "Advantage or disadvantage of a flying car?",
          groups: [{ name: "Advantage", items: ["saves time", "no traffic jams"] }, { name: "Disadvantage", items: ["very expensive", "bad weather could affect it"] }],
          ex: "Good effects → advantages. Problems → disadvantages." } }
      ] },

      /* ---------------------------------------------------------------- Stage 2 */
      { id: "s2", title: "Vocabulary: essay words", skill: "vocabulary", about: "Words of the essay and of essay writing.", steps: [
        { k: "words", ids: ["essay", "timesaving", "prototype", "challenge", "convinced"] },
        { k: "q", q: { type: "match", sk: "vocabulary", topic: "vocab", prompt: "Match each word with its meaning.",
          pairs: [["prototype", "the first test model"], ["challenge", "something difficult to deal with"], ["convinced", "completely sure"], ["afford", "have enough money for"], ["time-saving", "helps you do things faster"]] } },
        { k: "words", ids: ["linking", "remark"] },
        { k: "q", q: { type: "mcq", sk: "vocabulary", topic: "vocab", prompt: "*I'm still not ___ about how safe they really are.* (sure)",
          options: ["convinced", "afforded", "time-saving"], whyAll: "Which word means *completely sure*?",
          ex: "**not convinced** = not sure." } },
        { k: "q", q: { type: "fill", sk: "vocabulary", topic: "vocab", prompt: "Companies have already started testing their ___ . (first test models)", answer: "prototypes",
          ex: "**prototypes**.",
          retry: { type: "fill", sk: "vocabulary", prompt: "A flying car costs a lot: most families can't ___ it.", answer: "afford", ex: "**afford**." } } }
      ] },

      /* ---------------------------------------------------------------- Stage 3 */
      { id: "s3", title: "Reading Flying Cars", skill: "reading", about: "Read the essay, check Activity 1 and answer Activity 2.", steps: [
        { k: "read", tag: "Page 34", h: "Flying Cars", body: [P1, P2, P3, P4], src: "Described in different words for EPZ, with the same plan and linking words. Read the real essay on page 34." },
        { k: "q", q: { type: "sort", sk: "reading", topic: "check", read: ESSAY, prompt: "Activity 1: what does **the text** say? True or false?",
          groups: [{ name: "True (in the text)", items: ["Flying cars can be time-saving.", "Flying cars will demand less effort from drivers."] }, { name: "False (in the text)", items: ["They are very cheap and everyone can afford them.", "They are safer than cars today."] }],
          ex: "1 T: they fly directly. 2 T: they are automated. 3 F: they will be **expensive**. 4 F: they **might be more dangerous**." } },
        { k: "q", q: { type: "sort", sk: "reading", topic: "advdis", read: ESSAY, prompt: "Activity 2: advantages or disadvantages of flying cars, according to the text?",
          groups: [{ name: "Advantages", items: ["they save time", "no traffic jams or road accidents", "easy to use: automated"] }, { name: "Disadvantages", items: ["expensive technology and materials", "bad weather could make them fall", "landing safely might be difficult"] }],
          ex: "Paragraph 2 = advantages. Paragraph 3 = disadvantages." } },
        { k: "q", q: { type: "mcq", sk: "reading", topic: "advdis", read: ESSAY, prompt: "Why will flying cars be expensive?",
          options: ["They use the technology of both cars and planes, and special materials.", "They need a lot of petrol.", "They need a pilot."],
          whyAll: "Read the disadvantages paragraph.",
          ex: "Car + plane technology, and special expensive materials." } },
        { k: "q", q: { type: "mcq", sk: "reading", topic: "advdis", read: ESSAY, prompt: "What is the writer's opinion in the conclusion?",
          options: ["Flying cars will be used soon, but the writer isn't sure they are safe.", "Flying cars will never be used.", "Flying cars are completely safe."],
          why: { "Flying cars will never be used.": "The writer believes they **will** be used in the near future.", "Flying cars are completely safe.": "The writer is **not convinced** about safety." },
          ex: "Positive (*will be used*) **but** worried about safety (*However*)." } }
      ] },

      /* ---------------------------------------------------------------- Stage 4 */
      { id: "s4", title: "Guided practice: the essay plan", skill: "writing", about: "Activity 3 and the Learning Strategy: what each paragraph does, with hints.", steps: [
        { k: "learn", tag: "Activity 3", h: "The plan of an opinion essay", body: [
          { table: [["Paragraph", "What it does"], ["1 Introduction", "**general remarks** about the subject, **without** your opinion"], ["2 Body", "a discussion of the **advantages**"], ["3 Body", "a discussion of the **disadvantages**"], ["4 Conclusion", "a **summary** of both points of view and **your opinion**"]] },
          { note: "**Learning Strategy:** in the **introduction** of an opinion essay (advantages and disadvantages), make general remarks about the subject, **without** giving your opinion." }
        ] },
        { k: "q", q: { type: "mcq", sk: "writing", topic: "plan", prompt: "Activity 3, question 1: What type of text is *Flying Cars*? *(Hint: the writer gives an opinion at the end.)*",
          options: ["an opinion essay", "a report"],
          why: { "a report": "A report presents survey results with sub-headings (Unit 2). This text discusses a topic and gives an opinion." },
          ex: "**a: an opinion essay** (advantages and disadvantages)." } },
        { k: "q", q: { type: "mcq", sk: "writing", topic: "plan", read: ESSAY, prompt: "Activity 3, question 2: What does the introduction include? *(Hint: read the Learning Strategy.)*",
          options: ["general remarks about the topic", "an opinion about the topic"],
          why: { "an opinion about the topic": "The opinion comes in the **conclusion**." },
          ex: "**b: general remarks**." } },
        { k: "q", q: { type: "mcq", sk: "writing", topic: "plan", read: ESSAY, prompt: "Activity 3, question 3: What is in the second paragraph? *(Hint: To begin with…)*",
          options: ["a discussion about the advantages", "a summary of both points of view"],
          why: { "a summary of both points of view": "The summary is in the conclusion." },
          ex: "**a: advantages**." } },
        { k: "q", q: { type: "mcq", sk: "writing", topic: "plan", read: ESSAY, prompt: "Activity 3, question 4: What is in the third paragraph? *(Hint: On the other hand…)*",
          options: ["a discussion about the disadvantages", "general remarks about the topic"],
          why: { "general remarks about the topic": "General remarks are in the introduction." },
          ex: "**b: disadvantages**." } },
        { k: "q", q: { type: "mcq", sk: "writing", topic: "plan", read: ESSAY, prompt: "Activity 3, question 5: What is the conclusion about? *(Hint: In conclusion, I believe… However…)*",
          options: ["a summary of both points of view and the writer's opinion", "a discussion about a new idea"],
          why: { "a discussion about a new idea": "Never add new ideas in the conclusion." },
          ex: "**a: summary + opinion**." } },
        { k: "q", q: { type: "order", sk: "writing", topic: "plan", prompt: "Put the parts of an opinion essay in order.",
          items: ["general remarks (no opinion)", "advantages", "disadvantages", "summary and your opinion"],
          ex: "Introduction → advantages → disadvantages → conclusion." } }
      ] },

      /* ---------------------------------------------------------------- Stage 5 */
      { id: "s5", title: "Independent practice: linking words and predictions", skill: "writing", about: "Activity 4: find and use linking words and future predictions.", steps: [
        { k: "learn", tag: "Activity 4", h: "Linking words and predictions", body: [
          { table: [["Job", "Linking words in the essay"], ["start a list", "To begin with · First"], ["add a point", "Moreover · Furthermore · Also · Secondly"], ["give an example", "For example"], ["give a result", "Therefore · This way"], ["contrast", "On the other hand · However · but"], ["give a reason", "because · as"], ["conclude", "In conclusion"]] },
          "**Future predictions** in the essay: *may soon be filling our skies · will help improve · could affect · will be expensive · might be more dangerous · could be badly affected · might make it difficult · will be used*."
        ] },
        { k: "q", q: { type: "sort", sk: "writing", topic: "linking", prompt: "Sort the linking words.",
          groups: [{ name: "Add a point", items: ["Moreover", "Furthermore", "Also"] }, { name: "Contrast", items: ["On the other hand", "However"] }, { name: "Result", items: ["Therefore"] }],
          ex: "Moreover/Furthermore/Also add; On the other hand/However contrast; Therefore gives a result." } },
        { k: "q", q: { type: "find", sk: "writing", topic: "linking", text: P2, prompt: "Tap the linking word that gives a **result** at the end of the paragraph.", answer: ["therefore"],
          ex: "**Therefore**, you will arrive easily and quickly." } },
        { k: "q", q: { type: "find", sk: "grammar", topic: "predict", text: P3, prompt: "Tap the modal verb in *they ___ be more dangerous than today's cars*.", answer: ["might"],
          ex: "**might** be more dangerous: a future prediction." } },
        { k: "q", q: { type: "mcq", sk: "writing", topic: "linking", prompt: "Flying cars save time. ___ , they are expensive.",
          options: ["However", "Moreover", "For example"],
          why: { Moreover: "**Moreover** adds a **similar** point. This is a contrast (good → bad).", "For example": "This isn't an example of saving time." },
          ex: "Good point → bad point = **However / On the other hand**." } },
        { k: "q", q: { type: "fill", sk: "writing", topic: "linking", prompt: "Flying cars don't stop at traffic lights. ___ , they are time-saving. (result)", answer: "Therefore|So|This way",
          ex: "**Therefore** = as a result." } },
        { k: "q", q: { type: "spot", sk: "correction", topic: "plan", sentence: "The conclusion gives general remarks without the writer's opinion.", wrong: 1, fix: "introduction",
          ex: "The introduction gives **general remarks**, **not** your opinion. (Your opinion is in the conclusion.)" } }
      ] },

      /* ---------------------------------------------------------------- Stage 6 */
      { id: "s6", title: "Lesson readiness challenge", skill: "writing", about: "Plan and write your own advantages and disadvantages essay.", steps: [
        { k: "q", q: { type: "sort", sk: "writing", topic: "advdis", prompt: "You will write about **self-driving cars** (Lesson 2). Sort the ideas.",
          groups: [{ name: "Advantages", items: ["fewer road accidents", "drivers can relax or work", "older people can travel alone"] }, { name: "Disadvantages", items: ["very expensive", "computers can be hacked", "taxi drivers might lose their jobs"] }],
          ex: "Plan two or three points for each body paragraph." } },
        { k: "q", q: { type: "mcq", sk: "writing", topic: "plan", prompt: "Which sentence is best for the **introduction**?",
          options: ["Self-driving cars are already being tested in many countries, and they may soon change the way we travel.", "I think self-driving cars are the best invention ever.", "However, they are very expensive."],
          why: { "I think self-driving cars are the best invention ever.": "That's your **opinion**: save it for the conclusion.", "However, they are very expensive.": "That's a disadvantage (paragraph 3)." },
          ex: "General remarks, no opinion." } },
        { k: "q", q: { type: "mcq", sk: "writing", topic: "plan", prompt: "Which sentence is best for the **conclusion**?",
          options: ["In conclusion, self-driving cars have many advantages, but I think they need to become cheaper first.", "To begin with, they are safe.", "Some companies are testing them."],
          why: { "To begin with, they are safe.": "*To begin with* starts the advantages paragraph.", "Some companies are testing them.": "That's a general remark for the introduction." },
          ex: "Summary of both sides + your opinion." } },
        { k: "write", h: "Write an opinion essay", body: [
          "Write an essay (120–180 words) about the **advantages and disadvantages** of **self-driving cars**, the **hyperloop** or **jetpacks**. Use four paragraphs: introduction (no opinion), advantages, disadvantages, conclusion (summary + your opinion). Use linking words and *will / might / could*."
        ], checks: [{ t: "At least 120 words", min: 120 }, { t: "You use linking words to add points (To begin with / Moreover / Furthermore / Also)", re: "to begin with|moreover|furthermore|\\balso\\b|firstly|first," }, { t: "You show contrast (On the other hand / However)", re: "on the other hand|however" }, { t: "You write a conclusion", re: "in conclusion|to sum up|to conclude" }, { t: "You make predictions (will / might / could / may)", re: "\\bwill\\b[\\s\\S]*\\b(might|could|may)\\b|\\b(might|could|may)\\b[\\s\\S]*\\bwill\\b" }],
          model: "Self-driving cars are already being tested in many countries. They may soon change the way we travel, but they also bring some challenges.\n\nThere are several advantages to self-driving cars. To begin with, they could reduce road accidents, because computers do not get tired. Moreover, drivers will be able to relax or work during the journey. Also, older people might be able to travel alone.\n\nOn the other hand, self-driving cars have some disadvantages. First, they will be very expensive. Furthermore, their computers could be hacked. Secondly, taxi and bus drivers might lose their jobs.\n\nIn conclusion, self-driving cars have many advantages, and I believe they will be common in the future. However, I think they need to become cheaper and safer first." }
      ] }
    ],

    /* ---------------------------------------------------------------- final assessment: no hints, no second tries */
    assess: {
      topics: {
        vocab: { name: "Essay words (advantage, prototype, convinced, afford…)", stage: "words" },
        check: { name: "Checking statements with the text (Activity 1)", stage: "s3" },
        advdis: { name: "Advantages and disadvantages (Activity 2)", stage: "s3" },
        plan: { name: "The plan of an opinion essay (Activity 3)", stage: "s4" },
        linking: { name: "Linking words (Activity 4)", stage: "s5" },
        predict: { name: "Future predictions in the essay (Activity 4)", stage: "s5" }
      },
      qs: [
        { type: "match", sk: "vocabulary", topic: "vocab", prompt: "Match each word with its meaning.", pairs: [["advantage", "something good"], ["disadvantage", "something bad"], ["prototype", "the first test model"], ["convinced", "completely sure"], ["afford", "have enough money for"]] },
        { type: "fill", sk: "vocabulary", topic: "vocab", prompt: "Something difficult you need to deal with = a ___ .", answer: "challenge", ex: "**challenge**." },
        { type: "truefalse", sk: "reading", topic: "check", prompt: "According to the essay, flying cars are very cheap and everyone can afford them.", answer: false, ex: "They will be **expensive**." },
        { type: "truefalse", sk: "reading", topic: "check", prompt: "According to the essay, flying cars can be time-saving.", answer: true, ex: "They fly directly to the destination." },
        { type: "mcq", sk: "reading", topic: "check", prompt: "Why will flying cars demand less effort from drivers?", whyAll: "Think about the automated system.", options: ["They are automated: you just enter the address.", "They are very small.", "They have no doors."], ex: "Automated system." },
        { type: "sort", sk: "reading", topic: "advdis", prompt: "Advantages or disadvantages, in the essay?", groups: [{ name: "Advantage", items: ["no traffic jams", "easy to use"] }, { name: "Disadvantage", items: ["expensive materials", "affected by bad weather"] }], ex: "Paragraph 2 vs paragraph 3." },
        { type: "mcq", sk: "reading", topic: "advdis", prompt: "Why might landing be difficult?", why: { "There are no airports.": "The essay talks about too many flying cars." }, options: ["Many flying cars in the air might not have space to land.", "There are no airports."], ex: "Too many in the air." },
        { type: "mcq", sk: "writing", topic: "plan", prompt: "What type of text is *Flying Cars*?", why: { "a report": "Reports present survey results." }, options: ["an opinion essay", "a report"], ex: "An opinion essay." },
        { type: "mcq", sk: "writing", topic: "plan", prompt: "In the introduction of an opinion essay, you…", why: { "give your opinion": "Your opinion goes in the conclusion." }, options: ["make general remarks about the topic", "give your opinion"], ex: "General remarks." },
        { type: "mcq", sk: "writing", topic: "plan", prompt: "The conclusion includes…", why: { "a new idea": "Don't add new ideas at the end." }, options: ["a summary of both points of view and your opinion", "a new idea"], ex: "Summary + opinion." },
        { type: "order", sk: "writing", topic: "plan", prompt: "Put the paragraphs in order.", items: ["introduction", "advantages", "disadvantages", "conclusion"], ex: "Intro → advantages → disadvantages → conclusion." },
        { type: "mcq", sk: "writing", topic: "linking", prompt: "Which linking word **adds** another point?", why: { However: "However shows contrast.", Therefore: "Therefore gives a result." }, options: ["Moreover", "However", "Therefore"], ex: "**Moreover**." },
        { type: "mcq", sk: "writing", topic: "linking", prompt: "Which linking word starts the **disadvantages** paragraph in the essay?", whyAll: "It shows a contrast with the advantages.", options: ["On the other hand", "To begin with", "In conclusion"], ex: "**On the other hand**." },
        { type: "fill", sk: "writing", topic: "linking", prompt: "___ conclusion, I believe that flying cars will be used soon.", answer: "In", ex: "**In conclusion**." },
        { type: "find", sk: "grammar", topic: "predict", text: "Bad weather could affect them, and landing might be difficult.", prompt: "Tap the two modal verbs that make predictions.", answer: ["could", "might"], ex: "**could**, **might**." },
        { type: "mcq", sk: "grammar", topic: "predict", prompt: "*Flying cars ___ be used in the near future.* (the writer is sure)", why: { might: "**might** = not sure." }, options: ["will", "might"], ex: "**will**." }
      ]
    }
  });
})();
