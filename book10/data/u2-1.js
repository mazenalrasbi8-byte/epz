/* Grade 10B Classbook, Unit 2 Healthy Lifestyle, Lesson 1: Overview (Classbook pages 14-15).
   Source: English for Me Grade 10 Semester B Classbook, pages 14-15:
     Activity 1 Discuss and sort (8 pictures: healthy or unhealthy),
     Activity 2 Read and Listen (three descriptions of a healthy lifestyle; choose the most suitable, then listen and check),
     Activity 3 Read and discuss (the text "Healthy Lifestyle"; questions 1-3; words in bold: lifestyle, diet, healthy, exercise,
       smoking, junk food, relax, unwell),
     Activity 4 Discuss (How healthy do you think your lifestyle is?).
   Pictures on page 14: 1 fruit and vegetables, 2 cans of fizzy drinks, 3 a woman exercising on a running machine, 4 water,
     5 a stressed man holding his head, 6 cigarettes, 7 junk food and sweets, 8 smiling friends together.
   The Activity 2 answer is on the class audio. The lesson does not claim what the audio says: it shows which description
   matches the text on page 15, and students check it in class.
   The text is not copied: it is written in our own words.
   Question shapes (book10/book.js): the first option of a multiple choice is the right one (the player shuffles).
   ex = the rule shown after the answer, why = what is wrong with a chosen option, retry = another question on the same idea, shown after a mistake. */
(function () {
  var P1 = "There are several parts to a healthy lifestyle. First, we need a balanced diet: a healthy mix of different foods, so that our bodies get the energy and nutrients they need.";
  var P2 = "We also need to exercise regularly and sleep enough. And we should avoid harmful habits, for example smoking, eating a lot of junk food, or sitting down for too many hours.";
  var P3 = "Our mental health is important too. Even when life is busy, we should relax, make time for things we enjoy and be with our family and friends. If we don't do these things, we can become sick or feel unwell.";
  var TEXT = { title: "Healthy Lifestyle (based on Classbook page 15)", body: [P1, P2, P3, "*Written in different words for EPZ. Read the real text in your Classbook, page 15.*"] };

  // written for EPZ: a student's day for the readiness challenge
  var NASSER = { title: "Challenge text: A day in Nasser's life (not from the Classbook)", body: [
    "Nasser is 16. On school days he wakes up at 6:30 and has bread, cheese and a glass of milk for breakfast. He walks to school with his friends.",
    "At break he usually buys crisps and a fizzy drink. After school he plays football for an hour, three times a week.",
    "In the evening he does his homework, but then he plays video games until 1 a.m. He often feels tired in the morning.",
    "On Fridays he visits his grandparents and they eat a big family lunch with rice, fish and salad."
  ] };

  EPZ_B10.add({
    id: "u2-1",
    title: "Overview",
    skill: "reading",
    intro: "Welcome to **Unit 2: Healthy Lifestyle**! Learn what a **healthy lifestyle** really means: food, exercise, sleep, avoiding harmful habits and looking after your **mind** too. This gets you ready for Activities 1 to 4 on pages 14 and 15.",
    goals: [
      "**Activity 1:** sort pictures into **healthy** and **unhealthy**, and say why.",
      "**Activity 2:** choose the best description of a healthy lifestyle and explain your choice.",
      "**Activity 3:** read the text *Healthy Lifestyle*, answer questions 1–3 and explain the words in bold.",
      "Understand and say the new words: **lifestyle, diet, healthy, exercise, smoking, junk food, relax, unwell**.",
      "**Activity 4:** talk about how healthy **your** lifestyle is, with examples."
    ],
    ready: "In class you can now sort the pictures, choose the best description in Activity 2, answer the questions about the text and explain the bold words. Think about your own day before Activity 4!",

    words: {
      lifestyle: { w: "lifestyle", ipa: "ˈlaɪfstaɪl", pos: "noun", def: "the way a person lives: what they eat, do and enjoy every day", ar: "نَمَط الحياة", ex: "Walking to school is part of a healthy *lifestyle*.", pic: "🚶", src: "book" },
      healthy: { w: "healthy", ipa: "ˈhelθi", pos: "adjective (noun: health)", def: "good for your body or mind; or strong and not ill", ar: "صِحّي / بِصحّة جيّدة", ex: "Fruit and vegetables are *healthy* food.", pic: "🥦", src: "book" },
      diet: { w: "diet", ipa: "ˈdaɪət", pos: "noun", def: "the food that you usually eat", ar: "النِّظام الغِذائي", ex: "A good *diet* has fruit, vegetables, fish and grains.", pic: "🍽️", src: "book", note: "*Diet* is not only for losing weight: everybody has a diet!" },
      balanced: { w: "balanced", ipa: "ˈbælənst", pos: "adjective", def: "with the right amounts of different things", ar: "مُتوازِن", ex: "A *balanced* diet has a mix of different foods.", pic: "⚖️", src: "text" },
      nutrient: { w: "nutrient", ipa: "ˈnjuːtriənt", pos: "noun (plural: nutrients)", def: "something in food that your body needs to grow and stay healthy, for example vitamins", ar: "عُنصُر غِذائي", ex: "Milk has many *nutrients*, for example calcium.", pic: "🧪", src: "text" },
      exercise: { w: "exercise", ipa: "ˈeksəsaɪz", pos: "verb / noun", def: "to move your body, for example running or swimming, to stay fit", ar: "يُمارِس الرِّياضة / تَمارين", ex: "Try to *exercise* for 30 minutes every day.", pic: "🏃‍♀️", src: "book" },
      regularly: { w: "regularly", ipa: "ˈreɡjələli", pos: "adverb", def: "often, at the same times (for example every day or every week)", ar: "بانتِظام", ex: "She swims *regularly*, every Monday and Thursday.", pic: "📅", src: "text" },
      habit: { w: "habit", ipa: "ˈhæbɪt", pos: "noun", def: "something that you do often, usually without thinking", ar: "عادة", ex: "Drinking water every morning is a good *habit*.", pic: "🔁", src: "text" },
      harmful: { w: "harmful", ipa: "ˈhɑːmfl", pos: "adjective", def: "bad for people's health or for things", ar: "ضارّ", ex: "Smoking is *harmful* to your lungs.", pic: "☠️", src: "text" },
      avoid: { w: "avoid", ipa: "əˈvɔɪd", pos: "verb (avoid + noun / -ing)", def: "to stay away from something; to try not to do something", ar: "يَتجَنَّب", ex: "We should *avoid eating* too much sugar.", pic: "🚫", src: "text" },
      smoking: { w: "smoking", ipa: "ˈsməʊkɪŋ", pos: "noun (verb: smoke)", def: "breathing in smoke from cigarettes", ar: "التَّدخين", ex: "*Smoking* is very harmful to your health.", pic: "🚭", src: "book" },
      junk: { w: "junk food", ipa: "ˈdʒʌŋk fuːd", pos: "noun (uncountable)", def: "food with a lot of fat, sugar or salt and few nutrients, for example crisps and sweets", ar: "الوجبات غير الصِّحّيّة", ex: "Eating too much *junk food* can make you ill.", pic: "🍟", src: "book" },
      physical: { w: "physical", ipa: "ˈfɪzɪkl", pos: "adjective", def: "about your body", ar: "جَسَدي / بَدَني", ex: "Exercise is good for your *physical* health.", pic: "💪", src: "text", note: "In your Classbook: Activity 2, description 2." },
      mental: { w: "mental", ipa: "ˈmentl", pos: "adjective", def: "about your mind and feelings", ar: "نَفسي / عَقلي", ex: "Talking to friends is good for your *mental* health.", pic: "🧠", src: "text" },
      relax: { w: "relax", ipa: "rɪˈlæks", pos: "verb", def: "to rest and become calm after work or stress", ar: "يَسترخي", ex: "I *relax* by reading a book in the evening.", pic: "🧘", src: "book" },
      unwell: { w: "unwell", ipa: "ʌnˈwel", pos: "adjective", def: "ill; not feeling well", ar: "مُتوَعِّك / مريض", ex: "He felt *unwell*, so he stayed at home.", pic: "🤒", src: "book" }
    },

    stages: [
      /* ---------------------------------------------------------------- Stage 1 */
      { id: "s1", title: "Lesson introduction", skill: "reading", about: "Welcome to Unit 2: healthy and unhealthy choices, and Activity 1.", steps: [
        { k: "learn", tag: "Unit 2: Healthy Lifestyle", h: "Welcome to Unit 2", body: [
          "This unit is about **how we live** and how it affects our health. This lesson is the **Overview** (pages 14 and 15). In class you will:",
          { ul: ["sort pictures into **healthy** and **unhealthy** (Activity 1)", "choose the best description of a **healthy lifestyle** (Activity 2)", "read a short text and discuss the words in bold (Activity 3)", "talk about **your own** lifestyle (Activity 4)"] }
        ] },
        { k: "words", ids: ["healthy", "lifestyle"] },
        { k: "tip", h: "health or healthy?", wrong: "Fruit is very health.", right: "Fruit is very healthy. It is good for your health.", body: [
          "**health** is a **noun** (*good health, mental health*). **healthy** is an **adjective** (*healthy food, a healthy lifestyle*). The opposite is **unhealthy**."
        ] },
        { k: "learn", tag: "Activity 1", h: "Healthy or unhealthy?", body: [
          "Page 14 shows eight pictures. Some show **healthy** choices, some **unhealthy** ones. Ask: *Is this good for my body or my mind?*",
          { note: "Remember: health is not only about the **body**. Feeling stressed is unhealthy too, and spending happy time with friends is healthy." }
        ] },
        { k: "q", q: { type: "sort", sk: "vocabulary", topic: "sort", prompt: "Classbook Activity 1: sort the eight pictures.",
          groups: [{ name: "Healthy", items: ["🍎 fruit and vegetables", "🏃‍♀️ exercising on a running machine", "💧 water", "😄 happy friends together"] }, { name: "Unhealthy", items: ["🥤 fizzy drinks", "😫 a stressed man", "🚬 cigarettes", "🍩 junk food and sweets"] }],
          ex: "Fruit, exercise, water and time with friends help the body **and** the mind. Fizzy drinks, stress, cigarettes and junk food harm them.",
          retry: { type: "sort", sk: "vocabulary", prompt: "Try again with new pictures.", groups: [{ name: "Healthy", items: ["🥗 a salad", "🚴 cycling", "😴 8 hours of sleep"] }, { name: "Unhealthy", items: ["🍬 a bag of sweets", "📱 phone until 2 a.m.", "🛋️ sitting all day"] }], ex: "Good food, movement and enough sleep are healthy. Too much sugar, too little sleep and no movement are not." } } },
        { k: "q", q: { type: "mcq", sk: "vocabulary", topic: "sort", img: "😫", prompt: "Picture 5 shows a man who looks very stressed. Why is it in the **unhealthy** group?",
          options: ["Stress is bad for our mental health.", "He is eating junk food.", "He is smoking."],
          why: { "He is eating junk food.": "There's no food in the picture: look at his face and hands.", "He is smoking.": "The cigarettes are in picture 6." },
          ex: "Health is also about the **mind**: too much stress is unhealthy." } },
        { k: "q", q: { type: "fill", sk: "vocabulary", topic: "sort", prompt: "Fizzy drinks have a lot of sugar. They are ___ . (the opposite of healthy)", answer: "unhealthy",
          ex: "**un** + healthy = **unhealthy** (not good for your health).",
          retry: { type: "fill", sk: "vocabulary", prompt: "Sitting in front of a screen all day is ___ . (not healthy)", answer: "unhealthy", ex: "**unhealthy**." } } }
      ] },

      /* ---------------------------------------------------------------- Stage 2 */
      { id: "s2", title: "Vocabulary: the words of health", skill: "vocabulary", about: "The words in bold on page 15 (diet, exercise, smoking, junk food, relax, unwell) and other key words of the text.", steps: [
        { k: "learn", h: "Words for talking about health", body: [
          "Activity 3 asks you to discuss the **words in bold** in the text. Here they are, with some other key words from the text."
        ] },
        { k: "words", ids: ["diet", "balanced", "nutrient"] },
        { k: "q", q: { type: "mcq", sk: "vocabulary", topic: "vocab", prompt: "What is a **balanced diet**?",
          options: ["eating a healthy mix of different foods", "eating only fruit", "eating very little to lose weight"],
          why: { "eating only fruit": "Only one kind of food is not **balanced**: you need a **mix**.", "eating very little to lose weight": "*Diet* here means the food you usually eat, not eating less." },
          ex: "**balanced diet** = the right mix of different foods, so you get energy and nutrients.",
          retry: { type: "mcq", sk: "vocabulary", prompt: "Which meal is the most **balanced**?", whyAll: "A balanced meal has a mix of different food groups.", options: ["rice, fish and salad", "chips and a fizzy drink", "three chocolate bars"], ex: "Grains + protein + vegetables = **balanced**." } } },
        { k: "words", ids: ["exercise", "regularly", "relax"] },
        { k: "q", q: { type: "fill", sk: "vocabulary", topic: "vocab", prompt: "I go swimming every Monday and Thursday. I swim ___ . (often, at the same times)", hint: "r e g _ _ _ _ _ _", answer: "regularly",
          ex: "**regularly** = often, at the same times.",
          retry: { type: "fill", sk: "vocabulary", prompt: "Doctors say we should exercise ___ , not only once a month.", hint: "r e g _ _ _ _ _ _", answer: "regularly", ex: "**regularly**." } } },
        { k: "q", q: { type: "mcq", sk: "vocabulary", topic: "vocab", prompt: "After a long day at school, I like to ___ in the garden with a cup of tea.",
          options: ["relax", "exercise", "avoid"],
          why: { exercise: "**Exercise** means moving your body to get fit, not resting.", avoid: "**Avoid** means *stay away from*." },
          ex: "**relax** = rest and become calm." } },
        { k: "words", ids: ["habit", "harmful", "avoid", "smoking", "junk"] },
        { k: "q", q: { type: "match", sk: "vocabulary", topic: "vocab", prompt: "Match each word with its meaning.",
          pairs: [["habit", "something you do often"], ["harmful", "bad for your health"], ["avoid", "stay away from"], ["junk food", "food with a lot of fat, sugar or salt"], ["smoking", "breathing in smoke from cigarettes"]] } },
        { k: "tip", h: "avoid + -ing", wrong: "We should avoid to eat too much sugar.", right: "We should avoid eating too much sugar.", body: [
          "After **avoid**, use a **noun** or a verb with **-ing**: *avoid **junk food***, *avoid **sitting** for hours*."
        ] },
        { k: "q", q: { type: "mcq", sk: "grammar", topic: "vocab", prompt: "We should avoid ___ late at night.",
          options: ["eating", "to eat", "eat"], why: { "to eat": "After **avoid** we use **-ing**, not *to*.", eat: "After **avoid** we use **-ing**." },
          ex: "**avoid + -ing**: *avoid eating*." } },
        { k: "words", ids: ["physical", "mental", "unwell"] },
        { k: "q", q: { type: "sort", sk: "vocabulary", topic: "physmental", prompt: "Physical health or mental health? Sort the activities.",
          groups: [{ name: "Physical health (body)", items: ["running", "eating vegetables", "sleeping 8 hours"] }, { name: "Mental health (mind)", items: ["talking to a friend about a problem", "doing a hobby you enjoy", "relaxing after work"] }],
          ex: "Many activities help both! But exercise, food and sleep are mainly for the **body**; relaxing and friends mainly help the **mind**." } },
        { k: "q", q: { type: "mcq", sk: "listening", topic: "vocab", prompt: "Press **Listen**. Which word do you hear?", listen: "lifestyle",
          whyAll: "Press **Listen** again: life + style.", options: ["lifestyle", "lifetime", "unwell"], ex: "You heard **lifestyle** /ˈlaɪfstaɪl/.",
          retry: { type: "mcq", sk: "listening", prompt: "Press **Listen**. Which word do you hear?", listen: "nutrient", whyAll: "Press **Listen** again: NU-tri-ent.", options: ["nutrient", "nurse", "neutral"], ex: "You heard **nutrient** /ˈnjuːtriənt/." } } }
      ] },

      /* ---------------------------------------------------------------- Stage 3 */
      { id: "s3", title: "What is a healthy lifestyle?", skill: "reading", about: "Activity 2: compare three descriptions of a healthy lifestyle, then read the text of Activity 3.", steps: [
        { k: "learn", tag: "Activity 2", h: "Three descriptions", body: [
          "Activity 2 gives three descriptions. Which one is **most suitable**? Think about each one:",
          { table: [["Description", "Think about it"], ["1 eating healthy food", "Food is important, but is it **everything**? What about sleep, exercise, stress?"], ["2 doing things to look after your **physical and mental** health", "This includes the **body** and the **mind**."], ["3 never doing anything unhealthy", "Is that possible? Is one piece of cake a disaster?"]] },
          { note: "In class you **listen and check** your answer. Read the text in the next step: it talks about food, exercise, sleep, habits **and** mental health. Which description does it match?" }
        ] },
        { k: "q", q: { type: "mcq", sk: "reading", topic: "meaning", prompt: "Which description matches the text on page 15 best?",
          options: ["2 doing things to look after your physical and mental health", "1 eating healthy food", "3 never doing anything unhealthy"],
          why: { "1 eating healthy food": "The text talks about food, but also about exercise, sleep, habits and the **mind**. Description 1 is too small.", "3 never doing anything unhealthy": "The text says *avoid* harmful habits and don't do **too much** of them. It doesn't say *never anything*: that's very hard for anyone!" },
          ex: "The text covers the **body** (food, exercise, sleep) **and** the **mind** (relaxing, friends): description **2**. Check with the audio in class." } },
        { k: "read", tag: "Activity 3", h: "Healthy Lifestyle", body: TEXT.body.slice(0, 3), src: "Written in different words for EPZ, based on the text on page 15. Read the real text in your Classbook too." },
        { k: "q", q: { type: "mcq", sk: "reading", topic: "text", read: TEXT, prompt: "Activity 3, question 1: Name two activities that are important for a healthy lifestyle.",
          options: ["exercising regularly and getting enough sleep", "smoking and eating junk food", "sitting down and watching TV for hours"],
          why: { "smoking and eating junk food": "These are **harmful habits** in the text.", "sitting down and watching TV for hours": "The text says too much **sitting down** is harmful." },
          ex: "The text names a **balanced diet**, **exercise**, enough **sleep**, **relaxing** and time with **family and friends**: any two are correct." } },
        { k: "q", q: { type: "mcq", sk: "reading", topic: "text", read: TEXT, prompt: "Activity 3, question 2: What does a **balanced diet** mean?",
          options: ["eating a healthy mix of different foods so the body gets energy and nutrients", "eating the same healthy food every day", "eating less food than before"],
          why: { "eating the same healthy food every day": "*Balanced* means a **mix**, not the same food.", "eating less food than before": "The text doesn't talk about eating less." },
          ex: "Paragraph 1: a **healthy mix** of **different** foods for **energy and nutrients**." } },
        { k: "q", q: { type: "sort", sk: "reading", topic: "text", read: TEXT, prompt: "Activity 3, question 3: Which habits are **harmful**, according to the text? Sort them.",
          groups: [{ name: "Harmful (in the text)", items: ["smoking", "eating too much junk food", "sitting down for too long"] }, { name: "Healthy (in the text)", items: ["exercising regularly", "getting enough sleep", "spending time with friends"] }],
          ex: "The text lists three harmful habits: **smoking**, too much **junk food** and too much **sitting down**." } },
        { k: "q", q: { type: "truefalse", sk: "reading", topic: "text", read: TEXT, prompt: "The text says that a healthy lifestyle is only about food and exercise.", answer: false,
          ex: "It also talks about **sleep**, **relaxing**, **mental health** and **family and friends**." } },
        { k: "q", q: { type: "mcq", sk: "reading", topic: "text", read: TEXT, prompt: "What can happen if we don't do these healthy things?",
          options: ["We may get sick or feel unwell.", "We will get rich.", "Nothing will change."],
          whyAll: "Read the last sentence of the text again.",
          ex: "The text ends: we may **get sick** or **feel unwell**." } }
      ] },

      /* ---------------------------------------------------------------- Stage 4 */
      { id: "s4", title: "Guided practice: the text and its words", skill: "reading", about: "Find the bold words in the text and use them in sentences, with hints.", steps: [
        { k: "q", q: { type: "find", sk: "vocabulary", topic: "text", text: P1, prompt: "Tap the word that means **the food you usually eat**. *(Hint: it comes after balanced.)*", answer: ["diet"],
          ex: "**diet** = the food you usually eat.",
          retry: { type: "find", sk: "vocabulary", text: P1, prompt: "Tap the word that means **things in food that your body needs**. *(Hint: it starts with n.)*", answer: ["nutrients"], ex: "**nutrients**, for example vitamins and minerals." } } },
        { k: "q", q: { type: "find", sk: "vocabulary", topic: "text", text: P3, prompt: "Tap the word that means **ill, not feeling well**. *(Hint: look at the end.)*", answer: ["unwell"],
          ex: "**unwell** = ill.",
          retry: { type: "find", sk: "vocabulary", text: P3, prompt: "Tap the word that means **rest and become calm**. *(Hint: it starts with r.)*", answer: ["relax"], ex: "**relax**." } } },
        { k: "q", q: { type: "find", sk: "vocabulary", topic: "text", text: P2, prompt: "Tap the word that means **bad for your health**. *(Hint: it comes before habits.)*", answer: ["harmful"],
          ex: "**harmful** habits = habits that are bad for you." } },
        { k: "learn", h: "Useful phrases from the text", body: [
          "The text uses some useful **word partners** (collocations). Learn them as one piece:",
          { table: [["Phrase", "Example"], ["have / eat **a balanced diet**", "I try to eat a balanced diet."], ["**exercise regularly**", "My father exercises regularly."], ["**get enough sleep**", "Teenagers need to get enough sleep."], ["**avoid harmful habits**", "We should avoid harmful habits."], ["**look after** your health", "Look after your mental health."], ["**spend time with** family and friends", "I spend time with my cousins on Fridays."]] },
          { note: "*It is important to + verb*: **It is important to** get enough sleep." }
        ] },
        { k: "q", q: { type: "mcq", sk: "vocabulary", topic: "phrases", prompt: "Teenagers need to ___ enough sleep. *(Hint: get / make)*",
          options: ["get", "make", "do"], why: { make: "We say **get** enough sleep, not *make*.", do: "We say **get** enough sleep, not *do*." },
          ex: "**get enough sleep**.",
          retry: { type: "mcq", sk: "vocabulary", prompt: "I ___ time with my grandparents every Friday.", why: { pass: "In English we say **spend time** (not *pass time with*).", make: "We say **spend** time with someone." }, options: ["spend", "pass", "make"], ex: "**spend time with** someone." } } },
        { k: "q", q: { type: "match", sk: "vocabulary", topic: "phrases", prompt: "Match the halves of the phrases.",
          pairs: [["eat a balanced", "diet"], ["exercise", "regularly"], ["avoid harmful", "habits"], ["look after your mental", "health"]] } },
        { k: "q", q: { type: "build", sk: "building", topic: "phrases", prompt: "Build the sentence. *(Hint: start with It.)*", answer: "It is important to exercise regularly.",
          ex: "**It is important to** + verb.",
          retry: { type: "build", sk: "building", prompt: "Build the sentence. *(Hint: start with We.)*", answer: "We should avoid eating too much junk food.", ex: "**should avoid + -ing**." } } },
        { k: "q", q: { type: "spot", sk: "correction", topic: "phrases", sentence: "My brother eats a lot of junk foods every day.", wrong: 7, fix: "food",
          ex: "**junk food** is uncountable: no **-s**. (*a lot of junk food*)" } }
      ] },

      /* ---------------------------------------------------------------- Stage 5 */
      { id: "s5", title: "Independent practice", skill: "vocabulary", about: "Use the words and phrases of the lesson without hints, and prepare for Activity 4.", steps: [
        { k: "q", q: { type: "fill", sk: "vocabulary", topic: "vocab", prompt: "I always eat fruit at break. It's a good ___ . (something you do often)", answer: "habit",
          ex: "**habit** = something you do often.",
          retry: { type: "fill", sk: "vocabulary", prompt: "Biting your nails is a bad ___ .", answer: "habit", ex: "a bad **habit**." } } },
        { k: "q", q: { type: "mcq", sk: "vocabulary", topic: "vocab", prompt: "Choose the best word: Crisps and sweets are ___ .",
          options: ["junk food", "nutrients", "exercise"], why: { nutrients: "Nutrients are the good things **in** food. Crisps have very few.", exercise: "Exercise is moving your body." },
          ex: "Crisps and sweets = **junk food**." } },
        { k: "q", q: { type: "spot", sk: "correction", topic: "phrases", sentence: "It is important to sleeping eight hours a night.", wrong: 4, fix: "sleep",
          ex: "**It is important to + verb** (no -ing): *It is important to **sleep***.",
          retry: { type: "spot", sk: "correction", sentence: "You should avoid sit for many hours.", wrong: 3, fix: "sitting", ex: "**avoid + -ing**: *avoid **sitting***." } } },
        { k: "q", q: { type: "mcq", sk: "vocabulary", topic: "physmental", prompt: "Maryam feels sad and stressed because of her exams. Which part of her health needs attention?",
          options: ["her mental health", "her physical health", "her diet"], whyAll: "Sad and stressed are **feelings**.",
          ex: "Feelings and stress = **mental** health." } },
        { k: "q", q: { type: "truefalse", sk: "vocabulary", topic: "vocab", prompt: "*Diet* only means eating less food to lose weight.", answer: false,
          ex: "**Diet** = the food you usually eat. Everyone has a diet: healthy or unhealthy." } },
        { k: "learn", tag: "Activity 4", h: "How healthy is your lifestyle?", body: [
          "In Activity 4 you discuss your own lifestyle with a partner. Use **how often** words and give examples:",
          { table: [["always", "usually", "often", "sometimes", "rarely", "never"], ["100%", "", "", "", "", "0%"]] },
          { ex: ["I think my lifestyle is **quite healthy** because I **usually** eat a balanced diet.", "I exercise **regularly**: I play football three times a week.", "But I **sometimes** eat too much junk food, and I **don't get enough sleep**."] }
        ] },
        { k: "q", q: { type: "build", sk: "building", topic: "discuss", prompt: "Build the sentence.", answer: "I usually eat a balanced diet, but I don't sleep enough.",
          ex: "Healthy point + **but** + unhealthy point = an honest answer.",
          retry: { type: "build", sk: "building", prompt: "Build the sentence.", answer: "I think my lifestyle is quite healthy because I exercise regularly.", ex: "Opinion + **because** + reason." } } },
        { k: "q", q: { type: "mcq", sk: "grammar", topic: "discuss", prompt: "Which sentence is correct?",
          options: ["I sometimes eat junk food.", "I eat sometimes junk food.", "Sometimes I junk food eat."],
          why: { "I eat sometimes junk food.": "Put *sometimes* **before** the main verb: *I sometimes eat*.", "Sometimes I junk food eat.": "The verb comes before the object: *eat junk food*." },
          ex: "Frequency words go **before** the main verb: *I **sometimes** eat…*" } }
      ] },

      /* ---------------------------------------------------------------- Stage 6 */
      { id: "s6", title: "Lesson readiness challenge", skill: "reading", about: "Judge a student's lifestyle using the words of the lesson, then write about your own (Activity 4).", steps: [
        { k: "read", tag: "Challenge text", h: "A day in Nasser's life", body: NASSER.body.concat(["*Written for EPZ. This text is not in your Classbook.*"]) },
        { k: "q", q: { type: "sort", sk: "reading", topic: "sort", read: NASSER, prompt: "Sort Nasser's habits.",
          groups: [{ name: "Healthy", items: ["walks to school", "plays football three times a week", "family lunch with fish and salad"] }, { name: "Unhealthy", items: ["crisps and a fizzy drink at break", "video games until 1 a.m."] }],
          ex: "Walking, football and a balanced family meal are healthy. Junk food and too little sleep are not." } },
        { k: "q", q: { type: "mcq", sk: "reading", topic: "text", read: NASSER, prompt: "Why does Nasser often feel tired in the morning?",
          options: ["He doesn't get enough sleep.", "He walks to school.", "He eats bread for breakfast."],
          whyAll: "Read paragraph 3 again: what does he do until 1 a.m.?",
          ex: "Video games until 1 a.m. = **not enough sleep**." } },
        { k: "q", q: { type: "mcq", sk: "reading", topic: "phrases", read: NASSER, prompt: "What is the best advice for Nasser?",
          options: ["He should avoid junk food at break and go to bed earlier.", "He should stop playing football.", "He should stop visiting his grandparents."],
          why: { "He should stop playing football.": "Football is regular exercise: a **healthy** habit!", "He should stop visiting his grandparents.": "Time with family is good for mental health, and the lunch is balanced." },
          ex: "Keep the healthy habits; change the harmful ones: **avoid** junk food, **get enough sleep**." } },
        { k: "q", q: { type: "mcq", sk: "vocabulary", topic: "physmental", read: NASSER, prompt: "Visiting his grandparents every Friday is good for Nasser's ___ health.",
          options: ["mental", "physical"], why: { physical: "Time with family helps mainly your **feelings**: mental health. (The healthy lunch helps the body too!)" },
          ex: "Family and friends → **mental** health." } },
        { k: "write", h: "Activity 4: How healthy do you think your lifestyle is?", body: [
          "Write 4–6 sentences about your lifestyle. Talk about **food**, **exercise**, **sleep** and **relaxing**. Give one thing you do well and one thing you want to change."
        ], checks: [{ t: "At least 40 words", min: 40 }, { t: "You talk about food or diet", re: "diet|food|eat|fruit|vegetable|breakfast|lunch|dinner" }, { t: "You talk about exercise or sleep", re: "exercise|sport|football|walk|run|swim|sleep|bed" }, { t: "You use a word from the lesson (healthy, balanced, regularly, avoid, relax, habit…)", re: "healthy|balanced|regularly|avoid|relax|habit|junk|unwell|mental|physical|lifestyle" }],
          model: "I think my lifestyle is quite healthy. I usually eat a balanced diet with rice, fish and vegetables, and I drink a lot of water. I exercise regularly: I play basketball twice a week. But I sometimes eat junk food, and I don't get enough sleep because I use my phone late. I want to go to bed earlier." }
      ] }
    ],

    /* ---------------------------------------------------------------- final assessment: no hints, no second tries */
    assess: {
      topics: {
        vocab: { name: "The new words (lifestyle, diet, exercise, junk food, relax, unwell…)", stage: "words" },
        sort: { name: "Healthy and unhealthy choices (Activity 1)", stage: "s1" },
        meaning: { name: "What a healthy lifestyle means (Activity 2)", stage: "s3" },
        text: { name: "Understanding the text (Activity 3)", stage: "s3" },
        physmental: { name: "Physical and mental health", stage: "s2" },
        phrases: { name: "Useful phrases (balanced diet, get enough sleep, avoid + -ing…)", stage: "s4" },
        discuss: { name: "Talking about your lifestyle (Activity 4)", stage: "s5" }
      },
      qs: [
        { type: "match", sk: "vocabulary", topic: "vocab", prompt: "Match each word with its meaning.",
          pairs: [["lifestyle", "the way a person lives"], ["diet", "the food you usually eat"], ["relax", "rest and become calm"], ["unwell", "ill"], ["harmful", "bad for your health"]] },
        { type: "fill", sk: "vocabulary", topic: "vocab", prompt: "Crisps, chips and sweets are called junk ___ .", answer: "food", ex: "**junk food**." },
        { type: "mcq", sk: "vocabulary", topic: "vocab", prompt: "Running, swimming and cycling are kinds of ___ .", whyAll: "Moving your body to stay fit = **exercise**.", options: ["exercise", "diet", "smoking"], ex: "**exercise**." },
        { type: "sort", sk: "vocabulary", topic: "sort", prompt: "Healthy or unhealthy?", groups: [{ name: "Healthy", items: ["💧 water", "🍎 fruit", "😄 time with friends"] }, { name: "Unhealthy", items: ["🚬 cigarettes", "🥤 fizzy drinks", "😫 stress"] }], ex: "Think about the body **and** the mind." },
        { type: "mcq", sk: "vocabulary", topic: "sort", prompt: "Why is a stressed person in the **unhealthy** group of Activity 1?", whyAll: "Health is also about the mind.", options: ["Stress is bad for mental health.", "Stress is a kind of junk food.", "Stress makes you rich."], ex: "Stress harms **mental** health." },
        { type: "mcq", sk: "reading", topic: "meaning", prompt: "Which description of a healthy lifestyle matches the text on page 15?", why: { "eating healthy food": "Too small: the text also talks about exercise, sleep and the mind.", "never doing anything unhealthy": "The text talks about avoiding harmful habits, not doing *nothing* unhealthy ever." }, options: ["doing things to look after your physical and mental health", "eating healthy food", "never doing anything unhealthy"], ex: "Body + mind = description 2." },
        { type: "mcq", sk: "reading", topic: "text", prompt: "What does a **balanced diet** mean?", whyAll: "Balanced = a healthy **mix** of different foods.", options: ["a healthy mix of different foods", "only vegetables", "no breakfast"], ex: "A healthy mix of different foods for energy and nutrients." },
        { type: "mcq", sk: "reading", topic: "text", prompt: "According to the text, which is a **harmful** habit?", why: { "getting enough sleep": "Sleep is healthy.", "relaxing with friends": "That helps mental health." }, options: ["sitting down for too long", "getting enough sleep", "relaxing with friends"], ex: "Smoking, too much junk food and too much sitting are harmful." },
        { type: "truefalse", sk: "reading", topic: "text", prompt: "The text says mental health is also important.", answer: true, ex: "We should relax and spend time with family and friends." },
        { type: "sort", sk: "vocabulary", topic: "physmental", prompt: "Physical or mental?", groups: [{ name: "Physical health", items: ["swimming", "eating vegetables"] }, { name: "Mental health", items: ["talking about your feelings", "relaxing with a hobby"] }], ex: "Body → physical. Mind and feelings → mental." },
        { type: "mcq", sk: "vocabulary", topic: "phrases", prompt: "Teenagers need to ___ enough sleep.", why: { make: "We say **get** enough sleep.", do: "We say **get** enough sleep." }, options: ["get", "make", "do"], ex: "**get enough sleep**." },
        { type: "mcq", sk: "grammar", topic: "phrases", prompt: "We should avoid ___ too much sugar.", why: { "to eat": "**avoid + -ing**.", eat: "**avoid + -ing**." }, options: ["eating", "to eat", "eat"], ex: "**avoid eating**." },
        { type: "spot", sk: "correction", topic: "phrases", sentence: "Fruit and vegetables are very health.", wrong: 5, fix: "healthy", ex: "Adjective: **healthy** (noun: health)." },
        { type: "build", sk: "building", topic: "phrases", prompt: "Build the sentence.", answer: "It is important to eat a balanced diet.", ex: "**It is important to** + verb." },
        { type: "mcq", sk: "grammar", topic: "discuss", prompt: "Which sentence is correct?", why: { "I exercise never on Sundays.": "Put *never* before the verb: *I never exercise*.", "Never I exercise on Sundays.": "Say *I never exercise*." }, options: ["I never exercise on Sundays.", "I exercise never on Sundays.", "Never I exercise on Sundays."], ex: "Frequency word **before** the main verb." },
        { type: "mcq", sk: "listening", topic: "vocab", prompt: "Press **Listen**. Which word do you hear?", listen: "unwell", whyAll: "Press **Listen** again: un-WELL.", options: ["unwell", "unhealthy", "until"], ex: "**unwell** /ʌnˈwel/." }
      ]
    }
  });
})();
