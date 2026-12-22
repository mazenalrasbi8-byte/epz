/* Grade 10B Classbook, Unit 1 Stories, Lesson 2: Reading and Understanding (Classbook pages 4-5).
   Source: English for Me Grade 10 Semester B Classbook, pages 4-5:
     Activity 1 Discuss (read the titles, make predictions, use the pictures),
     Activity 2 Read and answer (How the Bear Lost its Tail, questions 1-3; Space Waste!, a comic strip from Britain, questions 4-7),
     Learning Strategy (key words in the questions help you find information faster),
     Activity 3 Write (change three sentences from the Bear story from direct to reported speech; the Direct speech / Reported speech box),
     Activity 4 Discuss (the moral of each story, the character you liked most, the story you enjoyed most).
   These pages have no words in bold, so the words of this lesson are key words from the two stories (src "text").
   The book's texts are not copied: the Bear story is retold and the comic is described in our own words.
   Only the three sentences of Activity 3 and the example in the grammar box are quoted, because the exercise is about them.
   Example stories marked "not from the Classbook" are written for EPZ.
   Question shapes (book10/book.js): the first option of a multiple choice is the right one (the player shuffles).
   ex = the rule shown after the answer, why = what is wrong with a chosen option, retry = another question on the same idea, shown after a mistake. */
(function () {
  var B1 = "Long ago, Bear had a long, shiny black tail. He was very proud of it, and he waved it around so that the other animals would admire it. One day Fox saw Bear showing off his tail, and he decided to play a trick on him.";
  var B2 = "It was winter. Snow was falling and ice covered the lake. Fox walked onto the frozen lake and made a hole in the ice. When Bear walked past, he saw Fox sitting on the ice. Fox put his tail into the hole and pulled out a huge fish. Bear asked Fox what he was doing. Fox told him that he was fishing, and he asked Bear if he would like to try.";
  var B3 = "Fox deliberately took Bear to a part of the lake where there were no fish. He cut a new hole and told Bear to turn his back to it and put his tail inside. Bear wanted to know how he would feel a fish grab his tail if he could not see it. Fox said that he would hide and watch, and that he would shout when a fish pulled Bear's tail. Bear promised to do exactly what Fox said.";
  var B4 = "Bear sat by the hole with his beautiful tail in the icy water and waited patiently. Fox crept quietly back to his house and curled up in his warm bed. The next morning Fox went back to the lake. Bear was still waiting. Fox crept up close to Bear's ear and shouted, “Now, Bear!”";
  var B5 = "Bear jumped up and pulled his tail out of the hole as fast as he could. But during the night the water had frozen around his tail, and the tail broke off! Bear turned round to look at his fish, but he saw only his own long, lovely tail in the ice. And that, says the story, is why all bears have short tails and hate foxes.";
  var BEAR = {
    title: "How the Bear Lost its Tail (retold for EPZ from Classbook page 4)",
    body: [B1, B2, B3, B4, B5, "*Retold in different words for EPZ. Read the real story in your Classbook, page 4.*"]
  };

  var COMIC = [["Panel", "What happens"],
    ["1", "It is **2050** and the Earth is full of rubbish. Angry people carry signs: they want land for food, not rubbish."],
    ["2", "**Presidents and officials** from all over the world meet. People are complaining, so the leaders need a **new solution** to the waste problem."],
    ["3", "A **scientist** has an idea: build a **new moon** only for keeping rubbish."],
    ["4", "He **sells his idea** to governments around the world and becomes **the richest man in the world**."],
    ["5", "Countries **work together** to build the moon of rubbish. They think their waste problems will soon be over."],
    ["6", "But people **keep buying new things** and throwing away old ones, so the waste moon **grows bigger and bigger**."],
    ["7", "The moon gets **so big that it pulls the Earth** towards it. People run: the Earth is going to crash into the moon!"],
    ["8", "**Boooom!** The Earth and the waste moon crash."]];
  var SPACE = {
    title: "Space Waste! (described for EPZ from Classbook page 5)",
    body: [
      "A comic strip from **Britain**. It wants people to think about waste: where do our old televisions, cars and air conditioners go?",
      "1. It is 2050 and the Earth is full of rubbish. 2. Presidents and officials from all over the world meet, because people are complaining. They need a new solution to the waste problem. 3. A scientist has an idea: build a new moon only for keeping rubbish. 4. He sells his idea to governments and becomes the richest man in the world. 5. Countries work together and build the waste moon. 6. People keep buying new things and throwing away old ones, so the moon grows bigger and bigger. 7. The moon gets so big that it pulls the Earth towards it. 8. Boooom! They crash.",
      "*Described in different words for EPZ. Look at the real comic in your Classbook, page 5.*"
    ]
  };

  var PEACOCK = {
    title: "Challenge story: The Proud Peacock (not from the Classbook)",
    body: ["Long ago, a peacock lived by a river in a green forest. Every morning he opened his beautiful tail and said to the other birds, “My feathers are the most beautiful in the world.” One day a small brown sparrow answered, “Your feathers are lovely, but can you fly over the trees?” The peacock laughed. “I don't need to fly. Everyone admires me,” he said. That afternoon a hungry fox jumped out of the bushes. The sparrow flew up into a tall tree, but the heavy peacock could not fly high. He ran and hid in the wet reeds by the river, shaking with fear. When the fox had gone, the sparrow flew down. The peacock said quietly, “I will never laugh at you again.”"]
  };

  // the reported speech rules on one card (Classbook page 5 box, plus the changes the three sentences of Activity 3 need)
  var CHANGES = [["Direct speech", "Reported speech", "Example"],
    ["am / is", "was", "“I'm fishing.” → he **was** fishing"],
    ["are", "were", "“You are slow.” → I **was** slow"],
    ["say / want / need", "said / wanted / needed", "“I need help.” → she **needed** help"],
    ["will", "would", "“I will hide.” → he **would** hide"],
    ["can", "could", "“We can build it.” → they **could** build it"],
    ["has / have + done", "had + done", "“A fish has grabbed it.” → a fish **had grabbed** it"],
    ["I / my / we / our", "he, she / his, her / they / their", "“my tail” → **his** tail"]];

  EPZ_B10.add({
    id: "u1-2",
    title: "Reading and Understanding",
    skill: "reading",
    intro: "Read two very different stories: an old animal tale, **How the Bear Lost its Tail**, and a comic strip about the future, **Space Waste!** Then learn how to report what the characters said. This gets you ready for Activities 1 to 4 on pages 4 and 5.",
    goals: [
      "**Activity 1:** use titles and pictures to **make predictions** about a story.",
      "**Activity 2:** read both stories and answer questions 1–7, using **key words** in the questions to find answers fast.",
      "**Activity 3:** change sentences from **direct speech** to **reported speech** (remove the speech marks, use *that*, change the pronouns and the tense).",
      "**Activity 4:** talk about the **moral** of each story, the **character** you liked most and the **story** you enjoyed most, and give reasons.",
      "Understand and say the key words of the two stories: **proud, admire, trick, deliberately, crept, waste, solution, recycle…**"
    ],
    ready: "In class you can now make predictions from the titles, answer questions 1–7, rewrite the three sentences in reported speech and give your opinion in the discussion. Take your sentences about your favourite character and story with you.",

    words: {
      prediction: { w: "prediction", ipa: "prɪˈdɪkʃn", pos: "noun (verb: predict)", def: "what you think will happen, before you know", ar: "تَوَقُّع / تَنَبُّؤ", ex: "My *prediction* is that the fox will trick the bear.", pic: "🔮", src: "text", note: "In your Classbook: Activity 1 (*Make some predictions*)." },
      proud: { w: "proud", ipa: "praʊd", pos: "adjective (proud of something)", def: "pleased with something you have or did; sometimes thinking you are better than others", ar: "فَخور / مُتكبِّر", ex: "Bear was very *proud* of his shiny black tail.", pic: "🦚", src: "text" },
      admire: { w: "admire", ipa: "ədˈmaɪə(r)", pos: "verb", def: "to look at someone or something and think they are very good or beautiful", ar: "يُعجَب بـ", ex: "Bear wanted the other animals to *admire* his tail.", pic: "😍", src: "text" },
      trick: { w: "trick", ipa: "trɪk", pos: "noun (play a trick on someone)", def: "something you do to make someone believe something that is not true", ar: "خُدعة / حِيلة", ex: "Fox decided to *play a trick on* Bear.", pic: "🃏", src: "text" },
      frozen: { w: "frozen", ipa: "ˈfrəʊzn", pos: "adjective (verb: freeze, froze, frozen)", def: "turned into ice because it is very cold", ar: "مُتَجَمِّد", ex: "Fox walked onto the *frozen* lake.", pic: "🧊", src: "text" },
      deliberately: { w: "deliberately", ipa: "dɪˈlɪbərətli", pos: "adverb", def: "on purpose; not by accident", ar: "عَمْدًا / عن قَصْد", ex: "Fox *deliberately* took Bear to a place with no fish.", pic: "🎯", src: "text" },
      grab: { w: "grab", ipa: "ɡræb", pos: "verb (grabbed)", def: "to take hold of something suddenly", ar: "يُمسِك فجأةً / يَنتزِع", ex: "How will I know if a fish has *grabbed* my tail?", pic: "✊", src: "text" },
      creep: { w: "creep", ipa: "kriːp", pos: "verb (past: crept /krept/)", def: "to move slowly and quietly so that nobody hears you", ar: "يَتَسَلَّل", ex: "Fox *crept* quietly back to his house.", pic: "🐾", src: "text", note: "The past is *crept*, not *creeped*." },
      waste: { w: "waste", ipa: "weɪst", pos: "noun", def: "things that people throw away because they do not need them", ar: "نُفايات", ex: "Our old televisions and cars become *waste*.", pic: "🗑️", src: "text" },
      rubbish: { w: "rubbish", ipa: "ˈrʌbɪʃ", pos: "noun (uncountable)", def: "things you throw away, for example old paper, bottles and food (British English; American English says *garbage*)", ar: "قُمامة", ex: "In 2050 the Earth was filling up with *rubbish*.", pic: "🚮", src: "text" },
      official: { w: "official", ipa: "əˈfɪʃl", pos: "noun (plural: officials)", def: "a person with an important job, for example in a government", ar: "مَسؤول", ex: "Presidents and *officials* from around the world met together.", pic: "🧑‍💼", src: "text" },
      solution: { w: "solution", ipa: "səˈluːʃn", pos: "noun (a solution to a problem)", def: "a way to solve a problem", ar: "حَلّ", ex: "We need a new *solution* to the world's waste problem.", pic: "🧩", src: "text" },
      recycle: { w: "recycle", ipa: "ˌriːˈsaɪkl", pos: "verb", def: "to use old things again, or make them into new things", ar: "يُعيد التَّدوير", ex: "We should buy less and *recycle* more.", pic: "♻️", src: "text", note: "In your Classbook: the speech bubble in Activity 4." },
      crash: { w: "crash", ipa: "kræʃ", pos: "verb", def: "to hit something very hard and suddenly", ar: "يَصطَدِم", ex: "We're going to *crash* into the moon!", pic: "💥", src: "text" }
    },

    stages: [
      /* ---------------------------------------------------------------- Stage 1 */
      { id: "s1", title: "Lesson introduction", skill: "reading", about: "Make predictions from titles and pictures (Activity 1) and learn a strategy for finding answers fast.", steps: [
        { k: "learn", tag: "Unit 1: Stories", h: "Two stories, two worlds", body: [
          "In this lesson (Classbook pages 4 and 5) you will read two stories that are very different:",
          { cards: [["🐻", "How the Bear Lost its Tail", "an old animal tale, long ago, at a frozen lake"], ["🌍", "Space Waste!", "a comic strip from Britain, set in the year 2050"]] },
          "In class you will **predict** (Activity 1), **read and answer** (Activity 2), **write** reported speech (Activity 3) and **discuss** the stories (Activity 4)."
        ] },
        { k: "learn", h: "Activity 1: making predictions", body: [
          "Before you read, the book asks you to **make predictions**: guess what will happen. Good readers do this all the time. It helps you understand the story faster.",
          { ul: ["**Read the title.** What does it tell you?", "**Look at the pictures.** Who is in them? Where are they? What is happening?", "**Make a guess:** *I think… because…*"] },
          { ex: ["Title: *How the Bear Lost its Tail*", "It tells us that the bear **loses** its tail. It does not tell us **how**. That is the story!", "Prediction: *I think another animal tricks the bear, because the picture shows a fox.*"] },
          { note: "A prediction does not need to be right. Afterwards, check: was your guess correct?" }
        ] },
        { k: "words", ids: ["prediction"] },
        { k: "q", q: { type: "mcq", sk: "reading", topic: "predict", prompt: "Read only the title: *How the Bear Lost its Tail*. Which prediction does the title support?",
          options: ["At the end of the story, the bear has no long tail.", "The bear finds a new, longer tail.", "The story is about a bear who loses his way in a forest."],
          why: { "The bear finds a new, longer tail.": "The title says the bear **lost** its tail, not that he found one.", "The story is about a bear who loses his way in a forest.": "The title says he lost his **tail**, not his way." },
          ex: "A title often tells us **what** happens. The story tells us **how** or **why**.",
          retry: { type: "mcq", sk: "reading", prompt: "A story is called *Why the Camel Has a Hump*. What can you predict?", whyAll: "The title asks **why** the camel has a hump, so the story probably gives a reason.", options: ["The story explains how the camel got its hump.", "The story is about a camel race.", "The camel loses its hump at the end."], ex: "Titles like *How…* or *Why…* tell you the story will explain something." } } },
        { k: "q", q: { type: "mcq", sk: "reading", topic: "predict", img: "🗑️ 🌕 💥", prompt: "The title is *Space Waste!* The pictures show piles of rubbish, a moon and a huge explosion. What is a good prediction?",
          options: ["Too much rubbish causes a disaster in space.", "Children clean their school and win a prize.", "Astronauts find a new planet with fresh water."],
          whyAll: "Use **both** the title and the pictures: *waste* + *space* + an explosion.",
          ex: "Title + pictures: rubbish (waste), the moon (space), an explosion (a disaster).",
          retry: { type: "mcq", sk: "reading", img: "🌊 🐙 ⛵", prompt: "A title is *The Monster of the Deep*. The picture shows a small ship and a giant sea animal. What is a good prediction?", whyAll: "Use the title (*monster*, *deep*) and the picture (a ship and a sea animal).", options: ["A sea monster attacks a ship.", "Two friends go shopping in the city.", "A farmer grows dates in the desert."], ex: "*Monster* + *deep* (the sea) + a ship = a sea monster attacks a ship." } } },
        { k: "q", q: { type: "truefalse", sk: "reading", topic: "predict", prompt: "A prediction must always be correct.", answer: false,
          ex: "A prediction is only a **guess** before you read. After reading, you check if it was right.",
          retry: { type: "truefalse", sk: "reading", prompt: "You can use the pictures to help you make a prediction.", answer: true, ex: "Activity 1 says: *use the pictures to help you*." } } },
        { k: "q", q: { type: "mcq", sk: "reading", topic: "predict", prompt: "Under the title *Space Waste!* the book says that the story is from one country. Which one?",
          options: ["Britain", "Kenya", "Oman"],
          why: { Kenya: "Kenya is where *A Little Knowledge is Dangerous* comes from (Lesson 4).", Oman: "*Space Waste!* is not from Oman." },
          ex: "*Space Waste!* is a story **from Britain** that wants people to think about waste." } },
        { k: "learn", tag: "Learning Strategy", h: "Find the answer fast: key words", body: [
          "The Learning Strategy box on page 4 gives you a useful tip: find the **key words** in a question, then look for those words (or words like them) in the text.",
          { ex: ["Question: Why did the **leaders and officials meet**?", "Key words: *leaders, officials, meet*", "Look in the story for: *presidents… officials… met together*. The answer is there!"] },
          { note: "Key words are usually **names**, **nouns** and **verbs**. Small words like *the, did, why* are not key words." }
        ] },
        { k: "q", q: { type: "mcq", sk: "reading", topic: "predict", prompt: "Question 5 is: *What did the scientist suggest?* Which is the best key word to look for in the comic?",
          options: ["scientist", "what", "did"],
          whyAll: "*What* and *did* are in almost every question. They don't help you find the place in the text.",
          ex: "Look for the **noun**: find *scientist* in the comic, and the answer is close to it.",
          retry: { type: "mcq", sk: "reading", prompt: "Question 2 is: *What happened to Bear's tail?* Which key words should you look for?", whyAll: "*What* and *happened to* are question words. They are in many questions.", options: ["Bear, tail", "what, happened", "to, what"], ex: "Names and nouns are the best key words: **Bear** and **tail**." } } }
      ] },

      /* ---------------------------------------------------------------- Stage 2 */
      { id: "s2", title: "Vocabulary: words from the two stories", skill: "vocabulary", about: "Key words from How the Bear Lost its Tail and Space Waste!: proud, admire, trick, frozen, deliberately, grab, crept, waste, solution, recycle…", steps: [
        { k: "learn", h: "Words you need for the stories", body: [
          "Pages 4 and 5 have no words in bold. But the two stories use some words that you need to understand the plot. Learn them first, and the reading will be much easier.",
          { note: "All the words in this lesson come from the two stories or the activities on pages 4 and 5." }
        ] },
        { k: "words", ids: ["proud", "admire", "trick"] },
        { k: "q", q: { type: "match", sk: "vocabulary", topic: "vocab", prompt: "Match each word with its meaning.",
          pairs: [["proud", "pleased with something you have"], ["admire", "to think someone or something is very good or beautiful"], ["trick", "something you do to make someone believe something untrue"]] } },
        { k: "q", q: { type: "mcq", sk: "vocabulary", topic: "vocab", prompt: "Bear waved his tail around so that the other animals could ___ it.",
          options: ["admire", "trick", "crash"],
          why: { trick: "You **play a trick on** someone. Bear wanted the animals to *like and praise* his tail.", crash: "**Crash** means *hit something hard*. That does not fit here." },
          ex: "**Admire** = look at something and think it is beautiful.",
          retry: { type: "mcq", sk: "vocabulary", prompt: "Everybody stopped to ___ the beautiful old car in the street.", why: { grab: "**Grab** means *take hold of something suddenly*.", recycle: "**Recycle** means *use old things again*." }, options: ["admire", "grab", "recycle"], ex: "People looked at the car and thought it was beautiful: they **admired** it." } } },
        { k: "tip", h: "play a trick ON someone", wrong: "Fox decided to make a trick to Bear.", right: "Fox decided to play a trick on Bear.", body: [
          "We say **play a trick on** someone. We don't say *make a trick to*.",
          "You are also **proud of** something: *Bear was proud **of** his tail.*"
        ] },
        { k: "words", ids: ["frozen", "deliberately", "grab", "creep"] },
        { k: "q", q: { type: "mcq", sk: "vocabulary", topic: "vocab", prompt: "Fox took Bear to a place with no fish. He did it **on purpose**. Which word in the story means *on purpose*?",
          options: ["deliberately", "quietly", "patiently"],
          why: { quietly: "**Quietly** means *without making noise*.", patiently: "**Patiently** means *waiting calmly for a long time*." },
          ex: "**Deliberately** = on purpose, not by accident.",
          retry: { type: "mcq", sk: "vocabulary", prompt: "He didn't drop the glass by accident. He broke it ___ .", whyAll: "*Not by accident* means *on purpose*.", options: ["deliberately", "patiently", "quickly"], ex: "Not by accident = **deliberately**." } } },
        { k: "q", q: { type: "fill", sk: "vocabulary", topic: "vocab", prompt: "Fox didn't want Bear to hear him, so he ___ quietly back to his house. (past of *creep*)", hint: "c r _ _ t", answer: "crept",
          ex: "**creep → crept**. It is irregular: we don't say *creeped*.",
          retry: { type: "fill", sk: "vocabulary", prompt: "The cat ___ slowly towards the bird. (past of *creep*)", hint: "c r _ _ t", answer: "crept", ex: "creep → **crept**." } } },
        { k: "q", q: { type: "mcq", sk: "vocabulary", topic: "vocab", img: "🧊", prompt: "The water in the lake turned into ice. The lake was ___ .",
          options: ["frozen", "proud", "deliberate"], whyAll: "Water that turns into ice is **frozen**.",
          ex: "**Frozen** = turned into ice because it is very cold." } },
        { k: "q", q: { type: "find", sk: "vocabulary", topic: "vocab", text: B3, prompt: "Tap the word that means **take hold of suddenly**.", answer: ["grab"],
          ex: "**Grab** = take hold of something suddenly.",
          retry: { type: "find", sk: "vocabulary", text: B4, prompt: "Tap the word that means **moved slowly and quietly**.", answer: ["crept"], ex: "**Crept** (from *creep*) = moved slowly and quietly." } } },
        { k: "learn", h: "Words for Space Waste!", body: [
          "*Space Waste!* is about a big problem in the world today: **waste**. Here are the words you need."
        ] },
        { k: "words", ids: ["waste", "rubbish", "official", "solution"] },
        { k: "q", q: { type: "mcq", sk: "vocabulary", topic: "vocab", prompt: "People were complaining, so the leaders needed a new ___ to the waste problem.",
          options: ["solution", "rubbish", "official"],
          why: { rubbish: "**Rubbish** is the problem, not the answer to it.", official: "An **official** is a person. You need *a way to solve* the problem." },
          ex: "**A solution to a problem** = a way to solve it.",
          retry: { type: "mcq", sk: "vocabulary", prompt: "The road is always full of cars. Building a new train line could be a good ___ .", whyAll: "We need *a way to solve* the traffic problem.", options: ["solution", "waste", "trick"], ex: "A way to solve a problem = a **solution**." } } },
        { k: "q", q: { type: "truefalse", sk: "vocabulary", topic: "vocab", prompt: "An **official** is a person with an important job, for example in a government.", answer: true,
          ex: "In the comic, presidents and **officials** meet to talk about the waste problem." } },
        { k: "words", ids: ["recycle", "crash"] },
        { k: "q", q: { type: "match", sk: "vocabulary", topic: "vocab", prompt: "Match each picture with a word.",
          pairs: [["♻️", "recycle"], ["💥", "crash"], ["🚮", "rubbish"], ["🧩", "solution"], ["🦚", "proud"]] } },
        { k: "q", q: { type: "fill", sk: "vocabulary", topic: "vocab", prompt: "Don't throw those bottles away. We can ___ them and make something new.", hint: "r e _ _ _ _ _", answer: "recycle",
          ex: "**Recycle** = use old things again or make them into new things.",
          retry: { type: "fill", sk: "vocabulary", prompt: "Many countries ___ paper to make new paper.", hint: "r e _ _ _ _ _", answer: "recycle", ex: "**recycle** paper = make old paper into new paper." } } },
        { k: "q", q: { type: "mcq", sk: "listening", topic: "vocab", prompt: "Press **Listen**. Which word do you hear?", listen: "deliberately",
          whyAll: "Press **Listen** again. Count the parts (syllables): de-LI-be-rate-ly has five.",
          options: ["deliberately", "delicious", "different"], ex: "You heard **deliberately** /dɪˈlɪbərətli/.",
          retry: { type: "mcq", sk: "listening", prompt: "Press **Listen**. Which word do you hear?", listen: "solution", whyAll: "Press **Listen** again and listen to the stress: so-LU-tion.", options: ["solution", "pollution", "station"], ex: "You heard **solution** /səˈluːʃn/." } } }
      ] },

      /* ---------------------------------------------------------------- Stage 3 */
      { id: "s3", title: "Reading the two stories", skill: "reading", about: "Read How the Bear Lost its Tail and Space Waste!, then answer Activity 2, questions 1-7.", steps: [
        { k: "read", tag: "Story 1", h: "How the Bear Lost its Tail", body: BEAR.body.slice(0, 5), src: "Retold in different words for EPZ, based on the story on page 4. Read the real story in your Classbook too." },
        { k: "q", q: { type: "order", sk: "scramble", topic: "bear", read: BEAR, prompt: "Put the events of the story in order.",
          items: ["Fox saw Bear showing off his tail and decided to trick him.", "Fox pulled a huge fish out of a hole in the frozen lake.", "Fox took Bear to a place with no fish and told him to put his tail in the hole.", "Fox went home to bed while Bear waited all night.", "Bear pulled hard and his frozen tail broke off."],
          ex: "Beginning (Bear is proud) → the trick → Bear waits all night → the climax (the tail breaks)." } },
        { k: "q", q: { type: "mcq", sk: "reading", topic: "bear", read: BEAR, prompt: "Activity 2, question 1: How did Fox catch a fish?",
          options: ["He put his tail in a hole in the ice and pulled out a fish.", "He used a fishing net from a boat.", "Bear caught it and gave it to him."],
          why: { "He used a fishing net from a boat.": "There is no boat or net. The lake was frozen.", "Bear caught it and gave it to him.": "Bear caught no fish at all." },
          ex: "Key words *Fox, catch, fish*: Fox *put his tail into the hole and pulled out a huge fish*." } },
        { k: "q", q: { type: "mcq", sk: "reading", topic: "bear", read: BEAR, prompt: "Activity 2, question 2: What happened to Bear's tail?",
          options: ["The water froze around it in the night, and it broke off when he pulled.", "A big fish bit it and swam away with it.", "Fox cut it off while Bear was sleeping."],
          why: { "A big fish bit it and swam away with it.": "There were no fish in Bear's hole: Fox chose that place on purpose.", "Fox cut it off while Bear was sleeping.": "Fox was at home in bed. The ice broke the tail." },
          ex: "The hole froze around the tail in the night. When Bear jumped up and pulled, the tail **broke off**.",
          retry: { type: "mcq", sk: "reading", read: BEAR, prompt: "What did Bear see when he turned round?", whyAll: "Read the last paragraph again: he did not see a fish.", options: ["his own tail, stuck in the ice", "a big fish on the ice", "Fox laughing in a tree"], ex: "He hoped to see a fish, but he saw **his own tail in the ice**." } } },
        { k: "q", q: { type: "mcq", sk: "reading", topic: "bear", read: BEAR, prompt: "Activity 2, question 3: Why do you think Fox wanted to trick Bear? Choose the answer the story supports best.",
          options: ["Bear was too proud of his tail and always showed it off.", "Bear had stolen Fox's fish.", "Fox wanted Bear to become his friend."],
          why: { "Bear had stolen Fox's fish.": "The story never says that Bear took Fox's fish.", "Fox wanted Bear to become his friend.": "A friend doesn't leave you in the ice all night!" },
          ex: "Question 3 asks for **your opinion** (*Why do you think…?*), but a good opinion uses the text: Fox saw Bear **waving his tail around** and **then** decided to trick him." } },
        { k: "q", q: { type: "truefalse", sk: "reading", topic: "bear", read: BEAR, prompt: "Fox stayed by the lake all night to watch Bear.", answer: false,
          ex: "Fox **crept** home and **curled up in his warm bed**. He came back the next morning.",
          retry: { type: "truefalse", sk: "reading", read: BEAR, prompt: "Bear was still waiting when Fox came back the next morning.", answer: true, ex: "Yes: Bear waited **patiently** all night." } } },
        { k: "q", q: { type: "find", sk: "reading", topic: "bear", text: B5, prompt: "The last sentence explains two things about bears. Tap the word that tells you how bears feel about foxes.", answer: ["hate"],
          ex: "*That is why all bears have short tails and **hate** foxes.* The story explains why something is the way it is." } },
        { k: "learn", tag: "Story 2", h: "Space Waste! (a comic strip, page 5)", body: [
          "*Space Waste!* is a **comic strip**: the story is told in 8 pictures (panels) with short texts and speech bubbles. It is from **Britain**, and it wants people to think about waste.",
          { table: COMIC },
          { note: "Described in different words for EPZ. Look at the real comic in your Classbook, page 5." }
        ] },
        { k: "q", q: { type: "mcq", sk: "reading", topic: "space", read: SPACE, prompt: "Activity 2, question 4: Why did the leaders and officials meet?",
          options: ["People were complaining, and they needed a new solution to the waste problem.", "They wanted to plan a trip to the moon.", "They wanted to choose the richest man in the world."],
          why: { "They wanted to plan a trip to the moon.": "The moon idea came **later**, from the scientist (panel 3).", "They wanted to choose the richest man in the world.": "The scientist became rich later, by selling his idea (panel 4)." },
          ex: "Panel 2: people were complaining, so they needed **a new solution to the world's waste problem**.",
          retry: { type: "mcq", sk: "reading", read: SPACE, prompt: "What was the problem on Earth in 2050?", whyAll: "Look at panel 1 again.", options: ["The Earth was filling up with rubbish.", "There was no water on Earth.", "The moon was too far away."], ex: "Panel 1: *the Earth was filling up with rubbish*." } } },
        { k: "q", q: { type: "mcq", sk: "reading", topic: "space", read: SPACE, prompt: "Activity 2, question 5: What did the scientist suggest?",
          options: ["To create a new moon just for storing rubbish", "To stop people buying new things", "To recycle all the old cars"],
          why: { "To stop people buying new things": "That would be a good idea, but the scientist did not suggest it. People kept buying!", "To recycle all the old cars": "The scientist did not talk about recycling." },
          ex: "Panel 3: *We can create a new moon, just for storing rubbish!*" } },
        { k: "q", q: { type: "mcq", sk: "reading", topic: "space", read: SPACE, prompt: "Activity 2, question 6: What happened to Earth?",
          options: ["The waste moon became so big that it pulled the Earth towards it, and they crashed.", "The Earth became clean again.", "People moved to live on the new moon."],
          why: { "The Earth became clean again.": "The waste problem got worse, not better.", "People moved to live on the new moon.": "The moon was made of rubbish. Nobody lived there." },
          ex: "Panels 7 and 8: the moon **pulled the Earth towards it** and… **Boooom!**",
          retry: { type: "mcq", sk: "reading", read: SPACE, prompt: "Why did the waste moon grow bigger and bigger?", whyAll: "Look at panel 6 again.", options: ["People continued to buy new goods and throw away old things.", "The scientist wanted a bigger moon.", "It was made of ice."], ex: "Panel 6: people **kept buying** and **throwing away**, so the moon grew." } } },
        { k: "q", q: { type: "truefalse", sk: "reading", topic: "space", read: SPACE, prompt: "The scientist became the richest man in the world.", answer: true,
          ex: "Panel 4: he sold his idea to governments and **became the richest man in the world**." } },
        { k: "q", q: { type: "order", sk: "scramble", topic: "space", read: SPACE, prompt: "Put the events of *Space Waste!* in order.",
          items: ["The Earth was full of rubbish.", "World leaders met to find a solution.", "A scientist suggested a moon for rubbish.", "Countries built the waste moon.", "The moon grew so big that it pulled the Earth."],
          ex: "Problem → meeting → idea → building the moon → disaster." } },
        { k: "q", q: { type: "mcq", sk: "reading", topic: "space", prompt: "Activity 2, question 7: What do you think would have been a better solution for the waste? Choose the best idea.",
          options: ["Buy fewer new things and recycle old ones.", "Build a second, bigger waste moon.", "Throw the rubbish into the sea."],
          why: { "Build a second, bigger waste moon.": "That is the same mistake again: the rubbish would still grow.", "Throw the rubbish into the sea.": "That moves the problem to the sea. It does not solve it." },
          ex: "There is no single right answer in class, but a good solution makes **less** waste: **buy less, reuse and recycle**." } }
      ] },

      /* ---------------------------------------------------------------- Stage 4 */
      { id: "s4", title: "Guided practice: direct and reported speech", skill: "grammar", about: "Activity 3: change sentences from the Bear story into reported speech, step by step, with hints.", steps: [
        { k: "learn", h: "Direct speech and reported speech", body: [
          "There are two ways to tell someone what a character said:",
          { table: [["", "What it is", "Example (Classbook page 5)"], ["Direct speech", "the **exact words**, inside speech marks “ ”", "Bear said, “I will do exactly as you say.”"], ["Reported speech", "we **report** the words: no speech marks", "Bear said that he would do exactly as the fox said."]] },
          "Stories use both. Direct speech makes a story lively. Reported speech is useful when you **retell** a story, for example in a summary."
        ] },
        { k: "learn", h: "Four steps (the box on page 5)", body: [
          "When the reporting verb is **said**, follow these steps:",
          { ul: ["**1 Remove** the speech marks.", "**2 Add** *that* (in speaking, we often leave it out).", "**3 Change the pronouns:** *I → he/she*, *my → his/her*, *you → the fox / him / her*.", "**4 Change the tense:** the present becomes the past."] },
          { ex: ["“**I will** do exactly as **you say**,” said Bear.", "→ Bear said **that he would** do exactly as **the fox said**."] },
          "Look at what changed: *I → he*, *will → would*, *you → the fox*, *say → said*."
        ] },
        { k: "q", q: { type: "sort", sk: "grammar", topic: "reported", prompt: "Direct or reported speech? Sort the sentences.",
          groups: [{ name: "Direct speech", items: ["“I'm fishing,” said Fox.", "Bear said, “Oh, yes.”", "“Now, Bear!” shouted Fox."] }, { name: "Reported speech", items: ["Fox said that he was fishing.", "Bear said that he would wait.", "Fox said he would shout."] }],
          ex: "Speech marks “ ” and the exact words → **direct** speech. No speech marks, often *that* → **reported** speech." } },
        { k: "learn", h: "How the tense and the pronouns change", body: [
          "Here are the changes you need for this lesson:",
          { table: CHANGES },
          { note: "The rule on page 5 says *change the present tense to the past tense*. In the same way, **will → would**, **can → could** and **has done → had done** (one step back in time)." }
        ] },
        { k: "q", q: { type: "match", sk: "grammar", topic: "reported", prompt: "Match the direct speech word with the reported speech word.",
          pairs: [["am", "was"], ["will", "would"], ["can", "could"], ["has grabbed", "had grabbed"], ["my", "his"]] } },
        { k: "q", q: { type: "mcq", sk: "grammar", topic: "reported", prompt: "Activity 3, sentence 1: “I'm fishing,” said Fox. Which is the correct reported speech? *(Hint: I'm = I am. Change I and am.)*",
          options: ["Fox said that he was fishing.", "Fox said that I was fishing.", "Fox said that he is fishing.", "Fox said that “he was fishing.”"],
          why: { "Fox said that I was fishing.": "Step 3: change the pronoun. Fox is talking about himself, so **I → he**.", "Fox said that he is fishing.": "Step 4: change the tense. **am/is → was**.", "Fox said that “he was fishing.”": "Step 1: remove the speech marks." },
          ex: "“I**'m** fishing” → Fox said that **he was** fishing." } },
        { k: "tip", h: "Don't forget the pronoun", wrong: "Fox said that I was fishing.", right: "Fox said that he was fishing.", body: [
          "In reported speech, *I* is not you, the writer. It is the **character**. So *I* becomes **he** or **she**, and *my* becomes **his** or **her**."
        ] },
        { k: "q", q: { type: "spot", sk: "correction", topic: "reported", sentence: "Fox said that he will hide and watch.", wrong: 4, fix: "would",
          ex: "**will → would** in reported speech: *Fox said that he **would** hide and watch.*",
          retry: { type: "spot", sk: "correction", sentence: "Bear said that I would do exactly as the fox said.", wrong: 3, fix: "he", ex: "Bear is talking about himself: **I → he**." } } },
        { k: "q", q: { type: "fill", sk: "grammar", topic: "reported", prompt: "Activity 3, sentence 2. Write it in reported speech: “I will hide and watch,” said Fox.", hint: "Fox said that he … hide and watch.",
          answer: "Fox said that he would hide and watch|Fox said he would hide and watch",
          ex: "**I → he**, **will → would**: *Fox said that he would hide and watch.*",
          retry: { type: "fill", sk: "grammar", prompt: "Write it in reported speech: “I will try,” said Bear.", hint: "Bear said that he … try.", answer: "Bear said that he would try|Bear said he would try", ex: "*Bear said that he **would** try.*" } } },
        { k: "learn", h: "Reporting a question: asked", body: [
          "Sentence 3 of Activity 3 is a **question**, and the verb is **asked**. Reported questions are a little different:",
          { ul: ["Keep the **question word** (*how, what, why, where*). We use it instead of *that*.", "Use **normal sentence order**: *how **he would** know*, not *how would he know*.", "**No question mark** at the end.", "Change the pronouns and the tenses as before."] },
          { ex: ["“**Where are you** going?” asked Bear.", "→ Bear asked Fox **where he was** going."] }
        ] },
        { k: "tip", h: "Normal word order in a reported question", wrong: "Bear asked how would he know.", right: "Bear asked how he would know.", body: [
          "After **asked**, the question becomes part of a statement: subject + verb (*he would*), and no question mark."
        ] },
        { k: "q", q: { type: "build", sk: "building", topic: "questions", prompt: "Activity 3, sentence 3: “But how will I know if a fish has grabbed my tail if my back is turned?” asked Bear. Build the reported question.",
          answer: "Bear asked how he would know if a fish had grabbed his tail if his back was turned.",
          ex: "**will → would**, **has grabbed → had grabbed**, **my → his**, **is → was**, and normal word order: *how **he would** know*.",
          retry: { type: "build", sk: "building", prompt: "“What are you doing?” asked Bear. Build the reported question.", answer: "Bear asked Fox what he was doing.", ex: "*are you doing → he was doing*, normal word order, no question mark." } } },
        { k: "q", q: { type: "mcq", sk: "grammar", topic: "questions", prompt: "“Why is your tail so short?” asked Fox. Which is correct?",
          options: ["Fox asked why Bear's tail was so short.", "Fox asked why was Bear's tail so short?", "Fox asked that why your tail is so short."],
          why: { "Fox asked why was Bear's tail so short?": "Use normal word order (*Bear's tail was*) and no question mark.", "Fox asked that why your tail is so short.": "Don't use *that* with a question word. Also change *your → Bear's* and *is → was*." },
          ex: "question word + subject + verb: *why **Bear's tail was** so short*." } }
      ] },

      /* ---------------------------------------------------------------- Stage 5 */
      { id: "s5", title: "Independent practice", skill: "grammar", about: "Report what the characters in Space Waste! said, answer questions on both stories without hints, and prepare for the Activity 4 discussion.", steps: [
        { k: "learn", h: "Now you try: without hints", body: [
          "In this stage there are **no hints**. Use the four steps: remove the speech marks, add *that*, change the pronouns, change the tense.",
          { note: "Did you notice? The retold Bear story in this lesson uses reported speech: *Fox told him that he was fishing… Fox said that he would hide and watch…*" }
        ] },
        { k: "q", q: { type: "fill", sk: "grammar", topic: "reported", prompt: "Write it in reported speech: “I'm fishing,” said Fox.",
          answer: "Fox said that he was fishing|Fox said he was fishing",
          ex: "**I am → he was**: *Fox said that he was fishing.*",
          retry: { type: "fill", sk: "grammar", prompt: "Write it in reported speech: “I'm hungry,” said Bear.", answer: "Bear said that he was hungry|Bear said he was hungry", ex: "**I am → he was**: *Bear said that he was hungry.*" } } },
        { k: "q", q: { type: "mcq", sk: "grammar", topic: "reported", prompt: "“We need to find a new solution,” said the officials. Which is correct?",
          options: ["The officials said that they needed to find a new solution.", "The officials said that we needed to find a new solution.", "The officials said that they need to find a new solution."],
          why: { "The officials said that we needed to find a new solution.": "The officials are talking about themselves: **we → they**.", "The officials said that they need to find a new solution.": "Change the tense: **need → needed**." },
          ex: "**we → they**, **need → needed**." } },
        { k: "q", q: { type: "spot", sk: "correction", topic: "reported", sentence: "The scientist said that he can create a new moon.", wrong: 5, fix: "could",
          ex: "**can → could**: *The scientist said that he **could** create a new moon.*",
          retry: { type: "spot", sk: "correction", sentence: "The leaders said that their problems will be over soon.", wrong: 6, fix: "would", ex: "**will → would**: *their problems **would** be over soon.*" } } },
        { k: "q", q: { type: "build", sk: "building", topic: "reported", prompt: "“Our waste problems will be over,” said the people. Build the sentence in reported speech.",
          answer: "The people said that their waste problems would be over.",
          ex: "**our → their**, **will → would**." } },
        { k: "q", q: { type: "fill", sk: "grammar", topic: "questions", prompt: "Write it in reported speech: “Where are you going?” asked Fox.",
          answer: "Fox asked where he was going|Fox asked where she was going|Fox asked where Bear was going|Fox asked Bear where he was going",
          ex: "question word + subject + verb, no question mark: *Fox asked where **he was** going.*",
          retry: { type: "fill", sk: "grammar", prompt: "Write it in reported speech: “What are you doing?” asked Bear.", answer: "Bear asked what he was doing|Bear asked Fox what he was doing|Bear asked what Fox was doing", ex: "*Bear asked what he was doing.* No *that*, no question mark." } } },
        { k: "q", q: { type: "truefalse", sk: "reading", topic: "bear", prompt: "*How the Bear Lost its Tail*: Fox took Bear to a place with a lot of fish.", answer: false,
          ex: "Fox **deliberately** took Bear to a place **which didn't have any fish**." } },
        { k: "q", q: { type: "mcq", sk: "reading", topic: "space", prompt: "*Space Waste!*: Who joined together to build the new moon?",
          options: ["governments and countries", "angry people with signs", "the scientist and his family"],
          whyAll: "Look at panel 5: *governments and countries joined together*.",
          ex: "Panel 5: **governments and countries** joined together to build the moon of rubbish." } },
        { k: "learn", tag: "Activity 4", h: "Get ready to discuss", body: [
          "In Activity 4 you discuss three points about **each** story. Here are sentence frames to help you:",
          { table: [["Point", "Useful sentence"], ["the **moral** of each story", "*I think the moral of… is that… because…*"], ["the **character** you liked most", "*I liked… the most because he/she…*"], ["the **story** you enjoyed most", "*I enjoyed… more than… because…*"]] },
          { ex: ["The book's speech bubble says: *I think Space Waste has a moral, because it teaches people to buy less and recycle more.*"] },
          { note: "There is no single right answer in a discussion. What matters is that you give a **reason** with *because*." }
        ] },
        { k: "q", q: { type: "mcq", sk: "reading", topic: "discuss", prompt: "Which could be a **moral** of *How the Bear Lost its Tail*?",
          options: ["Don't be too proud, and think before you believe someone.", "Bears are bigger than foxes.", "Lakes freeze in winter."],
          whyAll: "That is a fact or a detail. A moral is a lesson about how to live.",
          ex: "Bear was proud and believed Fox without thinking. A good moral: **don't be too proud** or **think before you trust someone**.",
          retry: { type: "mcq", sk: "reading", prompt: "Which is the moral of *Space Waste!*, as the speech bubble in Activity 4 says?", whyAll: "That is a detail from the comic, not the lesson it teaches.", options: ["Buy less and recycle more.", "Scientists become rich.", "The moon is made of rubbish."], ex: "*It teaches people to **buy less and recycle more**.*" } } },
        { k: "q", q: { type: "build", sk: "building", topic: "discuss", prompt: "Build a sentence for the discussion.", answer: "I liked Fox the most because he was very clever.",
          ex: "character + **because** + reason.",
          retry: { type: "build", sk: "building", prompt: "Build a sentence for the discussion.", answer: "I enjoyed Space Waste more because it is about a real problem.", ex: "story + **because** + reason." } } }
      ] },

      /* ---------------------------------------------------------------- Stage 6 */
      { id: "s6", title: "Lesson readiness challenge", skill: "reading", about: "Predict, read a new story, report what the characters said and write your opinion for the class discussion.", steps: [
        { k: "q", q: { type: "mcq", sk: "reading", topic: "predict", img: "🦚 🐦", prompt: "Before you read: the next story is called *The Proud Peacock*. The picture shows a peacock and a small sparrow. What is a good prediction?",
          options: ["The peacock is too proud and learns a lesson.", "The peacock and the sparrow go to school together.", "The sparrow becomes a peacock."],
          whyAll: "Use the title: the word *proud* is a clue.",
          ex: "*Proud* in the title is a clue: proud characters often **learn a lesson**, like Bear." } },
        { k: "read", tag: "Challenge story", h: "The Proud Peacock", body: PEACOCK.body.concat(["*Written for EPZ. This story is not in your Classbook.*"]) },
        { k: "q", q: { type: "mcq", sk: "reading", topic: "bear", read: PEACOCK, prompt: "Why couldn't the peacock escape into the tree?",
          options: ["He was too heavy to fly high.", "The sparrow stopped him.", "The tree was frozen."],
          whyAll: "Read the story again: find *tree* (a key word).",
          ex: "*The sparrow flew up into a tall tree, but the **heavy** peacock **could not fly high**.*" } },
        { k: "q", q: { type: "fill", sk: "grammar", topic: "reported", read: PEACOCK, prompt: "Write it in reported speech: “My feathers are the most beautiful in the world,” said the peacock.",
          answer: "The peacock said that his feathers were the most beautiful in the world|The peacock said his feathers were the most beautiful in the world",
          ex: "**my → his**, **are → were**.",
          retry: { type: "fill", sk: "grammar", prompt: "Write it in reported speech: “My tail is beautiful,” said Bear.", answer: "Bear said that his tail was beautiful|Bear said his tail was beautiful", ex: "**my → his**, **is → was**." } } },
        { k: "q", q: { type: "mcq", sk: "grammar", topic: "reported", read: PEACOCK, prompt: "“I don't need to fly,” said the peacock. Which is correct?",
          options: ["The peacock said that he didn't need to fly.", "The peacock said that he doesn't need to fly.", "The peacock said that I didn't need to fly."],
          why: { "The peacock said that he doesn't need to fly.": "Change the tense: **don't → didn't**.", "The peacock said that I didn't need to fly.": "Change the pronoun: **I → he**." },
          ex: "**don't → didn't**, **I → he**." } },
        { k: "q", q: { type: "spot", sk: "correction", topic: "reported", sentence: "The peacock said that he will never laugh at the sparrow again.", wrong: 5, fix: "would",
          ex: "**will → would**: *The peacock said that he **would** never laugh at the sparrow again.*" } },
        { k: "q", q: { type: "mcq", sk: "grammar", topic: "questions", read: PEACOCK, prompt: "“Can you fly over the trees?” the sparrow asked. Which is the correct reported question?",
          options: ["The sparrow asked if the peacock could fly over the trees.", "The sparrow asked can the peacock fly over the trees?", "The sparrow asked that the peacock can fly over the trees."],
          why: { "The sparrow asked can the peacock fly over the trees?": "Use normal word order and no question mark.", "The sparrow asked that the peacock can fly over the trees.": "Don't use *that* after *asked*, and **can → could**." },
          ex: "A **yes/no** question has no question word, so we use **if**: *asked **if** the peacock **could** fly*. (This is a helpful extra: Activity 3 only has a *how* question.)" } },
        { k: "q", q: { type: "mcq", sk: "reading", topic: "discuss", read: PEACOCK, prompt: "Which moral do *The Proud Peacock* and *How the Bear Lost its Tail* share?",
          options: ["Being too proud can get you into trouble.", "Birds are better than bears.", "Always sleep in a warm bed."],
          whyAll: "Think about what happened to the peacock and to Bear, and why.",
          ex: "Both characters were **too proud**, and both had a bad experience because of it." } },
        { k: "write", h: "Activity 4: Which character did you like the most, and which story did you enjoy the most? Why?", body: [
          "Write 3 or 4 sentences about *How the Bear Lost its Tail* and *Space Waste!*. Name a character and a story, and give reasons with **because**. You will use your sentences in the class discussion."
        ], checks: [{ t: "At least 25 words", min: 25 }, { t: "You name a character (Fox, Bear, the scientist…)", re: "\\bfox\\b|\\bbear\\b|scientist|official|leader|president" }, { t: "You name a story", re: "space waste|bear lost|lost its tail|bear story|the comic|\\bspace\\b" }, { t: "You give a reason with because", re: "\\bbecause\\b" }],
          model: "I liked Fox the most because he was very clever, even though his trick was unkind. I enjoyed *Space Waste!* more than the Bear story because it is about a real problem today. I think its moral is that we should buy less and recycle more." }
      ] }
    ],

    /* ---------------------------------------------------------------- final assessment: no hints, no second tries */
    assess: {
      topics: {
        vocab: { name: "The key words of the two stories (proud, trick, deliberately, solution…)", stage: "words" },
        predict: { name: "Making predictions and finding key words (Activity 1)", stage: "s1" },
        bear: { name: "Understanding How the Bear Lost its Tail", stage: "s3" },
        space: { name: "Understanding Space Waste!", stage: "s3" },
        reported: { name: "Reported speech with said (Activity 3)", stage: "s4" },
        questions: { name: "Reported questions with asked", stage: "s4" },
        discuss: { name: "Morals and opinions for the discussion (Activity 4)", stage: "s5" }
      },
      qs: [
        { type: "match", sk: "vocabulary", topic: "vocab", prompt: "Match each word with its meaning.",
          pairs: [["proud", "pleased with something you have"], ["deliberately", "on purpose"], ["solution", "a way to solve a problem"], ["recycle", "use old things again"], ["crept", "moved slowly and quietly"]] },
        { type: "mcq", sk: "vocabulary", topic: "vocab", prompt: "Fox decided to play a ___ on Bear.", why: { solution: "A **solution** solves a problem. Fox wanted to fool Bear.", prediction: "A **prediction** is a guess about the future." }, options: ["trick", "solution", "prediction"], ex: "play a **trick** on someone." },
        { type: "fill", sk: "vocabulary", topic: "vocab", prompt: "In 2050 the Earth was filling up with ___ . (things people throw away; starts with r)", answer: "rubbish", ex: "**Rubbish** = things you throw away." },
        { type: "mcq", sk: "reading", topic: "predict", prompt: "What does a reader do when he or she makes a **prediction**?", whyAll: "A prediction happens **before** you know the answer.", options: ["guesses what will happen in the story", "copies the title", "finds new words in a dictionary"], ex: "Prediction = a guess about what will happen." },
        { type: "mcq", sk: "reading", topic: "predict", prompt: "Question: *Why did the leaders and officials meet?* Which are the best key words?", whyAll: "*Why* and *did* are in many questions. Look for names, nouns and verbs.", options: ["leaders, officials, meet", "why, did, the", "did, and, meet"], ex: "Names, nouns and verbs are key words." },
        { type: "mcq", sk: "reading", topic: "bear", prompt: "*How the Bear Lost its Tail*: Why did Bear's tail break off?", why: { "A fish pulled it too hard.": "There were no fish in Bear's hole.", "Fox bit it.": "Fox was at home in bed." }, options: ["The water froze around it in the night.", "A fish pulled it too hard.", "Fox bit it."], ex: "The hole froze around the tail, so it broke when Bear pulled." },
        { type: "truefalse", sk: "reading", topic: "bear", prompt: "*How the Bear Lost its Tail*: Fox went home and slept while Bear waited by the hole.", answer: true, ex: "Fox crept home and curled up in his warm bed." },
        { type: "order", sk: "scramble", topic: "bear", prompt: "Put the events of the Bear story in order.", items: ["Fox caught a fish through a hole in the ice.", "Fox told Bear to put his tail in a new hole.", "Bear waited all night.", "Bear's tail broke off in the ice."], ex: "Fish → the trick → waiting → the tail breaks." },
        { type: "mcq", sk: "reading", topic: "space", prompt: "*Space Waste!*: What did the scientist suggest?", whyAll: "Look at panel 3: the scientist's idea was about the moon.", options: ["to create a new moon for storing rubbish", "to recycle everything", "to stop buying new things"], ex: "Panel 3: a new moon, just for storing rubbish." },
        { type: "mcq", sk: "reading", topic: "space", prompt: "*Space Waste!*: What happened in the end?", whyAll: "Look at panels 7 and 8.", options: ["The waste moon pulled the Earth towards it and they crashed.", "The Earth became clean.", "People moved to the waste moon."], ex: "The moon got so big that it pulled the Earth, and… Boooom!" },
        { type: "fill", sk: "grammar", topic: "reported", prompt: "Write it in reported speech: “I'm fishing,” said Fox.", answer: "Fox said that he was fishing|Fox said he was fishing", ex: "*Fox said that he was fishing.*" },
        { type: "spot", sk: "correction", topic: "reported", sentence: "Fox said that he will hide and watch.", wrong: 4, fix: "would", ex: "will → **would**." },
        { type: "mcq", sk: "grammar", topic: "reported", prompt: "“We can build a new moon,” said the leaders. Which is correct?", why: { "The leaders said that we could build a new moon.": "Change the pronoun: **we → they**.", "The leaders said that they can build a new moon.": "Change the tense: **can → could**." }, options: ["The leaders said that they could build a new moon.", "The leaders said that we could build a new moon.", "The leaders said that they can build a new moon."], ex: "we → **they**, can → **could**." },
        { type: "build", sk: "building", topic: "questions", prompt: "“How will I know?” asked Bear. Build the reported question.", answer: "Bear asked how he would know.", ex: "question word + subject + verb: *how he would know*." },
        { type: "mcq", sk: "grammar", topic: "questions", prompt: "“What are you doing?” asked Bear. Which is correct?", why: { "Bear asked what was Fox doing?": "Use normal word order (*Fox was doing*) and no question mark.", "Bear asked that what Fox is doing.": "Don't use *that* with a question word, and **is → was**." }, options: ["Bear asked what Fox was doing.", "Bear asked what was Fox doing?", "Bear asked that what Fox is doing."], ex: "*Bear asked what Fox was doing.*" },
        { type: "mcq", sk: "reading", topic: "discuss", prompt: "The book's speech bubble says *Space Waste* has a moral. What is it?", whyAll: "That is a detail from the comic, not the lesson it teaches.", options: ["People should buy less and recycle more.", "Scientists are always right.", "The moon is very big."], ex: "*It teaches people to buy less and recycle more.*" }
      ]
    }
  });
})();
