/* Grade 10B Classbook, Unit 1 Stories, Lesson 4: Listening and Speaking (Classbook pages 8-9).
   Source: English for Me Grade 10 Semester B Classbook, pages 8-9:
     Activity 1 Discuss and sort (10 phrases for beginning and ending stories),
     Activity 2 Listen and order (A Little Knowledge is Dangerous, a Kikuyu story from Kenya; notes a-g),
     Activity 3 Listen and tick (7 storytelling techniques) and the Learning Strategy (how you tell a story is as important as the story),
     Activity 4 Discuss (the most important, the easiest, the most challenging technique, and the one you are good at),
     Activity 5 Practise (four lines from The Farmer without a Brain, said in different ways),
     Activity 6 Perform (tell a story from this unit using the techniques).
   IMPORTANT: the listening story is only on the class audio. The Classbook has no transcript, so this lesson does NOT
   give its plot, the order of notes a-g or the techniques the storyteller used. Those answers come from listening in class.
   Instead, the listening skills are practised with a story written for EPZ and read aloud by the app.
   Question shapes (book10/book.js): the first option of a multiple choice is the right one (the player shuffles).
   ex = the rule shown after the answer, why = what is wrong with a chosen option, retry = another question on the same idea, shown after a mistake. */
(function () {
  // written for EPZ: a short story told aloud by the app, for note-taking and ordering practice
  var GOAT = "Many years ago, two men came to a wise judge with one goat. Each man shouted, “This goat is mine!” The judge thought for a moment. Then he asked, “What did your goat eat this morning?” The first man said, “Dates.” The second man said, “Grass.” The judge opened the goat's mouth and looked inside. There was green grass on its teeth. So the judge gave the goat to the second man, and the first man ran away. And he never tried to trick anyone again.";
  var GOAT_R = { title: "Listening story: The Wise Judge (not from the Classbook)", body: [GOAT] };
  var NIGHT = "Once, in a land far, far away, a little girl lived at the edge of a dark forest. One night she heard a strange noise outside. Scratch. Scratch. Scratch. She opened the door very slowly… and there was a tiny, hungry kitten! She gave it some milk, and from that night on, they were best friends.";
  var NIGHT_R = { title: "Performance story: The Noise at the Door (not from the Classbook)", body: [NIGHT] };

  var PHRASES_B = ["Once upon a time, …", "Many years ago, …", "When we were young, …", "Before you were born …", "Once, in a land far, far away …", "This tale is about a man/woman who …"];
  var PHRASES_E = ["And they lived happily ever after.", "They walked off into the setting sun.", "And they never did that again.", "That's the reason why …"];

  EPZ_B10.add({
    id: "u1-4",
    title: "Listening and Speaking",
    skill: "listening",
    intro: "Stories are not only for reading: they are for **telling**. Learn the phrases that **begin and end** stories, how to follow a story you **listen** to, and the **storytelling techniques** that make listeners pay attention. This gets you ready for Activities 1 to 6 on pages 8 and 9.",
    goals: [
      "**Activity 1:** sort phrases into ones that **begin** a story and ones that **end** a story.",
      "**Activity 2:** follow a story you hear and put **notes** in the right order.",
      "**Activity 3:** know the seven **storytelling techniques** so you can notice them when you listen.",
      "**Activity 4:** give your opinion about the techniques: the most important, the easiest, the hardest.",
      "**Activities 5 and 6:** say lines with feeling (quietly, angrily, with fear…) and plan how to **perform** a story from this unit."
    ],
    ready: "In class you can now sort the phrases in Activity 1, follow the Kikuyu story with notes a-g, tick the techniques you hear and discuss them. Practise the Farmer lines aloud at home before Activity 5!",

    words: {
      tale: { w: "tale", ipa: "teɪl", pos: "noun", def: "a story, often an old or an imagined one", ar: "حِكاية", ex: "*This tale is about a man who* lost his way in the desert.", pic: "📜", src: "text", note: "In your Classbook: Activity 1 (*This tale is about…*)." },
      technique: { w: "technique", ipa: "tekˈniːk", pos: "noun", def: "a special way of doing something that needs skill", ar: "تِقنيّة / أسلوب", ex: "Pausing before the exciting part is a good storytelling *technique*.", pic: "🛠️", src: "text" },
      audience: { w: "audience", ipa: "ˈɔːdiəns", pos: "noun", def: "the people who watch or listen to a performance", ar: "الجُمهور", ex: "The *audience* laughed at the funny part.", pic: "👥", src: "text" },
      perform: { w: "perform", ipa: "pəˈfɔːm", pos: "verb", def: "to act, sing or tell a story for an audience", ar: "يُؤدّي (أمام جمهور)", ex: "You will *perform* your story for your group.", pic: "🎭", src: "text" },
      pronounce: { w: "pronounce", ipa: "prəˈnaʊns", pos: "verb", def: "to say the sounds of a word", ar: "يَنطِق", ex: "Speak slowly and *pronounce* the names clearly.", pic: "👄", src: "text" },
      emotion: { w: "emotion", ipa: "ɪˈməʊʃn", pos: "noun (plural: emotions)", def: "a strong feeling, for example happiness, fear or anger", ar: "عاطِفة / شُعور", ex: "Your voice can show *emotions* like fear and joy.", pic: "🎭", src: "text" },
      react: { w: "react", ipa: "riˈækt", pos: "verb (react to something)", def: "to do or say something because of what happens", ar: "يَتفاعَل / يَستجيب", ex: "A good storyteller *reacts* to the audience: if they laugh, he smiles.", pic: "🙌", src: "text" },
      pause: { w: "pause", ipa: "pɔːz", pos: "verb / noun", def: "to stop speaking for a short time", ar: "يَتوقّف قليلًا / وَقْفة", ex: "*Pause* just before the monster appears.", pic: "⏸️", src: "text" },
      dramatic: { w: "dramatic", ipa: "drəˈmætɪk", pos: "adjective", def: "exciting and full of surprise or danger", ar: "مُثير", ex: "The most *dramatic* moment is when the lion appears.", pic: "⚡", src: "text" },
      annoyed: { w: "annoyed", ipa: "əˈnɔɪd", pos: "adjective", def: "a little angry", ar: "مُنزعِج", ex: "Laith was *annoyed* because Imran wanted to go home.", pic: "😤", src: "text", note: "In your Classbook: Activity 5, line 3." },
      impatient: { w: "impatient", ipa: "ɪmˈpeɪʃnt", pos: "adjective", def: "not able to wait calmly; wanting something to happen quickly", ar: "نافِد الصَّبر", ex: "The *impatient* boy kept asking, “Are we there yet?”", pic: "⏳", src: "text", note: "In your Classbook: Activity 5, line 3." },
      sharpen: { w: "sharpen", ipa: "ˈʃɑːpən", pos: "verb", def: "to make a pencil or a knife sharp", ar: "يَبري (القلم) / يَشحَذ", ex: "I used a knife to *sharpen* my pencil.", pic: "✏️", src: "text", note: "In your Classbook: Activity 2, note g." },
      prison: { w: "prison", ipa: "ˈprɪzn", pos: "noun", def: "a building where people who break the law are kept", ar: "سِجن", ex: "The thief was sent to *prison*.", pic: "🔒", src: "text", note: "In your Classbook: Activity 2, note d." }
    },

    stages: [
      /* ---------------------------------------------------------------- Stage 1 */
      { id: "s1", title: "Lesson introduction", skill: "listening", about: "Telling stories aloud, and the phrases that begin and end a story (Activity 1).", steps: [
        { k: "learn", tag: "Unit 1: Stories", h: "Telling a story out loud", body: [
          "In this lesson (pages 8 and 9) you become a **storyteller**. You will:",
          { ul: ["sort phrases for **beginning** and **ending** stories (Activity 1)", "**listen** to a story from Kenya and follow it (Activities 2 and 3)", "talk about **storytelling techniques** (Activity 4)", "practise and **perform** a story (Activities 5 and 6)"] },
          { note: "**Learning Strategy (page 8):** *how* you tell a story is as important as the story. If you don't tell it in an interesting way, your listeners will get bored." }
        ] },
        { k: "words", ids: ["tale"] },
        { k: "learn", tag: "Activity 1", h: "Story beginnings and story endings", body: [
          "Storytellers use special phrases. A **beginning** phrase takes the listener into the past or a far place. An **ending** phrase tells the listener the story is finished.",
          { table: [["Beginnings", "Endings"], ["Once upon a time, …", "And they lived happily ever after."], ["Many years ago, …", "They walked off into the setting sun."], ["Once, in a land far, far away …", "And they never did that again."], ["When we were young, … / Before you were born …", "That's the reason why …"], ["This tale is about a man/woman who …", ""]] },
          { note: "Clue: beginnings point to a **time** or **place** (*once, many years ago, far away*). Endings are about the **result** (*ever after, never again, the reason why*)." }
        ] },
        { k: "q", q: { type: "sort", sk: "vocabulary", topic: "phrases", prompt: "Classbook Activity 1: Which phrases begin a story and which end a story?",
          groups: [{ name: "Beginning a story", items: PHRASES_B }, { name: "Ending a story", items: PHRASES_E }],
          ex: "Beginnings take us **into** the story (a time, a place, a person). Endings close the story with a **result**.",
          retry: { type: "sort", sk: "vocabulary", prompt: "Try again: beginning or ending?", groups: [{ name: "Beginning a story", items: ["Long, long ago, …", "There once was a king who …", "One dark night, …"] }, { name: "Ending a story", items: ["And that is how the camel got its hump.", "From that day on, they were best friends.", "The end."] }], ex: "Beginnings start with a time, place or person. Endings tell the result." } } },
        { k: "q", q: { type: "mcq", sk: "listening", topic: "phrases", prompt: "Press **Listen**. Is it a beginning or an ending?", listen: "And they lived happily ever after.",
          options: ["an ending", "a beginning"], why: { "a beginning": "*Happily ever after* tells us what happened **after** the story: it ends the story." },
          ex: "*And they lived happily ever after* is a classic **ending**.",
          retry: { type: "mcq", sk: "listening", prompt: "Press **Listen**. Is it a beginning or an ending?", listen: "Once, in a land far, far away, there lived a young prince.", why: { "an ending": "*Once, in a land far, far away* takes us **into** the story." }, options: ["a beginning", "an ending"], ex: "*Once, in a land far, far away* = a **beginning**." } } },
        { k: "q", q: { type: "mcq", sk: "reading", topic: "phrases", prompt: "Which ending fits *How the Bear Lost its Tail* best?",
          options: ["That's the reason why bears have short tails.", "And they lived happily ever after.", "Once upon a time, there was a bear."],
          why: { "And they lived happily ever after.": "Bear lost his tail and hates foxes: not a happy ending!", "Once upon a time, there was a bear.": "That is a **beginning**." },
          ex: "The Bear story **explains** something, so *That's the reason why…* fits. (The book's story ends in a similar way.)" } }
      ] },

      /* ---------------------------------------------------------------- Stage 2 */
      { id: "s2", title: "Vocabulary: the words of storytelling", skill: "vocabulary", about: "Words for performing a story (technique, audience, pause, emotion…) and the hard words in notes a-g.", steps: [
        { k: "words", ids: ["technique", "audience", "perform", "pronounce"] },
        { k: "q", q: { type: "match", sk: "vocabulary", topic: "vocab", prompt: "Match each word with its meaning.",
          pairs: [["technique", "a special way of doing something"], ["audience", "the people who listen or watch"], ["perform", "tell a story or act for people"], ["pronounce", "say the sounds of a word"]] } },
        { k: "q", q: { type: "mcq", sk: "vocabulary", topic: "vocab", prompt: "The ___ clapped loudly at the end of the story.",
          options: ["audience", "technique", "tale"],
          why: { technique: "A **technique** is a way of doing something. It can't clap!", tale: "A **tale** is a story. The **people** who listen are the audience." },
          ex: "The people who watch or listen = the **audience**.",
          retry: { type: "mcq", sk: "vocabulary", prompt: "Our class will ___ a play for the parents on Thursday.", whyAll: "You do a play or tell a story **for** an audience: that is **perform**.", options: ["perform", "pronounce", "react"], ex: "**perform** a play / a story." } } },
        { k: "words", ids: ["emotion", "react", "pause", "dramatic"] },
        { k: "q", q: { type: "fill", sk: "vocabulary", topic: "vocab", prompt: "Before the lion jumps out, ___ for two seconds. Your listeners will hold their breath!", hint: "p _ _ _ e", answer: "pause",
          ex: "**Pause** = stop speaking for a short time.",
          retry: { type: "fill", sk: "vocabulary", prompt: "Take a short ___ before you say the last line.", hint: "p _ _ _ e", answer: "pause", ex: "a short **pause**." } } },
        { k: "q", q: { type: "mcq", sk: "vocabulary", topic: "vocab", prompt: "Fear, anger and happiness are all ___ .",
          options: ["emotions", "audiences", "techniques"], whyAll: "Fear, anger and happiness are **feelings**.",
          ex: "Strong feelings = **emotions**." } },
        { k: "q", q: { type: "mcq", sk: "vocabulary", topic: "vocab", prompt: "The listeners laughed, so the storyteller smiled and waited. He ___ to the audience.",
          options: ["reacted", "pronounced", "sharpened"],
          why: { pronounced: "**Pronounce** is about saying the sounds of words.", sharpened: "**Sharpen** is for pencils and knives." },
          ex: "He did something **because of** what the audience did: he **reacted**." } },
        { k: "words", ids: ["annoyed", "impatient"] },
        { k: "q", q: { type: "mcq", sk: "vocabulary", topic: "vocab", prompt: "“Hurry up! We've been waiting for an hour!” How does the speaker feel?",
          options: ["impatient", "scared", "happy"], whyAll: "*Hurry up* and *waiting for an hour* show the speaker can't wait calmly.",
          ex: "Can't wait calmly = **impatient**.",
          retry: { type: "mcq", sk: "vocabulary", prompt: "“Stop making that noise! I'm trying to work!” How does the speaker feel?", whyAll: "The speaker is a little angry about the noise.", options: ["annoyed", "scared", "proud"], ex: "A little angry = **annoyed**." } } },
        { k: "learn", tag: "Activity 2", h: "Notes a–g: the hard words", body: [
          "In Activity 2 you listen to *A Little Knowledge is Dangerous*, a **Kikuyu** story from **Kenya**, and put seven notes in order. Two words in the notes may be new:"
        ] },
        { k: "words", ids: ["sharpen", "prison"] },
        { k: "q", q: { type: "match", sk: "vocabulary", topic: "vocab", prompt: "Match each picture with a word.",
          pairs: [["✏️", "sharpen"], ["🔒", "prison"], ["👥", "audience"], ["⏸️", "pause"], ["😤", "annoyed"]] } }
      ] },

      /* ---------------------------------------------------------------- Stage 3 */
      { id: "s3", title: "Listening to stories and storytelling techniques", skill: "listening", about: "How to follow notes while you listen (Activity 2) and the seven storytelling techniques (Activity 3).", steps: [
        { k: "learn", tag: "Activity 2", h: "Listening with notes", body: [
          "The notes in Activity 2 are short. They are not full sentences: small words are missing.",
          { ex: ["Note: *Three men go to school.*", "Full sentence: *Three men **went** to school.*", "Note: *Walking home. Find a dead man.*", "Full sentence: ***While they were** walking home, **they found** a dead man.*"] },
          "Some notes have a **question** and its **answer**: *Who put these things here? **We three.***",
          { ul: ["**Before** you listen: read all the notes and find the key words.", "**While** you listen: tick each key word when you hear it, and write its number (1, 2, 3…).", "**After** you listen: check that the order makes sense."] },
          { note: "The story *A Little Knowledge is Dangerous* is on your class audio, not in your Classbook. So we can't tell you its order here: you will find it in class. Here you practise the **skill** with a different story." }
        ] },
        { k: "q", q: { type: "mcq", sk: "grammar", topic: "listening", prompt: "Which full sentence matches the note *Men put in prison*?",
          options: ["The men were put in prison.", "The men put the prison.", "The men are building a prison."],
          why: { "The men put the prison.": "Notes leave out small words like *were*. *Put in prison* means somebody sent them there.", "The men are building a prison.": "The note doesn't say *build*." },
          ex: "Notes leave out small words: *Men **were** put in prison.*" } },
        { k: "read", tag: "Listening practice", h: "The Wise Judge", body: ["Press the button to **hear** a short story. Don't read it first: in class you will only **hear** the story. Use the notes on the next screen."], src: "A story written for EPZ, not from your Classbook." },
        { k: "q", q: { type: "order", sk: "listening", topic: "listening", listen: GOAT, prompt: "Press **Listen** to hear *The Wise Judge*. Put the notes in the order you hear them.",
          items: ["Two men bring one goat to a judge.", "Judge asks: What did it eat?", "Answers: Dates. Grass.", "Judge looks in the goat's mouth.", "Second man gets the goat."],
          ex: "Listen for the key words: **goat**, **eat**, **dates/grass**, **mouth**, **gave the goat**. Each note follows the next event in the story." } },
        { k: "q", q: { type: "mcq", sk: "listening", topic: "listening", listen: GOAT, read: GOAT_R, prompt: "Press **Listen** again. Which phrase ends the story?",
          options: ["And he never tried to trick anyone again.", "And they lived happily ever after.", "That's the reason why goats eat grass."],
          whyAll: "Listen to the last sentence again.",
          ex: "The story ends with *And he never tried to trick anyone again*, like *And they never did that again* in Activity 1." } },
        { k: "learn", tag: "Activity 3", h: "Seven storytelling techniques", body: [
          "In Activity 3 you listen **again** and notice **how** the storyteller tells the story. These are the seven things to listen for:",
          { table: [["Technique", "What it means", "Why it helps"], ["1 speed", "Does he speak at the **same speed** all the time, or change it?", "Slow for suspense, fast for action: changing speed keeps us interested."], ["2 loud and soft", "loud for shouting, soft (quiet) for secrets", "It makes the story real."], ["3 voices for characters", "a different voice for each person or animal", "We know who is speaking."], ["4 clear pronunciation", "saying every word clearly", "Listeners understand everything."], ["5 emotions", "the voice shows fear, anger, joy…", "We feel what the characters feel."], ["6 reacting to the audience", "noticing listeners: smiling, asking, waiting", "The audience feels part of the story."], ["7 pausing", "stopping for a moment at **dramatic** moments", "It builds suspense: *what happens next?*"]] },
          { note: "Careful with number 1: a storyteller who uses the **same speed from start to finish** usually sounds boring. Good storytellers **change** their speed." }
        ] },
        { k: "q", q: { type: "match", sk: "listening", topic: "techniques", prompt: "Match what the storyteller does with the technique.",
          pairs: [["“Who's there?” she said in a tiny, scared voice.", "using the voice to show emotions"], ["He stopped… and then whispered the last word.", "pausing at a dramatic moment"], ["The lion spoke in a deep voice, the mouse in a high one.", "different voices for characters"], ["The children laughed, so she laughed with them.", "reacting to the audience"]] } },
        { k: "q", q: { type: "mcq", sk: "listening", topic: "techniques", prompt: "A storyteller tells the whole story at the same speed and in the same voice. What will happen?",
          options: ["The listeners will probably get bored.", "The story will be more exciting.", "The listeners will understand the characters better."],
          whyAll: "The Learning Strategy on page 8 says that if you don't tell a story in an interesting way, the listeners feel **bored**.",
          ex: "Same speed + same voice = boring. Change your **speed**, **volume** and **voice**.",
          retry: { type: "mcq", sk: "listening", prompt: "When is the best moment to **pause**?", whyAll: "A pause works best when the listeners want to know what happens next.", options: ["just before something exciting happens", "in the middle of a character's name", "after every word"], ex: "Pause at a **dramatic** moment: *She opened the door… and there was a lion!*" } } },
        { k: "q", q: { type: "truefalse", sk: "listening", topic: "techniques", prompt: "Speaking loudly **and** softly is a storytelling technique in Activity 3.", answer: true,
          ex: "Technique 2: the storyteller *spoke loudly and softly*: loud for shouting, soft for secrets." } }
      ] },

      /* ---------------------------------------------------------------- Stage 4 */
      { id: "s4", title: "Guided practice: saying lines with feeling", skill: "speaking", about: "Activity 5: practise four lines from The Farmer without a Brain in different ways, with help.", steps: [
        { k: "learn", tag: "Activity 5", h: "One line, many ways", body: [
          "In Activity 5 you say lines from *The Farmer without a Brain* (Lesson 3) in different ways. The text gives you **clues** for how to say them:",
          { table: [["Clue in the text", "How to say it"], ["*whispered*", "very quietly, close to the listener"], ["*shouted*, **!**", "loudly, with energy"], ["*replied angrily* / an annoyed character", "short, strong words, a hard voice"], ["a character in danger", "with **fear**: faster, higher, a little shaky"], ["**…** (three dots)", "pause"]] },
          { note: "Say each line **out loud** at home, more than once. Your voice needs practice, like your muscles in sport!" }
        ] },
        { k: "q", q: { type: "mcq", sk: "speaking", topic: "feeling", prompt: "Activity 5, line 2: *“Look, there are lions nearby. We should go home,” whispered Imran.* How should you say it?",
          options: ["in a quiet voice, in a whisper", "very loudly", "happily, with a big laugh"],
          why: { "very loudly": "The verb is **whispered**: very quiet. Also, lions are near: you don't want them to hear!", "happily, with a big laugh": "Imran is worried about the lions. He isn't happy." },
          ex: "The book asks you to use **a different voice for Imran** and say it **in a whisper**." } },
        { k: "q", q: { type: "mcq", sk: "speaking", topic: "feeling", prompt: "Activity 5, line 3: *“No, we've got work to do,” Laith replied.* Which ways does the book ask you to try?",
          options: ["annoyed, scared, impatient", "quickly, slowly", "in a whisper only"],
          why: { "quickly, slowly": "Those are for **line 1**, the first line of the story.", "in a whisper only": "The whisper is for Imran's words in **line 2**." },
          ex: "Line 3: use a **different voice for Laith** and try to sound **annoyed**, **scared** and **impatient**. Try all three: which one fits best, do you think?",
          retry: { type: "mcq", sk: "speaking", prompt: "Activity 5, line 4: *“Well I'm not going that way. I don't want to be a lion's dinner!”* Which ways does the book ask you to try?", why: { "annoyed, scared, impatient": "Those are for Laith's line (**line 3**).", "in a whisper only": "The whisper is for **line 2**." }, options: ["angrily, with fear, in a loud voice, in a quiet voice", "annoyed, scared, impatient", "in a whisper only"], ex: "Line 4: try it **angrily**, **with fear**, **in a loud voice** and **in a quiet voice**." } } },
        { k: "q", q: { type: "mcq", sk: "speaking", topic: "feeling", prompt: "Laith says *“No, we've got work to do”* because he doesn't want to go home. Which feeling from the book's list fits his reason best?",
          options: ["impatient: he wants to get to work", "happy: he loves lions", "bored: he has nothing to do"],
          whyAll: "Think about the story: Laith wants to keep going to the fields, and Imran is stopping him.",
          ex: "Laith wants to go on to work, so **impatient** or **annoyed** fits well. In class, try all the ways and see how the meaning changes." } },
        { k: "q", q: { type: "mcq", sk: "speaking", topic: "feeling", prompt: "Activity 5, line 1: *Many years ago, two farmers … saw the footprints of a lion on the path.* The book asks you to read it quickly, slowly, loudly and quietly. Which way builds the most **suspense**?",
          options: ["slowly and quietly, with a pause before “the footprints of a lion”", "very fast, without stopping", "loudly, all at the same speed"],
          why: { "very fast, without stopping": "Fast speech is good for action, but here we want the listener to wait and wonder.", "loudly, all at the same speed": "The same speed all the time sounds boring." },
          ex: "Slow + quiet + a **pause** before the danger = suspense." } },
        { k: "q", q: { type: "mcq", sk: "listening", topic: "feeling", prompt: "Press **Listen**. Where would a storyteller **pause** in this sentence?", listen: "She opened the door very slowly, and there was a tiny, hungry kitten!",
          options: ["after “very slowly”, before “and there was…”", "after “She”", "after “tiny”"],
          why: { "after “She”": "A pause after *She* breaks the sentence but builds no suspense.", "after “tiny”": "The surprise comes before *a tiny kitten*. Pause **before** the surprise." },
          ex: "Pause **just before the surprise**: *She opened the door very slowly… and there was a tiny, hungry kitten!*" } },
        { k: "q", q: { type: "match", sk: "speaking", topic: "feeling", prompt: "Match each line with the best way to say it.",
          pairs: [["“Run! The lion is coming!”", "loudly, with fear"], ["“Shh… the baby is sleeping.”", "in a whisper"], ["“Hurry up! We're late again!”", "impatiently"], ["“I won the prize!”", "happily, with excitement"]] } },
        { k: "tip", h: "Feeling words: -ed or -ing?", wrong: "Laith was annoying because Imran wanted to go home.", right: "Laith was annoyed because Imran wanted to go home.", body: [
          "**annoyed, bored, scared** = how a person **feels**. **annoying, boring, scary** = what **makes** people feel that way.",
          "*The listeners were **bored** because the story was **boring**.*"
        ] },
        { k: "q", q: { type: "mcq", sk: "grammar", topic: "feeling", prompt: "If you tell a story at the same speed, the listeners will feel ___ .",
          options: ["bored", "boring"], why: { boring: "**Boring** describes the thing (the story). People **feel bored**." },
          ex: "People feel **bored**; the story is **boring**.",
          retry: { type: "mcq", sk: "grammar", prompt: "Imran was ___ of the lion.", why: { scary: "**Scary** describes the thing that frightens (the lion is scary). People feel **scared**." }, options: ["scared", "scary"], ex: "Imran **was scared**; the lion **was scary**." } } }
      ] },

      /* ---------------------------------------------------------------- Stage 5 */
      { id: "s5", title: "Independent practice", skill: "listening", about: "Beginnings, endings, techniques and feelings without hints, and sentences for the Activity 4 discussion.", steps: [
        { k: "q", q: { type: "mcq", sk: "listening", topic: "phrases", prompt: "Press **Listen**. Is it a beginning or an ending?", listen: "That's the reason why cats and dogs are never friends.",
          options: ["an ending", "a beginning"], why: { "a beginning": "*That's the reason why…* explains the result at the end of a story." },
          ex: "*That's the reason why…* = an **ending**.",
          retry: { type: "mcq", sk: "listening", prompt: "Press **Listen**. Is it a beginning or an ending?", listen: "Before you were born, there was a big tree in this garden.", why: { "an ending": "*Before you were born…* takes us back in time to start a story." }, options: ["a beginning", "an ending"], ex: "*Before you were born…* = a **beginning**." } } },
        { k: "q", q: { type: "fill", sk: "vocabulary", topic: "phrases", prompt: "Complete the beginning: Once ___ a time, there was a poor fisherman.", answer: "upon",
          ex: "**Once upon a time** is the most famous story beginning in English." } },
        { k: "q", q: { type: "build", sk: "building", topic: "phrases", prompt: "Build the ending.", answer: "And they lived happily ever after.",
          ex: "A classic happy ending.",
          retry: { type: "build", sk: "building", prompt: "Build the ending.", answer: "They walked off into the setting sun.", ex: "An ending from Activity 1." } } },
        { k: "q", q: { type: "mcq", sk: "listening", topic: "techniques", prompt: "The storyteller saw that a child looked confused, so she stopped and explained a word. Which technique is this?",
          options: ["reacting to the audience", "pausing at a dramatic moment", "using different voices"],
          why: { "pausing at a dramatic moment": "She stopped, but not for suspense: she stopped **because of** a listener.", "using different voices": "She didn't change her voice for a character." },
          ex: "She did something **because of** a listener = **reacting to the audience**." } },
        { k: "q", q: { type: "spot", sk: "correction", topic: "techniques", sentence: "Good storytellers never change their speed.", wrong: 2, fix: "often",
          ex: "Good storytellers **change** their speed: slow for suspense, fast for action." } },
        { k: "q", q: { type: "mcq", sk: "listening", topic: "listening", prompt: "Which full sentence matches the note *Walking home. Find a dead man.*?",
          options: ["While they were walking home, they found a dead man.", "They walk home and are a dead man.", "The dead man was walking home."],
          why: { "They walk home and are a dead man.": "That doesn't make sense: *find* means they saw him.", "The dead man was walking home.": "The note says **they** were walking home and **found** the man." },
          ex: "Notes leave out *they were* and use simple verbs. Full sentence: *While they were walking home, they found a dead man.*" } },
        { k: "learn", tag: "Activity 4", h: "Sentences for the discussion", body: [
          "In Activity 4 you give your **opinion** about the techniques. Use these frames:",
          { ex: ["In my opinion, the most important technique is… because…", "I think the easiest technique is… because…", "The most challenging technique for me is… because…", "I'm good at… / I'm not very good at… yet."] },
          { note: "There is no single right answer. Give a **reason** with **because**." }
        ] },
        { k: "q", q: { type: "build", sk: "building", topic: "discuss", prompt: "Build a sentence for the discussion.", answer: "In my opinion, the most important technique is pausing.",
          ex: "*In my opinion* + your idea.",
          retry: { type: "build", sk: "building", prompt: "Build a sentence for the discussion.", answer: "I think using different voices is the most challenging.", ex: "*I think* + your idea." } } },
        { k: "q", q: { type: "mcq", sk: "grammar", topic: "discuss", prompt: "Which sentence is correct?",
          options: ["I'm good at using different voices.", "I'm good in use different voices.", "I'm good at use different voices."],
          why: { "I'm good in use different voices.": "We say **good at**, and after *at* we use the **-ing** form.", "I'm good at use different voices.": "After *at*, use the **-ing** form: *using*." },
          ex: "**good at + -ing**: *I'm good at pausing / speaking loudly*." } }
      ] },

      /* ---------------------------------------------------------------- Stage 6 */
      { id: "s6", title: "Lesson readiness challenge", skill: "speaking", about: "Plan your performance for Activity 6: choose techniques for a short story and write your performance notes.", steps: [
        { k: "learn", tag: "Activity 6", h: "Get ready to perform", body: [
          "In Activity 6 you choose **one story from this unit** and tell it to your group. You can **read** it or **retell it in your own words**. Use the techniques from Activity 3.",
          { ul: ["*How the Bear Lost its Tail* (page 4)", "*Space Waste!* (page 5)", "*The Farmer without a Brain* (page 6)", "*A Little Knowledge is Dangerous* (the listening story)", "*The Kraken* (page 11) and *A Whisper from a Wolf* (page 12), which you will meet in Lessons 5 and 6"] },
          "First, practise with this short story."
        ] },
        { k: "read", tag: "Practice story", h: "The Noise at the Door", body: NIGHT_R.body.concat(["*Written for EPZ. This story is not in your Classbook.*"]) },
        { k: "q", q: { type: "mcq", sk: "speaking", topic: "techniques", read: NIGHT_R, prompt: "How should you say *Scratch. Scratch. Scratch.*?",
          options: ["slowly and quietly, with a pause after each word", "very fast and loudly", "in a happy, laughing voice"],
          why: { "very fast and loudly": "The girl doesn't know what the noise is yet. Slow and quiet builds suspense.", "in a happy, laughing voice": "At this moment the noise is strange, maybe scary." },
          ex: "Short words with full stops = **pauses**. Say them slowly and quietly: the listeners wonder *what is it?*" } },
        { k: "q", q: { type: "mcq", sk: "speaking", topic: "techniques", read: NIGHT_R, prompt: "Which moment is the most **dramatic**, the best place for a long pause?",
          options: ["She opened the door very slowly…", "a little girl lived at the edge of a dark forest", "from that night on, they were best friends"],
          why: { "a little girl lived at the edge of a dark forest": "That is the **beginning**: it introduces the character and setting.", "from that night on, they were best friends": "That is the **ending**: the suspense is over." },
          ex: "The three dots (**…**) after *very slowly* mark the dramatic pause before the surprise." } },
        { k: "q", q: { type: "mcq", sk: "speaking", topic: "feeling", read: NIGHT_R, prompt: "How should your voice change when you say *there was a tiny, hungry kitten!*?",
          options: ["from scared to surprised and happy", "from happy to angry", "it should not change at all"],
          why: { "from happy to angry": "Nobody is angry in this story.", "it should not change at all": "Your voice should show **emotions**: that is technique 5." },
          ex: "The fear turns into a happy surprise: let your voice show the change (technique 5)." } },
        { k: "q", q: { type: "sort", sk: "vocabulary", topic: "phrases", read: NIGHT_R, prompt: "Sort the parts of *The Noise at the Door*.",
          groups: [{ name: "Beginning phrase", items: ["Once, in a land far, far away"] }, { name: "Ending phrase", items: ["from that night on, they were best friends"] }, { name: "Dramatic moment", items: ["She opened the door very slowly…"] }],
          ex: "A clear beginning, a dramatic middle with a pause, and a clear ending." } },
        { k: "write", h: "Activity 6: your performance notes", body: [
          "Choose a story from this unit. Write your **first line** (with a beginning phrase), your **last line** (with an ending phrase) and **two techniques** you will use, and where. Example: *I will whisper Imran's words.*"
        ], checks: [{ t: "At least 30 words", min: 30 }, { t: "You use a beginning phrase (once upon a time, many years ago, long ago…)", re: "once upon a time|many years ago|long ago|once, in a land|when we were young|before you were born|this tale is about|one day|once\\b" }, { t: "You use an ending phrase (happily ever after, never did that again, the reason why…)", re: "ever after|never did that again|reason why|setting sun|from that day|the end|never .* again" }, { t: "You name a technique (pause, voice, loud, quiet, whisper, slow…)", re: "pause|voice|loud|quiet|soft|whisper|slow|fast|speed|emotion|clear" }],
          model: "My story is The Farmer without a Brain. First line: Many years ago, two farmers were walking through a wood. Last line: And Imran never took that path again. I will whisper Imran's words and use a deep voice for the lion. I will pause before the lion appears." }
      ] }
    ],

    /* ---------------------------------------------------------------- final assessment: no hints, no second tries */
    assess: {
      topics: {
        vocab: { name: "The new words (technique, audience, pause, emotion, impatient…)", stage: "words" },
        phrases: { name: "Phrases for beginning and ending stories (Activity 1)", stage: "s1" },
        listening: { name: "Following a story with notes (Activity 2)", stage: "s3" },
        techniques: { name: "Storytelling techniques (Activity 3)", stage: "s3" },
        feeling: { name: "Saying lines with feeling (Activity 5)", stage: "s4" },
        discuss: { name: "Giving your opinion (Activity 4)", stage: "s5" }
      },
      qs: [
        { type: "match", sk: "vocabulary", topic: "vocab", prompt: "Match each word with its meaning.",
          pairs: [["audience", "the people who listen or watch"], ["pause", "stop speaking for a short time"], ["emotion", "a strong feeling"], ["impatient", "not able to wait calmly"], ["sharpen", "make a pencil sharp"]] },
        { type: "mcq", sk: "vocabulary", topic: "vocab", prompt: "Pausing and using different voices are storytelling ___ .", whyAll: "Special ways of doing something with skill are **techniques**.", options: ["techniques", "audiences", "prisons"], ex: "**techniques** = special skilful ways of doing something." },
        { type: "sort", sk: "vocabulary", topic: "phrases", prompt: "Beginning or ending?", groups: [{ name: "Beginning", items: ["Once upon a time, …", "Many years ago, …", "This tale is about a man who …"] }, { name: "Ending", items: ["And they never did that again.", "They walked off into the setting sun.", "That's the reason why …"] }], ex: "Beginnings start with a time, place or person; endings give the result." },
        { type: "mcq", sk: "listening", topic: "phrases", prompt: "Press **Listen**. Is it a beginning or an ending?", listen: "When we were young, our grandfather told us about a magic well.", why: { "an ending": "*When we were young* takes us back in time to start the story." }, options: ["a beginning", "an ending"], ex: "*When we were young…* = a beginning." },
        { type: "fill", sk: "vocabulary", topic: "phrases", prompt: "Complete the ending: And they lived happily ever ___ .", answer: "after", ex: "*happily ever **after***." },
        { type: "mcq", sk: "grammar", topic: "listening", prompt: "Which full sentence matches the note *Three men go to school*?", whyAll: "Notes leave out small words but keep the main verb and nouns.", options: ["Three men went to school.", "Three schools went to men.", "Three men are building a school."], ex: "Notes: *Three men go to school* → *Three men went to school.*" },
        { type: "order", sk: "listening", topic: "listening", listen: GOAT, prompt: "Press **Listen**. Put the notes in order.", items: ["Two men, one goat.", "Judge's question: What did it eat?", "Grass on the goat's teeth.", "The first man runs away."], ex: "Listen for the key words in each note." },
        { type: "mcq", sk: "listening", topic: "listening", prompt: "What should you do **before** you listen in Activity 2?", whyAll: "Before listening, prepare: read the notes and find the key words.", options: ["Read all the notes and find the key words.", "Close your book and sleep.", "Write the whole story."], ex: "Read the notes first, then listen for their key words." },
        { type: "match", sk: "listening", topic: "techniques", prompt: "Match the action with the technique.", pairs: [["the lion has a deep voice, the mouse a high one", "different voices for characters"], ["she stops before the surprise", "pausing at a dramatic moment"], ["his voice shakes with fear", "showing emotions"], ["she smiles when the children laugh", "reacting to the audience"]] },
        { type: "truefalse", sk: "listening", topic: "techniques", prompt: "The Learning Strategy says that how you tell a story is as important as the story itself.", answer: true, ex: "If you don't tell it in an interesting way, your listeners will feel bored." },
        { type: "spot", sk: "correction", topic: "techniques", sentence: "A good storyteller uses the same voice for every character.", wrong: 5, fix: "a different", ex: "Use a **different** voice for each character." },
        { type: "mcq", sk: "speaking", topic: "feeling", prompt: "*“Look, there are lions nearby,” whispered Imran.* How do you say it?", why: { "very loudly": "*Whispered* = very quietly.", "angrily": "Imran is worried, not angry." }, options: ["in a whisper", "very loudly", "angrily"], ex: "whispered → **in a whisper**." },
        { type: "mcq", sk: "speaking", topic: "feeling", prompt: "*“I don't want to be a lion's dinner!”* Imran is afraid. How do you say it?", whyAll: "Imran is afraid of the lion.", options: ["with fear", "happily", "in a bored voice"], ex: "Afraid → say it **with fear**." },
        { type: "mcq", sk: "grammar", topic: "feeling", prompt: "The story was so long and slow that everybody was ___ .", why: { boring: "People **feel bored**. The story is **boring**." }, options: ["bored", "boring"], ex: "People feel **bored**." },
        { type: "build", sk: "building", topic: "discuss", prompt: "Build the sentence.", answer: "I think the easiest technique is speaking loudly.", ex: "*I think* + your opinion." },
        { type: "mcq", sk: "grammar", topic: "discuss", prompt: "Which sentence is correct?", why: { "I'm good at pause at dramatic moments.": "After *good at*, use **-ing**: *pausing*.", "I'm good in pausing at dramatic moments.": "We say good **at**." }, options: ["I'm good at pausing at dramatic moments.", "I'm good at pause at dramatic moments.", "I'm good in pausing at dramatic moments."], ex: "**good at + -ing**." }
      ]
    }
  });
})();
