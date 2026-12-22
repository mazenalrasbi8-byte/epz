/* Grade 10B Classbook, Unit 3 The Future of Transport, Lesson 4: Listening and Speaking (Classbook pages 32-33).
   Source: English for Me Grade 10 Semester B Classbook, pages 32-33:
     Activity 1 Listen and answer (Sophie and Jean talk about the person in the photo; 6 questions with options a/b:
       name, job (engineer / entrepreneur), age when he created a video game, what SpaceX manufactures, his interest, the new transport),
     Activity 2 Look, read and discuss (diagram of the hyperloop with labels: low air pressure, tube, passengers, capsule (pod),
       magnetic levitation, "when the friction is reduced, the pod floats smoothly"),
     Activity 3 Listen (second part of the conversation; 6 true/false statements; a speech bubble on the page says the hyperloop is like
       "a different type of train"; the main difference is that it uses floating pods),
     Activity 4 Listen and match (four people's opinions: a excited to see the new invention, b the technology is not advanced enough,
       c not safe because passengers might get stuck inside the pods, d its speed could cause accidents),
     Activity 5 Discuss (statements about the hyperloop: could reduce congestion on roads, will make travelling faster, might be dangerous,
       is not going to be a reality anytime soon, will be expensive; example answers "I don't think so." "The Hyperloop might be a reality
       sooner than you think.").
   IMPORTANT: the conversation (Activities 1, 3 and 4) is only on the class audio. This lesson does NOT give answers that depend on it
   (for example the age, the cost or the date in Activity 3, or who says which opinion). Listening is practised with conversations
   written for EPZ (marked as such) that the app reads aloud, without showing the transcript before the answer.
   Facts used are from the Classbook pages themselves (the diagram on page 32 and the hyperloop text on page 28).
   Question shapes (book10/book.js): the first option of a multiple choice is the right one (the player shuffles).
   ex = the rule shown after the answer, why = what is wrong with a chosen option, retry = another question on the same idea, shown after a mistake. */
(function () {
  // written for EPZ (not the class audio): read aloud by the app with the Listen button
  var L1 = "Huda: Have you heard of Mariam Al-Kindi? Noor: No, who is she? Huda: She's a young engineer from Sohar. She designed a small electric bus when she was only nineteen! Noor: Wow. Does she have a company? Huda: Yes, she started one in 2020. It manufactures electric buses for schools. She's very interested in protecting the environment.";
  var L2 = "Ali: What are you reading about? Salim: The hyperloop. It's a bit like a train, but passengers sit in pods inside a tube. Ali: So it's just a train in a tube? Salim: Not really. The pods don't touch the ground. They float, because of magnetic levitation. Ali: And is it fast? Salim: Very! It could go about four or five times faster than a normal train.";
  var L3 = "Reporter: What do you think about the hyperloop? Man: I'm really excited! I can't wait to try it. Woman: Hmm, I'm not sure. I think it might not be safe. What if the pod stops inside the tube? Boy: I don't think it will happen soon. The technology isn't ready yet.";

  EPZ_B10.add({
    id: "u3-4",
    title: "Listening and Speaking",
    skill: "listening",
    intro: "Get ready to **listen to a conversation about a famous entrepreneur and the hyperloop**. Learn how the hyperloop works from the diagram, practise listening for **facts**, **true/false** details and **opinions**, and learn how to **agree and disagree** politely.",
    goals: [
      "**Activity 1:** understand the words in the questions (engineer, entrepreneur, manufacture, climate change) before you listen.",
      "**Activity 2:** explain how the hyperloop works using the diagram.",
      "**Activity 3:** listen for true/false details.",
      "**Activity 4:** match people with their **opinions**.",
      "**Activity 5:** give your opinion with *I think… / I don't think so / might / could*."
    ],
    ready: "In class you can now follow Sophie and Jean's conversation, explain the hyperloop diagram, decide if statements are true or false and give your own opinion about the hyperloop.",

    words: {
      entrepreneur: { w: "entrepreneur", ipa: "ˌɒntrəprəˈnɜː", pos: "noun", def: "a person who starts a business and takes risks to make money", ar: "رائد أعمال", ex: "She is an *entrepreneur*: she started three companies.", pic: "💼", src: "book" },
      engineer: { w: "engineer", ipa: "ˌendʒɪˈnɪə", pos: "noun", def: "a person who designs or builds machines, roads, bridges, etc.", ar: "مُهَندِس", ex: "An *engineer* designed this bridge.", pic: "👷", src: "book" },
      manufacture: { w: "manufacture", ipa: "ˌmænjuˈfæktʃə", pos: "verb", def: "to make things in large numbers in a factory", ar: "يُصَنِّع", ex: "The company *manufactures* electric cars.", pic: "🏭", src: "book" },
      climate: { w: "climate change", ipa: "ˈklaɪmət tʃeɪndʒ", pos: "noun", def: "changes in the Earth's weather, like higher temperatures, caused mainly by pollution", ar: "تَغَيُّر المُناخ", ex: "Electric cars can help fight *climate change*.", pic: "🌡️", src: "book" },
      capsule: { w: "capsule (pod)", ipa: "ˈkæpsjuːl", pos: "noun", def: "a small closed vehicle that carries passengers", ar: "كَبسولة", ex: "Passengers sit inside a *capsule*.", pic: "💊", src: "book", note: "In your Classbook: the diagram in Activity 2." },
      tube: { w: "tube", ipa: "tjuːb", pos: "noun", def: "a long empty pipe", ar: "أُنبوب", ex: "The pods travel inside a *tube*.", pic: "🧪", src: "book" },
      pressure: { w: "low air pressure", ipa: "ləʊ eə ˈpreʃə", pos: "noun phrase", def: "when there is very little air in a space, so there is less to push against", ar: "ضَغط هواء مُنخَفِض", ex: "The tube has *low air pressure*.", pic: "🎈", src: "book" },
      smoothly: { w: "smoothly", ipa: "ˈsmuːðli", pos: "adverb", def: "moving easily, without shaking or stopping", ar: "بِسَلاسة", ex: "The pod floats *smoothly*.", pic: "〰️", src: "book" },
      congestion: { w: "congestion", ipa: "kənˈdʒestʃən", pos: "noun", def: "too many vehicles on the roads; traffic jams", ar: "ازدِحام مُروري", ex: "The hyperloop could reduce *congestion* on roads.", pic: "🚗", src: "book", note: "In your Classbook: Activity 5." },
      stuck: { w: "get stuck", ipa: "ɡet stʌk", pos: "phrase", def: "to be unable to move or get out", ar: "يَعلَق", ex: "Passengers might *get stuck* inside the pods.", pic: "🔒", src: "book" },
      advanced: { w: "advanced", ipa: "ədˈvɑːnst", pos: "adjective", def: "modern and developed to a high level", ar: "مُتَقَدِّم", ex: "The technology isn't *advanced* enough yet.", pic: "🚀", src: "book" },
      invention: { w: "invention", ipa: "ɪnˈvenʃn", pos: "noun (verb: invent)", def: "something new that someone has made for the first time", ar: "اختِراع", ex: "The hyperloop is an exciting *invention*.", pic: "💡", src: "book" }
    },

    stages: [
      /* ---------------------------------------------------------------- Stage 1 */
      { id: "s1", title: "Lesson introduction", skill: "listening", about: "The words in the Activity 1 questions, and how to prepare before you listen.", steps: [
        { k: "learn", tag: "Activity 1", h: "Before you listen", body: [
          "In Activity 1, Sophie and Jean talk about the man in the photo. You choose **a** or **b** for six sentences. Before you listen:",
          { ul: ["**Read the options** and notice how they are different: *engineer* or *entrepreneur*? *spaceships* or *electric cars*?", "**Know the words** in the options.", "While you listen, wait for the **key word** and choose."] },
          { note: "The answers are on the **class audio**. This lesson helps you with the words and the skill." }
        ] },
        { k: "words", ids: ["entrepreneur", "engineer", "manufacture", "climate"] },
        { k: "q", q: { type: "mcq", sk: "vocabulary", topic: "vocab", prompt: "A person who **starts a business** is an ___ .",
          options: ["entrepreneur", "engineer", "invention"],
          why: { engineer: "An engineer **designs or builds** machines and roads.", invention: "An invention is a thing, not a person." },
          ex: "Starts a business = **entrepreneur**." } },
        { k: "q", q: { type: "mcq", sk: "vocabulary", topic: "vocab", prompt: "*SpaceX is a company which ___ spaceships.* What does it mean?",
          options: ["makes them in a factory", "sells tickets for them", "drives them"],
          whyAll: "**manufacture** = make in a factory.", ex: "**manufacture** = make in large numbers." } }
      ] },

      /* ---------------------------------------------------------------- Stage 2 */
      { id: "s2", title: "Vocabulary: the hyperloop and opinions", skill: "vocabulary", about: "The words of the diagram (Activity 2) and of the opinions (Activities 4 and 5).", steps: [
        { k: "words", ids: ["tube", "capsule", "pressure", "smoothly"] },
        { k: "q", q: { type: "match", sk: "vocabulary", topic: "diagram", prompt: "Match the diagram labels with their meanings.",
          pairs: [["tube", "a long empty pipe"], ["capsule (pod)", "where the passengers sit"], ["low air pressure", "very little air inside"], ["magnetic levitation", "magnets make the pod float"]] } },
        { k: "words", ids: ["congestion", "stuck", "advanced", "invention"] },
        { k: "q", q: { type: "mcq", sk: "vocabulary", topic: "vocab", prompt: "Every morning there are traffic jams on the way to school. There's a lot of ___ .",
          options: ["congestion", "invention", "pressure"], why: { invention: "An invention is something new.", pressure: "Not *air pressure*: we mean too many cars." },
          ex: "Too many cars = **congestion**." } },
        { k: "q", q: { type: "fill", sk: "vocabulary", topic: "vocab", prompt: "The lift stopped and we couldn't get out. We got ___ for an hour!", answer: "stuck",
          ex: "**get stuck** = can't move or get out.",
          retry: { type: "fill", sk: "vocabulary", prompt: "This phone has the most ___ technology: it's very modern.", answer: "advanced", ex: "**advanced**." } } },
        { k: "q", q: { type: "mcq", sk: "listening", topic: "vocab", prompt: "Press **Listen**. Which word do you hear?", listen: "entrepreneur",
          whyAll: "Press **Listen** again: on-truh-pruh-NUR.", options: ["entrepreneur", "engineer", "enterprise"], ex: "**entrepreneur** /ˌɒntrəprəˈnɜː/." } }
      ] },

      /* ---------------------------------------------------------------- Stage 3 */
      { id: "s3", title: "How the hyperloop works", skill: "reading", about: "Explain the diagram (Activity 2) and practise listening for facts (Activities 1 and 3).", steps: [
        { k: "learn", tag: "Activity 2", h: "The hyperloop diagram", body: [
          "The diagram on page 32 shows a hyperloop. Put the labels together:",
          { ul: ["The **passengers** sit in a **capsule (pod)**.", "The pod travels inside a **tube** with **low air pressure**.", "**Magnetic levitation** lifts the pod so it doesn't touch the tube.", "**When the friction is reduced, the pod floats smoothly**, so it can go very fast."] },
          { note: "Remember page 28: the planned speed is about **1080 km/h**." }
        ] },
        { k: "q", q: { type: "order", sk: "reading", topic: "diagram", prompt: "Put the explanation in order.",
          items: ["Passengers get into a pod.", "The pod goes into a low-pressure tube.", "Magnetic levitation lifts the pod.", "There is less friction.", "The pod floats smoothly and very fast."],
          ex: "Pod → tube → levitation → less friction → smooth, fast travel." } },
        { k: "q", q: { type: "mcq", sk: "reading", topic: "diagram", prompt: "Why does the pod float smoothly?",
          options: ["The friction is reduced.", "It has big wheels.", "The tube is full of water."],
          why: { "It has big wheels.": "The pods have **no wheels**.", "The tube is full of water.": "The tube has **low air pressure**, not water." },
          ex: "*When the friction is reduced, the pod floats smoothly.*" } },
        { k: "learn", tag: "Practice", h: "Listening for facts", body: [
          "Now practise the skill of Activity 1: choose **a** or **b** while you listen. Press **Listen** on the next questions.",
          { note: "Written for EPZ. These conversations are not on your class audio." }
        ] },
        { k: "q", q: { type: "mcq", sk: "listening", topic: "listen", listen: L1, prompt: "Press **Listen**. Mariam Al-Kindi is ___ .",
          options: ["an engineer", "a teacher"], why: { "a teacher": "Listen for *She's a young…*" },
          ex: "*She's a young **engineer** from Sohar.*" } },
        { k: "q", q: { type: "mcq", sk: "listening", topic: "listen", listen: L1, prompt: "Her company manufactures ___ .",
          options: ["electric buses", "spaceships"], why: { spaceships: "Listen for *It manufactures…*" },
          ex: "*It manufactures **electric buses** for schools.*" } },
        { k: "q", q: { type: "mcq", sk: "listening", topic: "listen", listen: L1, prompt: "She is very interested in ___ .",
          options: ["protecting the environment", "travelling"], why: { travelling: "Listen to the last sentence." },
          ex: "*She's very interested in **protecting the environment**.*" } }
      ] },

      /* ---------------------------------------------------------------- Stage 4 */
      { id: "s4", title: "Guided practice: true or false?", skill: "listening", about: "Listen for true/false details (Activity 3), with hints.", steps: [
        { k: "learn", tag: "Activity 3", h: "True or false?", body: [
          "In Activity 3 you hear the second part of Sophie and Jean's conversation and decide if six statements are **T** or **F**. Tips:",
          { ul: ["Read the statements first and underline the **key words** (*new type of train, pods, float, more expensive, 2025*).", "A statement is **false** if **one** detail is wrong (a different number, *more* instead of *less*…).", "Listen for words with the **same meaning**, not only the same words."] },
          { note: "One speech bubble on page 33 helps: the hyperloop is like *a different type of train*, and the main difference is that it uses **floating pods**. The other answers are on the class audio." }
        ] },
        { k: "q", q: { type: "truefalse", sk: "listening", topic: "listen", listen: L2, prompt: "Press **Listen**. Salim says the hyperloop is exactly the same as a train. *(Hint: listen for “Not really”.)*", answer: false,
          ex: "It's a bit **like** a train, but the pods float inside a tube: *Not really*." } },
        { k: "q", q: { type: "truefalse", sk: "listening", topic: "listen", listen: L2, prompt: "In the hyperloop, passengers sit in pods. *(Hint: listen to Salim's first answer.)*", answer: true,
          ex: "*Passengers sit in **pods** inside a tube.*" } },
        { k: "q", q: { type: "truefalse", sk: "listening", topic: "listen", listen: L2, prompt: "The pods touch the ground. *(Hint: listen for “don't”.)*", answer: false,
          ex: "*The pods **don't touch** the ground. They float.*" } },
        { k: "q", q: { type: "mcq", sk: "listening", topic: "listen", listen: L2, prompt: "How much faster than a train could the hyperloop go? *(Hint: a number.)*",
          options: ["four or five times", "two times", "ten times"], whyAll: "Press **Listen** and wait for the end.",
          ex: "*About **four or five times** faster than a normal train* (the same as page 28)." } }
      ] },

      /* ---------------------------------------------------------------- Stage 5 */
      { id: "s5", title: "Independent practice: opinions", skill: "speaking", about: "Match people with opinions (Activity 4) and agree or disagree (Activity 5).", steps: [
        { k: "learn", tag: "Activity 4", h: "Listening for opinions", body: [
          "In Activity 4 four people give their opinions about the hyperloop. Match each person with **a, b, c** or **d**:",
          { ul: ["**a** Excited to see the new invention.", "**b** The technology to make the hyperloop is not advanced enough.", "**c** Not safe because passengers might get stuck inside the pods.", "**d** The hyperloop's speed could cause accidents."] },
          "Listen for **feelings** (*excited, worried*) and **reasons** (*because, if, what if*). The real answers are on the class audio."
        ] },
        { k: "q", q: { type: "match", sk: "listening", topic: "opinions", listen: L3, prompt: "Press **Listen**. Match each person with their opinion.",
          pairs: [["the man", "excited to try the new invention"], ["the woman", "not safe: the pod might stop in the tube"], ["the boy", "the technology isn't ready yet"]] } },
        { k: "q", q: { type: "sort", sk: "speaking", topic: "opinions", prompt: "Positive or negative opinion about the hyperloop?",
          groups: [{ name: "Positive", items: ["Excited to see the new invention.", "It could reduce congestion on roads.", "It will make travelling faster."] }, { name: "Negative", items: ["It might be dangerous.", "Passengers might get stuck.", "It will be expensive."] }],
          ex: "Notice the modals: *could, might, will*." } },
        { k: "learn", tag: "Activity 5", h: "Agreeing and disagreeing", body: [
          { table: [["Agree", "Disagree", "Not sure"], ["I think so too.", "I don't think so.", "Maybe, but…"], ["I agree. It could…", "I'm not sure about that.", "It might…, but it might not…"], ["That's true, because…", "I disagree, because…", "It depends on…"]] },
          { ex: ["*The hyperloop will be expensive.* – **I don't think so.** Many people will use it, so tickets might be cheap.", "*It's not going to be a reality anytime soon.* – **I disagree.** The hyperloop **might be a reality sooner than you think**."] }
        ] },
        { k: "q", q: { type: "mcq", sk: "speaking", topic: "opinions", prompt: "*The hyperloop might be dangerous.* Which answer **disagrees** politely, with a reason?",
          options: ["I don't think so, because the pods will be controlled by computers.", "No.", "Yes, it will be very dangerous."],
          why: { "No.": "Give a **reason**: it's more polite and stronger.", "Yes, it will be very dangerous.": "This **agrees**." },
          ex: "**I don't think so, because…**" } },
        { k: "q", q: { type: "spot", sk: "correction", topic: "opinions", sentence: "The hyperloop could reduces congestion on roads.", wrong: 3, fix: "reduce",
          ex: "**could + base verb**: *could **reduce***." } }
      ] },

      /* ---------------------------------------------------------------- Stage 6 */
      { id: "s6", title: "Lesson readiness challenge", skill: "speaking", about: "A mixed listening check, then write your opinions about the hyperloop (Activity 5).", steps: [
        { k: "q", q: { type: "mcq", sk: "listening", topic: "listen", listen: "Jamila: My uncle started his own company last year. He's an entrepreneur now! It manufactures solar panels.", prompt: "Press **Listen**. What does Jamila's uncle's company make?",
          options: ["solar panels", "electric cars", "video games"], whyAll: "Listen for *It manufactures…*", ex: "*It manufactures **solar panels**.*" } },
        { k: "q", q: { type: "truefalse", sk: "listening", topic: "listen", listen: "Khalid: I read that the first hyperloop might open in a few years, but I'm not sure. The tickets will probably be cheaper than flying.", prompt: "Press **Listen**. Khalid is sure when the first hyperloop will open.", answer: false,
          ex: "*…**might** open… but I'm **not sure**.*" } },
        { k: "q", q: { type: "mcq", sk: "listening", topic: "opinions", listen: "Fatma: Honestly, I'm worried. At such a high speed, one small mistake could cause a terrible accident.", prompt: "Press **Listen**. Which opinion from Activity 4 is closest to Fatma's?",
          options: ["d The hyperloop's speed could cause accidents.", "a Excited to see the new invention.", "b The technology is not advanced enough."],
          whyAll: "Listen for *high speed* and *accident*.", ex: "Speed + accident = **d**." } },
        { k: "write", h: "Activity 5: your opinions", body: [
          "Choose **three** statements and write your opinion about each one in one or two sentences: *The hyperloop… could reduce congestion on roads / will make travelling faster / might be dangerous / is not going to be a reality anytime soon / will be expensive.*"
        ], checks: [{ t: "At least 45 words", min: 45 }, { t: "You agree or disagree (I think / I don't think / I agree / I disagree)", re: "I (don't )?think|I agree|I disagree|I'm not sure" }, { t: "You give a reason", re: "because|so\\b" }, { t: "You use might, could or will", re: "\\bmight\\b|\\bcould\\b|\\bwill\\b" }],
          model: "The hyperloop will make travelling faster: I agree, because it could go 1080 km/h. It might be dangerous: I don't think so, because computers will control the pods. It will be expensive: I think that's true at first, so maybe only a few people will use it. But prices might fall later." }
      ] }
    ],

    /* ---------------------------------------------------------------- final assessment: no hints, no second tries */
    assess: {
      topics: {
        vocab: { name: "The new words (entrepreneur, manufacture, congestion, advanced…)", stage: "words" },
        diagram: { name: "How the hyperloop works (Activity 2)", stage: "s3" },
        listen: { name: "Listening for facts and true/false details (Activities 1 and 3)", stage: "s4" },
        opinions: { name: "Opinions, agreeing and disagreeing (Activities 4 and 5)", stage: "s5" }
      },
      qs: [
        { type: "match", sk: "vocabulary", topic: "vocab", prompt: "Match each word with its meaning.", pairs: [["entrepreneur", "starts a business"], ["engineer", "designs or builds machines"], ["manufacture", "make in a factory"], ["congestion", "too many cars on the road"], ["invention", "something new made for the first time"]] },
        { type: "mcq", sk: "vocabulary", topic: "vocab", prompt: "Changes in the Earth's weather caused by pollution = ___ .", why: { "air pressure": "Air pressure is about how much air there is." }, options: ["climate change", "air pressure"], ex: "**climate change**." },
        { type: "fill", sk: "vocabulary", topic: "vocab", prompt: "The technology isn't ___ enough yet. (modern and developed)", answer: "advanced", ex: "**advanced**." },
        { type: "mcq", sk: "reading", topic: "diagram", prompt: "In the hyperloop, where do the passengers sit?", why: { "on the roof of the tube": "They sit **inside** a pod." }, options: ["in a capsule (pod)", "on the roof of the tube"], ex: "In a capsule (pod)." },
        { type: "mcq", sk: "reading", topic: "diagram", prompt: "What makes the pod float?", whyAll: "Look at the diagram labels.", options: ["magnetic levitation", "wheels", "water"], ex: "Magnetic levitation." },
        { type: "mcq", sk: "reading", topic: "diagram", prompt: "*When the ___ is reduced, the pod floats smoothly.*", why: { speed: "Reducing speed wouldn't make it float." }, options: ["friction", "speed"], ex: "**friction**." },
        { type: "truefalse", sk: "reading", topic: "diagram", prompt: "The hyperloop tube has low air pressure.", answer: true, ex: "The diagram says *low air pressure*." },
        { type: "mcq", sk: "listening", topic: "listen", prompt: "Before you listen to choose **a** or **b**, what should you do?", why: { "Close your book.": "Read the options first!" }, options: ["Read the options and notice the differences.", "Close your book."], ex: "Read and compare the options." },
        { type: "mcq", sk: "listening", topic: "listen", prompt: "A true/false statement is **false** when…", whyAll: "Think about details.", options: ["one detail is different from what you hear", "it is long", "it has a number in it"], ex: "One wrong detail makes it false." },
        { type: "truefalse", sk: "listening", topic: "listen", prompt: "Press **Listen**. The speaker thinks the hyperloop is a normal train.", listen: "It's a bit like a train, but it's a different type of train: it uses floating pods.", answer: false, ex: "*a different type of train*." },
        { type: "mcq", sk: "listening", topic: "listen", prompt: "Press **Listen**. What does the company make?", listen: "My cousin works for a company which manufactures electric cars.", whyAll: "Listen for *manufactures…*", options: ["electric cars", "spaceships", "video games"], ex: "electric cars." },
        { type: "mcq", sk: "listening", topic: "opinions", prompt: "Press **Listen**. What is the speaker's opinion?", listen: "I'm worried. Passengers might get stuck inside the pods if something goes wrong.", whyAll: "Listen for *stuck*.", options: ["Not safe: passengers might get stuck.", "Excited to see the new invention.", "It will be cheap."], ex: "Opinion c: passengers might get stuck." },
        { type: "sort", sk: "speaking", topic: "opinions", prompt: "Positive or negative?", groups: [{ name: "Positive", items: ["It could reduce congestion.", "It will make travelling faster."] }, { name: "Negative", items: ["It might be dangerous.", "It will be expensive."] }], ex: "Advantages vs disadvantages." },
        { type: "mcq", sk: "speaking", topic: "opinions", prompt: "Which phrase **disagrees**?", whyAll: "Which one says no?", options: ["I don't think so.", "I think so too.", "That's true."], ex: "**I don't think so.**" },
        { type: "spot", sk: "correction", topic: "opinions", sentence: "The hyperloop might being a reality soon.", wrong: 3, fix: "be", ex: "*might **be***." },
        { type: "build", sk: "building", topic: "opinions", prompt: "Build the sentence.", answer: "The hyperloop might be a reality sooner than you think.", ex: "**might be** + comparative." }
      ]
    }
  });
})();
