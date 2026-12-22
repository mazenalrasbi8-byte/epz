/* Grade 10B Classbook, Unit 1 Stories, Lesson 1: Overview (Classbook pages 2-3).
   Source: English for Me Grade 10 Semester B Classbook, pages 2-3:
     Activity 1 Read and sort (Type of story / Parts of a story / Characters / Setting),
     Activity 2 Find and match (pictures a-d: How the Bear Lost its Tail, A Little Knowledge is Dangerous, The Kraken, Space Waste!),
     Activity 3 Read and discuss (the text "Stories"; words in bold: stories, storytelling, genres, legend, morals, setting, characters, plot).
   The book's texts are not copied: explanations and reading texts are written in our own words.
   Example stories marked "not from the Classbook" are written for EPZ.
   Question shapes (book10/book.js): the first option of a multiple choice is the right one (the player shuffles).
   ex = the rule shown after the answer, why = what is wrong with a chosen option, retry = another question on the same idea, shown after a mistake. */
(function () {
  var TEXT = {
    title: "Stories (based on Classbook page 3)",
    body: [
      "People have been telling stories for thousands of years, and stories are part of every culture. Long before there were books, people told stories in poems, songs and dances. Later they wrote them down. We tell stories for two reasons: to educate people and to entertain them.",
      "There are many story genres. Three of them are legends, adventure stories and stories with a moral.",
      "All stories share three features. First, a story has a setting: the place where it happens. Second, it has characters: the people or animals in it. Third, it has a plot: the events of the story. The plot starts at the beginning, reaches the climax, which is the most exciting part, and finishes with the resolution.",
      "*Written in different words for EPZ. Read the real text in your Classbook, page 3.*"
    ]
  };
  var P1 = "People have been telling stories for thousands of years, and stories are part of every culture. Long before there were books, people told stories in poems, songs and dances. Later they wrote them down. We tell stories for two reasons: to educate people and to entertain them.";
  var P2 = "There are many story genres. Three of them are legends, adventure stories and stories with a moral.";
  var P3 = "All stories share three features. First, a story has a setting: the place where it happens. Second, it has characters: the people or animals in it. Third, it has a plot: the events of the story. The plot starts at the beginning, reaches the climax, which is the most exciting part, and finishes with the resolution.";

  var FALCON = {
    title: "Example story: The Lost Falcon (not from the Classbook)",
    body: ["Long ago, in a village near the mountains of Oman, a boy called Hamad looked after his father's falcon. One windy afternoon, the falcon flew away and did not come back. Hamad searched the wadi until it was dark. Suddenly, he heard a cry from the top of a tall rock. The falcon was stuck in a bush! Hamad climbed carefully, freed the bird and carried it home. From that day, he always checked the weather before he flew the falcon."]
  };
  var CAMEL = {
    title: "Challenge story: The Merchant and the Camel (not from the Classbook)",
    body: ["Long ago, a rich merchant crossed the desert with his old camel, Rabia. Every evening he complained, “You are too slow!” One night, a terrible sandstorm began. The merchant could not see the path and he was very afraid. But Rabia knew the desert well. She walked slowly and carefully through the storm and found a small oasis. In the morning, the merchant gave her his best dates and said, “I was wrong. Slow and wise is better than fast and lost.”"]
  };
  var CROW = {
    title: "Example story: The Thirsty Crow (an old fable, not from the Classbook)",
    body: ["On a very hot day, a thirsty crow found a jug with a little water at the bottom. Its beak could not reach the water. The crow thought hard. Then it picked up small stones and dropped them into the jug, one by one. Slowly, the water rose to the top, and at last the crow could drink."]
  };

  var PLOT_SVG = '<svg viewBox="0 0 360 170" role="img" aria-label="The plot as a mountain: the beginning at the bottom left, the climax at the top, the resolution at the bottom right">' +
    '<path d="M20 150 L180 30 L340 150" style="fill:none;stroke:var(--brand);stroke-width:5;stroke-linecap:round;stroke-linejoin:round"/>' +
    '<circle cx="30" cy="143" r="9" style="fill:var(--good)"/><circle cx="180" cy="30" r="11" style="fill:var(--sun)"/><circle cx="330" cy="143" r="9" style="fill:var(--brand)"/>' +
    '<text x="12" y="128" style="fill:var(--ink);font:700 15px Lexend,sans-serif">Beginning</text>' +
    '<text x="180" y="14" text-anchor="middle" style="fill:var(--ink);font:700 15px Lexend,sans-serif">Climax</text>' +
    '<text x="348" y="128" text-anchor="end" style="fill:var(--ink);font:700 15px Lexend,sans-serif">Resolution</text>' +
    '<text x="70" y="166" style="fill:var(--muted);font:12px Lexend,sans-serif">meet the characters</text>' +
    '<text x="180" y="62" text-anchor="middle" style="fill:var(--muted);font:12px Lexend,sans-serif">most exciting part</text>' +
    '<text x="290" y="166" text-anchor="end" style="fill:var(--muted);font:12px Lexend,sans-serif">the problem is solved</text></svg>';

  EPZ_B10.add({
    id: "u1-1",
    title: "Overview",
    skill: "reading",
    intro: "The first lesson of **Unit 1: Stories**. Learn the different **types of story** and the **three things every story needs**, so you are ready for Activities 1, 2 and 3 on pages 2 and 3.",
    goals: [
      "**Activity 1:** sort story words into four groups: *type of story*, *parts of a story*, *characters* and *setting*.",
      "**Activity 2:** match pictures with the stories you will meet in Unit 1.",
      "**Activity 3:** read the text *Stories*, say how people tell stories and name the **three features** every story has.",
      "Understand and say the new words: **story, storytelling, genre, legend, moral, setting, character, plot**.",
      "Talk about your **favourite story genre** and say why you like it."
    ],
    ready: "In class you can now sort the words in Activity 1, find the stories in Activity 2 and answer the questions in Activity 3. Take your sentences about your favourite genre with you.",

    words: {
      story: { w: "story", ipa: "ˈstɔːri", pos: "noun (plural: stories)", def: "a description of events, real or imagined, told to entertain or teach people", ar: "قِصّة", ex: "My grandfather told us a *story* about a brave sailor.", pic: "📖", src: "book" },
      storytelling: { w: "storytelling", ipa: "ˈstɔːritelɪŋ", pos: "noun", def: "the activity of telling or writing stories", ar: "سَرْد القصص", ex: "*Storytelling* is an old tradition in Oman and in many other cultures.", pic: "🗣️", src: "book" },
      educate: { w: "educate", ipa: "ˈedʒukeɪt", pos: "verb", def: "to teach someone", ar: "يُعلِّم / يُثقِّف", ex: "Stories with a moral *educate* children about right and wrong.", pic: "🎓", src: "text" },
      entertain: { w: "entertain", ipa: "ˌentəˈteɪn", pos: "verb", def: "to make people enjoy themselves and feel interested", ar: "يُسَلّي / يُمْتِع", ex: "Funny stories *entertain* children and adults.", pic: "😄", src: "text" },
      genre: { w: "genre", ipa: "ˈʒɒnrə", pos: "noun (plural: genres)", def: "a type of story, film, music or art", ar: "نَوْع أدبي", ex: "Adventure is my favourite *genre*.", pic: "🗂️", src: "book", note: "Say it like the French: the first sound is like the *s* in *television* /ʒ/." },
      legend: { w: "legend", ipa: "ˈledʒənd", pos: "noun", def: "a very old story from the past that may or may not be true", ar: "أُسطورة", ex: "There is a *legend* about a treasure hidden in the old fort.", pic: "📜", src: "book" },
      fable: { w: "fable", ipa: "ˈfeɪbl", pos: "noun", def: "a short story, often with animals as characters, that teaches a lesson", ar: "حِكاية رَمزية (على لسان الحيوان)", ex: "In the *fable*, a slow tortoise wins a race against a fast rabbit.", pic: "🐢", src: "text", note: "In your Classbook: Activity 1 (Type of story)." },
      mystery: { w: "mystery", ipa: "ˈmɪstri", pos: "noun", def: "a story about a crime or a strange event that is explained at the end", ar: "قصة غُموض / لُغز", ex: "I couldn't stop reading the *mystery* until I knew who took the ring.", pic: "🔍", src: "text", note: "In your Classbook: Activity 1 (Type of story)." },
      comedy: { w: "comedy", ipa: "ˈkɒmədi", pos: "noun", def: "a funny story, play or film that makes people laugh", ar: "كوميديا (قصة مضحكة)", ex: "We laughed all evening at the *comedy*.", pic: "😂", src: "text", note: "In your Classbook: Activity 1 (Type of story)." },
      adventure: { w: "adventure", ipa: "ədˈventʃə(r)", pos: "noun", def: "an exciting story about dangerous or unusual journeys and events", ar: "مُغامَرة", ex: "In the *adventure*, the sailors travel to an unknown island.", pic: "🧭", src: "text" },
      moral: { w: "moral", ipa: "ˈmɒrəl", pos: "noun (plural: morals)", def: "the lesson about right and wrong that a story teaches", ar: "العِبرة / المَغزى", ex: "The *moral* of the story is that we should always tell the truth.", pic: "💡", src: "book" },
      setting: { w: "setting", ipa: "ˈsetɪŋ", pos: "noun", def: "where a story takes place (and often when)", ar: "مكان القصة وزمانها", ex: "The *setting* of the story is a small village in the mountains, long ago.", pic: "🏞️", src: "book" },
      character: { w: "character", ipa: "ˈkærəktə(r)", pos: "noun (plural: characters)", def: "a person or an animal in a story", ar: "شَخصِيّة", ex: "The fox is the clever *character* in the story.", pic: "🦊", src: "book", note: "The *ch* sounds like /k/, as in *school*." },
      plot: { w: "plot", ipa: "plɒt", pos: "noun", def: "the events in a story, from the beginning to the end", ar: "الحَبْكة (أحداث القصة)", ex: "The *plot* is exciting: a ship is lost, a monster attacks and the crew escapes.", pic: "🧵", src: "book" },
      climax: { w: "climax", ipa: "ˈklaɪmæks", pos: "noun", def: "the most exciting or important part of a story", ar: "ذِروة الأحداث", ex: "At the *climax*, the monster attacks the ship.", pic: "⛰️", src: "text" },
      resolution: { w: "resolution", ipa: "ˌrezəˈluːʃn", pos: "noun", def: "the end of a story, when the problem is solved", ar: "الحَلّ (نهاية الأحداث)", ex: "In the *resolution*, the sailors return home safely.", pic: "✅", src: "text" }
    },

    stages: [
      /* ---------------------------------------------------------------- Stage 1 */
      { id: "s1", title: "Lesson introduction", skill: "reading", about: "What stories are, how and why people tell them, and your first four words.", steps: [
        { k: "learn", tag: "Unit 1: Stories", h: "Welcome to Unit 1: Stories", body: [
          "Everyone loves a good story. In this unit you will **read**, **listen to**, **tell** and **write** stories.",
          "This lesson is the **Overview** of the unit (Classbook pages 2 and 3). In class you will:",
          { ul: ["sort story words into four groups (Activity 1)", "match pictures with the stories of Unit 1 (Activity 2)", "read a short text called *Stories* and talk about it (Activity 3)"] },
          { note: "Think: which stories do you already know? Stories your grandparents told you, *Sinbad the Sailor*, a film you enjoyed… You already know a lot about stories!" }
        ] },
        { k: "learn", h: "How and why do people tell stories?", body: [
          "People have told stories for **thousands of years**, in every culture and language. And stories are not only in books. People tell stories through:",
          { cards: [["📝", "poems", "words with rhythm"], ["🎵", "songs", "words and music"], ["💃", "dances", "movement"], ["✍️", "writing", "books, comics, articles"]] },
          "**Why** do we tell stories? For two reasons: stories **educate** us (they teach us something) and they **entertain** us (we enjoy them)."
        ] },
        { k: "words", ids: ["story", "storytelling", "educate", "entertain"] },
        { k: "q", q: { type: "mcq", sk: "vocabulary", topic: "vocab", prompt: "Which sentence is about **storytelling**?",
          whyAll: "Buying bread or repairing cars is not telling a story.",
          options: ["My uncle tells us exciting tales every Friday evening.", "My uncle repairs cars every Friday evening.", "My uncle buys bread every Friday evening."],
          ex: "**Storytelling** is the activity of telling (or writing) stories.",
          retry: { type: "mcq", sk: "vocabulary", prompt: "Which person is doing **storytelling**?", whyAll: "Washing a car or doing homework is not telling a story.", options: ["A grandmother telling a tale about a clever fox", "A boy washing his father's car", "A girl doing her maths homework"], ex: "Telling a tale = storytelling." } } },
        { k: "q", q: { type: "mcq", sk: "vocabulary", topic: "vocab", prompt: "The funny film made everyone laugh. It really ___ us.",
          options: ["entertained", "educated", "explained"],
          why: { educated: "**Educate** means *teach*. Laughing is about enjoying, not learning.", explained: "**Explain** means *make something clear*. It does not mean *make people laugh*." },
          ex: "**Entertain** = make people enjoy themselves.",
          retry: { type: "mcq", sk: "vocabulary", prompt: "The story taught us why we must save water. It ___ us about the environment.", why: { entertained: "**Entertain** means *make people enjoy themselves*. Here the story *taught* us something.", laughed: "We cannot say *laughed us*. Also, the story taught us something." }, options: ["educated", "entertained", "laughed"], ex: "**Educate** = teach. The story *taught* us something, so it educated us." } } },
        { k: "q", q: { type: "truefalse", sk: "reading", topic: "purpose", prompt: "People only tell stories by writing them in books.", answer: false,
          ex: "People also tell stories through **poems**, **songs** and **dances**.",
          retry: { type: "truefalse", sk: "reading", prompt: "A story can teach us something and also make us enjoy ourselves.", answer: true, ex: "Stories **educate** and **entertain** us." } } },
        { k: "q", q: { type: "match", sk: "vocabulary", topic: "vocab", prompt: "Match each word with its meaning.",
          pairs: [["story", "events, real or imagined, told to people"], ["storytelling", "the activity of telling stories"], ["educate", "to teach"], ["entertain", "to make people enjoy themselves"]] } },
        { k: "q", q: { type: "mcq", sk: "listening", topic: "vocab", prompt: "Press **Listen**. Which word do you hear?", whyAll: "Press **Listen** again. Listen to the first sound and count the parts (syllables) of the word.", listen: "storytelling",
          options: ["storytelling", "story", "entertain"], ex: "You heard **storytelling** /ˈstɔːritelɪŋ/: *story* + *telling*.",
          retry: { type: "mcq", sk: "listening", prompt: "Press **Listen**. Which word do you hear?", whyAll: "Press **Listen** again. Listen to the first sound and count the parts (syllables) of the word.", listen: "entertain", options: ["entertain", "educate", "explain"], ex: "You heard **entertain** /ˌentəˈteɪn/. The stress is on the last part: en-ter-**TAIN**." } } }
      ] },

      /* ---------------------------------------------------------------- Stage 2 */
      { id: "s2", title: "Vocabulary: types of story", skill: "vocabulary", about: "Genres: legend, fable, mystery, comedy and adventure, and what a moral is.", steps: [
        { k: "learn", h: "What is a genre?", body: [
          "A **genre** /ˈʒɒnrə/ is a *type* of story. Food can be sweet, salty or spicy. In the same way, stories can be funny, scary, exciting…",
          "Knowing the genre helps you guess what will happen. In a comedy you expect to laugh. In a mystery you expect a question to be answered at the end.",
          { note: "The text on page 3 names three genres: **legend**, **adventure** and stories with **morals**. Activity 1 on page 2 adds **mystery**, **comedy** and **fable**." }
        ] },
        { k: "words", ids: ["genre", "legend", "fable"] },
        { k: "q", q: { type: "match", sk: "vocabulary", topic: "genres", prompt: "Match each word with its meaning.",
          pairs: [["genre", "a type of story"], ["legend", "a very old story that may or may not be true"], ["fable", "a short story, often with animals, that teaches a lesson"]] } },
        { k: "q", q: { type: "mcq", sk: "vocabulary", topic: "genres", img: "🐢 🐇", prompt: "A slow tortoise beats a fast rabbit in a race. The story teaches us not to be too proud. What genre is it?",
          options: ["a fable", "a mystery", "a comedy"],
          why: { "a mystery": "A mystery is about a crime or a strange event that is explained at the end.", "a comedy": "A comedy is mainly there to make us laugh." },
          ex: "Animal characters + a lesson = a **fable**.",
          retry: { type: "mcq", sk: "vocabulary", img: "🐜 🦗", prompt: "A hard-working ant saves food for the winter. A lazy grasshopper plays all summer and is hungry in winter. What genre is it?", whyAll: "Animals as characters and a lesson at the end: that is a **fable**.", options: ["a fable", "an adventure", "a legend"], ex: "Animals as characters and a lesson at the end: it is a **fable**." } } },
        { k: "words", ids: ["mystery", "comedy", "adventure"] },
        { k: "q", q: { type: "mcq", whyAll: "Look for the clues: a **mystery** has a puzzle to solve, a **comedy** is funny, a **fable** has animals and teaches a lesson, an **adventure** has an exciting journey.", sk: "vocabulary", topic: "genres", img: "🔍", prompt: "A famous painting disappears from a museum. A detective follows the clues and finds out who took it. What genre is this?",
          options: ["a mystery", "a comedy", "a fable"], ex: "A crime or a strange event that is explained at the end = a **mystery**.",
          retry: { type: "mcq", whyAll: "Look for the clues: a **mystery** has a puzzle to solve, a **comedy** is funny, a **fable** has animals and teaches a lesson, an **adventure** has an exciting journey.", sk: "vocabulary", img: "🏚️", prompt: "Strange lights appear in an empty house every night. At the end of the story, we find out why. What genre is it?", options: ["a mystery", "a comedy", "a fable"], ex: "A strange event explained at the end = a **mystery**." } } },
        { k: "q", q: { type: "fill", sk: "vocabulary", topic: "genres", prompt: "We laughed from the beginning to the end. It was a great ___ .", hint: "It starts with c: c _ _ _ _ _", answer: "comedy",
          ex: "A funny story, play or film = a **comedy**.",
          retry: { type: "fill", sk: "vocabulary", prompt: "My little brother laughed until he cried. The film was a ___ .", hint: "c _ _ _ _ _", answer: "comedy", ex: "Funny + laughing = **comedy**." } } },
        { k: "q", q: { type: "mcq", whyAll: "Look for the clues: a **mystery** has a puzzle to solve, a **comedy** is funny, a **fable** has animals and teaches a lesson, an **adventure** has an exciting journey.", sk: "vocabulary", topic: "genres", img: "🧭", prompt: "Three friends sail to an unknown island, escape from a storm and find a hidden cave. This story is an ___ .",
          options: ["adventure", "fable", "comedy"], ex: "Dangerous or unusual journeys and events = an **adventure**.",
          retry: { type: "mcq", whyAll: "Look for the clues: a **mystery** has a puzzle to solve, a **comedy** is funny, a **fable** has animals and teaches a lesson, an **adventure** has an exciting journey.", sk: "vocabulary", prompt: "A young pilot flies across the desert, lands in a sandstorm and searches for water. It is an ___ .", options: ["adventure", "fable", "comedy"], ex: "An exciting, dangerous journey = an **adventure**." } } },
        { k: "learn", h: "Stories with a moral", body: [
          "Many stories teach us a lesson about right and wrong. This lesson is the **moral** of the story. It is often clear at the end.",
          { ex: ["**Story:** A fast rabbit stops to sleep during a race, and a slow tortoise wins.", "**Moral:** Slow and steady wins the race. Don't be too proud."] },
          "Fables and many old stories have a moral. When you discuss a story in class, you can say: *The moral of the story is that…*"
        ] },
        { k: "words", ids: ["moral"] },
        { k: "tip", h: "moral or morale?", wrong: "The morale of the story is: always tell the truth.", right: "The moral of the story is: always tell the truth.", body: [
          "**moral** /ˈmɒrəl/ = the lesson of a story. **morale** /məˈrɑːl/ = how confident and happy a team or group feels. They look alike, but they are different words."
        ] },
        { k: "q", q: { type: "mcq", sk: "reading", topic: "genres", prompt: "The ant works hard all summer. The grasshopper plays and is hungry in winter. What is the **moral**?",
          ex: "The **moral** is the lesson a story teaches about how to live.",
          options: ["Work hard today and you will be ready for difficult times.", "Grasshoppers are better at music than ants.", "Winter is colder than summer."],
          whyAll: "A moral is a lesson about how to live, not a detail from the story.",
          retry: { type: "mcq", sk: "reading", prompt: "A boy shouts “Wolf!” as a joke many times. When a real wolf comes, nobody believes him. What is the **moral**?", whyAll: "That is a detail from the story, not the lesson it teaches.", options: ["If you tell lies, people will not believe you when you tell the truth.", "Wolves are dangerous animals.", "Boys like to shout."], ex: "The moral is the lesson: lying makes people stop trusting you." } } },
        { k: "q", q: { type: "match", sk: "vocabulary", topic: "genres", prompt: "Match each picture with a word.",
          pairs: [["🐢 🐇", "fable"], ["🔍", "mystery"], ["😂", "comedy"], ["🧭", "adventure"], ["💡", "moral"]] } }
      ] },

      /* ---------------------------------------------------------------- Stage 3 */
      { id: "s3", title: "The three features of every story", skill: "reading", about: "Setting, characters and plot, the parts of a plot, and the four groups of Activity 1.", steps: [
        { k: "learn", h: "Every story needs three things", body: [
          "Stories can be very different, but the text on page 3 says that **all stories have three things in common**:",
          { cards: [["🏞️", "Setting", "where the story takes place"], ["🦊", "Characters", "the people or animals in the story"], ["🧵", "Plot", "the events in the story"]] },
          "For any story you can ask: **Where?** (setting) **Who?** (characters) **What happens?** (plot)"
        ] },
        { k: "words", ids: ["setting", "character", "plot"] },
        { k: "q", q: { type: "mcq", sk: "reading", topic: "features", prompt: "“A small fishing village by the sea, many years ago.” This describes the story's ___ .",
          options: ["setting", "characters", "plot"],
          why: { characters: "Characters are people or animals. A village is a place.", plot: "The plot is the events: what happens. A village is a place." },
          ex: "Where (and when) the story takes place = the **setting**.",
          retry: { type: "mcq", whyAll: "Is it people or animals (characters), a place and a time (setting), or what happens (plot)?", sk: "reading", prompt: "“A frozen lake on a cold winter day.” This is the story's ___ .", options: ["setting", "characters", "plot"], ex: "A place and a time = the **setting**." } } },
        { k: "q", q: { type: "mcq", sk: "reading", topic: "features", prompt: "Which of these is a **character**?",
          whyAll: "A stormy ocean or a dark forest is a place, so it is part of the **setting**. The climax and the end are parts of the **plot**.",
          options: ["a clever fox", "a dark forest", "the end of the story"],
          why: { "a dark forest": "A forest is a place, so it is part of the setting.", "the end of the story": "The end is a part of the plot." },
          ex: "Characters are the **people or animals** in a story.",
          retry: { type: "mcq", sk: "reading", prompt: "Which of these is a **character**?", whyAll: "A stormy ocean or a dark forest is a place, so it is part of the **setting**. The climax and the end are parts of the **plot**.", options: ["a brave captain", "a stormy ocean", "the climax"], ex: "A captain is a person, so he is a character." } } },
        { k: "tip", h: "The setting is not the people", wrong: "The setting of the story is the fox and the bear.", right: "The characters are the fox and the bear. The setting is a frozen lake in winter.", body: [
          "The **setting** is *where* the story takes place. It often includes *when* too: *The Kraken*, on page 11, starts in the year 1752.",
          "People and animals are always **characters**, not the setting."
        ] },
        { k: "learn", h: "The plot: from beginning to end", body: [
          "The **plot** is the events of the story, in order. The text on page 3 describes it in three steps:",
          { svg: PLOT_SVG },
          { ul: ["**Beginning:** we meet the characters and the setting, and something starts to happen.", "**Climax:** the most exciting part. The problem is at its biggest.", "**Resolution:** the ending. The problem is solved and the story finishes."] },
          { note: "Later in this unit (the Writing lesson) you will learn two more parts of a plot: **rising action** and **falling action**." }
        ] },
        { k: "words", ids: ["climax", "resolution"] },
        { k: "read", tag: "Example story", h: "The Lost Falcon", body: FALCON.body.concat(["*Written for EPZ. This story is not in your Classbook.*"]) },
        { k: "q", q: { type: "mcq", sk: "reading", topic: "features", read: FALCON, prompt: "What is the **setting** of *The Lost Falcon*?",
          whyAll: "Read the first sentence of the story again: it tells you where and when.",
          options: ["a village near the mountains, long ago", "a big city today", "a ship on the ocean"], ex: "The story begins: *Long ago, in a village near the mountains of Oman*." } },
        { k: "q", q: { type: "order", sk: "scramble", topic: "plot", read: FALCON, prompt: "Put the events of *The Lost Falcon* in order.",
          items: ["The falcon flew away on a windy afternoon.", "Hamad searched the wadi until it was dark.", "Hamad found the falcon stuck in a bush on a tall rock.", "Hamad freed the bird and carried it home."],
          ex: "A plot is a list of events **in order**: what happens first, next and at the end." } },
        { k: "q", q: { type: "mcq", sk: "reading", topic: "plot", read: FALCON, prompt: "Which part is the **climax** of *The Lost Falcon*?",
          options: ["Hamad climbs the tall rock to free the falcon stuck in a bush.", "Hamad looks after his father's falcon.", "From that day, Hamad always checked the weather."],
          why: { "Hamad looks after his father's falcon.": "This is the **beginning**: it introduces the character and the setting.", "From that day, Hamad always checked the weather.": "This is the **resolution**: the end of the story." },
          ex: "The **climax** is the most exciting moment, when the problem is at its biggest.",
          retry: { type: "mcq", sk: "reading", prompt: "A ship is lost at sea. Then a sea monster attacks it. In the end the sailors get home. Which part is the **climax**?", why: { "The ship is lost at sea.": "This is the **beginning**: the problem starts.", "The sailors get home.": "This is the **resolution**: the end of the story." }, options: ["The sea monster attacks the ship.", "The ship is lost at sea.", "The sailors get home."], ex: "The monster attack is the most exciting part = the **climax**. Getting home is the **resolution**." } } },
        { k: "learn", h: "Get ready for Activity 1: four groups of story words", body: [
          "In Activity 1 you sort words into four groups. Here is what each group means:",
          { table: [["Group", "What it means", "Example"], ["1 Type of story", "a genre", "a legend"], ["2 Parts of a story", "where we are in the plot", "the climax"], ["3 Characters", "who is in the story", "a king"], ["4 Setting", "where the story happens", "a desert"]] },
          { note: "Ask yourself: is the word a **kind** of story, a **part** of a story, a **who** or a **where**?" }
        ] },
        { k: "q", q: { type: "sort", sk: "vocabulary", topic: "sort", prompt: "Classbook Activity 1: sort the words into the four groups.",
          groups: [{ name: "Type of story", items: ["mystery", "comedy", "fable"] }, { name: "Parts of a story", items: ["beginning", "middle", "end"] }, { name: "Characters", items: ["animals", "people", "monster", "Sinbad"] }, { name: "Setting", items: ["forest", "city", "ocean"] }],
          ex: "**Sinbad** is a famous sailor from old Arabic stories, so he is a character. **Forest, city** and **ocean** are places, so they are settings.",
          retry: { type: "sort", sk: "vocabulary", prompt: "Try again with new words: sort them into the four groups.",
            groups: [{ name: "Type of story", items: ["adventure", "legend"] }, { name: "Parts of a story", items: ["climax", "resolution"] }, { name: "Characters", items: ["a princess", "a lion", "a pirate"] }, { name: "Setting", items: ["a castle", "a mountain"] }],
            ex: "Kind of story → type. Part of the plot → parts. Who → characters. Where → setting." } } },
        { k: "q", q: { type: "mcq", sk: "vocabulary", topic: "sort", prompt: "Activity 1 also asks you to add one more word to each group. Which word can you add to **Setting**?",
          options: ["desert", "comedy", "climax", "hero"],
          why: { comedy: "A comedy is a **type of story**.", climax: "The climax is a **part of a story**.", hero: "A hero is a person, so a **character**." },
          ex: "A desert is a place, so it belongs to **Setting**.",
          retry: { type: "mcq", sk: "vocabulary", prompt: "Which word can you add to **Characters**?", why: { "a village": "A village is a place, so it goes in **Setting**.", "a fable": "A fable is a **type of story**.", "the beginning": "The beginning is a **part of a story**." }, options: ["a king", "a village", "a fable", "the beginning"], ex: "A king is a person, so he is a character." } } }
      ] },

      /* ---------------------------------------------------------------- Stage 4 */
      { id: "s4", title: "Guided practice: reading about stories", skill: "reading", about: "Read a short text like the one in Activity 3 and answer questions, with hints to help you.", steps: [
        { k: "read", tag: "Read", h: "Stories", body: TEXT.body.slice(0, 3), src: "Written in different words for EPZ, based on the text *Stories* on page 3. Read the real text in your Classbook too." },
        { k: "q", q: { type: "truefalse", sk: "reading", topic: "purpose", read: TEXT, prompt: "Before there were books, people told stories in poems, songs and dances. *(Hint: look at paragraph 1.)*", answer: true,
          ex: "Paragraph 1: *Long before there were books, people told stories in poems, songs and dances.*",
          retry: { type: "truefalse", sk: "reading", read: TEXT, prompt: "We tell stories only to entertain people. *(Hint: read the end of paragraph 1.)*", answer: false, ex: "We tell stories to **educate** people **and** to **entertain** them: two reasons." } } },
        { k: "q", q: { type: "mcq", sk: "reading", topic: "purpose", read: TEXT, prompt: "Activity 3, question 1: Which ways of telling a story does the text mention? *(Hint: there are four.)*",
          whyAll: "Read paragraph 1 again: the text does not talk about these.",
          options: ["poems, songs, dances and writing", "films, games, phones and TV", "letters, emails, maps and photos"],
          ex: "The text names **poems, songs, dances** and **writing** (people *wrote them down*).",
          retry: { type: "mcq", sk: "reading", read: TEXT, prompt: "Which of these is **not** a way of telling stories in the text?", whyAll: "Songs, dances and poems are all in the text. Look for the one that is not.", options: ["video games", "songs", "dances", "poems"], ex: "The text does not talk about video games." } } },
        { k: "q", q: { type: "mcq", sk: "reading", topic: "features", read: TEXT, prompt: "Activity 3, question 2: What three features do all stories have? *(Hint: paragraph 3.)*",
          options: ["a setting, characters and a plot", "a title, pictures and a moral", "a hero, a monster and a happy ending"],
          why: { "a title, pictures and a moral": "Many stories have these, but the text says the three features of **all** stories are setting, characters and plot.", "a hero, a monster and a happy ending": "Not every story has a monster or a happy ending." },
          ex: "Setting (where), characters (who), plot (what happens).",
          retry: { type: "mcq", sk: "reading", read: TEXT, prompt: "Complete: Every story has a setting, ___ and a plot.", why: { "a moral": "Many stories have a moral, but the text says the three features are setting, characters and plot.", pictures: "Pictures are not one of the three features." }, options: ["characters", "a moral", "pictures"], ex: "The three features are setting, **characters** and plot." } } },
        { k: "q", q: { type: "find", sk: "vocabulary", topic: "plot", text: P3, prompt: "Tap the word that means **the most exciting part** of a story. *(Hint: it starts with c.)*", answer: "climax",
          ex: "The **climax** is the most exciting part of the plot.",
          retry: { type: "find", sk: "vocabulary", text: P3, prompt: "Tap the word that means **the end, when the problem is solved**. *(Hint: it starts with r.)*", answer: "resolution", ex: "The **resolution** is the ending." } } },
        { k: "q", q: { type: "find", sk: "vocabulary", topic: "genres", text: P2, prompt: "Tap the word that means **types of story**.", answer: "genres",
          ex: "**Genres** = types of story.",
          retry: { type: "find", sk: "vocabulary", text: P1, prompt: "Tap the word that means **to make people enjoy themselves**.", answer: "entertain", ex: "**Entertain** = make people enjoy themselves." } } },
        { k: "q", q: { type: "fill", sk: "vocabulary", topic: "features", prompt: "Word bank: setting · plot · characters. The ___ is the events of a story.", answer: "plot",
          ex: "The **plot** = the events of a story.",
          retry: { type: "fill", sk: "vocabulary", prompt: "Word bank: setting · plot · characters. The people or animals in a story are the ___ .", answer: "characters", ex: "People or animals = **characters**." } } },
        { k: "q", q: { type: "match", sk: "reading", topic: "features", prompt: "Match each part of a story with the question it answers.",
          pairs: [["setting", "Where does it happen?"], ["characters", "Who is in it?"], ["plot", "What happens?"], ["climax", "What is the most exciting moment?"], ["resolution", "How does it end?"]] } },
        { k: "learn", h: "Activity 3, question 3: your favourite genre", body: [
          "In class you will discuss: *What is your favourite story genre? Why do you like it?* Here are some useful sentences:",
          { ex: ["My favourite genre is **adventure**.", "I like it **because** it is exciting and full of surprises.", "I enjoy **mysteries because** I like solving problems.", "I don't like **comedies** very much **because**…"] },
          { note: "Use **because** to give a reason. A good answer gives the genre **and** a reason." }
        ] },
        { k: "q", q: { type: "build", sk: "building", topic: "features", prompt: "Build the sentence.", answer: "My favourite genre is mystery because I like solving problems.",
          ex: "Genre + **because** + reason.",
          retry: { type: "build", sk: "building", prompt: "Build the sentence.", answer: "I like fables because they teach a moral.", ex: "Genre + **because** + reason." } } }
      ] },

      /* ---------------------------------------------------------------- Stage 5 */
      { id: "s5", title: "Independent practice: the stories of Unit 1", skill: "reading", about: "Meet the stories in your Classbook (Activity 2) and use what you learned, without hints.", steps: [
        { k: "learn", h: "The stories you will meet in Unit 1", body: [
          "In Activity 2 you look through the Classbook to find the story that matches each picture. These are the stories of Unit 1:",
          { table: [["Story", "Page", "What it is about"], ["*How the Bear Lost its Tail*", "4", "A clever fox plays a trick on a proud bear at a frozen lake. It explains why bears have short tails."], ["*Space Waste!*", "5", "A comic strip from Britain, set in 2050: the Earth is full of rubbish, so people build a ‘moon’ of rubbish."], ["*The Farmer without a Brain*", "6", "A traditional Arab story about two farmers and a lion."], ["*A Little Knowledge is Dangerous*", "8", "A Kikuyu story from Kenya that you listen to: three men go to school."], ["*The Kraken*", "11", "Captain Sven's ship meets a terrible sea monster in 1752."], ["*A Whisper from a Wolf*", "12", "Majid's comic strip about two friends who meet a wolf in a forest."]] },
          { note: "You do not need the details yet. You will read and listen to these stories in the next lessons." }
        ] },
        { k: "q", q: { type: "match", sk: "reading", topic: "unitstories", prompt: "Activity 2 shows four pictures. Match each picture with its story.",
          pairs: [["🐻 a bear standing on the ice", "How the Bear Lost its Tail"], ["🏫 a man and young men at a desk with books", "A Little Knowledge is Dangerous"], ["🌊 a captain looking at a sea full of fish", "The Kraken"], ["💥 a man falling and a huge explosion", "Space Waste!"]],
          ex: "Use the titles: a **bear**, men who go to **school**, a **sea** monster, rubbish that ends in an explosion." } },
        { k: "q", q: { type: "mcq", sk: "reading", topic: "unitstories", prompt: "What is the setting of *The Kraken*?",
          options: ["a ship far out at sea, in 1752", "a frozen lake in winter", "the Earth in the year 2050"],
          why: { "a frozen lake in winter": "That is the setting of *How the Bear Lost its Tail*.", "the Earth in the year 2050": "That is the setting of *Space Waste!*" },
          ex: "*The Kraken* happens on Captain Sven's ship, at sea, in 1752.",
          retry: { type: "mcq", sk: "reading", prompt: "What is the setting of *How the Bear Lost its Tail*?", why: { "a ship at sea": "That is the setting of *The Kraken*.", "a school": "Fox and Bear do not meet at a school. They meet at a frozen lake." }, options: ["a frozen lake in winter", "a ship at sea", "a school"], ex: "The fox and the bear meet at a frozen lake in winter." } } },
        { k: "q", q: { type: "sort", sk: "reading", topic: "features", prompt: "Characters or setting? Sort these from the stories of Unit 1.",
          groups: [{ name: "Characters", items: ["Fox", "Bear", "Captain Sven", "a lion"] }, { name: "Setting", items: ["a frozen lake", "the sea", "a wood"] }],
          ex: "Who → **characters**. Where → **setting**." } },
        { k: "q", q: { type: "spot", sk: "correction", topic: "features", sentence: "The plot is where the story takes place.", wrong: 1, fix: "setting",
          ex: "**Where** the story takes place is the **setting**. The plot is the events.",
          retry: { type: "spot", sk: "correction", sentence: "The climax is the end of the story, when the problem is solved.", wrong: 1, fix: "resolution", ex: "The end, when the problem is solved, is the **resolution**. The climax is the most exciting part." } } },
        { k: "read", tag: "Example story", h: "The Thirsty Crow", body: CROW.body.concat(["*An old fable, retold for EPZ. It is not in your Classbook.*"]) },
        { k: "q", q: { type: "order", sk: "scramble", topic: "plot", read: CROW, prompt: "Put the events of *The Thirsty Crow* in order.",
          ex: "First the problem (the crow cannot reach the water), then the clever idea, then the result.",
          items: ["A thirsty crow found a jug with a little water at the bottom.", "Its beak could not reach the water.", "The crow dropped stones into the jug, one by one.", "The water rose and the crow could drink."] } },
        { k: "q", q: { type: "mcq", whyAll: "Look for the clues: a **mystery** has a puzzle to solve, a **comedy** is funny, a **fable** has animals and teaches a lesson, an **adventure** has an exciting journey.", sk: "reading", topic: "genres", read: CROW, prompt: "*The Thirsty Crow* has an animal character and teaches a lesson. What genre is it?",
          options: ["a fable", "a mystery", "a comedy"], ex: "Animal characters + a lesson = a **fable**." } },
        { k: "q", q: { type: "mcq", sk: "reading", topic: "genres", read: CROW, prompt: "What is the **moral** of *The Thirsty Crow*?",
          ex: "The crow thought hard and solved its problem: that is the lesson.",
          options: ["If you think carefully, you can solve a difficult problem.", "Crows are black birds.", "It is very hot in summer."],
          whyAll: "That is a detail. A moral is a lesson about how to live.",
          retry: { type: "mcq", sk: "reading", prompt: "Hamad, in *The Lost Falcon*, checks the weather after he nearly loses the falcon. What could the moral be?", whyAll: "That is a fact, not a lesson about how to live.", options: ["Learn from your mistakes.", "Falcons can fly very high.", "Rocks are dangerous."], ex: "Hamad learned from what happened: that is the lesson." } } },
        { k: "q", q: { type: "fill", sk: "vocabulary", topic: "vocab", prompt: "The ___ of a story is the lesson that it teaches.", answer: "moral",
          ex: "**Moral** = the lesson of a story.",
          retry: { type: "fill", sk: "vocabulary", prompt: "A ___ is a very old story from the past that may or may not be true.", answer: "legend", ex: "**Legend** = a very old story that may not be true." } } },
        { k: "q", q: { type: "mcq", whyAll: "Look for the clues: a **mystery** has a puzzle to solve, a **comedy** is funny, a **fable** has animals and teaches a lesson, an **adventure** has an exciting journey.", sk: "vocabulary", topic: "genres", prompt: "Choose the best word: My brother loves ___ films because they are full of exciting journeys.",
          options: ["adventure", "comedy", "mystery"], ex: "Exciting journeys = **adventure**." } },
        { k: "q", q: { type: "truefalse", sk: "reading", topic: "features", prompt: "According to the text on page 3, every story has characters.", answer: true,
          ex: "The text says **all** stories have a setting, characters and a plot." } }
      ] },

      /* ---------------------------------------------------------------- Stage 6 */
      { id: "s6", title: "Lesson readiness challenge", skill: "reading", about: "Use everything you learned on a new story, then prepare your answer for the class discussion.", steps: [
        { k: "read", tag: "Challenge story", h: "The Merchant and the Camel", body: CAMEL.body.concat(["*Written for EPZ. This story is not in your Classbook.*"]) },
        { k: "q", q: { type: "mcq", sk: "reading", topic: "features", read: CAMEL, prompt: "What is the **setting**?", whyAll: "Read the first sentence of the story again: it tells you where and when.", options: ["the desert, long ago", "a busy market today", "a ship at sea"], ex: "*Long ago, a rich merchant crossed the desert*…" } },
        { k: "q", q: { type: "mcq", sk: "reading", topic: "features", read: CAMEL, prompt: "Who are the **characters**?", whyAll: "There is no fox or falcon in this story. Read it again.", options: ["a merchant and his camel", "a merchant and a fox", "a camel and a falcon"], ex: "The merchant and Rabia, his camel." } },
        { k: "q", q: { type: "mcq", sk: "reading", topic: "plot", read: CAMEL, prompt: "What is the **climax**?",
          options: ["A terrible sandstorm begins and the merchant cannot see the path.", "The merchant crosses the desert with his camel.", "The merchant gives the camel his best dates."],
          why: { "The merchant crosses the desert with his camel.": "This is the **beginning**.", "The merchant gives the camel his best dates.": "This is the **resolution**." }, ex: "The storm is the most exciting and dangerous moment." } },
        { k: "q", q: { type: "mcq", sk: "reading", topic: "plot", read: CAMEL, prompt: "What is the **resolution**?",
          why: { "The sandstorm begins.": "This is the **climax**.", "The merchant complains every evening.": "This is the **beginning**." },
          options: ["The merchant thanks Rabia and says he was wrong.", "The sandstorm begins.", "The merchant complains every evening."], ex: "The resolution is the end, when the problem is solved." } },
        { k: "q", q: { type: "mcq", sk: "reading", topic: "genres", read: CAMEL, prompt: "What is the **moral** of the story?",
          ex: "The merchant learns that his slow camel was wise.",
          options: ["Don't judge others too quickly: slow and wise can be better than fast.", "Camels like dates.", "Sandstorms happen at night."], whyAll: "That is a detail. The moral is the lesson." } },
        { k: "q", q: { type: "mcq", whyAll: "Look for the clues: a **mystery** has a puzzle to solve, a **comedy** is funny, a **fable** has animals and teaches a lesson, an **adventure** has an exciting journey.", sk: "reading", topic: "genres", read: CAMEL, prompt: "What genre is it?", options: ["a fable", "a comedy", "a mystery"],
          ex: "An old story with an animal character and a moral: a **fable**." } },
        { k: "q", q: { type: "mcq", sk: "vocabulary", topic: "sort", prompt: "In Activity 1, which group does **Sinbad** go in?", why: { Setting: "The setting is a place. Sinbad is a person.", "Type of story": "Sinbad is not a kind of story. He is a person in stories.", "Parts of a story": "The parts are the beginning, middle and end. Sinbad is a person." }, options: ["Characters", "Setting", "Type of story", "Parts of a story"],
          ex: "Sinbad is a sailor from old Arabic stories: a person, so a **character**." } },
        { k: "write", h: "Activity 3, question 3: What is your favourite story genre? Why do you like it?", body: [
          "Write 2 or 3 sentences. You will use them in the class discussion. Name the genre, give a reason with **because**, and give an example story if you can."
        ], checks: [{ t: "At least 15 words", min: 15 }, { t: "You name a genre (adventure, comedy, mystery, fable, legend…)", re: "adventure|comed|myster|fable|legend|moral|horror|fantasy|science fiction|fairy" }, { t: "You give a reason with because", re: "\\bbecause\\b" }],
          model: "My favourite genre is adventure. I like it because the characters travel to new places and the plot is full of exciting moments. My favourite adventure story is *Sinbad the Sailor*." }
      ] }
    ],

    /* ---------------------------------------------------------------- final assessment: no hints, no second tries */
    assess: {
      topics: {
        vocab: { name: "The new words (story, storytelling, moral, setting, plot…)", stage: "words" },
        genres: { name: "Types of story (genres) and morals", stage: "s2" },
        purpose: { name: "How and why people tell stories (the text)", stage: "s4" },
        features: { name: "The three features of every story", stage: "s3" },
        plot: { name: "The parts of a plot: beginning, climax, resolution", stage: "s3" },
        sort: { name: "Sorting story words into groups (Activity 1)", stage: "s3" },
        unitstories: { name: "The stories of Unit 1 (Activity 2)", stage: "s5" }
      },
      qs: [
        { type: "match", sk: "vocabulary", topic: "vocab", prompt: "Match each word with its meaning.",
          pairs: [["genre", "a type of story"], ["legend", "a very old story that may not be true"], ["plot", "the events in a story"], ["setting", "where a story takes place"], ["moral", "the lesson a story teaches"]] },
        { type: "mcq", whyAll: "Look for the clues: a **mystery** has a puzzle to solve, a **comedy** is funny, a **fable** has animals and teaches a lesson, an **adventure** has an exciting journey.", sk: "vocabulary", topic: "genres", img: "🔍", prompt: "A detective follows the clues to find a missing ring. What genre is this story?", options: ["a mystery", "a fable", "a comedy"], ex: "A crime or strange event explained at the end = a mystery." },
        { type: "fill", sk: "vocabulary", topic: "genres", prompt: "A funny story that makes people laugh is a ___ .", answer: "comedy", ex: "Comedy = a funny story." },
        { type: "mcq", sk: "reading", topic: "purpose", prompt: "According to the text on page 3, why do people tell stories?", whyAll: "The text gives two reasons: to **educate** and to **entertain**.", options: ["to educate and entertain", "to sell more books", "only to learn new words"], ex: "Stories educate (teach) and entertain (give enjoyment)." },
        { type: "truefalse", sk: "reading", topic: "purpose", prompt: "The text says that people tell stories only in writing.", answer: false, ex: "Also in poems, songs and dances." },
        { type: "mcq", sk: "reading", topic: "features", prompt: "What three features do all stories have?", whyAll: "Not every story has these. The three features of all stories are setting, characters and plot.", options: ["a setting, characters and a plot", "a hero, a monster and a happy ending", "a title, pictures and a moral"], ex: "Setting, characters and plot." },
        { type: "spot", sk: "correction", topic: "features", sentence: "The characters are where the story takes place.", wrong: 1, fix: "setting", ex: "Where = setting. Characters = people or animals." },
        { type: "order", sk: "scramble", topic: "plot", prompt: "Put the parts of a plot in order.", items: ["Beginning: we meet the characters and the setting.", "Climax: the most exciting part.", "Resolution: the problem is solved and the story ends."], ex: "Beginning → climax → resolution." },
        { type: "mcq", sk: "reading", topic: "plot", prompt: "A girl gets lost in a forest. A storm starts and she hides in a cave as a bear comes closer. In the morning her father finds her. What is the **climax**?", why: { "A girl gets lost in a forest.": "This is the **beginning**: the problem starts.", "Her father finds her in the morning.": "This is the **resolution**: the end." }, options: ["She hides in a cave as a bear comes closer.", "A girl gets lost in a forest.", "Her father finds her in the morning."], ex: "The most exciting, dangerous moment is the climax." },
        { type: "sort", sk: "vocabulary", topic: "sort", prompt: "Sort the words into the four groups of Activity 1.",
          groups: [{ name: "Type of story", items: ["fable", "mystery"] }, { name: "Parts of a story", items: ["beginning", "end"] }, { name: "Characters", items: ["monster", "people"] }, { name: "Setting", items: ["ocean", "city"] }], ex: "Kind of story → type; part of the plot → parts; who → characters; where → setting." },
        { type: "mcq", sk: "vocabulary", topic: "sort", prompt: "Which word can you add to **Parts of a story**?", why: { castle: "A castle is a place: **Setting**.", captain: "A captain is a person: **Characters**." }, options: ["climax", "castle", "comedy", "captain"], ex: "The climax is a part of the plot." },
        { type: "mcq", sk: "reading", topic: "unitstories", prompt: "Which Unit 1 story is a comic strip set in the year 2050?", whyAll: "*The Kraken* is set in 1752 and *How the Bear Lost its Tail* long ago. *Space Waste!* is the comic set in 2050.", options: ["Space Waste!", "The Kraken", "How the Bear Lost its Tail"], ex: "*Space Waste!* (page 5) is set in 2050." },
        { type: "mcq", sk: "reading", topic: "unitstories", prompt: "In which Unit 1 story does a fox play a trick?", whyAll: "*The Kraken* is about a sea monster and *Space Waste!* is about rubbish. The fox is in *How the Bear Lost its Tail*.", options: ["How the Bear Lost its Tail", "The Kraken", "Space Waste!"], ex: "Fox tricks Bear at a frozen lake." },
        { type: "mcq", sk: "vocabulary", topic: "vocab", prompt: "“The ___ of the story is: think before you act.”", why: { morale: "**Morale** = how confident or happy a group feels. The lesson of a story is the **moral**." }, options: ["moral", "morale", "setting"], ex: "Moral = the lesson. Morale = how confident a group feels." },
        { type: "mcq", sk: "listening", topic: "vocab", prompt: "Press **Listen**. Which word do you hear?", whyAll: "Press **Listen** again. Listen to the first sound and count the parts (syllables) of the word.", listen: "climax", options: ["climax", "character", "comedy"], ex: "climax /ˈklaɪmæks/" },
        { type: "find", sk: "vocabulary", topic: "vocab", text: "Every story needs a setting, characters and a plot.", prompt: "Tap the word that means **the events in a story**.", answer: "plot", ex: "Plot = the events." }
      ]
    }
  });
})();
