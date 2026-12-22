/* Grade 10B Classbook, Unit 2 Healthy Lifestyle, Lesson 2: Reading and Understanding (Classbook pages 16-17).
   Source: English for Me Grade 10 Semester B Classbook, pages 16-17:
     Activity 1 Discuss (order six habits: getting enough sleep, eating a healthy balanced diet, avoiding bad habits like smoking,
       managing stress, being active and exercising regularly, drinking enough water),
     Activity 2 Read and answer (find the numbers 11 minutes, 7 to 9 hours, 1 in 5 teenagers, 30,000 kg, 60,000-70,000 in the text),
     Activity 3 Read and complete (sentences 1-5),
     Activity 4 Read and match (the six underlined words: weight, disease, dehydration, habits, mood, stress, with definitions 1-6),
     Activity 5 Discuss (questions 1-4).
   The text on page 17 is the infographic "Healthy Living for Teens" (Source: www.who.int) with six parts: Move, Eat, Sleep,
     Drink, Avoid!, Relax. Its numbers and facts are given here as short facts; the sentences are written in our own words.
   Activity 1 and Activity 5 are opinion questions: there is no single right order.
   Question shapes (book10/book.js): the first option of a multiple choice is the right one (the player shuffles).
   ex = the rule shown after the answer, why = what is wrong with a chosen option, retry = another question on the same idea, shown after a mistake. */
(function () {
  var MOVE = "Move: Adults should be active for 30 minutes, five times a week, but teenagers should be active for 60 minutes every day. Around the world, only 1 in 5 teenagers gets enough exercise. Lack of exercise now causes as many deaths as smoking. Exercise gives you a healthy weight, a healthy heart, better sleep, more energy, a better mood and less stress.";
  var EAT = "Eat: In your whole life you will eat about 30,000 kg of food. Around the world, about 1 in 6 teenagers is dangerously overweight. Teenagers need a healthy, balanced diet with lots of fruit and vegetables, and they should avoid food with a lot of fat or sugar. Being overweight increases the risk of a serious disease like diabetes or cancer.";
  var SLEEP = "Sleep: Adults need 7 to 9 hours of sleep a night, but teenagers need 8 to 10 hours. Not sleeping enough can be bad for your health, your appearance, your school work, your mood, your energy and your weight. Tips: go to bed at the same time every day, relax before bed and don't look at screens before you sleep.";
  var DRINK = "Drink: The human body is 50-65% water, and it cannot work properly without enough water. Dehydration can affect your brain, your memory and your mood, and it can give you headaches. About 20% of our water comes from food: watermelon, broccoli and tomatoes are more than 90% water. Drink 8 to 10 glasses of water a day.";
  var AVOID = "Avoid! One cigarette makes your life 11 minutes shorter. Unhealthy habits like smoking, eating too much junk food and sugar, or looking at screens for too long are bad for your physical and mental health. Avoiding them helps you feel better now and stay healthy later.";
  var RELAX = "Relax: Teen stress is increasing around the world. It is caused by school work, worrying about the future and social media. Exercise, enough sleep and relaxation techniques can reduce stress, and you should talk to someone you trust if you feel overwhelmed. Experts think we have 60,000 to 70,000 thoughts every day!";
  var TEXT = { title: "Healthy Living for Teens (based on Classbook page 17)", body: [MOVE, EAT, SLEEP, DRINK, AVOID, RELAX, "*The facts are from page 17; the sentences are written in different words for EPZ. Read the real infographic in your Classbook.*"] };

  // written for EPZ: a short health leaflet for the readiness challenge
  var LEAFLET = { title: "Challenge text: Ramadan health tips (not from the Classbook)", body: [
    "**Drink:** Between iftar and suhoor, drink water little by little. Don't drink it all at once. Dehydration in the daytime can cause headaches.",
    "**Eat:** Start iftar with dates and water, then eat a balanced meal. Fried food and sweets every night are a bad habit.",
    "**Sleep:** Late nights are common in Ramadan, but try to sleep at least 7 hours in total. A short nap in the afternoon can help.",
    "**Move:** A gentle walk after iftar is good for your mood and helps to reduce stress."
  ] };

  EPZ_B10.add({
    id: "u2-2",
    title: "Reading and Understanding",
    skill: "reading",
    intro: "Read the infographic **Healthy Living for Teens**: facts and tips about moving, eating, sleeping, drinking, avoiding bad habits and relaxing. Learn to find **numbers and facts** quickly in a text. This gets you ready for Activities 1 to 5 on pages 16 and 17.",
    goals: [
      "**Activity 1:** put six healthy habits in order of importance and give reasons.",
      "**Activity 2:** find numbers in the text (11 minutes, 7 to 9 hours, 1 in 5, 30,000 kg, 60,000–70,000) and say what they are about.",
      "**Activity 3:** complete sentences with information from the text.",
      "**Activity 4:** match the six underlined words (**weight, disease, dehydration, habits, mood, stress**) with their meanings.",
      "**Activity 5:** talk about your own sleep, exercise and stress."
    ],
    ready: "In class you can now find the numbers in the text, complete the sentences, match the underlined words and talk about your own lifestyle. Think about Activity 5, question 4: what changes could **you** make?",

    words: {
      weight: { w: "weight", ipa: "weɪt", pos: "noun (verb: weigh)", def: "how heavy a person or thing is", ar: "الوَزن", ex: "Exercise helps you to keep a healthy *weight*.", pic: "⚖️", src: "book" },
      disease: { w: "disease", ipa: "dɪˈziːz", pos: "noun", def: "an illness or sickness", ar: "مَرَض", ex: "Diabetes is a serious *disease*.", pic: "🦠", src: "book" },
      dehydration: { w: "dehydration", ipa: "ˌdiːhaɪˈdreɪʃn", pos: "noun (adjective: dehydrated)", def: "when the water in your body drops below its normal level", ar: "الجَفاف (نَقص الماء في الجِسم)", ex: "*Dehydration* can give you a headache.", pic: "🥵", src: "book" },
      habit: { w: "habit", ipa: "ˈhæbɪt", pos: "noun (plural: habits)", def: "something you do often", ar: "عادة", ex: "Smoking is a very bad *habit*.", pic: "🔁", src: "book" },
      mood: { w: "mood", ipa: "muːd", pos: "noun", def: "the way you feel at a particular time", ar: "المِزاج", ex: "Exercise can put you in a good *mood*.", pic: "🙂", src: "book" },
      stress: { w: "stress", ipa: "stres", pos: "noun (adjective: stressed)", def: "worry caused by a difficult situation", ar: "التَّوتُّر / الضَّغط النفسي", ex: "Exams can cause a lot of *stress*.", pic: "😫", src: "book" },
      overweight: { w: "overweight", ipa: "ˌəʊvəˈweɪt", pos: "adjective", def: "heavier than is healthy", ar: "زائد الوَزن", ex: "Being *overweight* increases the risk of disease.", pic: "🍔", src: "text" },
      risk: { w: "risk", ipa: "rɪsk", pos: "noun", def: "the chance that something bad will happen", ar: "خَطَر / احتِمال الإصابة", ex: "Smoking increases the *risk* of cancer.", pic: "⚠️", src: "text" },
      lack: { w: "lack of", ipa: "læk əv", pos: "noun phrase", def: "not having enough of something", ar: "نَقص / قِلّة", ex: "*Lack of* sleep makes you tired.", pic: "🪫", src: "text" },
      active: { w: "active", ipa: "ˈæktɪv", pos: "adjective", def: "moving and doing physical things a lot", ar: "نَشيط", ex: "Teenagers should be *active* for 60 minutes a day.", pic: "🤸", src: "text" },
      reduce: { w: "reduce", ipa: "rɪˈdjuːs", pos: "verb", def: "to make something smaller or less", ar: "يُقلِّل", ex: "Exercise can *reduce* stress.", pic: "📉", src: "text" },
      overwhelmed: { w: "overwhelmed", ipa: "ˌəʊvəˈwelmd", pos: "adjective", def: "feeling that there is too much to deal with", ar: "مُثقَل / مَغمور بالضغوط", ex: "Talk to someone you trust if you feel *overwhelmed*.", pic: "🌊", src: "text" }
    },

    stages: [
      /* ---------------------------------------------------------------- Stage 1 */
      { id: "s1", title: "Lesson introduction", skill: "reading", about: "The six healthy habits of Activity 1, and how an infographic works.", steps: [
        { k: "learn", tag: "Activity 1", h: "Six habits for a healthy lifestyle", body: [
          "Activity 1 shows six habits. In class you put them in order, from **most** to **least** important, and say why.",
          { cards: [["😴", "Getting enough sleep", ""], ["🥗", "Eating a healthy, balanced diet", ""], ["🚭", "Avoiding bad habits like smoking", ""], ["🧘", "Managing stress", ""], ["🏃", "Being active and exercising regularly", ""], ["💧", "Drinking enough water", ""]] },
          { note: "There is **no single right order**. A good answer gives a **reason**: *I think sleep is the most important because…*" }
        ] },
        { k: "q", q: { type: "build", sk: "building", topic: "opinion", prompt: "Build a sentence for Activity 1.", answer: "I think sleep is the most important because it gives us energy.",
          ex: "**I think** + opinion + **because** + reason." } },
        { k: "q", q: { type: "mcq", sk: "vocabulary", topic: "opinion", prompt: "Which phrase means **dealing with your worries in a good way**?",
          options: ["managing stress", "being active", "avoiding bad habits"],
          why: { "being active": "Being active means moving and doing exercise.", "avoiding bad habits": "That means not doing harmful things like smoking." },
          ex: "**manage stress** = control your worries so they don't control you." } },
        { k: "learn", h: "What is an infographic?", body: [
          "The text on page 17, **Healthy Living for Teens**, is an **infographic**: information shown with **headings, pictures, numbers and short facts**, not long paragraphs.",
          { ul: ["It has six parts: **Move, Eat, Sleep, Drink, Avoid!, Relax**.", "Each part has **facts** with numbers and **tips**.", "You don't read it from start to end: you **scan** it to find what you need."] }
        ] },
        { k: "q", q: { type: "mcq", sk: "reading", topic: "scan", prompt: "You want to know how much water to drink. Which part of the infographic do you read?",
          options: ["Drink", "Move", "Relax"], whyAll: "Look for the heading that matches your question.",
          ex: "Use the **headings** to find information fast: water → **Drink**." } }
      ] },

      /* ---------------------------------------------------------------- Stage 2 */
      { id: "s2", title: "Vocabulary: the underlined words", skill: "vocabulary", about: "The six underlined words of Activity 4 and other key words of the text.", steps: [
        { k: "learn", tag: "Activity 4", h: "The underlined words", body: [
          "Six words are **underlined** in the text on page 17. In Activity 4 you match them with definitions. Learn them here first."
        ] },
        { k: "words", ids: ["weight", "disease", "dehydration"] },
        { k: "q", q: { type: "mcq", sk: "vocabulary", topic: "vocab", img: "🥵", prompt: "It was 45°C and Ali didn't drink any water all day. Now he has a headache. He is suffering from ___ .",
          options: ["dehydration", "weight", "disease"],
          why: { weight: "**Weight** is how heavy you are.", disease: "A **disease** is an illness, but the cause here is no water: that's **dehydration**." },
          ex: "Not enough water in the body = **dehydration**." } },
        { k: "words", ids: ["habit", "mood", "stress"] },
        { k: "q", q: { type: "match", sk: "vocabulary", topic: "vocab", prompt: "Activity 4: match the underlined words with definitions 1–6.",
          pairs: [["disease", "1 an illness or sickness"], ["stress", "2 worry caused by a difficult situation"], ["habits", "3 things you do often"], ["dehydration", "4 when the water in your body drops below its normal level"], ["weight", "5 the amount a person weighs"], ["mood", "6 the way you feel at a particular time"]] } },
        { k: "q", q: { type: "fill", sk: "vocabulary", topic: "vocab", prompt: "I'm in a bad ___ today: I feel angry and tired. (the way you feel)", answer: "mood",
          ex: "**mood** = the way you feel now.",
          retry: { type: "fill", sk: "vocabulary", prompt: "Music always puts me in a good ___ .", answer: "mood", ex: "a good **mood**." } } },
        { k: "words", ids: ["overweight", "risk", "lack"] },
        { k: "q", q: { type: "mcq", sk: "vocabulary", topic: "vocab", prompt: "Being overweight increases your ___ of getting diabetes.",
          options: ["risk", "mood", "lack"], why: { mood: "Mood is how you feel.", lack: "**Lack** means *not enough*." },
          ex: "**increase the risk of** + disease." } },
        { k: "words", ids: ["active", "reduce", "overwhelmed"] },
        { k: "q", q: { type: "match", sk: "vocabulary", topic: "vocab", prompt: "Match each word with its meaning.",
          pairs: [["active", "moving a lot"], ["reduce", "make less"], ["lack of", "not enough"], ["overwhelmed", "too much to deal with"], ["overweight", "heavier than is healthy"]] } },
        { k: "tip", h: "weight and weigh", wrong: "How much do you weight?", right: "How much do you weigh? What is your weight?", body: [
          "**weigh** is the **verb** /weɪ/. **weight** is the **noun** /weɪt/. Activity 4: *the amount a person **weighs*** = **weight**."
        ] },
        { k: "q", q: { type: "mcq", sk: "listening", topic: "vocab", prompt: "Press **Listen**. Which word do you hear?", listen: "dehydration",
          whyAll: "Press **Listen** again: de-hy-DRA-tion.", options: ["dehydration", "decoration", "direction"], ex: "**dehydration** /ˌdiːhaɪˈdreɪʃn/." } }
      ] },

      /* ---------------------------------------------------------------- Stage 3 */
      { id: "s3", title: "Reading Healthy Living for Teens", skill: "reading", about: "Read the six parts of the infographic and find the numbers of Activity 2.", steps: [
        { k: "read", tag: "Page 17", h: "Healthy Living for Teens", body: TEXT.body.slice(0, 6), src: "The facts are from page 17 (source: WHO); the sentences are written in different words for EPZ." },
        { k: "learn", tag: "Activity 2", h: "Scanning for numbers", body: [
          "To find a number fast, **don't read every word**. Move your eyes over the text and look only for the number. Then read the sentence around it.",
          { note: "Numbers can be written in different ways: *1 in 5*, *30,000kg*, *60,000 – 70,000*." }
        ] },
        { k: "q", q: { type: "mcq", sk: "reading", topic: "numbers", read: TEXT, prompt: "Activity 2: What is **11 minutes**?",
          options: ["how much shorter one cigarette makes your life", "how long teenagers should exercise", "how long you should relax before bed"],
          why: { "how long teenagers should exercise": "Teenagers should be active for **60** minutes a day.", "how long you should relax before bed": "The text doesn't give a time for this." },
          ex: "Avoid!: one cigarette **shortens your life by 11 minutes**." } },
        { k: "q", q: { type: "mcq", sk: "reading", topic: "numbers", read: TEXT, prompt: "Activity 2: What is **7 to 9 hours**?",
          options: ["how much sleep adults need each night", "how much sleep teenagers need each night", "how long you should be active each week"],
          why: { "how much sleep teenagers need each night": "Teenagers need **8 to 10** hours.", "how long you should be active each week": "Read the Sleep part again." },
          ex: "Sleep: adults **7 to 9** hours; teenagers **8 to 10** hours." } },
        { k: "q", q: { type: "mcq", sk: "reading", topic: "numbers", read: TEXT, prompt: "Activity 2: What is **1 in 5 teenagers**?",
          options: ["the teenagers around the world who get enough exercise", "the teenagers who are dangerously overweight", "the teenagers who smoke"],
          why: { "the teenagers who are dangerously overweight": "That's **1 in 6** (in the Eat part).", "the teenagers who smoke": "The text doesn't give this number." },
          ex: "Move: globally only **1 in 5** teenagers get enough exercise. Careful: **1 in 6** is about being overweight." } },
        { k: "q", q: { type: "mcq", sk: "reading", topic: "numbers", read: TEXT, prompt: "Activity 2: What is **30,000 kg**?",
          options: ["the food you will eat in your lifetime", "the water you drink in a year", "the weight of an adult"],
          whyAll: "Read Fact 1 in the Eat part.",
          ex: "Eat, Fact 1: you will eat about **30,000 kg** of food in your lifetime." } },
        { k: "q", q: { type: "mcq", sk: "reading", topic: "numbers", read: TEXT, prompt: "Activity 2: What is **60,000 – 70,000**?",
          options: ["the number of thoughts we have every day", "the number of teenagers with stress", "the steps you should walk every day"],
          whyAll: "Read the *Did you know?* in the Relax part.",
          ex: "Relax: experts estimate we have **60,000 to 70,000 thoughts** per day!" } },
        { k: "q", q: { type: "match", sk: "reading", topic: "numbers", read: TEXT, prompt: "Match the numbers with the facts.",
          pairs: [["60 minutes", "teenagers' activity every day"], ["8 to 10 hours", "teenagers' sleep"], ["8–10 glasses", "water per day"], ["50–65%", "how much of the body is water"], ["20%", "water that comes from food"]] } }
      ] },

      /* ---------------------------------------------------------------- Stage 4 */
      { id: "s4", title: "Guided practice: details in the text", skill: "reading", about: "Activity 3: complete sentences with information from the text, with hints.", steps: [
        { k: "learn", tag: "Activity 3", h: "Completing sentences", body: [
          "In Activity 3 you complete sentences with information from the text. Steps:",
          { ul: ["Read the sentence and find its **key words** (*sleep*, *overweight*, *headaches*…).", "Find the **part** of the infographic with that topic.", "Check that your answer **fits the grammar** of the sentence (*more … than*, a noun after *enough*…)."] }
        ] },
        { k: "q", q: { type: "mcq", sk: "reading", topic: "details", read: TEXT, prompt: "Activity 3, sentence 1: Teenagers need ___ sleep than adults. *(Hint: compare 8–10 hours and 7–9 hours.)*",
          options: ["more", "less", "the same"], why: { less: "8–10 hours is **more** than 7–9 hours.", "the same": "The numbers are different. Also, *the same* doesn't fit with *than*." },
          ex: "Teenagers need **more** sleep than adults (8–10 hours vs 7–9 hours)." } },
        { k: "q", q: { type: "fill", sk: "reading", topic: "details", read: TEXT, prompt: "Activity 3, sentence 2: Teenagers around the world are not getting enough ___ . *(Hint: only 1 in 5 get enough of it.)*", answer: "exercise",
          ex: "Move: only 1 in 5 teenagers get enough **exercise**.",
          retry: { type: "fill", sk: "reading", read: TEXT, prompt: "Teenagers should aim to be ___ for 60 minutes every day. *(Hint: a…)*", answer: "active", ex: "**active**." } } },
        { k: "q", q: { type: "mcq", sk: "reading", topic: "details", read: TEXT, prompt: "Activity 3, sentence 3: Teenagers who are overweight have a greater risk of ___ like diabetes or cancer. *(Hint: look in Eat.)*",
          options: ["serious diseases", "bad moods", "dehydration"],
          why: { "bad moods": "Diabetes and cancer are not moods.", dehydration: "Dehydration is about water, in the Drink part." },
          ex: "Eat: being overweight increases your risk of a **serious disease** like diabetes or cancer." } },
        { k: "q", q: { type: "fill", sk: "reading", topic: "details", read: TEXT, prompt: "Activity 3, sentence 4: ___ can cause headaches and affect your mood. *(Hint: one of the underlined words, in Drink.)*", answer: "Dehydration",
          ex: "Drink: **Dehydration** can affect your brain, memory and mood, and cause headaches.",
          retry: { type: "fill", sk: "reading", prompt: "Not drinking enough water causes ___ . (d…)", answer: "dehydration", ex: "**dehydration**." } } },
        { k: "q", q: { type: "mcq", sk: "reading", topic: "details", read: TEXT, prompt: "Activity 3, sentence 5: You can reduce stress by ___ . *(Hint: look in Relax.)*",
          options: ["exercising, getting enough sleep and using relaxation techniques", "looking at screens before you sleep", "eating more sugar"],
          why: { "looking at screens before you sleep": "The Sleep tips say to **avoid** screens before sleeping.", "eating more sugar": "The text says to avoid food with a lot of sugar." },
          ex: "Relax: exercising, enough sleep and **relaxation techniques** can help reduce stress. Also: talk to somebody you trust." } },
        { k: "tip", h: "by + -ing", wrong: "You can reduce stress by exercise regularly.", right: "You can reduce stress by exercising regularly.", body: [
          "After **by** (how you do something), use a **noun** or a verb with **-ing**: *by **exercising***, *by **getting** enough sleep*."
        ] },
        { k: "q", q: { type: "spot", sk: "correction", topic: "details", sentence: "You can feel better by drink more water.", wrong: 5, fix: "drinking",
          ex: "**by + -ing**: *by **drinking** more water*." } }
      ] },

      /* ---------------------------------------------------------------- Stage 5 */
      { id: "s5", title: "Independent practice", skill: "reading", about: "True or false, causes and effects from the text, and the words in new sentences, without hints.", steps: [
        { k: "q", q: { type: "truefalse", sk: "reading", topic: "details", read: TEXT, prompt: "Lack of exercise causes as many deaths as smoking.", answer: true,
          ex: "Move: lack of exercise now causes **as many deaths as smoking**." } },
        { k: "q", q: { type: "truefalse", sk: "reading", topic: "details", read: TEXT, prompt: "All our water comes from drinks.", answer: false,
          ex: "Drink: **20%** of our water comes from **food**, like watermelon, broccoli and tomatoes." } },
        { k: "q", q: { type: "truefalse", sk: "reading", topic: "details", read: TEXT, prompt: "Teen stress is going down around the world.", answer: false,
          ex: "Relax: teen stress around the world is **increasing**." } },
        { k: "q", q: { type: "sort", sk: "reading", topic: "details", read: TEXT, prompt: "Sort: causes of teenage stress, or ways to reduce stress?",
          groups: [{ name: "Causes of stress", items: ["academic stress", "worrying about the future", "social media"] }, { name: "Ways to reduce stress", items: ["exercising", "getting enough sleep", "talking to somebody you trust"] }],
          ex: "Relax part: causes → school work, the future, social media. Help → exercise, sleep, relaxation, talking to someone." } },
        { k: "q", q: { type: "mcq", sk: "reading", topic: "details", read: TEXT, prompt: "Which is **not** a sleep tip in the text?",
          options: ["Drink a lot of water before bed.", "Go to bed at the same time every day.", "Avoid looking at screens before sleeping."],
          whyAll: "Read the Sleep Tips again: there are three.",
          ex: "The three tips: same bedtime, relax before bed, no screens before sleeping." } },
        { k: "q", q: { type: "fill", sk: "vocabulary", topic: "vocab", prompt: "Write the underlined word: Smoking is a very bad ___ . (something you do often)", answer: "habit",
          ex: "**habit**.",
          retry: { type: "fill", sk: "vocabulary", prompt: "Exams and worries can cause ___ . (worry caused by a difficult situation)", answer: "stress", ex: "**stress**." } } },
        { k: "q", q: { type: "spot", sk: "correction", topic: "vocab", sentence: "Cancer is a serious mood that can kill people.", wrong: 4, fix: "disease",
          ex: "An illness = a **disease**. Mood = how you feel." } },
        { k: "learn", tag: "Activity 5", h: "Talk about your lifestyle", body: [
          "Activity 5 asks about **you**. Prepare short answers with reasons:",
          { ex: ["The most interesting fact for me was… because…", "I think I get / don't get enough sleep: I usually sleep … hours.", "I sometimes feel stressed before exams.", "To be healthier, I could drink more water / go to bed earlier / walk more."] }
        ] },
        { k: "q", q: { type: "mcq", sk: "grammar", topic: "opinion", prompt: "Activity 5, question 4: What changes **could** you make? Choose the correct answer.",
          options: ["I could go to bed earlier.", "I could to go to bed earlier.", "I could going to bed earlier."],
          why: { "I could to go to bed earlier.": "After **could**, use the verb without *to*.", "I could going to bed earlier.": "After **could**, use the base verb: *go*." },
          ex: "**could + base verb**: *I could **go**…*" } }
      ] },

      /* ---------------------------------------------------------------- Stage 6 */
      { id: "s6", title: "Lesson readiness challenge", skill: "reading", about: "Read a new health leaflet, find details and use the words, then write about your own habits (Activity 5).", steps: [
        { k: "read", tag: "Challenge text", h: "Ramadan health tips", body: LEAFLET.body.concat(["*Written for EPZ. This text is not in your Classbook.*"]) },
        { k: "q", q: { type: "mcq", sk: "reading", topic: "scan", read: LEAFLET, prompt: "Which part tells you what to eat first at iftar?",
          options: ["Eat", "Drink", "Move"], whyAll: "Use the headings.", ex: "**Eat:** start with dates and water." } },
        { k: "q", q: { type: "mcq", sk: "reading", topic: "numbers", read: LEAFLET, prompt: "What is **7 hours** in this leaflet?",
          options: ["the least sleep you should get in total", "the time between iftar and suhoor", "how long you should walk"],
          whyAll: "Scan for the number 7 and read the sentence around it.", ex: "Sleep: at least **7 hours** in total." } },
        { k: "q", q: { type: "find", sk: "vocabulary", topic: "vocab", text: "Dehydration in the daytime can cause headaches.", prompt: "Tap the word that means **not enough water in the body**.", answer: ["dehydration"],
          ex: "**Dehydration**." } },
        { k: "q", q: { type: "mcq", sk: "vocabulary", topic: "vocab", read: LEAFLET, prompt: "*Fried food and sweets every night are a bad ___ .*",
          options: ["habit", "weight", "disease"], why: { weight: "Weight is how heavy you are.", disease: "Fried food is not an illness." }, ex: "a bad **habit**." } },
        { k: "write", h: "Activity 5: your habits", body: [
          "Write 4–6 sentences. Answer Activity 5: Which fact from page 17 did you find most interesting? Do you get enough **sleep** and **exercise**? Do you ever feel **stressed**? What **changes** could you make?"
        ], checks: [{ t: "At least 45 words", min: 45 }, { t: "You talk about sleep or exercise", re: "sleep|exercise|active|walk|sport|football|run|swim" }, { t: "You talk about stress or your mood", re: "stress|mood|worr|relax|tired|calm" }, { t: "You suggest a change (could / should / want to / will)", re: "could|should|want to|will|going to" }],
          model: "The most interesting fact for me was that one cigarette shortens your life by 11 minutes. I don't get enough sleep because I usually sleep only 6 hours. I exercise three times a week, but teenagers should be active every day. I sometimes feel stressed before exams. I could go to bed earlier and walk to school every day." }
      ] }
    ],

    /* ---------------------------------------------------------------- final assessment: no hints, no second tries */
    assess: {
      topics: {
        vocab: { name: "The underlined words (weight, disease, dehydration, habits, mood, stress)", stage: "words" },
        opinion: { name: "Giving opinions about healthy habits (Activities 1 and 5)", stage: "s1" },
        scan: { name: "Finding information with headings", stage: "s1" },
        numbers: { name: "Finding numbers in the text (Activity 2)", stage: "s3" },
        details: { name: "Details in the text (Activity 3)", stage: "s4" }
      },
      qs: [
        { type: "match", sk: "vocabulary", topic: "vocab", prompt: "Match the words with their meanings.",
          pairs: [["disease", "an illness"], ["stress", "worry from a difficult situation"], ["habits", "things you do often"], ["dehydration", "too little water in the body"], ["weight", "how much a person weighs"], ["mood", "the way you feel"]] },
        { type: "fill", sk: "vocabulary", topic: "vocab", prompt: "Exercise is good for your ___ : it makes you feel happier. (the way you feel)", answer: "mood", ex: "**mood**." },
        { type: "mcq", sk: "vocabulary", topic: "vocab", prompt: "Being overweight increases the ___ of a serious disease.", why: { lack: "**Lack** = not enough.", mood: "Mood = how you feel." }, options: ["risk", "lack", "mood"], ex: "the **risk** of a disease." },
        { type: "mcq", sk: "reading", topic: "scan", prompt: "You want tips for better sleep. Which heading do you look for in the infographic?", whyAll: "Match the heading to the topic.", options: ["Sleep", "Drink", "Eat"], ex: "**Sleep** (Sleep Tips)." },
        { type: "mcq", sk: "reading", topic: "numbers", prompt: "What is **11 minutes** in the text?", whyAll: "It is in the Avoid! part.", options: ["how much shorter one cigarette makes your life", "how long to exercise", "how long to sleep"], ex: "One cigarette shortens your life by 11 minutes." },
        { type: "mcq", sk: "reading", topic: "numbers", prompt: "What is **7 to 9 hours** in the text?", why: { "the sleep teenagers need": "Teenagers need 8 to 10 hours." }, options: ["the sleep adults need", "the sleep teenagers need"], ex: "Adults: 7 to 9 hours." },
        { type: "mcq", sk: "reading", topic: "numbers", prompt: "What is **1 in 5 teenagers** in the text?", why: { "teenagers who are dangerously overweight": "That's 1 in 6." }, options: ["teenagers who get enough exercise", "teenagers who are dangerously overweight"], ex: "Only 1 in 5 teenagers get enough exercise." },
        { type: "mcq", sk: "reading", topic: "numbers", prompt: "What is **30,000 kg** in the text?", whyAll: "Fact 1 in the Eat part.", options: ["the food you eat in your lifetime", "the water you drink in a year", "the weight of 300 teenagers"], ex: "About 30,000 kg of food in your lifetime." },
        { type: "mcq", sk: "reading", topic: "numbers", prompt: "What is **60,000 – 70,000** in the text?", whyAll: "The *Did you know?* in Relax.", options: ["the thoughts we have each day", "the steps we walk each week", "the teenagers with stress"], ex: "60,000 to 70,000 thoughts per day." },
        { type: "mcq", sk: "reading", topic: "details", prompt: "Teenagers need ___ sleep than adults.", why: { less: "8–10 hours is more than 7–9." }, options: ["more", "less"], ex: "**more**." },
        { type: "fill", sk: "reading", topic: "details", prompt: "Teenagers around the world are not getting enough ___ .", answer: "exercise", ex: "**exercise** (only 1 in 5)." },
        { type: "mcq", sk: "reading", topic: "details", prompt: "Overweight teenagers have a greater risk of ___ like diabetes or cancer.", whyAll: "Diabetes and cancer are illnesses.", options: ["serious diseases", "dehydration", "bad moods"], ex: "**serious diseases**." },
        { type: "mcq", sk: "reading", topic: "details", prompt: "___ can cause headaches and affect your mood.", why: { Weight: "The text links headaches to not drinking enough water." }, options: ["Dehydration", "Weight"], ex: "**Dehydration**." },
        { type: "truefalse", sk: "reading", topic: "details", prompt: "Some of our water comes from food.", answer: true, ex: "20% of our water comes from food." },
        { type: "spot", sk: "correction", topic: "details", sentence: "You can reduce stress by talk to somebody you trust.", wrong: 5, fix: "talking", ex: "**by + -ing**: *by talking*." },
        { type: "build", sk: "building", topic: "opinion", prompt: "Build the sentence.", answer: "I think drinking enough water is very important.", ex: "**I think** + opinion." }
      ]
    }
  });
})();
