/* Grade 10B Classbook, Unit 1 Stories, Lesson 5: Writing (Classbook pages 10-11).
   Source: English for Me Grade 10 Semester B Classbook, pages 10-11:
     Activity 1 Discuss (pictures a-i from The Kraken, not in order; questions 1-5),
     Activity 2 Read and order (read The Kraken on page 11 and put pictures a-i in order),
     Activity 3 Write (copy the plot diagram: the beginning, rising action, climax, falling action, resolution; write a summary for each stage),
     Activity 4 Language review (find two metaphors, three synonyms for "big" and two similes in The Kraken).
   The story is retold in our own words. Only the short phrases that Activity 4 asks students to find are quoted.
   Pictures a-i (seen on page 10): a captain telling stories by a fire; b a tentacle smashing the deck while the captain holds a pot of fire;
     c the captain looking at a "moving island" surrounded by fish; d the crew pulling in nets full of fish; e tentacles wrapped around the ship;
     f the ship sailing with its deck full of fish; g the ship setting sail; h two worried sailors at night; i a sailor pointing at the sea.
   Our order (g h a i c e b d f) follows the paragraphs of the story; the lesson explains each step.
   Question shapes (book10/book.js): the first option of a multiple choice is the right one (the player shuffles).
   ex = the rule shown after the answer, why = what is wrong with a chosen option, retry = another question on the same idea, shown after a mistake. */
(function () {
  var K1 = "It was 1752. On a cold December day, Captain Sven and his men sailed out on their ship, the Horizon. Everybody knew that a trip with Captain Sven always ended with a boat full of fish. But this trip was going to be different.";
  var K2 = "Far out at sea, the wind suddenly died. The ship could not move, and the crew became anxious and gloomy. They sat around a fire while the captain told pirate stories, but the cold wind still chilled them to the bone.";
  var K3 = "Suddenly, a sailor went “as white as a ghost” and pointed with a trembling finger. The sea was “dancing”. The captain saw something like a massive island with fish all around it. But the island was moving, and it was coming closer!";
  var K4 = "The captain understood the danger. He told his crew to light as many torches as they could. For a moment everything was silent. Then the sea exploded, and something hit the ship with a huge cracking noise.";
  var K5 = "A colossal tentacle came out of the water. It was the Kraken, a terrifying sea monster! Its tentacles smashed the deck and tried to drag the ship down to the bottom of the ocean.";
  var K6 = "The crew fought bravely and burned the tentacles with their torches. The monster roared with pain, and its breath smelled “like rotten fish and death”. Then, as suddenly as it had come, the Kraken went back into the depths of the ocean. Only the fish that had swum around it were left.";
  var K7 = "The crew threw their nets into the sea and caught more fish than they had ever seen. Then, to add to their good fortune, the wind came back, and they sailed home to their families.";
  var KRAKEN = { title: "The Kraken (retold for EPZ from Classbook page 11)", body: [K1, K2, K3, K4, K5, K6, K7, "*Retold in different words for EPZ. Read the real story in your Classbook, page 11.*"] };

  // the five stages of a plot (Activity 3 diagram)
  var PLOT_SVG = '<svg viewBox="0 0 360 190" role="img" aria-label="Plot diagram: the beginning, rising action up to the climax at the top, falling action down to the resolution">' +
    '<path d="M10 160 L80 160 L180 40 L280 160 L350 160" style="fill:none;stroke:var(--brand);stroke-width:5;stroke-linecap:round;stroke-linejoin:round"/>' +
    '<circle cx="180" cy="40" r="10" style="fill:var(--sun)"/>' +
    '<text x="180" y="22" text-anchor="middle" style="fill:var(--ink);font:700 15px Lexend,sans-serif">Climax</text>' +
    '<text x="108" y="96" text-anchor="end" style="fill:var(--ink);font:700 13px Lexend,sans-serif">Rising</text><text x="116" y="112" text-anchor="end" style="fill:var(--ink);font:700 13px Lexend,sans-serif">action ↗</text>' +
    '<text x="252" y="96" style="fill:var(--ink);font:700 13px Lexend,sans-serif">Falling</text><text x="244" y="112" style="fill:var(--ink);font:700 13px Lexend,sans-serif">↘ action</text>' +
    '<text x="12" y="182" style="fill:var(--ink);font:700 13px Lexend,sans-serif">The beginning</text>' +
    '<text x="350" y="182" text-anchor="end" style="fill:var(--ink);font:700 13px Lexend,sans-serif">Resolution</text></svg>';

  // written for EPZ: a short story for the readiness challenge
  var DIVE = { title: "Challenge story: The Pearl Diver (not from the Classbook)", body: [
    "Long ago, a young pearl diver called Hamdan lived in a small fishing village near Sur. His family was poor, and he dreamed of finding a perfect pearl.",
    "One morning he dived deeper than ever before. The water grew dark and cold, and his chest began to hurt. Then he saw a huge shell, as big as a table, half open on the sand.",
    "He reached inside, but the shell started to close on his arm! He pulled and pulled. His lungs were on fire. At the last moment he pulled his arm free, and in his hand was a pearl as white as the moon.",
    "Hamdan swam up to the light and took a long, deep breath. The boat was still waiting for him.",
    "He sold the pearl and bought a boat for his family. But he never dived that deep again."
  ] };

  EPZ_B10.add({
    id: "u1-5",
    title: "Writing",
    skill: "writing",
    intro: "Read an exciting sea story, **The Kraken**, follow its plot on a **plot diagram**, write a short **summary** of each stage, and find the **similes, metaphors and synonyms** that make it so vivid. This gets you ready for Activities 1 to 4 on pages 10 and 11.",
    goals: [
      "**Activity 1:** use the pictures to say where the story happens, who the characters are and what you think happens.",
      "**Activity 2:** read *The Kraken* and put pictures a–i in the right order.",
      "**Activity 3:** know the five stages of a plot (**beginning, rising action, climax, falling action, resolution**) and write a short summary for each.",
      "**Activity 4:** find **two metaphors**, **three synonyms for *big*** and **two similes** in the story.",
      "Understand the key words of the story: **crew, anxious, stranded, massive, colossal, tentacle, smash, depths…**"
    ],
    ready: "In class you can now order the pictures, fill in the plot diagram with short summaries and find the metaphors, similes and synonyms in The Kraken. Bring your summary sentences with you!",

    words: {
      crew: { w: "crew", ipa: "kruː", pos: "noun", def: "all the people who work on a ship or a plane", ar: "طاقَم", ex: "The captain and his *crew* sailed out to sea.", pic: "👥", src: "text" },
      anxious: { w: "anxious", ipa: "ˈæŋkʃəs", pos: "adjective", def: "worried and nervous", ar: "قَلِق", ex: "The crew felt *anxious* when the wind died.", pic: "😟", src: "text" },
      stranded: { w: "stranded", ipa: "ˈstrændɪd", pos: "adjective", def: "unable to leave a place, for example because there is no transport", ar: "عالِق / تَقطَّعت به السُّبُل", ex: "Without wind, the ship was *stranded* at sea.", pic: "🏝️", src: "text" },
      chill: { w: "chill", ipa: "tʃɪl", pos: "verb", def: "to make someone or something very cold", ar: "يُبرِّد / يُصيبه البَرْد", ex: "The icy wind *chilled* their bones.", pic: "🥶", src: "text" },
      trembling: { w: "trembling", ipa: "ˈtremblɪŋ", pos: "adjective (verb: tremble)", def: "shaking a little, because of fear, cold or excitement", ar: "مُرتَجِف", ex: "He pointed with a *trembling* finger.", pic: "🫨", src: "text" },
      massive: { w: "massive", ipa: "ˈmæsɪv", pos: "adjective", def: "very big and heavy", ar: "ضَخْم", ex: "It looked like a *massive* island.", pic: "🏔️", src: "text", note: "One of the synonyms for *big* in Activity 4." },
      colossal: { w: "colossal", ipa: "kəˈlɒsl", pos: "adjective", def: "extremely big", ar: "هائِل", ex: "A *colossal* tentacle rose out of the water.", pic: "🐙", src: "text", note: "One of the synonyms for *big* in Activity 4." },
      tentacle: { w: "tentacle", ipa: "ˈtentəkl", pos: "noun", def: "one of the long, soft arms of an animal like an octopus", ar: "مِجَسّ (ذِراع الأخطبوط)", ex: "An octopus has eight *tentacles*.", pic: "🦑", src: "text" },
      smash: { w: "smash", ipa: "smæʃ", pos: "verb", def: "to hit and break something with great force", ar: "يُحَطِّم", ex: "A tentacle *smashed* the deck of the ship.", pic: "💥", src: "text" },
      drag: { w: "drag", ipa: "dræɡ", pos: "verb", def: "to pull something heavy along or down", ar: "يَسحَب / يَجُرّ", ex: "The monster tried to *drag* the ship under the water.", pic: "⚓", src: "text" },
      scorch: { w: "scorch", ipa: "skɔːtʃ", pos: "verb", def: "to burn the outside of something", ar: "يَلفَح / يَحرِق السَّطح", ex: "They *scorched* the tentacles with their torches.", pic: "🔥", src: "text" },
      rotten: { w: "rotten", ipa: "ˈrɒtn", pos: "adjective", def: "old and bad, so it smells terrible (for food)", ar: "فاسِد / مُتعفِّن", ex: "Its breath smelled like *rotten* fish.", pic: "🐟", src: "text" },
      depths: { w: "depths", ipa: "depθs", pos: "noun (plural)", def: "the deepest part of something, such as the ocean", ar: "الأعماق", ex: "The Kraken went back into the *depths* of the ocean.", pic: "🌊", src: "text" },
      fortune: { w: "fortune", ipa: "ˈfɔːtʃuːn", pos: "noun (good fortune)", def: "luck, especially good luck", ar: "حَظّ", ex: "What *good fortune*: they caught more fish than ever!", pic: "🍀", src: "text" }
    },

    stages: [
      /* ---------------------------------------------------------------- Stage 1 */
      { id: "s1", title: "Lesson introduction", skill: "reading", about: "Activity 1: look at the pictures of The Kraken and predict the setting, the characters and the main event.", steps: [
        { k: "learn", tag: "Unit 1: Stories", h: "A story from the sea", body: [
          "In this lesson (pages 10 and 11) you read an adventure story called **The Kraken**. The **Kraken** is a sea monster from old stories told by sailors in the north of Europe.",
          "Page 10 shows **nine pictures (a–i)** from the story, but they are **not in the right order**. Before reading, Activity 1 asks you to look at them and guess:",
          { ul: ["Where does the story take place? (**setting**)", "Who are the main characters?", "What do you think happens to them?", "What is the most important event? (the **climax**)", "What do you think happens at the end? (the **resolution**)"] },
          { note: "You learned *setting*, *characters*, *plot*, *climax* and *resolution* in Lesson 1. Use them now!" }
        ] },
        { k: "q", q: { type: "mcq", sk: "reading", topic: "predict", img: "⛵ 🌊", prompt: "Activity 1, question 1: The pictures show a sailing ship, the open sea and sailors. Where does the story take place?",
          options: ["on a ship at sea", "in a desert", "in a city"], whyAll: "Look at the pictures: a ship, waves, nets and sailors.",
          ex: "The **setting** is a ship far out at sea (the story says it is in **1752**)." } },
        { k: "q", q: { type: "mcq", sk: "reading", topic: "predict", img: "🧑‍✈️ 🐙", prompt: "Activity 1, question 2: Who are the main characters?",
          options: ["a captain, his sailors and a sea monster", "two farmers and a lion", "a fox and a bear"],
          why: { "two farmers and a lion": "Those are the characters of *The Farmer without a Brain*.", "a fox and a bear": "Those are the characters of *How the Bear Lost its Tail*." },
          ex: "Captain Sven, his **crew** (the sailors) and the **Kraken**." } },
        { k: "q", q: { type: "mcq", sk: "reading", topic: "predict", prompt: "Activity 1, question 4: One picture shows giant tentacles around the ship. What is probably the **most important event**?",
          options: ["The sea monster attacks the ship.", "The sailors eat dinner.", "The ship leaves the harbour."],
          why: { "The sailors eat dinner.": "That isn't exciting or important: it isn't the climax.", "The ship leaves the harbour.": "That is the **beginning** of the story." },
          ex: "The most important, most exciting event is the **climax**: the monster attacks." } },
        { k: "q", q: { type: "truefalse", sk: "reading", topic: "predict", prompt: "The pictures on page 10 are in the same order as the story.", answer: false,
          ex: "The book says: *The pictures are not in the correct order.* You put them in order in Activity 2." } }
      ] },

      /* ---------------------------------------------------------------- Stage 2 */
      { id: "s2", title: "Vocabulary: words from The Kraken", skill: "vocabulary", about: "The key words of the story: crew, anxious, stranded, massive, colossal, tentacle, smash, depths…", steps: [
        { k: "learn", h: "Strong words make strong stories", body: [
          "*The Kraken* uses many strong, exciting words. Learn them before you read, and the story will come alive."
        ] },
        { k: "words", ids: ["crew", "anxious", "stranded", "chill", "trembling"] },
        { k: "q", q: { type: "match", sk: "vocabulary", topic: "vocab", prompt: "Match each word with its meaning.",
          pairs: [["crew", "the people who work on a ship"], ["anxious", "worried and nervous"], ["stranded", "not able to leave a place"], ["trembling", "shaking a little"]] } },
        { k: "q", q: { type: "mcq", sk: "vocabulary", topic: "vocab", prompt: "The wind died and the ship couldn't move. The sailors were ___ at sea.",
          options: ["stranded", "trembling", "rotten"],
          why: { trembling: "**Trembling** means shaking. The problem here is that the ship **can't move**.", rotten: "**Rotten** is for old, bad food." },
          ex: "Can't leave a place = **stranded**.",
          retry: { type: "mcq", sk: "vocabulary", prompt: "The trains stopped because of the snow, and hundreds of people were ___ at the station.", whyAll: "They couldn't leave the station.", options: ["stranded", "anxious", "massive"], ex: "Unable to leave = **stranded**." } } },
        { k: "words", ids: ["massive", "colossal", "tentacle"] },
        { k: "q", q: { type: "mcq", sk: "vocabulary", topic: "vocab", prompt: "Which word means **extremely big**?",
          options: ["colossal", "trembling", "anxious"], whyAll: "*Trembling* is about shaking and *anxious* about worry.",
          ex: "**colossal** = extremely big (like *massive* and *huge*)." } },
        { k: "words", ids: ["smash", "drag", "scorch"] },
        { k: "q", q: { type: "fill", sk: "vocabulary", topic: "vocab", prompt: "The monster tried to ___ the ship down into the ocean. (pull something heavy)", hint: "d r _ _", answer: "drag",
          ex: "**drag** = pull something heavy.",
          retry: { type: "fill", sk: "vocabulary", prompt: "The bag was so heavy that I had to ___ it across the floor.", hint: "d r _ _", answer: "drag", ex: "**drag** = pull something heavy along." } } },
        { k: "q", q: { type: "mcq", sk: "vocabulary", topic: "vocab", prompt: "The sailors burned the outside of the tentacles with fire. They ___ them.",
          options: ["scorched", "smashed", "dragged"],
          why: { smashed: "**Smash** = break with great force. The sailors used **fire**.", dragged: "**Drag** = pull something heavy." },
          ex: "Burn the outside of something = **scorch**." } },
        { k: "words", ids: ["rotten", "depths", "fortune"] },
        { k: "q", q: { type: "match", sk: "vocabulary", topic: "vocab", prompt: "Match each picture with a word.",
          pairs: [["🦑", "tentacle"], ["🌊", "depths"], ["🍀", "fortune"], ["🐟", "rotten"], ["🫨", "trembling"]] } },
        { k: "q", q: { type: "mcq", sk: "listening", topic: "vocab", prompt: "Press **Listen**. Which word do you hear?", listen: "colossal",
          whyAll: "Press **Listen** again: co-LO-ssal, three syllables, stress in the middle.",
          options: ["colossal", "massive", "chilled"], ex: "You heard **colossal** /kəˈlɒsl/.",
          retry: { type: "mcq", sk: "listening", prompt: "Press **Listen**. Which word do you hear?", listen: "anxious", whyAll: "Press **Listen** again: the first sound is /æŋ/, like *angry*.", options: ["anxious", "ancient", "annoyed"], ex: "You heard **anxious** /ˈæŋkʃəs/." } } }
      ] },

      /* ---------------------------------------------------------------- Stage 3 */
      { id: "s3", title: "Reading The Kraken and the plot diagram", skill: "reading", about: "Read the story, learn the five stages of a plot (Activity 3) and put the pictures in order (Activity 2).", steps: [
        { k: "read", tag: "Activity 2", h: "The Kraken", body: KRAKEN.body.slice(0, 7), src: "Retold in different words for EPZ, based on the story on page 11. Read the real story in your Classbook too." },
        { k: "q", q: { type: "mcq", sk: "reading", topic: "story", read: KRAKEN, prompt: "Why did the crew become anxious?",
          options: ["The wind died and the ship couldn't move.", "Captain Sven was ill.", "They had no food."],
          whyAll: "Read paragraph 2 again.",
          ex: "Paragraph 2: the wind **died** and they were **stranded** at sea." } },
        { k: "q", q: { type: "mcq", sk: "reading", topic: "story", read: KRAKEN, prompt: "What did the “island” really turn out to be?",
          options: ["the Kraken, a sea monster", "a big whale", "a pirate ship"],
          whyAll: "Read paragraphs 3 and 5 again: the island was moving…",
          ex: "The moving “island” was the **Kraken**." } },
        { k: "q", q: { type: "mcq", sk: "reading", topic: "story", read: KRAKEN, prompt: "How did the crew fight the Kraken?",
          options: ["They burned its tentacles with torches.", "They shot it with guns.", "They threw nets over it."],
          why: { "They shot it with guns.": "There are no guns in the story.", "They threw nets over it.": "They used the nets **after** the fight, to catch fish." },
          ex: "Paragraphs 4 and 6: the captain ordered **torches**, and the crew **scorched** the tentacles." } },
        { k: "q", q: { type: "truefalse", sk: "reading", topic: "story", read: KRAKEN, prompt: "At the end of the story the crew went home with very few fish.", answer: false,
          ex: "They caught **more fish than they had ever seen**, and the wind brought them home." } },
        { k: "learn", tag: "Activity 3", h: "The plot diagram", body: [
          "In Lesson 1 you learned three parts of a plot: the beginning, the climax and the resolution. Page 10 adds two more: **rising action** and **falling action**.",
          { svg: PLOT_SVG },
          { table: [["Stage", "What happens", "In The Kraken"], ["The beginning", "We meet the characters and the setting.", "1752: Captain Sven and his crew sail out on the Horizon."], ["Rising action", "Problems start and the tension grows.", "The wind dies; a strange moving “island” comes closer; the sea explodes."], ["Climax", "The most exciting moment.", "The Kraken attacks and the crew fight it with torches."], ["Falling action", "The danger becomes smaller.", "The Kraken roars with pain and disappears."], ["Resolution", "The problem is solved; the story ends.", "They catch lots of fish, the wind returns and they sail home."]] },
          { note: "Sometimes people put the line between two stages in a slightly different place. That's fine, if you can explain your choice." }
        ] },
        { k: "q", q: { type: "order", sk: "scramble", topic: "plot", prompt: "Put the five stages of a plot in order.",
          items: ["The beginning", "Rising action", "Climax", "Falling action", "Resolution"],
          ex: "Up the mountain (beginning, rising action) → the top (climax) → down (falling action, resolution)." } },
        { k: "q", q: { type: "match", sk: "reading", topic: "plot", read: KRAKEN, prompt: "Match each stage with the event from *The Kraken*.",
          pairs: [["The beginning", "Captain Sven and his crew sail out in 1752."], ["Rising action", "The wind dies and a moving “island” comes closer."], ["Climax", "The Kraken attacks and the crew fight back."], ["Falling action", "The Kraken roars and disappears."], ["Resolution", "They catch fish and sail home."]] } },
        { k: "q", q: { type: "mcq", sk: "reading", topic: "plot", prompt: "What happens in the **rising action**?",
          options: ["Problems start and the tension grows.", "The problem is solved.", "We meet the characters for the first time."],
          why: { "The problem is solved.": "That is the **resolution**.", "We meet the characters for the first time.": "That is **the beginning**." },
          ex: "Rising action = the tension **rises**, up to the climax.",
          retry: { type: "mcq", sk: "reading", prompt: "What happens in the **falling action**?", why: { "The tension grows.": "That is the **rising action**.", "The story ends.": "That is the **resolution**." }, options: ["The danger becomes smaller after the climax.", "The tension grows.", "The story ends."], ex: "Falling action = after the climax, things calm down." } } },
        { k: "learn", tag: "Activity 2", h: "Ordering the pictures", body: [
          "In Activity 2 you put pictures a–i in order. Match each picture with a **paragraph** of the story:",
          { table: [["Picture", "What it shows", "Paragraph"], ["g", "the ship sets sail", "1"], ["h", "two worried sailors at night", "2"], ["a", "the captain tells stories by the fire", "2"], ["i", "a sailor points at the sea", "3"], ["c", "the captain sees a “moving island” with fish", "3"], ["e", "tentacles wrap around the ship", "5"], ["b", "a tentacle smashes the deck; the captain holds fire", "5–6"], ["d", "the crew pull in nets full of fish", "7"], ["f", "the ship sails home, full of fish", "7"]] },
          { note: "Look carefully at the real pictures in your Classbook and check this order in class." }
        ] },
        { k: "q", q: { type: "order", sk: "scramble", topic: "pictures", prompt: "Put these picture descriptions in the order of the story.",
          items: ["the ship sets sail (g)", "the captain tells stories by the fire (a)", "a sailor points at the sea (i)", "tentacles wrap around the ship (e)", "the crew pull in nets full of fish (d)"],
          ex: "Follow the paragraphs: sailing → stranded by the fire → the “island” → the attack → the fish." } }
      ] },

      /* ---------------------------------------------------------------- Stage 4 */
      { id: "s4", title: "Guided practice: writing a summary", skill: "writing", about: "Activity 3: learn how to write a short summary for each stage of the plot diagram, with help.", steps: [
        { k: "learn", tag: "Activity 3", h: "What is a good summary?", body: [
          "A **summary** gives only the **main events** in a few words. In Activity 3 you write a summary for each stage on the plot diagram. A good summary is:",
          { ul: ["**short**: one or two sentences for each stage", "in **your own words**: don't copy the story", "about the **main events** only: no small details", "in the **past simple** (*sailed, attacked, disappeared*)"] },
          { ex: ["❌ *The year was 1752 and it was a cold December day and Captain Sven had a ship and everyone knew that…* (too long, copied)", "✅ *In 1752, Captain Sven and his crew sailed out to fish.* (short, own words)"] }
        ] },
        { k: "q", q: { type: "mcq", sk: "writing", topic: "summary", prompt: "Which is the best summary of **the beginning**?",
          options: ["In 1752, Captain Sven and his crew sailed out to catch fish.", "The Kraken attacked the ship and the crew fought it.", "It was very cold and the captain wore a big hat and the ship was made of wood."],
          why: { "The Kraken attacked the ship and the crew fought it.": "This is the **climax**, not the beginning.", "It was very cold and the captain wore a big hat and the ship was made of wood.": "These are small details. A summary gives the **main events**." },
          ex: "The beginning: **who**, **where**, **when**, and what they start to do." } },
        { k: "q", q: { type: "mcq", sk: "writing", topic: "summary", prompt: "Which is the best summary of the **climax**?",
          options: ["The Kraken attacked the ship, but the crew fought it with torches.", "The crew caught many fish and went home.", "The wind died and the crew felt anxious."],
          why: { "The crew caught many fish and went home.": "This is the **resolution**.", "The wind died and the crew felt anxious.": "This is the **rising action**." },
          ex: "The climax is the most exciting moment: the **attack and the fight**." } },
        { k: "q", q: { type: "build", sk: "building", topic: "summary", prompt: "Build a summary sentence for the **rising action**.", answer: "The wind died and a strange moving island came towards the ship.",
          ex: "Main events only, in the past simple.",
          retry: { type: "build", sk: "building", prompt: "Build a summary sentence for the **falling action**.", answer: "The Kraken roared with pain and disappeared into the sea.", ex: "After the climax, the danger goes away." } } },
        { k: "q", q: { type: "fill", sk: "writing", topic: "summary", prompt: "Resolution: The crew caught lots of fish, and they ___ (sail) home to their families.", hint: "past simple", answer: "sailed",
          ex: "Summaries of a past story use the **past simple**: **sailed**.",
          retry: { type: "fill", sk: "writing", prompt: "Falling action: The Kraken ___ (disappear) into the depths of the ocean.", hint: "past simple", answer: "disappeared", ex: "**disappeared** (past simple)." } } },
        { k: "tip", h: "Don't copy: say it your way", wrong: "Then, as suddenly as it had come, the Kraken went back into the depths of the ocean, and only the fish that had swum around it were left.", right: "Then the Kraken suddenly went away.", body: [
          "A summary is **shorter** than the story and in **your own words**. Copying long sentences from the story is not summarising."
        ] },
        { k: "q", q: { type: "mcq", sk: "writing", topic: "summary", prompt: "A student wrote: *“The crew sat around a warm fire while Captain Sven told stories about pirates.”* Is it a good summary of the **rising action**?",
          options: ["No: it's a small detail. The main event is that the wind died and they were stranded.", "Yes: it's the most important event of the story.", "Yes: summaries should copy the story."],
          whyAll: "A summary needs the **main** events. The stories by the fire are a detail.",
          ex: "Ask yourself: *would the story change without this?* If not, it's a detail." } },
        { k: "q", q: { type: "sort", sk: "writing", topic: "summary", prompt: "Which belong in a summary of *The Kraken*, and which are small details?",
          groups: [{ name: "Main event", items: ["The wind died.", "The Kraken attacked the ship.", "The crew fought it with fire.", "They sailed home with lots of fish."] }, { name: "Small detail", items: ["It was a cold December day.", "The captain told pirate stories.", "The monster's breath smelled bad."] }],
          ex: "Main events move the plot forward. Details make the story colourful, but a summary doesn't need them." } }
      ] },

      /* ---------------------------------------------------------------- Stage 5 */
      { id: "s5", title: "Independent practice: the language of The Kraken", skill: "vocabulary", about: "Activity 4: find metaphors, similes and synonyms for big in the story, and practise summaries without hints.", steps: [
        { k: "learn", tag: "Activity 4", h: "Language review", body: [
          "Activity 4 asks you to find **two metaphors**, **three synonyms for *big*** and **two similes** in *The Kraken*. Remember Lesson 3:",
          { ul: ["**Simile:** compares with **like** or **as … as**.", "**Metaphor:** describes something as if it **is** something else. It is not literal.", "**Synonym:** a different word with a similar meaning."] },
          { note: "Below are short sentences **from the story on page 11**. Find the answers in them, then check them in your Classbook." }
        ] },
        { k: "q", q: { type: "find", sk: "vocabulary", topic: "language", text: "Suddenly, one of the sailors turned as white as a ghost.", prompt: "Find the **simile**: tap the word that the sailor is compared to.", answer: ["ghost"],
          ex: "***as white as a ghost***: a simile with **as … as**. He was very pale with fear." } },
        { k: "q", q: { type: "find", sk: "vocabulary", topic: "language", text: "Its breath smelled like rotten fish and death.", prompt: "Find the second **simile**: tap the word that starts the comparison.", answer: ["like"],
          ex: "***smelled like rotten fish and death***: a simile with **like**." } },
        { k: "q", q: { type: "mcq", sk: "vocabulary", topic: "language", prompt: "*“…the icy fingers of the wind still chilled their bones.”* What is **the icy fingers of the wind**?",
          options: ["a metaphor: the wind is described as a cold hand", "a simile, because it uses like", "a literal description: the wind had fingers"],
          why: { "a simile, because it uses like": "There is no **like** or **as** here.", "a literal description: the wind had fingers": "The wind can't really have fingers: it is **not literal**." },
          ex: "The wind is described as if it **had** cold fingers that touch you: a **metaphor**." } },
        { k: "q", q: { type: "mcq", sk: "vocabulary", topic: "language", prompt: "*“The sea was dancing.”* Why is this a **metaphor**?",
          options: ["The sea can't really dance: it describes the water moving like a dancer.", "It uses the word like.", "It is a synonym for big."],
          why: { "It uses the word like.": "There is no **like** in this sentence.", "It is a synonym for big.": "*Dancing* doesn't mean *big*." },
          ex: "It isn't literal: the sea moves **as if** it is dancing. That's a **metaphor**." } },
        { k: "q", q: { type: "sort", sk: "vocabulary", topic: "language", prompt: "Activity 4: sort these phrases from *The Kraken*.",
          groups: [{ name: "Simile", items: ["as white as a ghost", "smelled like rotten fish"] }, { name: "Metaphor", items: ["the icy fingers of the wind", "the sea was dancing"] }, { name: "Synonym for big", items: ["massive", "colossal", "huge"] }],
          ex: "Similes use **like / as … as**. Metaphors say something **is** something else. *Massive, colossal* and *huge* all mean **big**." } },
        { k: "q", q: { type: "find", sk: "vocabulary", topic: "language", text: "A colossal tentacle appeared.", prompt: "Tap the **synonym for big**.", answer: ["colossal"],
          ex: "**colossal** = extremely big.",
          retry: { type: "find", sk: "vocabulary", text: "Captain Sven saw what looked like a massive island surrounded by fish.", prompt: "Tap the **synonym for big**.", answer: ["massive"], ex: "**massive** = very big and heavy." } } },
        { k: "q", q: { type: "spot", sk: "correction", topic: "plot", sentence: "The climax is the part where the danger becomes smaller.", wrong: 1, fix: "falling action",
          ex: "When the danger becomes smaller, it's the **falling action**. The climax is the most exciting moment." } },
        { k: "q", q: { type: "mcq", sk: "writing", topic: "summary", prompt: "Which is the best summary of the **resolution**?",
          options: ["The crew caught a lot of fish and sailed home safely.", "The Kraken smashed the deck.", "The sailors felt anxious and gloomy."],
          why: { "The Kraken smashed the deck.": "That is part of the **climax**.", "The sailors felt anxious and gloomy.": "That is the **rising action**." },
          ex: "Resolution = the happy ending: fish and home." } }
      ] },

      /* ---------------------------------------------------------------- Stage 6 */
      { id: "s6", title: "Lesson readiness challenge", skill: "writing", about: "Use the plot diagram on a new story, find its similes, then write your own five-stage summary.", steps: [
        { k: "read", tag: "Challenge story", h: "The Pearl Diver", body: DIVE.body.concat(["*Written for EPZ. This story is not in your Classbook.*"]) },
        { k: "q", q: { type: "match", sk: "reading", topic: "plot", read: DIVE, prompt: "Match each stage of the plot with the paragraph.",
          pairs: [["The beginning", "Hamdan, a poor pearl diver, dreams of a perfect pearl."], ["Rising action", "He dives very deep and finds a giant shell."], ["Climax", "The shell closes on his arm."], ["Falling action", "He swims up and breathes again."], ["Resolution", "He buys a boat but never dives so deep again."]],
          ex: "The tension rises to the moment the shell closes (the climax), then falls." } },
        { k: "q", q: { type: "mcq", sk: "reading", topic: "plot", read: DIVE, prompt: "Which sentence is the **climax**?",
          options: ["The shell started to close on his arm!", "His family was poor.", "He bought a boat for his family."],
          why: { "His family was poor.": "This is part of **the beginning**.", "He bought a boat for his family.": "This is the **resolution**." },
          ex: "The most exciting and dangerous moment = the **climax**." } },
        { k: "q", q: { type: "sort", sk: "vocabulary", topic: "language", read: DIVE, prompt: "Sort the phrases from *The Pearl Diver*.",
          groups: [{ name: "Simile", items: ["as big as a table", "as white as the moon"] }, { name: "Metaphor", items: ["his lungs were on fire"] }, { name: "Synonym for big", items: ["huge"] }],
          ex: "*as … as* → simile. *His lungs were on fire* is not literal → metaphor. *Huge* = big." } },
        { k: "q", q: { type: "mcq", sk: "writing", topic: "summary", read: DIVE, prompt: "Which is the best one-sentence summary of the whole story?",
          options: ["A poor diver nearly drowned getting a giant pearl, then used it to help his family.", "The water was dark and cold.", "Sur is a town in Oman."],
          whyAll: "That is a detail. A summary of the whole story gives the main events from beginning to end.",
          ex: "Main problem + climax + ending, in your own words." } },
        { k: "write", h: "Activity 3: write a summary for each stage of The Kraken", body: [
          "Write **five short sentences**, one for each stage: the beginning, rising action, climax, falling action and resolution. Use your own words and the **past simple**. You can copy them onto the diagram in your exercise book in class."
        ], checks: [{ t: "At least 40 words", min: 40 }, { t: "You name the characters (Captain Sven, the crew, the Kraken)", re: "sven|captain|crew|kraken|sailor" }, { t: "You use the past simple (sailed, attacked, disappeared…)", re: "\\b\\w+ed\\b|\\b(went|saw|came|fought|caught|threw|took|began)\\b" }, { t: "You include the ending (home, fish…)", re: "home|fish|families" }],
          model: "Beginning: In 1752, Captain Sven and his crew sailed out to fish. Rising action: The wind died, and a strange moving island came closer. Climax: The Kraken attacked the ship, and the crew fought it with torches. Falling action: The monster roared and disappeared into the sea. Resolution: They caught lots of fish and sailed home." }
      ] }
    ],

    /* ---------------------------------------------------------------- final assessment: no hints, no second tries */
    assess: {
      topics: {
        vocab: { name: "The new words (crew, anxious, stranded, tentacle, smash, depths…)", stage: "words" },
        predict: { name: "Talking about the pictures (Activity 1)", stage: "s1" },
        story: { name: "Understanding The Kraken", stage: "s3" },
        plot: { name: "The five stages of a plot (Activity 3)", stage: "s3" },
        pictures: { name: "Ordering the pictures (Activity 2)", stage: "s3" },
        summary: { name: "Writing a good summary", stage: "s4" },
        language: { name: "Metaphors, similes and synonyms for big (Activity 4)", stage: "s5" }
      },
      qs: [
        { type: "match", sk: "vocabulary", topic: "vocab", prompt: "Match each word with its meaning.",
          pairs: [["crew", "the people who work on a ship"], ["stranded", "not able to leave a place"], ["tentacle", "a long arm of a sea animal"], ["depths", "the deepest parts"], ["scorch", "burn the outside of something"]] },
        { type: "mcq", sk: "vocabulary", topic: "vocab", prompt: "The sailors were worried and nervous. They felt ___ .", whyAll: "Worried and nervous = **anxious**.", options: ["anxious", "colossal", "rotten"], ex: "**anxious** = worried and nervous." },
        { type: "mcq", sk: "reading", topic: "predict", prompt: "What is the **setting** of *The Kraken*?", why: { "a frozen lake in winter": "That is *How the Bear Lost its Tail*.", "the Earth in 2050": "That is *Space Waste!*" }, options: ["a ship at sea in 1752", "a frozen lake in winter", "the Earth in 2050"], ex: "A ship at sea, in 1752." },
        { type: "mcq", sk: "reading", topic: "story", prompt: "Why couldn't the Horizon move?", whyAll: "The ship was a sailing ship: it needed wind.", options: ["The wind died.", "The Kraken held it.", "The sea was frozen."], ex: "The wind died, so they were stranded." },
        { type: "truefalse", sk: "reading", topic: "story", prompt: "The crew used torches to fight the Kraken.", answer: true, ex: "They scorched its tentacles with their torches." },
        { type: "mcq", sk: "reading", topic: "story", prompt: "What happened after the Kraken disappeared?", whyAll: "Read the last paragraph: there were fish all around them.", options: ["They caught more fish than ever and sailed home.", "The ship sank.", "They followed the Kraken."], ex: "Fish, wind, home: the resolution." },
        { type: "order", sk: "scramble", topic: "plot", prompt: "Put the stages of the plot diagram in order.", items: ["The beginning", "Rising action", "Climax", "Falling action", "Resolution"], ex: "Beginning → rising action → climax → falling action → resolution." },
        { type: "mcq", sk: "reading", topic: "plot", prompt: "In *The Kraken*, which event is the **falling action**?", why: { "The wind died.": "That is the **rising action**.", "They sailed home.": "That is the **resolution**." }, options: ["The Kraken roared with pain and disappeared.", "The wind died.", "They sailed home."], ex: "After the climax the danger goes away: the falling action." },
        { type: "mcq", sk: "reading", topic: "plot", prompt: "What is the **climax** of a story?", whyAll: "The climax is at the top of the plot diagram.", options: ["the most exciting moment", "the first part, where we meet the characters", "the part after the problem is solved"], ex: "The top of the mountain: the most exciting moment." },
        { type: "order", sk: "scramble", topic: "pictures", prompt: "Put the picture descriptions in story order.", items: ["the ship sets sail", "a sailor points at the sea", "tentacles wrap around the ship", "the ship sails home full of fish"], ex: "Setting sail → the warning → the attack → home." },
        { type: "mcq", sk: "writing", topic: "summary", prompt: "Which is the best summary sentence?", why: { "The year was 1752 and it was a cold December day and everyone knew the captain always came back with a boat full of fish.": "Too long, with details copied from the story.", "The captain had a hat.": "This is a detail, not a main event." }, options: ["In 1752, Captain Sven and his crew sailed out to fish.", "The year was 1752 and it was a cold December day and everyone knew the captain always came back with a boat full of fish.", "The captain had a hat."], ex: "Short, main events, own words." },
        { type: "fill", sk: "writing", topic: "summary", prompt: "Summary: The Kraken ___ (attack) the ship, but the crew fought back.", answer: "attacked", ex: "Summaries use the past simple: **attacked**." },
        { type: "find", sk: "vocabulary", topic: "language", text: "Suddenly, one of the sailors turned as white as a ghost.", prompt: "Tap the first word of the **simile**.", answer: ["as"], ex: "*as white as a ghost* is a simile." },
        { type: "mcq", sk: "vocabulary", topic: "language", prompt: "Which phrase from *The Kraken* is a **metaphor**?", why: { "as white as a ghost": "It uses **as … as**: a simile.", "smelled like rotten fish": "It uses **like**: a simile." }, options: ["the icy fingers of the wind", "as white as a ghost", "smelled like rotten fish"], ex: "No like/as, not literal → metaphor." },
        { type: "sort", sk: "vocabulary", topic: "language", prompt: "Synonym for big or not?", groups: [{ name: "Means big", items: ["massive", "colossal", "huge"] }, { name: "Doesn't mean big", items: ["rotten", "anxious"] }], ex: "Massive, colossal and huge are the three synonyms for big in Activity 4." },
        { type: "mcq", sk: "vocabulary", topic: "language", prompt: "*The sea was dancing* is a metaphor because…", whyAll: "There is no *like* or *as*, and the sea can't really dance.", options: ["the sea can't really dance: it is not literal", "it uses like", "dancing means big"], ex: "Not literal + no like/as = metaphor." }
      ]
    }
  });
})();
