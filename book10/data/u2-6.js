/* Grade 10B Classbook, Unit 2 Healthy Lifestyle, Lesson 6: Project (Classbook pages 24-25).
   Source: English for Me Grade 10 Semester B Classbook, pages 24-25:
     Activity 1 Discuss (Manar's group's flyer "Active Teens!" and schedule; questions 1-5),
     Activity 2 Listen and complete (their event planner: Date/Time 4th April / 8.30-13.00, Location School, Theme Being more active,
       sports: Tennis, aerobics and (1), job of guest speaker (2), food (3), tell students to bring/wear (4), organise sports equipment, buy (5)),
     Activity 3 Plan (questions 1-7 for your own healthy living event),
     Activity 4 Do a project (create a flyer: name, details (date, time, location), who can attend, activities, schedule, food,
       other information; prepare a short presentation with the Useful Language box),
     Activity 5 Present (present the event; the class votes).
   The flyer (checked on the page picture): Active Teens! Learn how you can live a more active lifestyle today. Try a new sport.
     Special guest speaker. Enjoy a healthy lunch. 4th April, 8.30-13.00. Location: School. Open to all Grade 10 students.
     Please wear your sports gear.
   The schedule: 8.30-8.35 Welcome; 8.35-9.00 Presentation: The benefits of an active lifestyle; 9.00-10.00 Try a new sport;
     10.00-11.00 Guest speaker: Maha from Star Gym, How to become more active; 11.00-11.30 Healthy snacks: make your own healthy snacks;
     11.30-12.00 Lunch; 12.00-12.30 My Active Plan: create a personal plan for a more active lifestyle with Maha; 12.30-13.00 Yoga for relaxation.
   IMPORTANT: the answers to Activity 2 (gaps 1-5) are only on the class audio. This lesson does not give them.
   Question shapes (book10/book.js): the first option of a multiple choice is the right one (the player shuffles).
   ex = the rule shown after the answer, why = what is wrong with a chosen option, retry = another question on the same idea, shown after a mistake. */
(function () {
  var FLYER = { title: "The flyer and schedule (from Classbook page 24)", body: [
    "**Active Teens!** Learn how you can live a more active lifestyle today. · Try a new sport · Special guest speaker · Enjoy a healthy lunch",
    "**4th April, 8.30 – 13.00 · Location: School · Open to all Grade 10 students ·** Please wear your sports gear.",
    "**Schedule:** 8.30–8.35 Welcome · 8.35–9.00 Presentation: The benefits of an active lifestyle · 9.00–10.00 Try a new sport · 10.00–11.00 Guest speaker: Maha from Star Gym, *How to become more active* · 11.00–11.30 Healthy snacks: make your own · 11.30–12.00 Lunch · 12.00–12.30 My Active Plan (a personal plan, with Maha) · 12.30–13.00 Yoga for relaxation"
  ] };
  var SCHED = [["Time", "Activity"], ["8.30 – 8.35", "Welcome"], ["8.35 – 9.00", "**Presentation:** The benefits of an active lifestyle"], ["9.00 – 10.00", "**Try a new sport:** choose a new sport to try"], ["10.00 – 11.00", "**Guest speaker:** Maha from Star Gym, *How to become more active*"], ["11.00 – 11.30", "**Healthy snacks:** make your own healthy snacks"], ["11.30 – 12.00", "**Lunch**"], ["12.00 – 12.30", "**My Active Plan:** create a personal plan for a more active lifestyle, with Maha"], ["12.30 – 13.00", "**Yoga** for relaxation"]];

  // written for EPZ: another group's event plan for the readiness challenge
  var PLAN = { title: "Challenge: a group's plan (not from the Classbook)", body: [
    "**Name:** Water Week · **Focus:** drinking enough water",
    "**Date and time:** Sunday 10th May, 9.00 – 12.00 · **Location:** the school hall",
    "**Who can attend:** all students and teachers",
    "**Activities:** a quiz about water · a talk by the school nurse · make fruit water · a design-a-bottle competition",
    "**Food:** watermelon, cucumber and fruit water",
    "**Students should bring:** an empty water bottle"
  ] };

  EPZ_B10.add({
    id: "u2-6",
    title: "Project",
    skill: "speaking",
    intro: "The last lesson of Unit 2! Read Manar's group's flyer for a **healthy living event**, then plan your **own event**, design a **flyer** and get ready to **present** it to your class. This gets you ready for Activities 1 to 5 on pages 24 and 25.",
    goals: [
      "**Activity 1:** find information on a flyer and a schedule: the focus, aim, who is invited, activities and special guest.",
      "**Activity 2:** understand an event planner so you can complete it while you listen.",
      "**Activity 3:** answer seven questions to plan your own healthy living event.",
      "**Activity 4:** know what a flyer must include, and use the **Useful Language** for presentations.",
      "**Activity 5:** present your event with *will* and *should*."
    ],
    ready: "In class you can now answer the questions about the flyer, follow Manar's team's planning, brainstorm your own event and present it with the Useful Language.",

    words: {
      event: { w: "event", ipa: "ɪˈvent", pos: "noun", def: "something important or special that is planned, for example a party or a sports day", ar: "فَعاليّة / حَدَث", ex: "We are planning a healthy living *event* for our school.", pic: "🎪", src: "text" },
      flyer: { w: "flyer", ipa: "ˈflaɪə", pos: "noun", def: "a piece of paper that gives information about an event", ar: "مَنشور إعلاني", ex: "Read the *flyer* to find the date of the event.", pic: "📃", src: "text" },
      schedule: { w: "schedule", ipa: "ˈʃedjuːl", pos: "noun", def: "a list of activities and the times when they happen", ar: "جَدوَل زَمَني", ex: "The *schedule* shows that lunch is at 11.30.", pic: "🗓️", src: "text" },
      aim: { w: "aim", ipa: "eɪm", pos: "noun / verb", def: "what you want to achieve", ar: "الهَدَف", ex: "The *aim* of the event is to help students be more active.", pic: "🎯", src: "text", note: "In your Classbook: Activity 1, question 2, and Activity 3." },
      guest: { w: "special guest", ipa: "ˈspeʃl ɡest", pos: "noun", def: "an important person who is invited to an event", ar: "ضَيف شَرَف", ex: "The *special guest* is a famous athlete.", pic: "⭐", src: "text" },
      attend: { w: "attend", ipa: "əˈtend", pos: "verb", def: "to go to an event, a class or a meeting", ar: "يَحضُر", ex: "All Grade 10 students can *attend* the event.", pic: "🙋", src: "text" },
      benefit: { w: "benefit", ipa: "ˈbenɪfɪt", pos: "noun", def: "a good effect or an advantage", ar: "فائِدة", ex: "One *benefit* of exercise is better sleep.", pic: "➕", src: "text" },
      gear: { w: "sports gear", ipa: "spɔːts ɡɪə", pos: "noun (uncountable)", def: "the clothes and things you need for a sport", ar: "مَلابس / أدوات رياضيّة", ex: "Please wear your *sports gear*.", pic: "👟", src: "text" },
      equipment: { w: "equipment", ipa: "ɪˈkwɪpmənt", pos: "noun (uncountable)", def: "the things you need for an activity, for example balls and rackets", ar: "مُعَدّات", ex: "We need to organise the sports *equipment*.", pic: "🏸", src: "text" },
      brainstorm: { w: "brainstorm", ipa: "ˈbreɪnstɔːm", pos: "verb", def: "to think of many ideas quickly, often in a group", ar: "يَعصِف ذِهنيّاً", ex: "*Brainstorm* your ideas for your event.", pic: "🧠", src: "text" }
    },

    stages: [
      /* ---------------------------------------------------------------- Stage 1 */
      { id: "s1", title: "Lesson introduction", skill: "reading", about: "Your Unit 2 project: a healthy living event, and Manar's flyer.", steps: [
        { k: "learn", tag: "Unit 2: Healthy Lifestyle", h: "Your Unit 2 project: a healthy living event", body: [
          "**Manar** and her group are planning a **healthy living event** for their school. They made a **flyer** to tell students about it. In this project, **your group** will plan an event too, make a flyer and present it. Then the class votes for the best event!",
          { cards: [["📃", "Flyer", "tells people about the event"], ["🗓️", "Schedule", "activities and times"], ["🎤", "Presentation", "you present your event"]] }
        ] },
        { k: "words", ids: ["event", "flyer", "schedule"] },
        { k: "q", q: { type: "mcq", sk: "vocabulary", topic: "vocab", prompt: "Which part of the event information tells you **what happens at 10.00**?",
          options: ["the schedule", "the name of the event", "the location"],
          why: { "the name of the event": "The name is *Active Teens!*: it doesn't give times.", "the location": "The location is **where**, not **when**." },
          ex: "Times and activities → the **schedule**." } }
      ] },

      /* ---------------------------------------------------------------- Stage 2 */
      { id: "s2", title: "Vocabulary: planning an event", skill: "vocabulary", about: "Words for flyers, events and planning.", steps: [
        { k: "words", ids: ["aim", "guest", "attend", "benefit"] },
        { k: "q", q: { type: "match", sk: "vocabulary", topic: "vocab", prompt: "Match each word with its meaning.",
          pairs: [["aim", "what you want to achieve"], ["attend", "go to an event"], ["benefit", "a good effect"], ["special guest", "an important invited person"], ["schedule", "activities and their times"]] } },
        { k: "words", ids: ["gear", "equipment", "brainstorm"] },
        { k: "q", q: { type: "mcq", sk: "vocabulary", topic: "vocab", prompt: "Balls, rackets and nets are sports ___ .",
          options: ["equipment", "schedule", "guests"],
          why: { schedule: "A schedule is a list of times.", guests: "Guests are people." },
          ex: "Things you need for a sport = **equipment**." } },
        { k: "q", q: { type: "fill", sk: "vocabulary", topic: "vocab", prompt: "Before we plan, let's ___ some ideas together. (think of many ideas quickly)", answer: "brainstorm",
          ex: "**brainstorm** ideas.",
          retry: { type: "fill", sk: "vocabulary", prompt: "Only Grade 10 students can ___ the event. (go to)", answer: "attend", ex: "**attend** the event." } } },
        { k: "tip", h: "equipment and gear are uncountable", wrong: "We need some equipments. Bring your sports gears.", right: "We need some equipment. Bring your sports gear.", body: [
          "**equipment** and **gear** have no plural. Say *some equipment*, *a piece of equipment*."
        ] }
      ] },

      /* ---------------------------------------------------------------- Stage 3 */
      { id: "s3", title: "Reading the flyer", skill: "reading", about: "Find information on Manar's flyer and schedule (Activity 1).", steps: [
        { k: "learn", tag: "Activity 1", h: "Active Teens!", body: [
          "**The flyer:** *Active Teens! Learn how you can live a more active lifestyle today.* Try a new sport · Special guest speaker · Enjoy a healthy lunch.",
          "**4th April, 8.30 – 13.00 · Location: School · Open to all Grade 10 students ·** Please wear your sports gear.",
          { table: SCHED },
          { note: "This is the information on page 24 of your Classbook." }
        ] },
        { k: "q", q: { type: "mcq", sk: "reading", topic: "flyer", read: FLYER, prompt: "Activity 1, question 1: What area of healthy living does the event focus on?",
          options: ["being active (exercise and sport)", "sleep", "drinking water"],
          why: { sleep: "The flyer doesn't talk about sleep.", "drinking water": "The flyer doesn't talk about water." },
          ex: "*Active Teens!*: the event is about an **active lifestyle**." } },
        { k: "q", q: { type: "mcq", sk: "reading", topic: "flyer", read: FLYER, prompt: "Activity 1, question 2: What is the **aim** of the event?",
          options: ["to help students learn how to live a more active lifestyle", "to sell sports gear", "to choose the best football team"],
          whyAll: "Read the sentence under *Active Teens!*",
          ex: "*Learn how you can live a more active lifestyle today.*" } },
        { k: "q", q: { type: "mcq", sk: "reading", topic: "flyer", read: FLYER, prompt: "Activity 1, question 3: Who is invited?",
          options: ["all Grade 10 students", "only the school football team", "parents and teachers"],
          whyAll: "Look for *Open to…*",
          ex: "*Open to all Grade 10 students.*" } },
        { k: "q", q: { type: "sort", sk: "reading", topic: "flyer", read: FLYER, prompt: "Activity 1, question 4: Which activities are in the event?",
          groups: [{ name: "In the schedule", items: ["try a new sport", "make healthy snacks", "create a personal activity plan", "yoga"] }, { name: "Not in the schedule", items: ["a swimming race", "a cooking competition"] }],
          ex: "Presentation, new sport, guest speaker, healthy snacks, lunch, My Active Plan and yoga." } },
        { k: "q", q: { type: "mcq", sk: "reading", topic: "flyer", read: FLYER, prompt: "Activity 1, question 5: Who is the special guest?",
          options: ["Maha from Star Gym", "Manar", "the head teacher"],
          why: { Manar: "Manar is the student who is **planning** the event." },
          ex: "10.00–11.00: **Maha from Star Gym**: *How to become more active*." } },
        { k: "q", q: { type: "mcq", sk: "reading", topic: "flyer", read: FLYER, prompt: "What happens straight after lunch?",
          options: ["My Active Plan with Maha", "Yoga for relaxation", "Try a new sport"],
          whyAll: "Lunch is 11.30–12.00. What starts at 12.00?",
          ex: "12.00–12.30 **My Active Plan**." } }
      ] },

      /* ---------------------------------------------------------------- Stage 4 */
      { id: "s4", title: "Guided practice: the event planner", skill: "listening", about: "Understand the event planner of Activity 2 and predict what kind of word goes in each gap.", steps: [
        { k: "learn", tag: "Activity 2", h: "Manar's event planner", body: [
          "In Activity 2 you listen to Manar and her team and complete their **event planner**. Some information is already there:",
          { table: [["Date / Time", "4th April / 8.30 – 13.00"], ["Location", "School"], ["Theme", "Being more active"], ["Sports students can try", "Tennis, aerobics and **(1)** …"], ["Job of guest speaker", "**(2)** …"], ["Food", "**(3)** …"], ["Other", "Tell students to bring / wear **(4)** … · Organise sports equipment · Buy **(5)** …"]] },
          { note: "The answers are on the **class audio**: this lesson doesn't give them. Before you listen, **predict** what kind of word goes in each gap. It makes listening much easier!" }
        ] },
        { k: "q", q: { type: "mcq", sk: "listening", topic: "planner", prompt: "Gap 1: *Tennis, aerobics and ___* What kind of word will you hear? *(Hint: look at the words before it.)*",
          options: ["the name of another sport", "a time", "a person's name"],
          whyAll: "*Tennis* and *aerobics* are sports, so the gap is **another sport**.",
          ex: "Predict from the words around the gap: a **sport**." } },
        { k: "q", q: { type: "mcq", sk: "listening", topic: "planner", prompt: "Gap 2: *Job of guest speaker* What kind of answer will you hear? *(Hint: what is a job?)*",
          options: ["a job, for example a coach or a doctor", "a date", "a kind of food"],
          whyAll: "The heading says **job**.",
          ex: "Listen for a **job** word." } },
        { k: "q", q: { type: "mcq", sk: "listening", topic: "planner", prompt: "Gap 4: *Tell students to bring / wear ___* Which answer is the **right kind** of word? *(Hint: something you bring or wear.)*",
          options: ["something students can carry or wear", "a teacher's name", "a time of day"],
          whyAll: "You can only *bring / wear* a thing.",
          ex: "A thing students **bring or wear**." } },
        { k: "q", q: { type: "sort", sk: "listening", topic: "planner", prompt: "Which planner information is **already on the flyer**, and which do you need to **listen** for?",
          groups: [{ name: "On the flyer", items: ["the date: 4th April", "the location: school", "the time: 8.30 – 13.00"] }, { name: "Listen for it", items: ["gap 3: the food", "gap 5: what to buy"] }],
          ex: "Use what you **know** and focus your listening on the **gaps**." } },
        { k: "learn", tag: "Activity 3", h: "Plan your own event", body: [
          "Activity 3: brainstorm with your group and answer these questions:",
          { ul: ["**1** What area of healthy living will your event focus on? (being active, healthy food, sleep, water, stress…)", "**2** What is the aim of your event?", "**3** Who can attend?", "**4** What activities will you include?", "**5** Will you have a special guest? Who?", "**6** What kind of food will be served?", "**7** What else will you have to prepare?"] }
        ] },
        { k: "q", q: { type: "mcq", sk: "grammar", topic: "language", prompt: "Answer Activity 3, question 6: *What kind of food will be served at the event?*",
          options: ["Fruit and healthy sandwiches will be served.", "Fruit and healthy sandwiches will serve.", "Fruit and healthy sandwiches served yesterday."],
          why: { "Fruit and healthy sandwiches will serve.": "Food doesn't serve people: use the passive, **will be served**.", "Fruit and healthy sandwiches served yesterday.": "The event is in the future." },
          ex: "**will be + past participle** (served / provided): the food doesn't do the action." } }
      ] },

      /* ---------------------------------------------------------------- Stage 5 */
      { id: "s5", title: "Independent practice: the flyer and the presentation", skill: "speaking", about: "What a flyer must include (Activity 4) and the Useful Language for presenting (Activities 4 and 5).", steps: [
        { k: "learn", tag: "Activity 4", h: "Your flyer must include…", body: [
          { ul: ["the **name** of the event", "**details** about the event: date, time, location", "**who** can attend", "the **activities**", "the **schedule**", "the **food**", "any **other important information** (e.g. *Please wear your sports gear*)"] }
        ] },
        { k: "q", q: { type: "mcq", sk: "writing", topic: "flyer2", prompt: "A group's flyer has a name, the date, the time, the activities, a schedule and the food. What is **missing**?",
          options: ["the location and who can attend", "a story about the event", "the price of the food"],
          whyAll: "Check the list: name, details (date, time, **location**), **who can attend**, activities, schedule, food, other.",
          ex: "Don't forget **where** and **who**!" } },
        { k: "learn", tag: "Useful Language", h: "Talking about your event", body: [
          { table: [["Useful Language", ""], ["The name of our event is …", "The event will start / finish with …"], ["The aim of our event is …", "The special guest is …"], ["Our event will be on (date) at (time).", "(Food) will be provided at the event."], ["During our event, students will …", "Students should bring …"], ["Activities include …", "Do you have any questions about the event?"]] },
          { note: "Everyone in your group must speak in the presentation (Activity 4, part 2)." }
        ] },
        { k: "q", q: { type: "match", sk: "speaking", topic: "language", prompt: "Match the beginnings and endings.",
          pairs: [["The aim of our event is", "to help students drink more water."], ["Our event will be on", "4th April at 8.30."], ["Students should bring", "their sports gear."], ["Healthy snacks will be", "provided at the event."]] } },
        { k: "q", q: { type: "fill", sk: "grammar", topic: "language", prompt: "During our event, students ___ try a new sport. (future)", answer: "will",
          ex: "Plans for the event → **will** + base verb.",
          retry: { type: "fill", sk: "grammar", prompt: "The event ___ finish with yoga. (future)", answer: "will", ex: "**will** finish." } } },
        { k: "q", q: { type: "spot", sk: "correction", topic: "language", sentence: "Students should brings their sports gear.", wrong: 2, fix: "bring",
          ex: "**should + base verb**: *should **bring***." } },
        { k: "q", q: { type: "build", sk: "building", topic: "language", prompt: "Build the sentence for the end of your presentation.", answer: "Do you have any questions about the event?",
          ex: "End by inviting questions." } },
        { k: "q", q: { type: "order", sk: "speaking", topic: "language", prompt: "Put the parts of a presentation in a good order.",
          items: ["The name of our event is Water Week.", "The aim of our event is to help students drink more water.", "Our event will be on 10th May at 9.00.", "Activities include a quiz and a talk by the school nurse.", "Do you have any questions about the event?"],
          ex: "Name → aim → when → what happens → questions." } }
      ] },

      /* ---------------------------------------------------------------- Stage 6 */
      { id: "s6", title: "Lesson readiness challenge", skill: "speaking", about: "Check another group's plan, then write your own event plan and presentation.", steps: [
        { k: "read", tag: "Example plan", h: "Water Week", body: PLAN.body.concat(["*Written for EPZ. This plan is not in your Classbook.*"]) },
        { k: "q", q: { type: "mcq", sk: "reading", topic: "flyer", read: PLAN, prompt: "What area of healthy living does Water Week focus on?",
          options: ["drinking enough water", "sleep", "being active"], whyAll: "Look at *Focus*.", ex: "**Drinking enough water**." } },
        { k: "q", q: { type: "mcq", sk: "writing", topic: "flyer2", read: PLAN, prompt: "Their flyer needs a **schedule**. What is missing to make one?",
          options: ["the times of each activity", "the name of the event", "the location"],
          why: { "the name of the event": "The name is there: *Water Week*.", "the location": "The location is there: the school hall." },
          ex: "A schedule = activities **with their times**." } },
        { k: "q", q: { type: "mcq", sk: "speaking", topic: "language", read: PLAN, prompt: "Choose the best presentation sentence for this plan.",
          options: ["Watermelon and fruit water will be provided at the event.", "Watermelon will provided at the event.", "Students should to bring a bottle."],
          why: { "Watermelon will provided at the event.": "You need **be**: *will **be** provided*.", "Students should to bring a bottle.": "**should** + base verb, no *to*." },
          ex: "(Food) **will be provided** at the event." } },
        { k: "write", h: "Activities 3 and 4: plan and present your event", body: [
          "Write your group's presentation (70–120 words). Use the **Useful Language**: the name and aim, date/time/location, who can attend, activities, a special guest, the food, and what students should bring. End with a question to the audience."
        ], checks: [{ t: "At least 70 words", min: 70 }, { t: "You give the name and the aim", re: "name[\\s\\S]*aim|aim[\\s\\S]*name" }, { t: "You use will for the plan", re: "\\bwill\\b" }, { t: "You say what students should bring", re: "should bring|bring" }, { t: "You end with a question", re: "\\?\\s*$" }],
          model: "The name of our event is Sleep Smart. The aim of our event is to help students get enough sleep. Our event will be on 15th May at 9.00 in the school library, and all Grade 10 students can attend. During our event, students will learn about the benefits of sleep and make a bedtime plan. Activities include a quiz and a relaxation class. The special guest is Dr Salim from the health centre. Warm milk and fruit will be provided at the event. Students should bring a notebook. Do you have any questions about the event?" }
      ] }
    ],

    /* ---------------------------------------------------------------- final assessment: no hints, no second tries */
    assess: {
      topics: {
        vocab: { name: "Event words (flyer, schedule, aim, attend, equipment…)", stage: "words" },
        flyer: { name: "Reading the flyer and schedule (Activity 1)", stage: "s3" },
        planner: { name: "Getting ready to complete the event planner (Activity 2)", stage: "s4" },
        flyer2: { name: "What a flyer must include (Activity 4)", stage: "s5" },
        language: { name: "Presenting your event (Useful Language)", stage: "s5" }
      },
      qs: [
        { type: "match", sk: "vocabulary", topic: "vocab", prompt: "Match each word with its meaning.", pairs: [["flyer", "a paper with information about an event"], ["schedule", "activities and their times"], ["aim", "what you want to achieve"], ["attend", "go to an event"], ["equipment", "things you need for an activity"]] },
        { type: "mcq", sk: "vocabulary", topic: "vocab", prompt: "One ___ of yoga is that it helps you relax.", why: { guest: "A guest is a person.", flyer: "A flyer is a piece of paper." }, options: ["benefit", "guest", "flyer"], ex: "**benefit**." },
        { type: "spot", sk: "correction", topic: "vocab", sentence: "Please bring your sports gears.", wrong: 4, fix: "gear.", ex: "**gear** is uncountable." },
        { type: "mcq", sk: "reading", topic: "flyer", prompt: "What does Manar's event *Active Teens!* focus on?", whyAll: "Think about the name of the event.", options: ["being more active", "healthy sleep", "drinking water"], ex: "Being more active." },
        { type: "mcq", sk: "reading", topic: "flyer", prompt: "Who can attend *Active Teens!*?", why: { "only teachers": "The flyer says it's open to students." }, options: ["all Grade 10 students", "only teachers"], ex: "All Grade 10 students." },
        { type: "mcq", sk: "reading", topic: "flyer", prompt: "Who is the special guest speaker?", whyAll: "Look at 10.00–11.00 in the schedule.", options: ["Maha from Star Gym", "Manar", "a doctor from the hospital"], ex: "Maha from Star Gym." },
        { type: "mcq", sk: "reading", topic: "flyer", prompt: "What do students do from 11.00 to 11.30?", whyAll: "Check the schedule.", options: ["make their own healthy snacks", "yoga", "eat lunch"], ex: "Healthy snacks." },
        { type: "truefalse", sk: "reading", topic: "flyer", prompt: "The event finishes with yoga for relaxation.", answer: true, ex: "12.30–13.00 Yoga for relaxation." },
        { type: "mcq", sk: "listening", topic: "planner", prompt: "In the planner, *Tennis, aerobics and ___*. What kind of word goes in the gap?", whyAll: "Look at the words before the gap.", options: ["a sport", "a food", "a date"], ex: "Another **sport**." },
        { type: "mcq", sk: "listening", topic: "planner", prompt: "Before you listen to complete a planner, what should you do?", why: { "Write any answers quickly.": "First read and predict, then listen." }, options: ["Read the planner and predict the kind of word for each gap.", "Write any answers quickly."], ex: "Predict first!" },
        { type: "mcq", sk: "writing", topic: "flyer2", prompt: "Which is **not** something Activity 4 says your flyer must include?", whyAll: "The flyer needs name, details, who, activities, schedule, food, other info.", options: ["the names of every student in your group", "who can attend", "the schedule"], ex: "Group members' names aren't required." },
        { type: "sort", sk: "writing", topic: "flyer2", prompt: "Event details: which are **details** (date, time, location)?", groups: [{ name: "Details", items: ["4th April", "8.30 – 13.00", "School"] }, { name: "Not details", items: ["Try a new sport", "Maha from Star Gym"] }], ex: "Date, time, location = details." },
        { type: "mcq", sk: "grammar", topic: "language", prompt: "Healthy snacks ___ at the event.", why: { "will provide": "Snacks don't provide: use the passive.", "provided yesterday": "The event is in the future." }, options: ["will be provided", "will provide", "provided yesterday"], ex: "**will be provided**." },
        { type: "mcq", sk: "grammar", topic: "language", prompt: "Students ___ their sports gear.", why: { "should to bring": "should + base verb.", "should brings": "should + base verb." }, options: ["should bring", "should to bring", "should brings"], ex: "**should bring**." },
        { type: "fill", sk: "grammar", topic: "language", prompt: "The ___ of our event is to help students sleep better. (what you want to achieve)", answer: "aim", ex: "**aim**." },
        { type: "build", sk: "building", topic: "language", prompt: "Build the sentence.", answer: "Our event will be on 4th April at 8.30.", ex: "**will be on** + date **at** + time." }
      ]
    }
  });
})();
