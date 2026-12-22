/* Grade 10B Classbook, Unit 3 The Future of Transport, Lesson 6: Project (Classbook pages 36-37).
   Source: English for Me Grade 10 Semester B Classbook, pages 36-37:
     Activity 1 Look and discuss (a picture of a new type of cargo ship: 1 What type of transport is it? 2 What are its main features?),
     Activity 2 Listen and tick (a student's presentation about the Eco-Ship 2040; tick the sentences that describe it:
       1 will start sailing in the future, 2 autonomous, without any crew, 3 solar panels and wind sails, 4 made of steel because it is
       safer than aluminum, 5 sail at a speed of 200 km/h),
     Activity 3 Listen and choose (two pictures: 1 a ship with tall sails covered in solar panels and containers on deck,
       2 a ship with solar panels on its deck and no tall sails),
     Activity 4 Plan (search for a new means of transport not discussed in this unit; questions: what is it, how does it work,
       special features, advantages, what transport problems will it solve),
     Activity 5 Do a project (search, write a short summary, prepare a 1-2-minute presentation explaining what it looks like;
       present without showing images; each group asks one question; groups draw it in 5 minutes; compare drawings with the real image).
   IMPORTANT: the presentation in Activities 2 and 3 is only on the class audio. This lesson does NOT say which sentences to tick or
   which picture matches. It teaches the words and the skill of describing transport so that others can draw it.
   Question shapes (book10/book.js): the first option of a multiple choice is the right one (the player shuffles).
   ex = the rule shown after the answer, why = what is wrong with a chosen option, retry = another question on the same idea, shown after a mistake. */
(function () {
  // written for EPZ: a model presentation for the readiness challenge
  var BUS = { title: "Model presentation: The Sky Bus (written for EPZ, not from the Classbook)", body: [
    "Good morning, everyone. Our means of transport is called **the Sky Bus**. It is a bus that will travel on cables above the streets, like a cable car.",
    "**What it looks like:** It is long and thin, like a train carriage, and it is made of glass and light metal, so you can see the city below you. It has one big door in the middle and solar panels on the roof.",
    "**How it works:** It hangs from a strong cable and electric motors move it along. It will be able to carry 60 passengers at 50 km/h.",
    "**Advantages:** It won't need roads, so it will reduce congestion. It is quiet and it doesn't produce pollution.",
    "Thank you for listening. Now you have five minutes to draw the Sky Bus!"
  ] };

  EPZ_B10.add({
    id: "u3-6",
    title: "Project",
    skill: "speaking",
    intro: "The last lesson of Unit 3! Look at a new **cargo ship** of the future, get ready to listen to a presentation about the **Eco-Ship 2040**, and prepare your own **presentation** about a new means of transport, described so well that your classmates can **draw** it.",
    goals: [
      "**Activity 1:** describe a future cargo ship: its type and main features.",
      "**Activities 2 and 3:** understand the words of the Eco-Ship sentences (crew, solar panels, wind sails, steel, aluminum) before you listen.",
      "**Activity 4:** plan your research: what it is, how it works, its features, advantages and the problems it solves.",
      "**Activity 5:** describe **what it looks like**: shape, size, materials, parts.",
      "Present for 1–2 minutes, answer a question, and compare drawings."
    ],
    ready: "In class you can now describe the cargo ship, follow the Eco-Ship 2040 presentation, and present your own means of transport clearly enough for others to draw it.",

    words: {
      cargo: { w: "cargo ship", ipa: "ˈkɑːɡəʊ ʃɪp", pos: "noun", def: "a big ship that carries goods, not passengers", ar: "سَفينة شَحن", ex: "*Cargo ships* carry containers across the sea.", pic: "🚢", src: "book" },
      crew: { w: "crew", ipa: "kruː", pos: "noun", def: "the people who work on a ship or plane", ar: "طاقَم", ex: "The ship will sail without any *crew*.", pic: "👨‍✈️", src: "book" },
      solar: { w: "solar panel", ipa: "ˈsəʊlə ˈpænl", pos: "noun", def: "a flat board that makes electricity from sunlight", ar: "لَوح شَمسي", ex: "The ship uses *solar panels* for energy.", pic: "☀️", src: "book" },
      sail: { w: "sail / wind sail", ipa: "seɪl", pos: "noun / verb", def: "a large sheet that catches the wind to move a boat; (verb) to travel on water", ar: "شِراع / يُبحِر", ex: "The wind pushes the *sails*. The ship will *sail* in 2040.", pic: "⛵", src: "book" },
      steel: { w: "steel", ipa: "stiːl", pos: "noun", def: "a very strong metal made from iron", ar: "فولاذ", ex: "Bridges are often made of *steel*.", pic: "🔩", src: "book" },
      aluminum: { w: "aluminum", ipa: "əˈluːmɪnəm", pos: "noun", def: "a light, silver-coloured metal", ar: "ألومنيوم", ex: "Planes are made of *aluminum* because it is light.", pic: "🥫", src: "book", note: "British spelling: *aluminium* /ˌæljəˈmɪniəm/." },
      feature: { w: "feature", ipa: "ˈfiːtʃə", pos: "noun", def: "an important part or quality of something", ar: "مِيزة", ex: "Its main *feature* is its giant sails.", pic: "⭐", src: "text" },
      summary: { w: "summary", ipa: "ˈsʌməri", pos: "noun", def: "a short text that gives only the main points", ar: "مُلَخَّص", ex: "Write a short *summary* about your means of transport.", pic: "📄", src: "text" },
      shape: { w: "shape", ipa: "ʃeɪp", pos: "noun", def: "the form of something: round, square, long…", ar: "شَكل", ex: "The pod has the *shape* of an egg.", pic: "🔷", src: "extra", note: "Useful for Activity 5: explain what it looks like." },
      made: { w: "be made of", ipa: "biː meɪd əv", pos: "phrase", def: "to say which material something is built from", ar: "مَصنوع من", ex: "The bus *is made of* glass and metal.", pic: "🧱", src: "extra", note: "Useful for Activity 5." }
    },

    stages: [
      /* ---------------------------------------------------------------- Stage 1 */
      { id: "s1", title: "Lesson introduction", skill: "speaking", about: "Your Unit 3 project, and the cargo ship of Activity 1.", steps: [
        { k: "learn", tag: "Unit 3: The Future of Transport", h: "Your Unit 3 project", body: [
          "In this project your group finds a **new means of transport** that is **not** in this unit (not a hyperloop, flying car, jetpack…). You research it, write a short **summary** and give a **1–2-minute presentation**. The twist: you **don't show any pictures**! The other groups must **draw** it from your description.",
          { cards: [["🔎", "Research", "find a new transport"], ["🗣️", "Describe", "what it looks like"], ["✏️", "Others draw", "5 minutes"], ["🖼️", "Compare", "whose drawing is closest?"]] }
        ] },
        { k: "words", ids: ["cargo", "feature"] },
        { k: "q", q: { type: "mcq", sk: "speaking", topic: "ship", prompt: "Activity 1, question 1: What type of transport is it?",
          options: ["a cargo ship: sea transport for goods", "a passenger plane", "a hyperloop pod"],
          why: { "a passenger plane": "It's on the water.", "a hyperloop pod": "Hyperloop pods travel in tubes on land." },
          ex: "The page says it is *a new type of **cargo ship***." } },
        { k: "q", q: { type: "mcq", sk: "speaking", topic: "ship", prompt: "Activity 1, question 2: Look at the picture on page 36. What is the most noticeable feature?",
          options: ["huge wing-shaped sails on the top", "two wheels at the back", "a long tube under the water"],
          whyAll: "Look at the top of the ship in the picture.",
          ex: "The picture shows very big, wing-like **sails** above the deck. In class, discuss what they might be for." } }
      ] },

      /* ---------------------------------------------------------------- Stage 2 */
      { id: "s2", title: "Vocabulary: ships and materials", skill: "vocabulary", about: "The words of the Eco-Ship sentences (Activity 2).", steps: [
        { k: "learn", tag: "Activity 2", h: "Before you listen", body: [
          "In Activity 2 you listen to a presentation about the **Eco-Ship 2040** and tick the sentences that describe it. First, learn the words in the five sentences."
        ] },
        { k: "words", ids: ["crew", "solar", "sail"] },
        { k: "q", q: { type: "mcq", sk: "vocabulary", topic: "vocab", prompt: "*It will sail without the help of any crew.* This means…",
          options: ["no people will work on the ship", "the ship will have no sails", "the ship will carry no goods"],
          whyAll: "**crew** = the people who work on a ship.", ex: "No crew = no workers on board: it's **autonomous**." } },
        { k: "words", ids: ["steel", "aluminum"] },
        { k: "q", q: { type: "match", sk: "vocabulary", topic: "vocab", prompt: "Match each word with its meaning.",
          pairs: [["crew", "people who work on a ship"], ["solar panel", "makes electricity from sunlight"], ["wind sail", "catches the wind"], ["steel", "a very strong metal"], ["aluminum", "a light metal"]] } },
        { k: "q", q: { type: "fill", sk: "vocabulary", topic: "vocab", prompt: "A ship that carries goods, not people, is a ___ ship.", answer: "cargo",
          ex: "**cargo ship**.",
          retry: { type: "fill", sk: "vocabulary", prompt: "These boards on the roof make electricity from the sun: they're ___ panels.", answer: "solar", ex: "**solar** panels." } } },
        { k: "q", q: { type: "mcq", sk: "listening", topic: "vocab", prompt: "Press **Listen**. Which word do you hear?", listen: "aluminum",
          whyAll: "Press **Listen** again: a-LOO-mi-num.", options: ["aluminum", "autonomous", "animal"], ex: "**aluminum** (American) / **aluminium** (British)." } }
      ] },

      /* ---------------------------------------------------------------- Stage 3 */
      { id: "s3", title: "Getting ready to listen", skill: "listening", about: "Understand the five sentences of Activity 2 and the two pictures of Activity 3.", steps: [
        { k: "learn", tag: "Activities 2 and 3", h: "What to listen for", body: [
          "Each sentence in Activity 2 has a **key detail**. Listen for it:",
          { table: [["Sentence", "Key detail to listen for"], ["1 This cargo ship will start sailing in the future.", "**when** it starts"], ["2 It will be autonomous… without any crew.", "**crew / people**"], ["3 It will use solar panels and wind sails.", "**energy**: sun and wind"], ["4 It will be made of steel because it is safer than aluminum.", "the **material**"], ["5 It will be able to sail at a speed of 200 km/h.", "the **speed**"]] },
          "In Activity 3 you choose the picture that matches: **picture 1** has tall sails covered with panels; **picture 2** has panels on its deck and no tall sails. Listen for the words about **sails** and **panels**.",
          { note: "The answers are on the class audio: this lesson doesn't give them." }
        ] },
        { k: "q", q: { type: "mcq", sk: "listening", topic: "listening", prompt: "For sentence 4, which word in the presentation would tell you the answer?",
          options: ["a material, like steel or aluminum", "a number of people", "a date"],
          whyAll: "Sentence 4 is about what the ship is **made of**.", ex: "Listen for the **material**." } },
        { k: "q", q: { type: "mcq", sk: "listening", topic: "listening", prompt: "You hear: *It will sail at about 30 km/h.* What do you do with sentence 5 (*200 km/h*)?",
          options: ["Don't tick it: the speed is different.", "Tick it: it talks about speed.", "Tick it because 30 is a number."],
          why: { "Tick it: it talks about speed.": "The **topic** is the same, but the **detail** (the number) is different.", "Tick it because 30 is a number.": "The number must be the **same**." },
          ex: "Tick only when the **detail** matches." } },
        { k: "q", q: { type: "mcq", sk: "listening", topic: "listening", listen: "Our ship will have four tall sails, and each sail will be covered with solar panels.", prompt: "Press **Listen** (practice, not the class audio). Which picture in Activity 3 matches **this** description?",
          options: ["picture 1: tall sails covered with panels", "picture 2: panels on the deck, no tall sails"],
          why: { "picture 2: panels on the deck, no tall sails": "Listen again for *tall sails*." },
          ex: "Tall sails + panels on the sails → picture 1. (Practise the skill here; the real answer is in the class audio.)" } }
      ] },

      /* ---------------------------------------------------------------- Stage 4 */
      { id: "s4", title: "Guided practice: describing transport", skill: "speaking", about: "Language to explain what a vehicle looks like and how it works (Activities 4 and 5), with hints.", steps: [
        { k: "words", ids: ["shape", "made", "summary"] },
        { k: "learn", tag: "Activity 5", h: "Explain what it looks like", body: [
          "Your classmates must **draw** it, so describe it carefully:",
          { table: [["Describe…", "Useful language"], ["the shape", "It looks like… · It's shaped like a / an… · It's long / round / flat…"], ["the size", "It's about … metres long. · It's as big as a bus."], ["the materials", "It's made of glass / steel / aluminum…"], ["the parts", "It has… (wheels, wings, sails, a door, solar panels) on the top / at the back / in the middle."], ["how it works", "It's powered by… · It will be able to… · It works by…"]] }
        ] },
        { k: "q", q: { type: "mcq", sk: "speaking", topic: "describe", prompt: "Which sentence describes the **shape**? *(Hint: looks like / shaped like.)*",
          options: ["It looks like a giant egg with wings.", "It's powered by electricity.", "It will reduce traffic jams."],
          why: { "It's powered by electricity.": "That's how it **works**.", "It will reduce traffic jams.": "That's an **advantage**." },
          ex: "**It looks like…** describes the shape." } },
        { k: "q", q: { type: "fill", sk: "grammar", topic: "describe", prompt: "The body is ___ of glass and aluminum. *(Hint: be + m…)*", answer: "made",
          ex: "**be made of** + material.",
          retry: { type: "fill", sk: "grammar", prompt: "It's ___ by solar energy. *(Hint: p…)*", answer: "powered", ex: "**powered by**." } } },
        { k: "q", q: { type: "mcq", sk: "grammar", topic: "describe", prompt: "It ___ carry 60 passengers. *(Hint: future ability.)*",
          options: ["will be able to", "will able to", "is able"],
          why: { "will able to": "You need **be**: *will **be** able to*.", "is able": "You need **to**: *is able **to***, and it's about the future." },
          ex: "**will be able to** + base verb." } },
        { k: "q", q: { type: "sort", sk: "speaking", topic: "describe", prompt: "Sort the sentences: what it looks like, or how it works?",
          groups: [{ name: "What it looks like", items: ["It's long and thin.", "It has solar panels on the roof.", "It's made of glass."] }, { name: "How it works", items: ["Electric motors move it.", "It hangs from a strong cable."] }],
          ex: "Look → shape, parts, materials. Work → power and movement." } }
      ] },

      /* ---------------------------------------------------------------- Stage 5 */
      { id: "s5", title: "Independent practice: plan your presentation", skill: "speaking", about: "Activity 4 plan, the summary, and the presentation steps of Activity 5.", steps: [
        { k: "learn", tag: "Activity 4", h: "Your research plan", body: [
          { ul: ["**1** What is the means of transport?", "**2** How does it work?", "**3** What special features does it have?", "**4** What are the advantages?", "**5** What transportation problems will it solve?"] },
          { note: "Choose something **not** in this unit: not a hyperloop, self-driving car, jetpack, flying car, hover bike or smart pod." }
        ] },
        { k: "q", q: { type: "mcq", sk: "speaking", topic: "plan", prompt: "Which idea is **allowed** for the project?",
          options: ["a solar-powered cable car", "a flying car", "a hyperloop"],
          why: { "a flying car": "Flying cars were discussed in this unit.", "a hyperloop": "The hyperloop was discussed in this unit." },
          ex: "Choose a means of transport **not** in this unit." } },
        { k: "q", q: { type: "match", sk: "speaking", topic: "plan", prompt: "Match each planning question with a good answer.",
          pairs: [["How does it work?", "It hangs from a cable and electric motors move it."], ["What special features does it have?", "Glass walls and solar panels on the roof."], ["What are the advantages?", "It is quiet and clean."], ["What problems will it solve?", "It will reduce traffic jams."]] } },
        { k: "q", q: { type: "order", sk: "speaking", topic: "plan", prompt: "Activity 5: put the presentation steps in order.",
          items: ["Present your idea without showing any images.", "Each group asks one question.", "Groups have 5 minutes to draw it.", "Students stick their drawings on the whiteboard.", "Show the real image and choose the closest drawing."],
          ex: "Present → one question each → draw → stick → compare." } },
        { k: "q", q: { type: "spot", sk: "correction", topic: "describe", sentence: "It will is able to carry 60 passengers.", wrong: 2, fix: "be",
          ex: "After **will**, use the base verb: *It will **be** able to…*" } },
        { k: "q", q: { type: "mcq", sk: "writing", topic: "plan", prompt: "Activity 5 asks you to write a short **summary**. What should it include?",
          options: ["only the main points: what it is, how it works, its features and advantages", "every detail you found on the internet", "a story about a trip"],
          whyAll: "A summary is **short**.", ex: "A summary = the **main points** only." } }
      ] },

      /* ---------------------------------------------------------------- Stage 6 */
      { id: "s6", title: "Lesson readiness challenge", skill: "speaking", about: "Read a model presentation, check its parts, then write your own summary.", steps: [
        { k: "read", tag: "Model", h: "The Sky Bus", body: BUS.body },
        { k: "q", q: { type: "sort", sk: "speaking", topic: "describe", read: BUS, prompt: "Which information in the Sky Bus presentation helps you **draw** it?",
          groups: [{ name: "Helps you draw it", items: ["long and thin, like a train carriage", "made of glass and light metal", "one big door in the middle", "solar panels on the roof"] }, { name: "Doesn't help you draw it", items: ["it will reduce congestion", "it is quiet"] }],
          ex: "Shape, materials and parts help people draw. Advantages don't!" } },
        { k: "q", q: { type: "mcq", sk: "speaking", topic: "plan", read: BUS, prompt: "Which planning question does *It won't need roads, so it will reduce congestion* answer?",
          options: ["What transportation problems will it solve?", "How does it work?", "What is the means of transport?"],
          whyAll: "Congestion is a **problem**.", ex: "It solves the problem of **congestion**." } },
        { k: "q", q: { type: "mcq", sk: "speaking", topic: "describe", read: BUS, prompt: "Which question could another group ask (only **one** question)?",
          options: ["What colour is it?", "Can I see the picture now?", "Is it a hyperloop?"],
          why: { "Can I see the picture now?": "The picture comes **after** the drawing.", "Is it a hyperloop?": "The presentation already says it's the Sky Bus." },
          ex: "Ask a question that helps you **draw**." } },
        { k: "write", h: "Activity 5: your summary", body: [
          "Write a summary for your presentation (80–120 words) about a means of transport **not** in this unit. Say what it is, **what it looks like** (shape, size, materials, parts), how it works, its advantages and the problem it will solve."
        ], checks: [{ t: "At least 80 words", min: 80 }, { t: "You describe what it looks like", re: "looks like|shaped|made of|long|round|it has" }, { t: "You explain how it works", re: "powered|works|will be able to|motor|engine|electric" }, { t: "You give an advantage or a problem it solves", re: "advantage|reduce|solve|faster|cleaner|cheaper|quiet" }],
          model: "Our means of transport is the Sea Bike. It is a small water bike for one or two people. It looks like a bicycle without wheels, and it has two long, thin floats under it, like skis. It is made of light plastic and aluminum. It is powered by the rider's legs and a small electric motor, and it will be able to travel at 20 km/h on calm water. Its advantages are that it is cheap, quiet and good for your health. It will solve the problem of traffic jams for people who live near the sea." }
      ] }
    ],

    /* ---------------------------------------------------------------- final assessment: no hints, no second tries */
    assess: {
      topics: {
        vocab: { name: "Ship and material words (crew, solar panel, sail, steel, aluminum)", stage: "words" },
        ship: { name: "Describing the cargo ship (Activity 1)", stage: "s1" },
        listening: { name: "Listening for key details (Activities 2 and 3)", stage: "s3" },
        describe: { name: "Describing what transport looks like and how it works", stage: "s4" },
        plan: { name: "Planning and presenting the project (Activities 4 and 5)", stage: "s5" }
      },
      qs: [
        { type: "match", sk: "vocabulary", topic: "vocab", prompt: "Match each word with its meaning.", pairs: [["crew", "people who work on a ship"], ["cargo ship", "carries goods"], ["solar panel", "electricity from the sun"], ["steel", "a very strong metal"], ["summary", "a short text with the main points"]] },
        { type: "mcq", sk: "vocabulary", topic: "vocab", prompt: "A light, silver-coloured metal used for planes = ___ .", why: { steel: "Steel is strong but heavy." }, options: ["aluminum", "steel"], ex: "**aluminum**." },
        { type: "fill", sk: "vocabulary", topic: "vocab", prompt: "The wind pushes the ___ and the boat moves.", answer: "sails|sail", ex: "**sails**." },
        { type: "mcq", sk: "speaking", topic: "ship", prompt: "What type of transport is shown in Activity 1?", whyAll: "Read the instructions: *a new type of…*", options: ["a cargo ship", "a jetpack", "a tram"], ex: "A new type of cargo ship." },
        { type: "mcq", sk: "listening", topic: "listening", prompt: "*It will be autonomous as it will sail without the help of any crew.* Which word must you hear to tick this?", why: { "steel": "Steel is about material (sentence 4)." }, options: ["a word meaning no people / no crew", "steel"], ex: "Listen for **crew / people**." },
        { type: "mcq", sk: "listening", topic: "listening", prompt: "When do you tick a sentence in Activity 2?", whyAll: "Think about details.", options: ["when the detail is the same as in the presentation", "when the topic is mentioned", "always"], ex: "Only when the **detail** matches." },
        { type: "mcq", sk: "listening", topic: "listening", prompt: "Press **Listen**. Which feature is described?", listen: "The ship will be made of aluminum, because it is lighter than steel.", whyAll: "Listen for the material.", options: ["the material: aluminum", "the speed: 200 km/h", "the crew"], ex: "aluminum." },
        { type: "mcq", sk: "speaking", topic: "describe", prompt: "Which sentence describes the **materials**?", why: { "It looks like an egg.": "That's the shape." }, options: ["It's made of glass and steel.", "It looks like an egg."], ex: "**made of**." },
        { type: "mcq", sk: "speaking", topic: "describe", prompt: "Which sentence explains **how it works**?", whyAll: "Look for *powered by*.", options: ["It's powered by solar panels.", "It's blue and white.", "It's about 5 metres long."], ex: "**powered by**." },
        { type: "fill", sk: "grammar", topic: "describe", prompt: "It ___ be able to carry 40 passengers. (future)", answer: "will", ex: "**will** be able to." },
        { type: "spot", sk: "correction", topic: "describe", sentence: "The pod is make of aluminum.", wrong: 3, fix: "made", ex: "**be made of**." },
        { type: "sort", sk: "speaking", topic: "describe", prompt: "Looks or works?", groups: [{ name: "What it looks like", items: ["It has two big wings.", "It's round."] }, { name: "How it works", items: ["Electric motors move it.", "It uses wind energy."] }], ex: "Shape/parts vs power/movement." },
        { type: "mcq", sk: "speaking", topic: "plan", prompt: "In the project, which means of transport can you choose?", why: { "a hyperloop": "It was in this unit." }, options: ["one that is not discussed in this unit", "a hyperloop"], ex: "Something new." },
        { type: "mcq", sk: "speaking", topic: "plan", prompt: "When do you show the image of your means of transport?", whyAll: "The others draw first.", options: ["after the other groups draw it", "at the start of the presentation", "never"], ex: "After the drawings." },
        { type: "mcq", sk: "speaking", topic: "plan", prompt: "How many questions can each group ask?", why: { "as many as they want": "The Classbook says only one." }, options: ["only one", "as many as they want"], ex: "Only one question." },
        { type: "mcq", sk: "speaking", topic: "plan", prompt: "How long is your presentation?", whyAll: "Read Activity 5.", options: ["1–2 minutes", "10 minutes", "30 seconds"], ex: "1–2 minutes." }
      ]
    }
  });
})();
