/* Grade 10B Classbook, Unit 1 Stories, Lesson 6: Project (Classbook pages 12-13).
   Source: English for Me Grade 10 Semester B Classbook, pages 12-13:
     Activity 1 Discuss (Majid's comic strip A Whisper from a Wolf: 8 panels, Hamood and Said; questions 1-6),
     Activity 2 Listen and answer (Majid talks about how he made his comic; 5 sentences, a or b),
     Activity 3 Plan (a group comic strip with four elements: a setting described in one panel; a clear plot with a beginning,
       rising action, climax, falling action and resolution; the words Escape, Run! and Look out!; a simile or metaphor; questions 1-5),
     Activity 4 Do a project (plan the illustrations, text and speech bubbles for each panel, then create the comic).
   The comic is described in our own words; only its two similes (Activity 1, and an element of Activity 3) are quoted.
   IMPORTANT: Majid's talk (Activity 2) is only on the class audio. This lesson does not give answers that depend on it
   (for example question 1). It teaches the facts about comics that the sentences are about: panels, speech bubbles, fewer words,
   and the panels of A Whisper from a Wolf can be counted on page 12 (eight story panels).
   Question shapes (book10/book.js): the first option of a multiple choice is the right one (the player shuffles).
   ex = the rule shown after the answer, why = what is wrong with a chosen option, retry = another question on the same idea, shown after a mistake. */
(function () {
  var PANELS = [["Panel", "What happens", "Speech bubbles"],
    ["1", "Two friends, **Hamood and Said**, are walking through a dark, gloomy forest.", "One friend says they shouldn't walk in the forest at night. The other asks if he is scared."],
    ["2", "Suddenly they hear a **rustling** noise…", "“What was that noise?”"],
    ["3", "A huge black wolf appears, with teeth “**as sharp as knives**”.", "(no bubble)"],
    ["4", "The friends look for a way to **escape**.", "“Run!” “Look out!”"],
    ["5", "**Hamood climbs a tree** and leaves Said on the ground.", "“Let's climb this tree!” “I don't know how to climb!”"],
    ["6", "Said remembers that wolves don't like dead things. He lies down and **holds his breath**.", "(no bubble)"],
    ["7", "Said stays “**as still as stone**” while the wolf **sniffs** his head. Then the wolf walks away.", "(no bubble)"],
    ["8", "Hamood asks Said what the wolf **whispered** to him.", "Said: the wolf told him to keep away from friends like Hamood!"]];
  var COMIC = { title: "A Whisper from a Wolf (described for EPZ from Classbook page 12)", body: [
    "1. Hamood and Said are walking through a dark, gloomy forest at night. 2. Suddenly they hear a rustling noise. 3. A huge black wolf appears, with teeth as sharp as knives. 4. The friends look for a way to escape. 5. Hamood climbs a tree and leaves Said on the ground: Said can't climb. 6. Said remembers that wolves don't like dead things, so he lies down and holds his breath. 7. He stays as still as stone while the wolf sniffs his head. Then the wolf walks away. 8. Hamood asks what the wolf whispered to Said. Said answers that the wolf told him to keep away from friends like Hamood!",
    "*Described in different words for EPZ. Read the real comic in your Classbook, page 12.*"] };

  // written for EPZ: a short story to turn into comic panels in the readiness challenge
  var CAMP = { title: "Challenge plan: The Desert Camp (not from the Classbook)", body: [
    "Group plan for a 6-panel comic. **Kind of story:** adventure.",
    "**Panel 1:** Three friends set up a tent in the desert. *(Description: The desert was as quiet as a sleeping cat.)*",
    "**Panel 2:** At night they hear a strange sound. *(Bubble: “What's that?”)*",
    "**Panel 3:** A sandstorm is coming! *(Bubble: “Look out!”)*",
    "**Panel 4:** They run to their car. *(Bubble: “Run!”)*",
    "**Panel 5:** The storm passes and the sky is clear again.",
    "**Panel 6:** In the morning they find their tent far away and laugh. *(Bubble: “What an escape!”)*"
  ] };

  EPZ_B10.add({
    id: "u1-6",
    title: "Project",
    skill: "writing",
    intro: "The last lesson of Unit 1! Read a student's comic strip, **A Whisper from a Wolf**, learn how comic strips work, and plan your **own comic strip** with your group. This gets you ready for Activities 1 to 4 on pages 12 and 13.",
    goals: [
      "**Activity 1:** say who the characters are, where the story happens, what the climax and the message are, and whether the wolf really whispered.",
      "**Activity 2:** know the parts of a comic strip (**panels, illustrations, descriptions, speech bubbles**) so you can follow Majid's talk.",
      "**Activity 3:** plan a comic strip with the **four elements**: a setting, a clear plot, the words *Escape, Run!, Look out!* and a simile or metaphor.",
      "**Activity 4:** plan the pictures, text and speech bubbles for each panel.",
      "Use everything from Unit 1: plot stages, past tenses, direct speech, similes and metaphors."
    ],
    ready: "In class you can now discuss the comic in Activity 1, follow Majid's talk in Activity 2 and start planning your group's comic strip. Bring your plan (kind of story, characters, main events, number of panels)!",

    words: {
      comic: { w: "comic strip", ipa: "ˈkɒmɪk strɪp", pos: "noun", def: "a story told in a series of drawings with a few words", ar: "قِصّة مُصوَّرة (شريط مصوَّر)", ex: "Majid created a *comic strip* about two friends and a wolf.", pic: "🗯️", src: "text" },
      panel: { w: "panel", ipa: "ˈpænl", pos: "noun (plural: panels)", def: "one box of a comic strip, with one picture", ar: "إطار (مربّع في القصة المصوّرة)", ex: "The wolf appears in the third *panel*.", pic: "🔲", src: "text", note: "In your Classbook: Activity 2, sentence 2." },
      illustration: { w: "illustration", ipa: "ˌɪləˈstreɪʃn", pos: "noun", def: "a picture in a book or comic", ar: "رَسْم توضيحي", ex: "Each panel has one *illustration*.", pic: "🖍️", src: "text", note: "In your Classbook: Activity 2, sentence 4, and Activity 3." },
      bubble: { w: "speech bubble", ipa: "spiːtʃ ˈbʌbl", pos: "noun", def: "a round shape in a comic that shows the words a character says", ar: "فُقّاعة الكلام", ex: "Said's answer is in a *speech bubble*.", pic: "💬", src: "text", note: "In your Classbook: Activity 2, sentence 4, and Activity 4." },
      element: { w: "element", ipa: "ˈelɪmənt", pos: "noun (plural: elements)", def: "one important part of something", ar: "عُنصُر", ex: "Your comic strip must include four *elements*.", pic: "🧩", src: "text", note: "In your Classbook: Activity 3." },
      message: { w: "message", ipa: "ˈmesɪdʒ", pos: "noun", def: "the main idea or lesson that a story wants to give", ar: "الرِّسالة / المَغزى", ex: "The *message* of the story is that a true friend helps you.", pic: "💡", src: "text", note: "In your Classbook: Activity 1, question 4." },
      rustling: { w: "rustling", ipa: "ˈrʌslɪŋ", pos: "adjective / noun (verb: rustle)", def: "the soft sound of leaves or paper moving", ar: "حَفيف", ex: "They heard a *rustling* noise in the bushes.", pic: "🍃", src: "text" },
      escape: { w: "escape", ipa: "ɪˈskeɪp", pos: "verb / noun", def: "to get away from a dangerous place or person", ar: "يَهرُب / هُروب", ex: "The friends looked for a way to *escape*.", pic: "🏃", src: "text", note: "One of the words your comic must include (Activity 3)." },
      sniff: { w: "sniff", ipa: "snɪf", pos: "verb", def: "to breathe in through the nose to smell something", ar: "يَشُمّ", ex: "The wolf *sniffed* Said's head.", pic: "👃", src: "text" },
      still: { w: "still", ipa: "stɪl", pos: "adjective", def: "not moving at all", ar: "ساكِن / بلا حَراك", ex: "Said stayed as *still* as stone.", pic: "🗿", src: "text" },
      breath: { w: "hold your breath", ipa: "həʊld jɔː breθ", pos: "phrase", def: "to stop breathing for a short time", ar: "يَحبِس أنفاسه", ex: "He lay down and *held his breath*.", pic: "😶", src: "text" }
    },

    stages: [
      /* ---------------------------------------------------------------- Stage 1 */
      { id: "s1", title: "Lesson introduction", skill: "reading", about: "What a comic strip is, and the characters and setting of A Whisper from a Wolf (Activity 1, questions 1-2).", steps: [
        { k: "learn", tag: "Unit 1: Stories", h: "Your Unit 1 project: a comic strip", body: [
          "This is the **Project** lesson (pages 12 and 13). A student called **Majid** made a comic strip called *A Whisper from a Wolf*. You will read it, listen to Majid talk about how he made it, and then **make your own comic strip** in a group.",
          { cards: [["🔲", "Panels", "boxes, one picture each"], ["🖍️", "Illustrations", "the pictures"], ["💬", "Speech bubbles", "what characters say"]] },
          { note: "You already know a comic strip: *Space Waste!* on page 5 (Lesson 2) is one too." }
        ] },
        { k: "words", ids: ["comic", "panel"] },
        { k: "q", q: { type: "mcq", sk: "reading", topic: "comic", prompt: "Activity 1, question 1: Who are the characters in *A Whisper from a Wolf*?",
          options: ["two friends, Hamood and Said, and a wolf", "Imran, Laith and a lion", "Fox and Bear"],
          why: { "Imran, Laith and a lion": "Those are from *The Farmer without a Brain* (page 6).", "Fox and Bear": "Those are from *How the Bear Lost its Tail* (page 4)." },
          ex: "The characters are **Hamood**, **Said** and a **wolf**." } },
        { k: "q", q: { type: "mcq", sk: "reading", topic: "comic", prompt: "Activity 1, question 2: What is the setting?",
          options: ["a dark, gloomy forest at night", "a ship at sea", "a busy city in 2050"],
          why: { "a ship at sea": "That is the setting of *The Kraken*.", "a busy city in 2050": "*Space Waste!* is set in 2050, not this comic." },
          ex: "Panel 1: the friends walk through a **dark and gloomy forest**, and they say it's **night**." } },
        { k: "q", q: { type: "truefalse", sk: "reading", topic: "comic", prompt: "*Space Waste!* (page 5) is also a comic strip.", answer: true,
          ex: "Yes: it tells its story in 8 panels with pictures and speech bubbles, just like Majid's comic." } }
      ] },

      /* ---------------------------------------------------------------- Stage 2 */
      { id: "s2", title: "Vocabulary: comics and the wolf story", skill: "vocabulary", about: "Words for making comics (illustration, speech bubble, element, message) and words from the story (rustling, escape, sniff, still…).", steps: [
        { k: "words", ids: ["illustration", "bubble", "element", "message"] },
        { k: "q", q: { type: "match", sk: "vocabulary", topic: "vocab", prompt: "Match each word with its meaning.",
          pairs: [["panel", "one box of a comic"], ["illustration", "a picture"], ["speech bubble", "shows what a character says"], ["element", "one important part"], ["message", "the main idea of a story"]] } },
        { k: "q", q: { type: "mcq", sk: "vocabulary", topic: "vocab", prompt: "In a comic, the words a character says go in a ___ .",
          options: ["speech bubble", "panel title", "illustration"],
          why: { "panel title": "The words at the top of a panel describe the events. Spoken words go in bubbles.", illustration: "The illustration is the picture." },
          ex: "Spoken words → **speech bubble**." } },
        { k: "words", ids: ["rustling", "escape", "sniff", "still", "breath"] },
        { k: "q", q: { type: "mcq", sk: "vocabulary", topic: "vocab", img: "🍃", prompt: "The leaves moved softly in the wind and made a ___ sound.",
          options: ["rustling", "still", "sniffing"],
          why: { still: "**Still** means *not moving*.", sniffing: "**Sniff** is what a nose does." },
          ex: "The soft sound of leaves = **rustling**." } },
        { k: "q", q: { type: "fill", sk: "vocabulary", topic: "vocab", prompt: "The dog put its nose on my bag and ___ it. (past simple)", hint: "s n _ _ _ _ d", answer: "sniffed",
          ex: "**sniff** = smell with the nose: **sniffed**.",
          retry: { type: "fill", sk: "vocabulary", prompt: "The wolf ___ Said's head and then walked away. (past simple)", hint: "s n _ _ _ _ d", answer: "sniffed", ex: "**sniffed**." } } },
        { k: "q", q: { type: "mcq", sk: "vocabulary", topic: "vocab", prompt: "Said didn't move at all. He stayed ___ .",
          options: ["still", "rustling", "escaped"], whyAll: "*Not moving at all* = **still**.",
          ex: "**still** = not moving. (*as still as stone* is a simile.)" } },
        { k: "tip", h: "lie down → lay down", wrong: "Yesterday he laid down on the floor.", right: "Yesterday he lay down on the floor.", body: [
          "**lie** (down) – **lay** – **lain**: to put your body flat, as Said did. **lay** – **laid** – **laid**: to put **something** down (*She laid the book on the table*).",
          "The comic says *He laid down*: many people say this, but in standard English it is ***He lay down***."
        ] },
        { k: "q", q: { type: "match", sk: "vocabulary", topic: "vocab", prompt: "Match each picture with a word.",
          pairs: [["💬", "speech bubble"], ["🔲", "panel"], ["👃", "sniff"], ["🏃", "escape"], ["🗿", "still"]] } }
      ] },

      /* ---------------------------------------------------------------- Stage 3 */
      { id: "s3", title: "Reading A Whisper from a Wolf", skill: "reading", about: "Follow the comic panel by panel and answer Activity 1, questions 3-6.", steps: [
        { k: "learn", tag: "Activity 1", h: "A Whisper from a Wolf, panel by panel", body: [
          "Here is what happens in each of the **eight** story panels (the first box on page 12 is the title):",
          { table: PANELS },
          { note: "Described in different words for EPZ. Read the real comic in your Classbook, page 12." }
        ] },
        { k: "q", q: { type: "order", sk: "scramble", topic: "story", read: COMIC, prompt: "Put the events in order.",
          items: ["The friends hear a rustling noise.", "A huge black wolf appears.", "Hamood climbs a tree.", "Said lies down and holds his breath.", "The wolf walks away.", "Said tells Hamood what the wolf “said”."],
          ex: "Noise → wolf → Hamood escapes alone → Said's clever idea → the wolf leaves → the ending." } },
        { k: "q", q: { type: "mcq", sk: "reading", topic: "story", read: COMIC, prompt: "Activity 1, question 3: What happens during the **climax**?",
          options: ["The wolf sniffs Said's head while he lies as still as stone.", "The friends walk through the forest.", "Hamood asks what the wolf whispered."],
          why: { "The friends walk through the forest.": "That is **the beginning**.", "Hamood asks what the wolf whispered.": "That is the **resolution**: the end of the story." },
          ex: "The most dangerous moment is when the wolf is right next to Said (panels 6–7). In class, explain your choice: some people also include the moment the wolf appears." } },
        { k: "q", q: { type: "mcq", sk: "reading", topic: "story", read: COMIC, prompt: "Why did Said lie down and hold his breath?",
          options: ["He remembered that wolves don't like dead things.", "He was tired and wanted to sleep.", "Hamood told him to do it."],
          whyAll: "Read panel 6 again.",
          ex: "Panel 6: wolves **don't like dead things**, so Said pretended to be dead." } },
        { k: "q", q: { type: "mcq", sk: "reading", topic: "message", read: COMIC, prompt: "Activity 1, question 5: Did the wolf **really** whisper to Said?",
          options: ["No: wolves can't talk. Said says it to show that Hamood was a bad friend.", "Yes: the wolf told him a secret.", "Yes: the wolf asked for food."],
          whyAll: "Think: can a wolf speak? Why does Said give this answer to Hamood?",
          ex: "The wolf only **sniffed** him. Said's answer is a clever way to tell Hamood: *a friend who leaves you in danger is not a real friend.*" } },
        { k: "q", q: { type: "mcq", sk: "reading", topic: "message", read: COMIC, prompt: "Activity 1, question 4: What is the **message** of the story?",
          options: ["A true friend doesn't leave you when you are in danger.", "Wolves are dangerous animals.", "Never walk in a forest."],
          why: { "Wolves are dangerous animals.": "That's a fact from the story, not its main lesson.", "Never walk in a forest.": "That is a detail. The ending is about **friendship**." },
          ex: "Hamood left Said alone. The message is about **true friendship**.",
          retry: { type: "mcq", sk: "reading", prompt: "Which saying fits the message of *A Whisper from a Wolf* best?", whyAll: "The story is about a friend who ran away in danger.", options: ["A friend in need is a friend indeed.", "The early bird catches the worm.", "Practice makes perfect."], ex: "A real friend helps you when you need help." } } },
        { k: "q", q: { type: "sort", sk: "vocabulary", topic: "language", prompt: "Find the language from Lessons 3 and 5 in the comic. Sort the phrases.",
          groups: [{ name: "Simile", items: ["teeth as sharp as knives", "as still as stone"] }, { name: "Not a simile", items: ["a huge, black wolf", "a dark and gloomy forest", "a rustling noise"] }],
          ex: "**as … as** makes a simile. *Huge, black* and *dark, gloomy* are strong adjectives, but not comparisons." } },
        { k: "learn", tag: "Activity 1", h: "Question 6: Do you like the comic?", body: [
          "In class you give your opinion. Use a reason:",
          { ex: ["I like this comic strip **because** the ending is clever and funny.", "I don't really like it **because** Hamood is a bad friend and…", "My favourite panel is… **because**…"] }
        ] },
        { k: "q", q: { type: "build", sk: "building", topic: "message", prompt: "Build an opinion sentence.", answer: "I like this comic strip because the ending is clever.",
          ex: "Opinion + **because** + reason." } }
      ] },

      /* ---------------------------------------------------------------- Stage 4 */
      { id: "s4", title: "Guided practice: how comic strips work", skill: "writing", about: "The parts of a comic (Activity 2) and how to turn a story into panels, descriptions and speech bubbles.", steps: [
        { k: "learn", tag: "Activity 2", h: "The parts of a comic strip", body: [
          "In Activity 2 you listen to Majid talking about how he made his comic. These facts about comics will help you follow him:",
          { table: [["Part", "What it is", "In A Whisper from a Wolf"], ["panel", "a section with **one** illustration", "8 story panels"], ["illustration", "the picture in a panel", "the forest, the wolf, the tree…"], ["description", "a short text about the events", "*The friends looked for a way to escape.*"], ["speech bubble", "the exact words a character says", "*Run!* *Look out!*"]] },
          { note: "Comic strips use **fewer words** than other types of stories: the pictures tell a lot of the story. Majid's talk is on your class audio, so you will hear the rest of his ideas in class." }
        ] },
        { k: "q", q: { type: "mcq", sk: "reading", topic: "parts", prompt: "Comic strips are made up of sections that contain **one** illustration. What are they called?",
          options: ["panels", "events", "chapters"],
          why: { events: "Events are the things that **happen** in a story, not the boxes of a comic.", chapters: "Chapters are parts of a long book." },
          ex: "One box with one picture = a **panel**." } },
        { k: "q", q: { type: "mcq", sk: "reading", topic: "parts", prompt: "Count the story panels on page 12 (don't count the title box). How many panels does *A Whisper from a Wolf* have?",
          options: ["eight", "one", "four"], whyAll: "Look at the table in Stage 3: panels 1 to 8.",
          ex: "**Eight** story panels: from the forest walk to Said's clever answer." } },
        { k: "q", q: { type: "mcq", sk: "grammar", topic: "parts", prompt: "In a comic, how do we show the exact words a character says?",
          options: ["in a speech bubble (direct speech)", "in reported speech in the description", "we don't show them"],
          why: { "in reported speech in the description": "Comics show the **exact words** in bubbles. Reported speech (Lesson 2) is for retelling, not for bubbles.", "we don't show them": "Speech bubbles are one of the main parts of a comic." },
          ex: "Panels contain illustrations, descriptions of events and **speech bubbles** with the exact words." } },
        { k: "q", q: { type: "truefalse", sk: "reading", topic: "parts", prompt: "Comic strips usually have more words than other types of stories.", answer: false,
          ex: "Comics have **fewer** words: the pictures show a lot of the story." } },
        { k: "learn", h: "From story to panel", body: [
          "When you make a comic, you divide your story into panels. In each panel, decide:",
          { ul: ["**Illustration:** what will the picture show?", "**Description:** one short sentence about the event, in the **past simple** (*A huge wolf appeared.*)", "**Speech bubble:** what does a character say? Use the **exact words** and keep them short (*Run!*)."] },
          { ex: ["Story sentence: *Hamood shouted to his friend that they should climb the tree.*", "Panel description: *Hamood climbed a tree.*", "Speech bubble: *“Let's climb this tree!”*"] }
        ] },
        { k: "q", q: { type: "sort", sk: "writing", topic: "parts", prompt: "Description or speech bubble? Sort the texts.",
          groups: [{ name: "Description", items: ["A huge, black wolf appeared.", "The friends looked for a way to escape.", "Then the wolf walked away."] }, { name: "Speech bubble", items: ["Run!", "What was that noise?", "Look out!"] }],
          ex: "Descriptions tell the **events** (past simple, third person). Bubbles are the **exact words** of a character." } },
        { k: "q", q: { type: "mcq", sk: "writing", topic: "parts", prompt: "A story says: *Said told Hamood that he didn't know how to climb.* What should the speech bubble say?",
          options: ["“I don't know how to climb!”", "Said told Hamood that he didn't know how to climb.", "“He didn't know how to climb.”"],
          why: { "Said told Hamood that he didn't know how to climb.": "This is reported speech. A bubble shows the **exact words**.", "“He didn't know how to climb.”": "Said is talking about himself, so he says **I**, in the present: *I don't know…*" },
          ex: "Reported → direct: *he didn't know* → ***I don't know***. (Lesson 2, backwards!)" } },
        { k: "q", q: { type: "fill", sk: "writing", topic: "parts", prompt: "Write the description for this panel in the past simple: The wolf ___ (sniff) Said's head.", answer: "sniffed",
          ex: "Descriptions in comics usually use the **past simple**: **sniffed**.",
          retry: { type: "fill", sk: "writing", prompt: "Write the description in the past simple: Hamood ___ (climb) a tree.", answer: "climbed", ex: "**climbed**." } } }
      ] },

      /* ---------------------------------------------------------------- Stage 5 */
      { id: "s5", title: "Independent practice: planning a comic", skill: "writing", about: "Activity 3: the four elements your group's comic must have, checked on example plans.", steps: [
        { k: "learn", tag: "Activity 3", h: "The four elements", body: [
          "Your group's comic strip can be about **any topic**, but it must include **four elements**:",
          { table: [["Element", "What it means"], ["A **setting**", "describe the setting in **one panel**"], ["A **clear plot**", "with a beginning, rising action, climax, falling action and resolution (Lesson 5)"], ["**These words/phrases**", "*Escape*, *Run!*, *Look out!*"], ["A **simile or metaphor**", "to describe a character, the setting or a feeling (Lesson 3)"]] },
          "Then answer the planning questions: **1** What kind of story? **2** Who are the characters? **3** What are the main events? **4** How will you make the illustrations? **5** How many panels?"
        ] },
        { k: "q", q: { type: "match", sk: "writing", topic: "plan", prompt: "Match each element with an example.",
          pairs: [["a setting in one panel", "An empty beach at sunset, with a storm coming."], ["a clear plot", "beginning → rising action → climax → falling action → resolution"], ["the words from the list", "“Look out!” “Run!”"], ["a simile or metaphor", "The waves were as tall as houses."]] } },
        { k: "q", q: { type: "mcq", sk: "writing", topic: "plan", prompt: "Which sentence could describe a **setting** with a simile?",
          options: ["The old house was as silent as a grave.", "Run! The dog is coming!", "Then they went home."],
          why: { "Run! The dog is coming!": "This is a speech bubble, not a setting description.", "Then they went home.": "This is an event, without a simile." },
          ex: "A place (the house) + **as … as** = a setting described with a simile." } },
        { k: "q", q: { type: "mcq", sk: "writing", topic: "plan", prompt: "A group's plan has a setting, a clear plot and a metaphor. What is **missing**?",
          options: ["the words Escape, Run! and Look out!", "a resolution", "characters' names"],
          why: { "a resolution": "A clear plot already includes the resolution.", "characters' names": "Names are nice, but they are not one of the four elements." },
          ex: "The four elements: setting, clear plot, **the words Escape / Run! / Look out!**, a simile or metaphor." } },
        { k: "q", q: { type: "spot", sk: "correction", topic: "plan", sentence: "Our comic must include a simile or a metaphor to describe the price.", wrong: 12, fix: "setting",
          ex: "The simile or metaphor describes a **character, the setting or a feeling**." } },
        { k: "q", q: { type: "order", sk: "scramble", topic: "plan", prompt: "Put the plan for a comic about a lost camel in plot order.",
          items: ["Beginning: A boy looks after his family's camel in the desert.", "Rising action: A storm comes and the camel runs away.", "Climax: The boy finds the camel near a dangerous cliff.", "Falling action: He calls softly and the camel walks to him.", "Resolution: They walk home together as the sun rises."],
          ex: "A clear plot (element 2): beginning → rising action → climax → falling action → resolution." } },
        { k: "q", q: { type: "mcq", sk: "writing", topic: "plan", prompt: "Activity 4 says: before you create your comic, plan the ___ for each panel.",
          options: ["illustrations, text and speech bubbles", "prices and colours", "music and songs"],
          whyAll: "A comic panel has pictures and words.",
          ex: "Plan the **illustrations**, the **text** and the **speech bubbles** for every panel, then create the comic." } }
      ] },

      /* ---------------------------------------------------------------- Stage 6 */
      { id: "s6", title: "Lesson readiness challenge", skill: "writing", about: "Check a group plan against the four elements, then write the plan for your own comic strip.", steps: [
        { k: "read", tag: "Example plan", h: "The Desert Camp", body: CAMP.body.concat(["*Written for EPZ. This plan is not in your Classbook.*"]) },
        { k: "q", q: { type: "mcq", sk: "writing", topic: "plan", read: CAMP, prompt: "Which panel describes the **setting**?",
          options: ["Panel 1", "Panel 4", "Panel 6"], whyAll: "Look for the panel that describes the place.",
          ex: "Panel 1: three friends in the **desert**, *as quiet as a sleeping cat*." } },
        { k: "q", q: { type: "find", sk: "vocabulary", topic: "plan", text: "The desert was as quiet as a sleeping cat.", prompt: "Tap the word the desert is compared to (the simile).", answer: ["cat"],
          ex: "***as quiet as a sleeping cat***: a simile describing the setting." } },
        { k: "q", q: { type: "mcq", sk: "writing", topic: "plan", read: CAMP, prompt: "Which panel is the **climax**?",
          options: ["Panel 3: a sandstorm is coming", "Panel 1: they set up a tent", "Panel 6: they find the tent and laugh"],
          why: { "Panel 1: they set up a tent": "That is the **beginning**.", "Panel 6: they find the tent and laugh": "That is the **resolution**." },
          ex: "The most dangerous, exciting moment is the sandstorm: the **climax** (and the run in panel 4)." } },
        { k: "q", q: { type: "mcq", sk: "writing", topic: "plan", read: CAMP, prompt: "Does the plan include all three words/phrases from Activity 3 (*Escape*, *Run!*, *Look out!*)?",
          options: ["Yes: Look out! (panel 3), Run! (panel 4) and escape (panel 6)", "No: it has no speech bubbles", "No: it only has Run!"],
          whyAll: "Look at the bubbles in panels 3, 4 and 6.",
          ex: "All three are there: **Look out!**, **Run!** and **What an escape!**" } },
        { k: "write", h: "Activity 3: plan your comic strip", body: [
          "Answer the five planning questions in 4–6 sentences: **1** What kind of story is it? **2** Who are the characters? **3** What are the main events (beginning, climax, ending)? **4** How will you make the illustrations? **5** How many panels? Add **one simile or metaphor** you will use."
        ], checks: [{ t: "At least 45 words", min: 45 }, { t: "You say how many panels", re: "panel" }, { t: "You name the kind of story (adventure, comedy, mystery, fable…)", re: "adventure|comed|myster|fable|legend|funny|scary|science fiction|fantasy|story about" }, { t: "You include a simile or metaphor (like / as … as)", re: "\\blike\\b|\\bas \\w+ as\\b|\\bis a\\b|\\bwas a\\b" }],
          model: "Our comic strip is an adventure story. The characters are two sisters, Muna and Salma, and a lost baby turtle. At the beginning they find the turtle on the beach, and the climax is when a big wave nearly takes them. In the end they help the turtle reach the sea. We will draw the illustrations by hand and colour them. It will have eight panels. Our simile: the waves were as tall as houses." }
      ] }
    ],

    /* ---------------------------------------------------------------- final assessment: no hints, no second tries */
    assess: {
      topics: {
        vocab: { name: "The new words (panel, illustration, speech bubble, element, sniff, still…)", stage: "words" },
        comic: { name: "The characters and setting of the comic (Activity 1)", stage: "s1" },
        story: { name: "Following the story and its climax", stage: "s3" },
        message: { name: "The message of the story (Activity 1)", stage: "s3" },
        language: { name: "Similes in the comic", stage: "s3" },
        parts: { name: "The parts of a comic strip (Activity 2)", stage: "s4" },
        plan: { name: "Planning a comic with the four elements (Activity 3)", stage: "s5" }
      },
      qs: [
        { type: "match", sk: "vocabulary", topic: "vocab", prompt: "Match each word with its meaning.",
          pairs: [["panel", "one box of a comic"], ["speech bubble", "the words a character says"], ["illustration", "a picture"], ["element", "one important part"], ["escape", "get away from danger"]] },
        { type: "mcq", sk: "vocabulary", topic: "vocab", prompt: "The wolf put its nose close to Said and ___ his head.", why: { rustled: "**Rustle** is the sound of leaves or paper.", escaped: "**Escape** means *get away*. The wolf stayed close." }, options: ["sniffed", "rustled", "escaped"], ex: "**sniff** = smell with the nose." },
        { type: "mcq", sk: "reading", topic: "comic", prompt: "What is the setting of *A Whisper from a Wolf*?", why: { "a ship at sea": "That's *The Kraken*.", "a frozen lake": "That's *How the Bear Lost its Tail*." }, options: ["a dark forest at night", "a ship at sea", "a frozen lake"], ex: "A dark, gloomy forest at night." },
        { type: "mcq", sk: "reading", topic: "comic", prompt: "Who climbed the tree?", whyAll: "Read panel 5 again: one friend climbed and one couldn't.", options: ["Hamood", "Said", "the wolf"], ex: "Hamood climbed the tree and left Said on the ground." },
        { type: "order", sk: "scramble", topic: "story", prompt: "Put the events in order.", items: ["The friends hear a noise.", "A wolf appears.", "Hamood climbs a tree.", "Said lies still and the wolf sniffs him.", "The wolf walks away."], ex: "Noise → wolf → tree → lying still → the wolf leaves." },
        { type: "mcq", sk: "reading", topic: "story", prompt: "Why did Said hold his breath?", whyAll: "Panel 6: what did Said remember about wolves?", options: ["to look dead, because wolves don't like dead things", "because he was swimming", "because the wolf told him to"], ex: "He pretended to be dead." },
        { type: "truefalse", sk: "reading", topic: "message", prompt: "The wolf really whispered to Said.", answer: false, ex: "Wolves can't talk: Said's answer is a clever message to Hamood." },
        { type: "mcq", sk: "reading", topic: "message", prompt: "What is the message of the story?", whyAll: "The ending is about Hamood leaving his friend.", options: ["A true friend doesn't leave you in danger.", "Wolves like trees.", "Always walk fast."], ex: "The message is about true friendship." },
        { type: "sort", sk: "vocabulary", topic: "language", prompt: "Simile or not?", groups: [{ name: "Simile", items: ["teeth as sharp as knives", "as still as stone"] }, { name: "Not a simile", items: ["a rustling noise", "a huge, black wolf"] }], ex: "as … as → simile." },
        { type: "mcq", sk: "reading", topic: "parts", prompt: "Comic strips are made up of ___ , sections that contain one illustration.", why: { events: "Events are what happens, not the boxes of a comic." }, options: ["panels", "events"], ex: "panels" },
        { type: "mcq", sk: "reading", topic: "parts", prompt: "Panels contain illustrations, descriptions of events and ___ .", why: { "reported speech": "Comics show the exact words of characters in bubbles." }, options: ["speech bubbles", "reported speech"], ex: "speech bubbles" },
        { type: "mcq", sk: "reading", topic: "parts", prompt: "Compared with other types of stories, comic strips have ___ words.", why: { more: "The pictures tell a lot of the story, so comics need fewer words." }, options: ["fewer", "more"], ex: "fewer words" },
        { type: "mcq", sk: "writing", topic: "parts", prompt: "Which text belongs in a **speech bubble**?", whyAll: "A bubble has the exact, short words a character says.", options: ["“Look out!”", "The friends looked for a way to escape.", "Hamood climbed a tree and left his friend."], ex: "Exact words → bubble." },
        { type: "mcq", sk: "writing", topic: "plan", prompt: "Which is **not** one of the four elements in Activity 3?", whyAll: "The four elements are a setting, a clear plot, the words Escape/Run!/Look out! and a simile or metaphor.", options: ["a song", "a setting in one panel", "a simile or metaphor"], ex: "A song is not an element of the comic." },
        { type: "spot", sk: "correction", topic: "plan", sentence: "A clear plot has a beginning, a climax and a middle.", wrong: 10, fix: "resolution", ex: "A clear plot: beginning, rising action, climax, falling action and **resolution**." },
        { type: "fill", sk: "writing", topic: "plan", prompt: "Complete the simile for your comic: The waves were ___ tall as houses.", answer: "as", ex: "**as** tall **as** houses." }
      ]
    }
  });
})();
