/* Grade 10B Classbook, Unit 1 Stories, Lesson 3: Grammar and Vocabulary (Classbook pages 6-7).
   Source: English for Me Grade 10 Semester B Classbook, pages 6-7:
     Grammar Focus: Past Tenses for Storytelling (past simple, past continuous, past perfect; the examples come from How the Bear Lost its Tail),
     Activity 1 Read and answer (The Farmer without a Brain, a traditional Arab story adapted from a published book: 10 gaps,
       students think of a verb and write it in the past simple or past continuous),
     Synonyms, Similes and Metaphors box,
     Activity 2 Read and find (three extracts; the words in bold are gloomy, machine and bring),
     Activity 3 Read and complete (a/b: fierce/violent, travel/commute, slim/thin, wrong/incorrect, house/home),
     Learning Strategy (some synonyms cannot be used in place of each other: an old woman, not an antique woman).
   The Farmer story is not copied: it is retold in our own words, and its gaps are practised in our own sentences.
   The extracts of Activity 2 are rewritten too. Example stories marked "not from the Classbook" are written for EPZ.
   Question shapes (book10/book.js): the first option of a multiple choice is the right one (the player shuffles).
   ex = the rule shown after the answer, why = what is wrong with a chosen option, retry = another question on the same idea, shown after a mistake. */
(function () {
  var FARMER = {
    title: "The Farmer without a Brain (retold for EPZ from Classbook page 6)",
    body: [
      "Long ago, two farmers, Imran and Laith, were walking through a wood to their fields when they saw a lion's footprints on the path. Imran whispered that they should go home, but Laith said they had work to do. So they went on to the farm and worked all day.",
      "In the evening Imran wanted to go home a different way, but Laith said the path through the wood was much shorter. Imran shook his head and took the mountain path. He did not want to be a lion's dinner!",
      "Laith walked back through the wood, and soon he met the lion. It was waiting for him on the path. The lion said that it wanted to eat Laith's brain to become clever and powerful. While the lion was talking, Laith noticed Imran up on the mountain path.",
      "Laith told the lion that he could not help, because he had no brain: if he had a brain, he would not have come back this way! The one with a brain, he said, was up on the other path. The lion thanked him and started to climb towards Imran. But Laith quickly whistled to his friend and warned him. Imran heard the whistle and ran home safely.",
      "*Retold in different words for EPZ. Read the real story in your Classbook, page 6.*"
    ]
  };

  var FORT = {
    title: "Challenge story: The Light in the Fort (not from the Classbook)",
    body: ["It was a cold winter night. The wind was blowing and the waves were crashing against the rocks. Salim was walking home along the beach when he noticed a small light in the old fort. The fort was as dark as a cave, and nobody had lived there for years. Salim crept inside. While he was climbing the stairs, he heard a soft voice. It was his little sister, Muna! She had followed a kitten into the fort and had lost her way. Salim took her hand, and they walked home together under a moon like a silver plate."]
  };

  // a timeline: the long action (past continuous) and the short action that interrupts it (past simple)
  var LINE_SVG = '<svg viewBox="0 0 360 150" role="img" aria-label="Timeline: a long bar shows Bear was waiting; a short arrow in the middle shows Fox crept back to his house">' +
    '<line x1="10" y1="100" x2="350" y2="100" style="stroke:var(--line);stroke-width:3"/>' +
    '<text x="350" y="122" text-anchor="end" style="fill:var(--muted);font:12px Lexend,sans-serif">now →</text>' +
    '<rect x="40" y="70" width="230" height="22" rx="11" style="fill:var(--brand);opacity:.85"/>' +
    '<text x="155" y="61" text-anchor="middle" style="fill:var(--ink);font:700 14px Lexend,sans-serif">Bear was waiting (long)</text>' +
    '<line x1="150" y1="130" x2="150" y2="96" style="stroke:var(--sun);stroke-width:5;stroke-linecap:round"/>' +
    '<circle cx="150" cy="81" r="9" style="fill:var(--sun)"/>' +
    '<text x="150" y="146" text-anchor="middle" style="fill:var(--ink);font:700 14px Lexend,sans-serif">Fox crept back (short)</text></svg>';
  // two past actions: the earlier one (past perfect) and the later one (past simple)
  var PERF_SVG = '<svg viewBox="0 0 360 120" role="img" aria-label="Timeline: first the hole had frozen around the tail, then the tail broke off">' +
    '<line x1="10" y1="70" x2="350" y2="70" style="stroke:var(--line);stroke-width:3"/>' +
    '<text x="350" y="92" text-anchor="end" style="fill:var(--muted);font:12px Lexend,sans-serif">now →</text>' +
    '<circle cx="90" cy="70" r="11" style="fill:var(--good)"/><text x="90" y="40" text-anchor="middle" style="fill:var(--ink);font:700 14px Lexend,sans-serif">1st: had frozen</text>' +
    '<text x="90" y="104" text-anchor="middle" style="fill:var(--muted);font:12px Lexend,sans-serif">past perfect</text>' +
    '<circle cx="240" cy="70" r="11" style="fill:var(--brand)"/><text x="240" y="40" text-anchor="middle" style="fill:var(--ink);font:700 14px Lexend,sans-serif">2nd: broke off</text>' +
    '<text x="240" y="104" text-anchor="middle" style="fill:var(--muted);font:12px Lexend,sans-serif">past simple</text></svg>';

  var IRREG = [["Verb", "Past simple", "Past participle (for had…)"],
    ["see", "saw", "seen"], ["take", "took", "taken"], ["go", "went", "gone"], ["meet", "met", "met"], ["say", "said", "said"],
    ["run", "ran", "run"], ["hear", "heard", "heard"], ["creep", "crept", "crept"], ["freeze", "froze", "frozen"], ["break", "broke", "broken"]];

  EPZ_B10.add({
    id: "u1-3",
    title: "Grammar and Vocabulary",
    skill: "grammar",
    intro: "Learn the three **past tenses** that storytellers use, and three tools that make stories more interesting: **synonyms**, **similes** and **metaphors**. This gets you ready for Activities 1, 2 and 3 on pages 6 and 7.",
    goals: [
      "**Grammar Focus:** know when to use the **past simple**, the **past continuous** and the **past perfect** in a story.",
      "**Activity 1:** complete *The Farmer without a Brain* with a good verb in the **past simple** or **past continuous**.",
      "**Activity 2:** find a **synonym** (a word with the same meaning) in a short text.",
      "**Activity 3:** choose the word that fits the **context**, because some synonyms cannot replace each other.",
      "Recognise and make **similes** (*as quiet as a mouse*, *like an angry lion*) and understand **metaphors** (*a heart of gold*)."
    ],
    ready: "In class you can now fill the gaps in The Farmer without a Brain, find the synonyms in Activity 2 and choose the right words in Activity 3. Try to use a simile when you tell a story!",

    words: {
      synonym: { w: "synonym", ipa: "ˈsɪnənɪm", pos: "noun", def: "a word or phrase with the same or a similar meaning as another one", ar: "مُرادِف", ex: "*Ancient* is a *synonym* of *old*.", pic: "🟰", src: "text" },
      simile: { w: "simile", ipa: "ˈsɪməli", pos: "noun", def: "an expression that compares two things using *as* or *like*", ar: "تَشبيه (بأداة: like / as)", ex: "*She was as quiet as a mouse* is a *simile*.", pic: "🐭", src: "text" },
      metaphor: { w: "metaphor", ipa: "ˈmetəfə(r)", pos: "noun", def: "an expression that describes something by saying it **is** something else with similar qualities", ar: "استِعارة", ex: "*He has a heart of gold* is a *metaphor*: it means he is very kind.", pic: "💛", src: "text" },
      literal: { w: "literal", ipa: "ˈlɪtərəl", pos: "adjective", def: "with the basic, exact meaning of the words", ar: "حَرْفي", ex: "*A heart of gold* is not *literal*: nobody has a real gold heart.", pic: "🔤", src: "text" },
      ancient: { w: "ancient", ipa: "ˈeɪnʃənt", pos: "adjective", def: "very, very old; from a long time ago", ar: "قَديم جِدًّا / عَريق", ex: "Oman has many *ancient* forts.", pic: "🏛️", src: "text" },
      antique: { w: "antique", ipa: "ænˈtiːk", pos: "adjective / noun", def: "old and valuable (used for objects such as furniture, not for people)", ar: "أَثَري / عَتيق (للأشياء)", ex: "My grandmother has an *antique* wooden box.", pic: "🏺", src: "text", note: "Learning Strategy (page 7): *an old woman* ✓, *an antique woman* ✗." },
      gloomy: { w: "gloomy", ipa: "ˈɡluːmi", pos: "adjective", def: "dark, with very little light (it can also mean sad)", ar: "مُظلِم / كَئيب", ex: "The forest was so *gloomy* that we could not see the path.", pic: "🌲", src: "text", note: "In your Classbook: Activity 2, extract 1." },
      device: { w: "device", ipa: "dɪˈvaɪs", pos: "noun", def: "a machine or tool that does a special job", ar: "جِهاز", ex: "A phone is a small electronic *device*.", pic: "📱", src: "text", note: "In your Classbook: Activity 2, extract 2." },
      fetch: { w: "fetch", ipa: "fetʃ", pos: "verb", def: "to go and get something or someone and bring them back", ar: "يُحضِر / يَجلِب", ex: "Can you *fetch* some water from the kitchen?", pic: "🪵", src: "text", note: "In your Classbook: Activity 2, extract 3." },
      fierce: { w: "fierce", ipa: "fɪəs", pos: "adjective", def: "angry and ready to attack (often used for animals)", ar: "شَرِس", ex: "A *fierce* dog was barking at the gate.", pic: "🐯", src: "text", note: "In your Classbook: Activity 3, sentence 1." },
      violent: { w: "violent", ipa: "ˈvaɪələnt", pos: "adjective", def: "using force to hurt people or damage things", ar: "عَنيف", ex: "Some films are too *violent* for children.", pic: "🥊", src: "text", note: "In your Classbook: Activity 3, sentence 1." },
      commute: { w: "commute", ipa: "kəˈmjuːt", pos: "verb", def: "to travel the same way regularly between home and work or school", ar: "يَتنقّل يوميًّا (بين البيت والعمل)", ex: "My father *commutes* to Muscat every day.", pic: "🚌", src: "text", note: "In your Classbook: Activity 3, sentence 2." },
      slim: { w: "slim", ipa: "slɪm", pos: "adjective", def: "thin in an attractive way (used for people and their bodies)", ar: "نَحيف / رَشيق", ex: "The runner was tall and *slim*.", pic: "🏃", src: "text", note: "In your Classbook: Activity 3, sentence 3." },
      footprint: { w: "footprint", ipa: "ˈfʊtprɪnt", pos: "noun (plural: footprints)", def: "a mark left by a foot or a shoe on the ground", ar: "أثَر قَدَم", ex: "The farmers saw the *footprints* of a lion on the path.", pic: "🐾", src: "text" },
      whisper: { w: "whisper", ipa: "ˈwɪspə(r)", pos: "verb", def: "to speak very quietly", ar: "يَهمِس", ex: "“There are lions nearby,” Imran *whispered*.", pic: "🤫", src: "text" },
      warn: { w: "warn", ipa: "wɔːn", pos: "verb (warn someone about something)", def: "to tell someone about a danger", ar: "يُحذِّر", ex: "Laith whistled and *warned* his friend about the lion.", pic: "⚠️", src: "text" }
    },

    stages: [
      /* ---------------------------------------------------------------- Stage 1 */
      { id: "s1", title: "Lesson introduction", skill: "grammar", about: "The three past tenses of storytelling, met through the Bear story you already know.", steps: [
        { k: "learn", tag: "Unit 1: Stories", h: "The grammar of stories", body: [
          "Most stories happen **in the past**. Storytellers use three past tenses together to make a story clear and exciting. The Grammar Focus on page 6 shows them with sentences from *How the Bear Lost its Tail*:",
          { table: [["Tense", "Form", "From the Bear story"], ["Past simple", "verb + **-ed** or irregular (*had, crept*)", "Long ago, Bear **had** a long black tail."], ["Past continuous", "**was / were** + verb**-ing**", "The wind **was blowing**."], ["Past perfect", "**had** + past participle", "The hole **had frozen** around his tail."]] },
          "On page 7 you will also learn **synonyms**, **similes** and **metaphors**: tools writers use to make stories interesting."
        ] },
        { k: "q", q: { type: "mcq", sk: "grammar", topic: "pastcont", prompt: "*The wind was blowing hard.* Which tense is **was blowing**?",
          options: ["past continuous", "past simple", "past perfect"],
          why: { "past simple": "The past simple is one word: *blew*. Here we have **was + -ing**.", "past perfect": "The past perfect uses **had** + past participle (*had blown*)." },
          ex: "**was / were + -ing** = past continuous.",
          retry: { type: "mcq", sk: "grammar", prompt: "*Snow was falling.* Which tense is **was falling**?", why: { "past simple": "The past simple is *fell*.", "past perfect": "The past perfect is *had fallen*." }, options: ["past continuous", "past simple", "past perfect"], ex: "**was + falling** = past continuous." } } },
        { k: "q", q: { type: "mcq", sk: "grammar", topic: "pastperf", prompt: "*The hole had frozen around his tail.* Which tense is **had frozen**?",
          options: ["past perfect", "past continuous", "past simple"],
          why: { "past continuous": "The past continuous uses **was/were + -ing**.", "past simple": "The past simple is one word: *froze*." },
          ex: "**had + past participle** (*frozen*) = past perfect." } },
        { k: "q", q: { type: "sort", sk: "grammar", topic: "pastsimple", prompt: "Sort the verbs from the Bear story by tense.",
          groups: [{ name: "Past simple", items: ["had", "crept", "broke"] }, { name: "Past continuous", items: ["was falling", "was waiting"] }, { name: "Past perfect", items: ["had frozen", "had caught"] }],
          ex: "One past word → **past simple**. *was/were + -ing* → **past continuous**. *had + past participle* → **past perfect**.",
          retry: { type: "sort", sk: "grammar", prompt: "Try again with new verbs.", groups: [{ name: "Past simple", items: ["walked", "saw"] }, { name: "Past continuous", items: ["were walking", "was talking"] }, { name: "Past perfect", items: ["had gone", "had seen"] }], ex: "Look for **was/were** (+ -ing) and **had** (+ past participle)." } } },
        { k: "tip", h: "had alone, or had + participle?", wrong: "Bear had a long black tail. → past perfect", right: "Bear had a long black tail. → past simple (had = owned)", body: [
          "**had** on its own is the past simple of *have*. It is the **past perfect** only when another verb (a past participle) comes after it: *had **frozen**, had **gone***."
        ] }
      ] },

      /* ---------------------------------------------------------------- Stage 2 */
      { id: "s2", title: "Vocabulary: synonyms, similes and metaphors", skill: "vocabulary", about: "The box on page 7, Activity 2 (find a synonym), Activity 3 (choose the word that fits) and the Learning Strategy.", steps: [
        { k: "learn", h: "Three tools for interesting stories", body: [
          "Good writers don't repeat the same words again and again. They use:",
          { cards: [["🟰", "Synonyms", "different words with a similar meaning"], ["🐭", "Similes", "comparisons with *as* or *like*"], ["💛", "Metaphors", "saying something *is* something else"]] }
        ] },
        { k: "words", ids: ["synonym", "ancient", "antique"] },
        { k: "learn", h: "Synonyms", body: [
          "A **synonym** is a word or phrase with a similar meaning to another one. The book's example: **old, ancient, antique, aged** all mean *not new*.",
          { ex: ["The fort was **old**. It had **ancient** walls and **antique** doors.", "Three words, one idea: the story is more interesting than *old, old, old*."] },
          { note: "**Learning Strategy (page 7):** synonyms cannot always replace each other. We say *an **old** woman*, but not *an **antique** woman*. Learn the meaning **and** the context where a word is used." }
        ] },
        { k: "q", q: { type: "mcq", sk: "vocabulary", topic: "context", prompt: "Which phrase is **correct**?",
          options: ["an old man", "an antique man", "an antique grandfather"],
          whyAll: "**Antique** is for old, valuable **objects** (furniture, boxes, cars), not for people.",
          ex: "People are **old** (or *elderly*). Objects can be **antique**.",
          retry: { type: "mcq", sk: "vocabulary", prompt: "Which phrase is **correct**?", whyAll: "**Antique** is used for valuable old objects, not for people.", options: ["an antique clock", "an antique teacher", "an antique baby"], ex: "A clock is an object, so it can be **antique**." } } },
        { k: "words", ids: ["gloomy", "device", "fetch"] },
        { k: "q", q: { type: "find", sk: "vocabulary", topic: "synonyms", text: "We walked into the dark forest slowly. It was so gloomy that we could not see our own hands.", prompt: "Activity 2 style: find a word with the same meaning as **gloomy**.", answer: ["dark"],
          ex: "**gloomy** ≈ **dark**: with very little light.",
          retry: { type: "find", sk: "vocabulary", text: "The old house was gloomy inside. All the windows were closed and the rooms were dark and cold.", prompt: "Find a word with the same meaning as **gloomy**.", answer: ["dark"], ex: "**gloomy** ≈ **dark**." } } },
        { k: "q", q: { type: "find", sk: "vocabulary", topic: "synonyms", text: "I read the instructions and switched on the new machine. Suddenly, it made a strange noise. Something was wrong with the device.", prompt: "Find a word with the same meaning as **machine**.", answer: ["device"],
          ex: "**machine** ≈ **device**: a thing that does a special job.",
          retry: { type: "find", sk: "vocabulary", text: "Please bring the chairs into the hall. Then fetch the books from the library.", prompt: "Find a word with the same meaning as **bring**.", answer: ["fetch"], ex: "**bring** ≈ **fetch**: go and get something." } } },
        { k: "q", q: { type: "match", sk: "vocabulary", topic: "synonyms", prompt: "Match each word with its synonym.",
          pairs: [["gloomy", "dark"], ["machine", "device"], ["bring", "fetch"], ["old", "ancient"], ["big", "huge"]] } },
        { k: "words", ids: ["fierce", "violent", "commute", "slim"] },
        { k: "learn", tag: "Activity 3", h: "Similar words, different contexts", body: [
          "In Activity 3 both words have a similar meaning, but only **one** fits the sentence. Think about **what** the word describes:",
          { table: [["Word", "Used for", "Example"], ["fierce", "animals, people who look ready to attack", "a **fierce** lion"], ["violent", "actions, films, games that hurt or show hurting", "a **violent** film"], ["travel", "any journey", "**travel** to Oman on holiday"], ["commute", "the **same** journey to work or school, regularly", "**commute** to work by bus"], ["slim", "people (in a nice way)", "a **slim** runner"], ["thin", "people **and** things", "**thin** ice, a **thin** book"], ["incorrect", "answers, facts, information", "an **incorrect** answer"], ["wrong", "answers **and** people, things, places", "the **wrong** person, the **wrong** bus"]] },
          { note: "And **home**: we say *go **home*** (no *to*). We don't say *go house*." }
        ] },
        { k: "q", q: { type: "mcq", sk: "vocabulary", topic: "context", prompt: "Activity 3, sentence 3: The ice on the lake was too ___ to walk on.",
          options: ["thin", "slim"], why: { slim: "**Slim** describes **people**. For things like ice, paper or a book we say **thin**." },
          ex: "**thin ice**: *thin* is for things and people, *slim* only for people.",
          retry: { type: "mcq", sk: "vocabulary", prompt: "This book is very ___ : it has only 20 pages.", why: { slim: "**Slim** is for people. A book is **thin**." }, options: ["thin", "slim"], ex: "a **thin** book." } } },
        { k: "q", q: { type: "mcq", sk: "vocabulary", topic: "context", prompt: "Activity 3, sentence 2: Reem will ___ to France in the summer.",
          options: ["travel", "commute"], why: { commute: "**Commute** is the same journey to work or school, again and again. A summer trip to France is not a commute." },
          ex: "A holiday trip = **travel**. Every day to work = **commute**.",
          retry: { type: "mcq", sk: "vocabulary", prompt: "My uncle lives in Sohar but works in Muscat. He ___ by car every day.", why: { travels: "*Travels* is possible, but the best word for the same trip to work every day is **commutes**." }, options: ["commutes", "travels"], ex: "Every day, home ↔ work = **commute**." } } },
        { k: "q", q: { type: "mcq", sk: "vocabulary", topic: "context", prompt: "Activity 3, sentence 1: People say ___ video games have a negative effect on teenagers.",
          options: ["violent", "fierce"], why: { fierce: "**Fierce** describes animals or people that look ready to attack. Games that show hurting people are **violent**." },
          ex: "**violent** games / films; a **fierce** lion / dog." } },
        { k: "q", q: { type: "mcq", sk: "vocabulary", topic: "context", prompt: "Activity 3, sentences 4 and 5: The police caught the ___ person. Then the detective yawned and said, “Let's go ___ .”",
          options: ["wrong … home", "incorrect … house", "wrong … house", "incorrect … home"],
          why: { "incorrect … house": "We don't say *the incorrect person* (*incorrect* is for answers and facts) or *go house*.", "wrong … house": "We say *go **home***, not *go house*.", "incorrect … home": "*Incorrect* is for answers and information, not people." },
          ex: "the **wrong** person; go **home**." } },
        { k: "words", ids: ["simile", "metaphor", "literal"] },
        { k: "learn", h: "Similes and metaphors", body: [
          { table: [["", "How it works", "Examples"], ["Simile", "compares with **as … as** or **like**", "*She was **as quiet as** a mouse.* · *The thunder roared **like** an angry lion.*"], ["Metaphor", "says something **is** something else; it is **not literal**", "*He has **a heart of gold**.* (= he is very kind) · *The classroom was **a zoo**.* (= very noisy)"]] },
          { note: "Quick test: does it have **like** or **as … as**? Then it is a **simile**. No *like* or *as*, but a picture in words that is not literally true? It is a **metaphor**." },
          "Similes and metaphors create **rich descriptions**: the reader can see and feel the story."
        ] },
        { k: "q", q: { type: "sort", sk: "vocabulary", topic: "similes", prompt: "Simile or metaphor? Sort the sentences.",
          groups: [{ name: "Simile", items: ["She was as quiet as a mouse.", "He ran like the wind.", "The sea was as flat as glass."] }, { name: "Metaphor", items: ["He has a heart of gold.", "The classroom was a zoo.", "Time is money."] }],
          ex: "**like** or **as … as** → simile. No *like/as* → metaphor." } },
        { k: "q", q: { type: "fill", sk: "vocabulary", topic: "similes", prompt: "Complete the simile: The night was ___ black as coal.", hint: "a s", answer: "as",
          ex: "**as + adjective + as**: *as black as coal*.",
          retry: { type: "fill", sk: "vocabulary", prompt: "Complete the simile: The thunder roared ___ an angry lion.", answer: "like", ex: "**like** + noun: *like an angry lion*." } } },
        { k: "q", q: { type: "mcq", sk: "vocabulary", topic: "similes", prompt: "*Grandma's house is a library.* What does this metaphor mean?",
          options: ["Grandma's house has lots of books.", "Grandma's house is a real library with librarians.", "Grandma works in a library."],
          whyAll: "A metaphor is **not literal**. Ask: what do the two things have in common?",
          ex: "Not literal: the house is **like** a library because it has many books.",
          retry: { type: "mcq", sk: "vocabulary", prompt: "*My brother is a walking dictionary.* What does it mean?", whyAll: "It is not literal. What does a dictionary have a lot of?", options: ["He knows a lot of words.", "He is made of paper.", "He sells dictionaries."], ex: "Like a dictionary, he knows lots of words." } } }
      ] },

      /* ---------------------------------------------------------------- Stage 3 */
      { id: "s3", title: "Past tenses for storytelling", skill: "grammar", about: "The Grammar Focus on page 6: when and how to use the past simple, past continuous and past perfect.", steps: [
        { k: "learn", h: "1 The past simple", body: [
          "Use the past simple for something that:",
          { ul: ["**happened** in the past (a finished action): *The train **stopped** in a dark tunnel.*", "**was true for some time** in the past: *Long ago, Bear **had** a long black tail.*"] },
          "**Form:** regular verbs add **-ed** (*walk → walked*, *stop → stopped*). Many story verbs are **irregular**:",
          { table: IRREG },
          { note: "Negative and question: **did not / didn't** + verb, **Did** … + verb? *He **didn't see** the lion. **Did** they **see** it?*" }
        ] },
        { k: "q", q: { type: "fill", sk: "grammar", topic: "pastsimple", prompt: "Yesterday we ___ (see) a lion's footprints in the sand.", answer: "saw",
          ex: "**see → saw** (irregular).",
          retry: { type: "fill", sk: "grammar", prompt: "Imran ___ (run) home safely.", answer: "ran", ex: "**run → ran** (irregular)." } } },
        { k: "q", q: { type: "spot", sk: "correction", topic: "pastsimple", sentence: "Last night Fox creeped back to his house.", wrong: 3, fix: "crept",
          ex: "**creep → crept** (irregular).",
          retry: { type: "spot", sk: "correction", sentence: "Laith taked the path through the wood.", wrong: 1, fix: "took", ex: "**take → took** (irregular)." } } },
        { k: "learn", h: "2 The past continuous", body: [
          "**Form:** **was / were** + verb**-ing**. *I / he / she / it **was** walking · we / you / they **were** walking*",
          "Use it to describe:",
          { ul: ["an action that **continued for some time** in the past. It is perfect for the **background** of a story: *The wind **was blowing**, snow **was falling** and ice covered the lake.*", "a **longer action** that was happening **before and after** a **shorter action**: *While Bear **was waiting**, Fox **crept** back to his house.*"] },
          { svg: LINE_SVG },
          { note: "Longer action → past continuous (often after **while**). Shorter action → past simple (often after **when**)." }
        ] },
        { k: "q", q: { type: "mcq", sk: "grammar", topic: "pastcont", prompt: "While Bear ___ , Fox crept back to his house.",
          options: ["was waiting", "waited for a second", "had waited"],
          why: { "waited for a second": "The waiting was **long**: it went on before and after Fox left. Use the past continuous.", "had waited": "The past perfect is for an action **finished before** another one. Bear was still waiting." },
          ex: "Long action (in progress) → **was waiting**. Short action → **crept**.",
          retry: { type: "mcq", sk: "grammar", prompt: "While the lion ___ , Laith noticed Imran on the mountain.", why: { talked: "The talking was a longer action in progress, so use the past continuous.", "had talked": "The lion was still talking: it had not finished." }, options: ["was talking", "talked", "had talked"], ex: "**While** + long action → **was talking**." } } },
        { k: "q", q: { type: "mcq", sk: "grammar", topic: "pastcont", prompt: "They ___ through the wood when they saw the footprints.",
          options: ["were walking", "was walking", "walking"],
          why: { "was walking": "*They* is plural: **were** walking.", walking: "You need **was** or **were** before the -ing verb." },
          ex: "**they / we / you + were** + -ing.",
          retry: { type: "mcq", sk: "grammar", prompt: "I ___ my homework when the lights went out.", why: { "were doing": "With *I*, use **was**.", doing: "You need **was** before *doing*." }, options: ["was doing", "were doing", "doing"], ex: "**I / he / she / it + was** + -ing." } } },
        { k: "tip", h: "Some verbs don't like -ing", wrong: "Suddenly, Laith was seeing the lion.", right: "Suddenly, Laith saw the lion.", body: [
          "Short, sudden actions use the **past simple**. Also, verbs for senses, feelings and thoughts (*see, hear, know, want, like*) are not usually used in the continuous: *I **knew** the answer*, not *I was knowing*."
        ] },
        { k: "learn", h: "3 The past perfect", body: [
          "**Form:** **had** + past participle (*had walked, had gone, had frozen*).",
          "Use it for an action that happened **before another action in the past**. It tells the reader: *this happened even earlier*.",
          { svg: PERF_SVG },
          { ex: ["The hole **had frozen** around his tail and his tail **broke off**.", "(First the water froze, **then** the tail broke.)"] }
        ] },
        { k: "q", q: { type: "mcq", sk: "grammar", topic: "pastperf", prompt: "When we arrived at the cinema, the film ___ . We missed the beginning.",
          options: ["had started", "was starting", "starts"],
          why: { "was starting": "We missed the beginning, so the film started **before** we arrived: past perfect.", starts: "The story is in the past. *Starts* is the present." },
          ex: "First the film started, then we arrived → **had started**.",
          retry: { type: "mcq", sk: "grammar", prompt: "Imran was safe at home. He ___ quickly down the mountain.", why: { "was running": "He was already home, so the running finished **before**: past perfect.", runs: "The story is in the past." }, options: ["had run", "was running", "runs"], ex: "The running happened before he was home → **had run**." } } },
        { k: "q", q: { type: "fill", sk: "grammar", topic: "pastperf", prompt: "Bear turned round, but the fish wasn't there. Fox ___ (trick) him!", hint: "had + …", answer: "had tricked",
          ex: "The trick happened **before** Bear turned round → **had tricked**.",
          retry: { type: "fill", sk: "grammar", prompt: "When Laith got home, Imran ___ (go) to bed.", hint: "had + past participle", answer: "had gone", ex: "**go → gone**: *had gone*." } } },
        { k: "q", q: { type: "match", sk: "grammar", topic: "pastsimple", prompt: "Match each tense with what it is used for.",
          pairs: [["past simple", "a finished action in the past"], ["past continuous", "a longer action, or the background"], ["past perfect", "an action before another past action"]] } },
        { k: "q", q: { type: "order", sk: "scramble", topic: "pastperf", prompt: "Put these events in the order they **really happened**: “When Salma woke up, the rain had stopped, and her brother was making breakfast.”",
          items: ["The rain stopped.", "Salma woke up.", "Salma saw her brother making breakfast."],
          ex: "The past perfect (*had stopped*) happened **first**, even if it comes later in the sentence." } }
      ] },

      /* ---------------------------------------------------------------- Stage 4 */
      { id: "s4", title: "Guided practice: The Farmer without a Brain", skill: "grammar", about: "Read the traditional Arab story of Activity 1 and practise its gaps, with the verb given to help you.", steps: [
        { k: "words", ids: ["footprint", "whisper", "warn"] },
        { k: "read", tag: "Activity 1", h: "The Farmer without a Brain", body: FARMER.body.slice(0, 4), src: "A traditional Arab story, retold in different words for EPZ. In your Classbook (page 6) the story has 10 gaps." },
        { k: "q", q: { type: "mcq", sk: "reading", topic: "story", read: FARMER, prompt: "Why did Imran take the mountain path home?",
          options: ["He didn't want to meet the lion in the wood.", "It was shorter.", "Laith told him to go that way."],
          why: { "It was shorter.": "Laith said the path through the **wood** was shorter.", "Laith told him to go that way.": "Laith wanted to take the same path back." },
          ex: "He didn't want to be **a lion's dinner**." } },
        { k: "q", q: { type: "mcq", sk: "reading", topic: "story", read: FARMER, prompt: "How did Laith escape from the lion?",
          options: ["He said he had no brain and sent the lion to the other path.", "He ran up the mountain.", "He fought the lion."],
          whyAll: "Read paragraph 4 again: Laith used his words, not his hands or feet.",
          ex: "He tricked the lion with words, then **warned** Imran with a whistle." } },
        { k: "learn", h: "How to fill the gaps", body: [
          "In Activity 1 you **think of a suitable verb** and write it in the **past simple** or the **past continuous**. Ask two questions for every gap:",
          { ul: ["**Which verb makes sense?** (walk, see, meet, say…)", "**Long background action or short event?** Long → *was/were + -ing*. Short → past simple."] },
          { note: "Here the verb is given in brackets to help you. In class you must choose the verb yourself, so more than one verb can be correct." }
        ] },
        { k: "q", q: { type: "mcq", sk: "grammar", topic: "story", prompt: "Imran and Laith ___ (walk) through a wood when they ___ (see) a lion's footprints. *(Hint: the walking is long, the seeing is short.)*",
          options: ["were walking … saw", "walked … were seeing", "was walking … saw"],
          why: { "walked … were seeing": "It's the other way round: the **long** action (walking) is continuous and the **short** one (seeing) is past simple.", "was walking … saw": "*Imran and Laith* = they → **were** walking." },
          ex: "**were walking** (long, background) … **saw** (short, sudden).",
          retry: { type: "mcq", sk: "grammar", prompt: "The girls ___ (play) in the garden when it ___ (start) to rain.", why: { "played … was starting": "The playing is the long action → continuous. The rain starting is short → past simple.", "was playing … started": "*The girls* = they → **were** playing." }, options: ["were playing … started", "played … was starting", "was playing … started"], ex: "**were playing** (long) … **started** (short)." } } },
        { k: "q", q: { type: "fill", sk: "grammar", topic: "story", prompt: "The men ___ (go) on to the farm, and they worked all day. *(Hint: a finished action.)*", answer: "went",
          ex: "A finished action → past simple: **went** (irregular).",
          retry: { type: "fill", sk: "grammar", prompt: "In the evening, the farmers ___ (finish) their work.", answer: "finished", ex: "A finished action → **finished**." } } },
        { k: "q", q: { type: "mcq", sk: "grammar", topic: "story", prompt: "As Imran ___ (walk) away, he ___ (turn) to Laith and shouted. *(Hint: as = while.)*",
          options: ["was walking … turned", "walked … was turning", "had walked … turned"],
          why: { "walked … was turning": "**As** (= while) goes with the **long** action: *was walking*. Turning round is short: *turned*.", "had walked … turned": "He was still walking away when he turned, so it isn't finished: not the past perfect." },
          ex: "**As / while** + long action (*was walking*), short action (*turned*)." } },
        { k: "q", q: { type: "fill", sk: "grammar", topic: "story", prompt: "Soon, Laith ___ (meet) the lion, who was waiting for him on the path.", answer: "met",
          ex: "A short event → past simple: **meet → met**.",
          retry: { type: "fill", sk: "grammar", prompt: "The lion ___ (say), “I need to eat your brain!”", answer: "said", ex: "**say → said**." } } },
        { k: "q", q: { type: "sort", sk: "grammar", topic: "story", prompt: "In class you choose the verb yourself. *Soon, he ___ the lion who was waiting for him on the path.* Which verbs fit the gap?",
          groups: [{ name: "Fits the gap", items: ["met", "saw", "found"] }, { name: "Doesn't fit", items: ["was seeing", "sees", "has met"] }],
          ex: "A short past event → **past simple**: *met, saw, found*. *Sees* and *has met* are not past tenses for a story, and *see* is not used with -ing here." } },
        { k: "q", q: { type: "fill", sk: "grammar", topic: "story", prompt: "While the lion ___ (talk), Laith noticed Imran on the mountain path.", hint: "was + …-ing", answer: "was talking",
          ex: "**While** + long action → **was talking**.",
          retry: { type: "fill", sk: "grammar", prompt: "While Laith ___ (walk) through the wood, the lion was waiting.", hint: "was + …-ing", answer: "was walking", ex: "**While** + long action → **was walking**." } } },
        { k: "q", q: { type: "mcq", sk: "grammar", topic: "story", prompt: "Meanwhile, Laith ___ (take) the same path back through the wood.",
          options: ["took", "has taken", "takes"],
          why: { "has taken": "The story is in the past: use a past tense.", takes: "*Takes* is the present simple. The story is in the past." },
          ex: "**take → took**. (*was taking* is possible too, as a background action.)" } }
      ] },

      /* ---------------------------------------------------------------- Stage 5 */
      { id: "s5", title: "Independent practice", skill: "grammar", about: "Use the three past tenses and the vocabulary tools without hints.", steps: [
        { k: "q", q: { type: "fill", sk: "grammar", topic: "pastsimple", prompt: "Imran ___ (hear) the whistle and ran home.", answer: "heard",
          ex: "**hear → heard**.",
          retry: { type: "fill", sk: "grammar", prompt: "Imran ___ (shake) his head and took the mountain path.", answer: "shook", ex: "**shake → shook**." } } },
        { k: "q", q: { type: "fill", sk: "grammar", topic: "pastcont", prompt: "The lion ___ (wait) for Laith on the path.", answer: "was waiting",
          ex: "A longer action in progress → **was waiting**.",
          retry: { type: "fill", sk: "grammar", prompt: "The birds ___ (sing) when the farmers arrived at the field.", answer: "were singing", ex: "*The birds* = they → **were singing**." } } },
        { k: "q", q: { type: "spot", sk: "correction", topic: "pastcont", sentence: "While the farmers was working, the sun was shining.", wrong: 3, fix: "were",
          ex: "*The farmers* = they → **were** working.",
          retry: { type: "spot", sk: "correction", sentence: "When I opened the door, my sister were sleeping.", wrong: 7, fix: "was", ex: "*My sister* = she → **was** sleeping." } } },
        { k: "q", q: { type: "mcq", sk: "grammar", topic: "pastperf", prompt: "Laith told the lion that he ___ no brain, because he ___ back the dangerous way.",
          options: ["had … had come", "was having … came", "has … comes"],
          why: { "was having … came": "*Have* (= own) is not used with -ing, and coming back happened **before** he spoke: past perfect.", "has … comes": "The story is in the past." },
          ex: "Reported in the past: **had** (no brain) and **had come** (earlier action)." } },
        { k: "q", q: { type: "build", sk: "building", topic: "pastcont", prompt: "Build the sentence.", answer: "While Bear was waiting, Fox crept back to his house.",
          ex: "**While** + past continuous, past simple.",
          retry: { type: "build", sk: "building", prompt: "Build the sentence.", answer: "The farmers were walking when they saw the footprints.", ex: "Past continuous + **when** + past simple." } } },
        { k: "q", q: { type: "mcq", sk: "vocabulary", topic: "synonyms", prompt: "Which word is a **synonym** of *fetch*?",
          options: ["bring", "throw", "lose"], whyAll: "*Fetch* means *go and get something and bring it back*.",
          ex: "**fetch** ≈ **bring**.",
          retry: { type: "mcq", sk: "vocabulary", prompt: "Which word is a **synonym** of *gloomy*?", whyAll: "*Gloomy* means *with very little light*.", options: ["dark", "bright", "noisy"], ex: "**gloomy** ≈ **dark**." } } },
        { k: "q", q: { type: "mcq", sk: "vocabulary", topic: "context", prompt: "Choose the word that fits: The ___ tiger showed its teeth and roared.",
          options: ["fierce", "violent", "incorrect"],
          why: { violent: "**Violent** is for actions, films and games. An angry animal ready to attack is **fierce**.", incorrect: "**Incorrect** is for answers and facts." },
          ex: "a **fierce** tiger / lion / dog." } },
        { k: "q", q: { type: "truefalse", sk: "vocabulary", topic: "similes", prompt: "*He ran like the wind* is a metaphor.", answer: false,
          ex: "It uses **like**, so it is a **simile**.",
          retry: { type: "truefalse", sk: "vocabulary", prompt: "*The classroom was a zoo* is a metaphor.", answer: true, ex: "No *like* or *as*, and it is not literal: a **metaphor**." } } },
        { k: "q", q: { type: "mcq", sk: "vocabulary", topic: "similes", prompt: "Which sentence has a **simile**?",
          options: ["The lion's eyes shone like two lamps.", "The lion's eyes were yellow.", "The lion was a king."],
          why: { "The lion's eyes were yellow.": "This is a simple, literal description.", "The lion was a king.": "No *like* or *as*: this is a **metaphor**." },
          ex: "**like** + a comparison = a simile." } }
      ] },

      /* ---------------------------------------------------------------- Stage 6 */
      { id: "s6", title: "Lesson readiness challenge", skill: "grammar", about: "A new story with all three past tenses, a simile and a metaphor, then write the start of your own story.", steps: [
        { k: "read", tag: "Challenge story", h: "The Light in the Fort", body: FORT.body.concat(["*Written for EPZ. This story is not in your Classbook.*"]) },
        { k: "q", q: { type: "find", sk: "grammar", topic: "pastperf", text: FORT.body[0], prompt: "Tap a verb in the **past perfect** (the word after *had*).", answer: ["lived", "followed", "lost"],
          ex: "*nobody had **lived** there*, *she had **followed** a kitten*, *had **lost** her way*: these things happened **before** Salim came." } },
        { k: "q", q: { type: "mcq", sk: "grammar", topic: "pastcont", read: FORT, prompt: "Why does the story use the past continuous in *The wind was blowing and the waves were crashing*?",
          options: ["to describe the background of the story", "to show an action before another past action", "to show a short, sudden action"],
          why: { "to show an action before another past action": "That is the job of the **past perfect**.", "to show a short, sudden action": "Short, sudden actions use the **past simple**." },
          ex: "The past continuous sets the **scene**: what was happening around the characters." } },
        { k: "q", q: { type: "fill", sk: "grammar", topic: "pastcont", read: FORT, prompt: "Salim ___ (walk) home along the beach when he noticed a small light.", answer: "was walking",
          ex: "Long action (**was walking**) interrupted by a short one (**noticed**)." } },
        { k: "q", q: { type: "mcq", sk: "grammar", topic: "pastperf", read: FORT, prompt: "Why did Muna get lost?",
          options: ["She had followed a kitten into the fort.", "Salim had left her on the beach.", "The wind had blown her into the sea."],
          whyAll: "Look for **had** + past participle near the end of the story.",
          ex: "*She **had followed** a kitten into the fort and **had lost** her way*: this happened before Salim found her." } },
        { k: "q", q: { type: "sort", sk: "vocabulary", topic: "similes", prompt: "Sort the phrases from the story.",
          groups: [{ name: "Simile", items: ["as dark as a cave", "a moon like a silver plate"] }, { name: "Not a simile", items: ["a cold winter night", "a small light", "a soft voice"] }],
          ex: "**as … as** and **like** make similes. *A cold winter night* is a normal description." } },
        { k: "q", q: { type: "mcq", sk: "vocabulary", topic: "synonyms", read: FORT, prompt: "The story says Salim **crept** inside. Which word is the closest synonym?",
          options: ["moved quietly", "ran fast", "shouted"],
          whyAll: "*Creep* means *move slowly and quietly*.",
          ex: "**crept** ≈ **moved quietly**." } },
        { k: "write", h: "Write the beginning of your own story", body: [
          "Write 4 or 5 sentences. Use the **past continuous** for the background (*It was raining… People were…*), the **past simple** for the events, and at least one **simile** (*as … as* / *like*). If you can, add a **past perfect** (*had…*)."
        ], checks: [{ t: "At least 35 words", min: 35 }, { t: "You use the past continuous (was/were + -ing)", re: "\\b(was|were) \\w+ing\\b" }, { t: "You use a simile (like / as … as)", re: "\\blike\\b|\\bas \\w+ as\\b" }, { t: "You use the past perfect (had + past participle)", re: "\\bhad (?!a\\b|an\\b|the\\b|no\\b|to\\b|some\\b|my\\b|his\\b|her\\b)\\w+" }],
          model: "It was a hot afternoon and the market was busy. People were shouting and children were running between the stalls. Suddenly, I saw an old man with a box as small as a hand. He had come from a village far away. He opened the box, and a bright light came out like a tiny sun." }
      ] }
    ],

    /* ---------------------------------------------------------------- final assessment: no hints, no second tries */
    assess: {
      topics: {
        vocab: { name: "The new words (synonym, simile, metaphor, gloomy, fetch, fierce…)", stage: "words" },
        pastsimple: { name: "The past simple (and irregular verbs)", stage: "s3" },
        pastcont: { name: "The past continuous (background and long actions)", stage: "s3" },
        pastperf: { name: "The past perfect (an earlier past action)", stage: "s3" },
        story: { name: "Completing the story in Activity 1", stage: "s4" },
        synonyms: { name: "Finding synonyms (Activity 2)", stage: "s2" },
        context: { name: "Choosing the word that fits the context (Activity 3)", stage: "s2" },
        similes: { name: "Similes and metaphors", stage: "s2" }
      },
      qs: [
        { type: "match", sk: "vocabulary", topic: "vocab", prompt: "Match each word with its meaning.",
          pairs: [["synonym", "a word with a similar meaning"], ["literal", "with the exact, basic meaning"], ["fetch", "go and get something"], ["warn", "tell someone about a danger"], ["gloomy", "dark, with little light"]] },
        { type: "fill", sk: "grammar", topic: "pastsimple", prompt: "The farmers ___ (see) a lion's footprints on the path.", answer: "saw", ex: "see → **saw**." },
        { type: "spot", sk: "correction", topic: "pastsimple", sentence: "Fox taked Bear to a place with no fish.", wrong: 1, fix: "took", ex: "take → **took**." },
        { type: "mcq", sk: "grammar", topic: "pastcont", prompt: "The wind ___ and snow was falling.", why: { "were blowing": "*The wind* = it → **was** blowing.", "had blown": "This describes the background **at that time**, not an earlier action." }, options: ["was blowing", "were blowing", "had blown"], ex: "Background → past continuous: **was blowing**." },
        { type: "mcq", sk: "grammar", topic: "pastcont", prompt: "While Bear ___ , Fox crept back to his house.", why: { waited: "The waiting was a **long** action in progress: past continuous.", "had waited": "Bear was still waiting. It was not finished." }, options: ["was waiting", "waited", "had waited"], ex: "While + long action → **was waiting**." },
        { type: "build", sk: "building", topic: "pastcont", prompt: "Build the sentence.", answer: "They were walking through the wood when they saw a lion.", ex: "Past continuous (long) + **when** + past simple (short)." },
        { type: "mcq", sk: "grammar", topic: "pastperf", prompt: "The hole ___ around his tail, and his tail broke off.", why: { "was freezing": "The freezing was **finished** before the tail broke: past perfect.", freezes: "The story is in the past." }, options: ["had frozen", "was freezing", "freezes"], ex: "First it froze, then the tail broke → **had frozen**." },
        { type: "fill", sk: "grammar", topic: "pastperf", prompt: "When Laith arrived home, Imran ___ (go) to bed.", answer: "had gone", ex: "go → **had gone** (earlier action)." },
        { type: "mcq", sk: "grammar", topic: "story", prompt: "*The Farmer without a Brain*: As Imran ___ away, he turned to Laith and shouted.", why: { walked: "**As** (= while) goes with a long action in progress: *was walking*.", "has walked": "The story is in the past." }, options: ["was walking", "walked", "has walked"], ex: "As / while + **was walking**." },
        { type: "mcq", sk: "reading", topic: "story", prompt: "*The Farmer without a Brain*: How did Imran get home safely?", whyAll: "Look at the end of the story: Laith whistled.", options: ["Laith whistled and warned him about the lion.", "The lion carried him home.", "He fought the lion."], ex: "Laith **warned** him with a whistle, and Imran ran home." },
        { type: "find", sk: "vocabulary", topic: "synonyms", text: "Grandma asked me to bring the bags. Then she asked me to fetch some wood.", prompt: "Find a word with the same meaning as **bring**.", answer: ["fetch"], ex: "bring ≈ **fetch**." },
        { type: "mcq", sk: "vocabulary", topic: "synonyms", prompt: "Which word is a synonym of **machine**?", whyAll: "A machine is a thing that does a job.", options: ["device", "footprint", "simile"], ex: "machine ≈ **device**." },
        { type: "mcq", sk: "vocabulary", topic: "context", prompt: "The ice on the lake was too ___ to walk on.", why: { slim: "**Slim** is only for people." }, options: ["thin", "slim"], ex: "**thin** ice." },
        { type: "mcq", sk: "vocabulary", topic: "context", prompt: "Which phrase is correct?", why: { "an antique woman": "**Antique** is for valuable old objects, not people (Learning Strategy, page 7).", "commute to France on holiday": "**Commute** is the regular trip to work or school." }, options: ["an old woman", "an antique woman", "commute to France on holiday"], ex: "an **old** woman; **travel** to France." },
        { type: "sort", sk: "vocabulary", topic: "similes", prompt: "Simile or metaphor?", groups: [{ name: "Simile", items: ["as quiet as a mouse", "roared like an angry lion"] }, { name: "Metaphor", items: ["a heart of gold", "the classroom was a zoo"] }], ex: "like / as … as → simile. No like/as, not literal → metaphor." },
        { type: "mcq", sk: "vocabulary", topic: "similes", prompt: "*He has a heart of gold.* What does it mean?", whyAll: "A metaphor is not literal. Gold is precious, so the heart is very good.", options: ["He is very kind.", "He is very rich.", "His heart is made of metal."], ex: "**A heart of gold** = a kind, good person." }
      ]
    }
  });
})();
