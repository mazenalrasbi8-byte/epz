/* Grade 10B Classbook, Unit 2 Healthy Lifestyle, Lesson 5: Writing (Classbook pages 22-23).
   Source: English for Me Grade 10 Semester B Classbook, pages 22-23:
     Activity 1 Read and write (Khalifa's report on his sleep habits survey, with four sub-headings: Background information, Survey,
       Main findings, Conclusion; think of a title for the report),
     Activity 2 Read and match (complete sentences 1-4 about the contents of the report with a sub-heading:
       1 Main findings, 2 Conclusion, 3 Background information, 4 Survey),
     Activity 3 Read and discuss (questions 1-6 about the report).
   Facts from the report: sleep helps us concentrate at school, feel happy and keep a healthy weight; adults need 7-9 hours,
     teenagers 8-10; 5 multiple choice questions, 15 Grade 10 classmates; only one person gets more than 9 hours; most get less than 7;
     only two people don't feel tired when they wake up; seven don't go to bed until after 11 pm; Khalifa thinks the main reason is
     that they go to bed quite late; conclusion: his classmates could improve their sleep habits; recommendation: go to bed earlier
     to get 8-10 hours. The report is described here in our own words; only short phrases are quoted.
   Question shapes (book10/book.js): the first option of a multiple choice is the right one (the player shuffles).
   ex = the rule shown after the answer, why = what is wrong with a chosen option, retry = another question on the same idea, shown after a mistake. */
(function () {
  var REPORT = { title: "Khalifa's report (described for EPZ from Classbook page 22)", body: [
    "**Background information:** Sleep matters: it helps us to concentrate at school, to feel happy and to keep a healthy weight. Adults need 7 to 9 hours a night, but teenagers need 8 to 10.",
    "**Survey:** Khalifa did a survey about his Grade 10 classmates' sleep habits. It had five multiple choice questions, and he asked 15 students.",
    "**Main findings:** The main finding is that his classmates don't sleep enough. Only one person sleeps more than 9 hours, and most sleep less than 7 hours, less than the 8 to 10 hours teenagers need. Only two people don't feel tired when they wake up. Seven students go to bed after 11 pm. Khalifa thinks the main reason is that they go to bed quite late.",
    "**Conclusion:** His classmates could improve their sleep habits. He recommends that they go to bed earlier so they get 8 to 10 hours of sleep.",
    "*Described in different words for EPZ. Read Khalifa's real report in your Classbook, page 22.*"
  ] };

  // written for EPZ: survey results for the readiness challenge
  var WATER = { title: "Challenge: Salma's survey results (not from the Classbook)", body: [
    "Salma asked **20** Grade 10 classmates **four** questions about drinking water.",
    "**How many glasses of water do you drink a day?** fewer than 4: **12** students · 4 to 7: **6** · 8 or more: **2**",
    "**What do you usually drink at break?** fizzy drinks: **11** · juice: **5** · water: **4**",
    "**Do you get headaches in the afternoon?** yes: **13** · no: **7**",
    "**Do you carry a water bottle to school?** yes: **3** · no: **17**",
    "*Written for EPZ. These results are not from your Classbook.*"
  ] };

  EPZ_B10.add({
    id: "u2-5",
    title: "Writing",
    skill: "writing",
    intro: "Learn how to write a **report** about the results of a **survey**. Read Khalifa's report about his classmates' sleep habits, learn its **four sections**, and the language for **findings, conclusions and recommendations**. This gets you ready for Activities 1 to 3 on pages 22 and 23.",
    goals: [
      "**Activity 1:** read Khalifa's report and think of a good **title** for it.",
      "**Activity 2:** know what goes in each section: **Background information, Survey, Main findings, Conclusion**.",
      "**Activity 3:** answer questions about the report, including the **tenses** it uses.",
      "Use report language: *The main finding is that… · Most of… · Only two… · In conclusion… · I recommend that…*",
      "Write a short report from survey results."
    ],
    ready: "In class you can now suggest a title, match the sections, answer the six questions about the report and explain its tenses. You're ready to write your own report!",

    words: {
      report: { w: "report", ipa: "rɪˈpɔːt", pos: "noun / verb", def: "a piece of writing that gives facts and results about a subject", ar: "تَقرير", ex: "Khalifa wrote a *report* about his survey.", pic: "📄", src: "text" },
      subheading: { w: "sub-heading", ipa: "ˈsʌbhedɪŋ", pos: "noun", def: "a small title for one section of a text", ar: "عُنوان فَرعي", ex: "Each section of the report has a *sub-heading*.", pic: "🔖", src: "text", note: "In your Classbook: Activity 2." },
      background: { w: "background information", ipa: "ˈbækɡraʊnd ˌɪnfəˈmeɪʃn", pos: "noun", def: "facts that help the reader understand the topic", ar: "مَعلومات أساسيّة / خَلفيّة", ex: "The *background information* explains why sleep is important.", pic: "📚", src: "book" },
      findings: { w: "findings", ipa: "ˈfaɪndɪŋz", pos: "noun (plural)", def: "the things you find out from a survey or study", ar: "النَّتائج / ما تَوَصَّلنا إليه", ex: "The main *findings* show that students don't sleep enough.", pic: "🔍", src: "book" },
      conclusion: { w: "conclusion", ipa: "kənˈkluːʒn", pos: "noun (verb: conclude)", def: "the last part of a text; what you decide after looking at the facts", ar: "الخاتِمة / الاستِنتاج", ex: "*In conclusion*, students should go to bed earlier.", pic: "🏁", src: "book" },
      recommend: { w: "recommend", ipa: "ˌrekəˈmend", pos: "verb (noun: recommendation)", def: "to say that someone should do something because it is good", ar: "يوصي بـ", ex: "I *recommend* that they go to bed earlier.", pic: "👍", src: "text" },
      concentrate: { w: "concentrate", ipa: "ˈkɒnsntreɪt", pos: "verb", def: "to think carefully about what you are doing", ar: "يُرَكِّز", ex: "Sleep helps us *concentrate* at school.", pic: "🎯", src: "text" },
      maintain: { w: "maintain", ipa: "meɪnˈteɪn", pos: "verb", def: "to keep something at the same good level", ar: "يُحافِظ على", ex: "Exercise helps you *maintain* a healthy weight.", pic: "🔒", src: "text" },
      multiple: { w: "multiple choice", ipa: "ˌmʌltɪpl ˈtʃɔɪs", pos: "adjective", def: "a question where you choose the answer from a list", ar: "اختيار من مُتَعَدِّد", ex: "The survey had five *multiple choice* questions.", pic: "🔘", src: "text" },
      majority: { w: "most of / the majority of", ipa: "məʊst əv / məˈdʒɒrəti", pos: "phrase", def: "more than half of a group", ar: "مُعظَم / أغلَبيّة", ex: "*Most of* my classmates sleep less than 7 hours.", pic: "📊", src: "extra", note: "Useful for describing survey results." }
    },

    stages: [
      /* ---------------------------------------------------------------- Stage 1 */
      { id: "s1", title: "Lesson introduction", skill: "writing", about: "What a report is, and a title for Khalifa's report (Activity 1).", steps: [
        { k: "learn", tag: "Writing", h: "Writing a report", body: [
          "In Lesson 4, Khalifa did a **survey** about sleep. Now he has written a **report** about the results.",
          "A **report** gives **facts and results** clearly. It is divided into **sections**, and each section has a **sub-heading**. A report is **not** a story: no characters, no plot, no similes!",
          { cards: [["📚", "Background information", ""], ["📋", "Survey", ""], ["🔍", "Main findings", ""], ["🏁", "Conclusion", ""]] }
        ] },
        { k: "words", ids: ["report", "subheading"] },
        { k: "q", q: { type: "mcq", sk: "writing", topic: "sections", prompt: "Which text is most likely a **report**?",
          options: ["The results of a survey about students' breakfast habits", "A story about a wolf in the forest", "A comic strip about two friends"],
          why: { "A story about a wolf in the forest": "That's a narrative story (Unit 1).", "A comic strip about two friends": "A comic strip tells a story with pictures." },
          ex: "A report presents **facts and results**." } },
        { k: "q", q: { type: "mcq", sk: "writing", topic: "title", read: REPORT, prompt: "Activity 1: Which is the best **title** for Khalifa's report?",
          options: ["Sleep Habits of Grade 10 Students", "A Night in the Forest", "My Favourite Bed"],
          why: { "A Night in the Forest": "That sounds like a story title.", "My Favourite Bed": "The report is about a survey of sleep habits, not one bed." },
          ex: "A report title says clearly **what** was studied and **who**: *Sleep Habits of Grade 10 Students*, *Do Teenagers Get Enough Sleep?*…" } }
      ] },

      /* ---------------------------------------------------------------- Stage 2 */
      { id: "s2", title: "Vocabulary: report words", skill: "vocabulary", about: "The words of the sub-headings and of the report (findings, conclusion, recommend, concentrate, maintain…).", steps: [
        { k: "words", ids: ["background", "findings", "conclusion"] },
        { k: "q", q: { type: "match", sk: "vocabulary", topic: "vocab", prompt: "Match each word with its meaning.",
          pairs: [["background information", "facts that help you understand the topic"], ["findings", "what you found out"], ["conclusion", "the last part: what you decide"], ["sub-heading", "a small title for a section"]] } },
        { k: "words", ids: ["recommend", "concentrate", "maintain"] },
        { k: "q", q: { type: "mcq", sk: "vocabulary", topic: "vocab", prompt: "I can't ___ in class when I'm tired.",
          options: ["concentrate", "maintain", "recommend"],
          why: { maintain: "**Maintain** = keep at a good level (*maintain a healthy weight*).", recommend: "**Recommend** = say someone should do something." },
          ex: "**concentrate** = think carefully about what you're doing." } },
        { k: "q", q: { type: "fill", sk: "vocabulary", topic: "vocab", prompt: "Exercise helps you to ___ a healthy weight. (keep)", hint: "m a i n _ _ _ _", answer: "maintain",
          ex: "**maintain** a healthy weight.",
          retry: { type: "fill", sk: "vocabulary", prompt: "Doctors ___ that teenagers sleep 8 to 10 hours. (say that they should)", answer: "recommend", ex: "**recommend**." } } },
        { k: "words", ids: ["multiple", "majority"] },
        { k: "q", q: { type: "mcq", sk: "vocabulary", topic: "vocab", prompt: "*How many hours do you sleep? a) less than 7 b) 7–9 c) more than 9* This is a ___ question.",
          options: ["multiple choice", "Wh- only", "true or false"],
          why: { "Wh- only": "It's a Wh- question, but the answers are a **list to choose from**.", "true or false": "There are three choices, not true/false." },
          ex: "Choose from a list = **multiple choice**." } }
      ] },

      /* ---------------------------------------------------------------- Stage 3 */
      { id: "s3", title: "Reading Khalifa's report", skill: "reading", about: "The four sections of the report and Activity 2.", steps: [
        { k: "read", tag: "Activity 1", h: "Khalifa's report", body: REPORT.body.slice(0, 4), src: "Described in different words for EPZ. Read the real report on page 22." },
        { k: "learn", tag: "Activity 2", h: "What goes in each section?", body: [
          { table: [["Sub-heading", "What it does"], ["**Background information**", "gives some **facts** about the topic: why it is important, how much we need"], ["**Survey**", "gives information **about the survey**: how many people answered, how many questions"], ["**Main findings**", "discusses the **most important** results (not all of them!)"], ["**Conclusion**", "**summarises** the main findings again and gives the writer's **recommendation**"]] }
        ] },
        { k: "q", q: { type: "match", sk: "writing", topic: "sections", prompt: "Activity 2: match the sentences with the sub-headings.",
          pairs: [["discusses the most important findings; not all the results are included", "Main findings"], ["summarises the main findings again and gives a recommendation", "Conclusion"], ["gives facts about sleep: why it is important and how much we need", "Background information"], ["says how many people answered and how many questions there were", "Survey"]] } },
        { k: "q", q: { type: "mcq", sk: "writing", topic: "sections", read: REPORT, prompt: "In which section does Khalifa write *I recommend that they go to bed earlier*?",
          options: ["Conclusion", "Main findings", "Background information"],
          why: { "Main findings": "Main findings give the **results**. The recommendation comes at the end.", "Background information": "That section gives general facts about sleep." },
          ex: "The **conclusion** summarises and **recommends**." } },
        { k: "q", q: { type: "order", sk: "writing", topic: "sections", prompt: "Put the sections of the report in order.",
          items: ["Background information", "Survey", "Main findings", "Conclusion"],
          ex: "General facts → about the survey → results → summary and recommendation." } },
        { k: "q", q: { type: "sort", sk: "writing", topic: "sections", read: REPORT, prompt: "Which section is each sentence from?",
          groups: [{ name: "Background information", items: ["Adults need 7 to 9 hours of sleep.", "Sleep helps us concentrate at school."] }, { name: "Main findings", items: ["Most of my classmates get less than 7 hours.", "Seven students go to bed after 11 pm."] }],
          ex: "General facts → background. Results of **this** survey → main findings." } }
      ] },

      /* ---------------------------------------------------------------- Stage 4 */
      { id: "s4", title: "Guided practice: questions about the report", skill: "reading", about: "Activity 3: details, the conclusion, the recommendation and the tenses of the report, with hints.", steps: [
        { k: "q", q: { type: "sort", sk: "reading", topic: "details", read: REPORT, prompt: "Activity 3, question 1: According to the report, why is sleep important? *(Hint: look in Background information.)*",
          groups: [{ name: "In the report", items: ["it helps us concentrate at school", "it helps us feel happy", "it helps us maintain a healthy weight"] }, { name: "Not in the report", items: ["it makes us taller", "it helps us run faster"] }],
          ex: "Three reasons: **concentrate**, **feel happy**, **maintain a healthy weight**." } },
        { k: "q", q: { type: "mcq", sk: "reading", topic: "details", read: REPORT, prompt: "Activity 3, question 2: How many people answered the survey? *(Hint: look in Survey.)*",
          options: ["15", "5", "7"], why: { "5": "5 is the number of **questions**.", "7": "7 students go to bed after 11 pm." },
          ex: "He asked **15** students." } },
        { k: "q", q: { type: "mcq", sk: "reading", topic: "details", read: REPORT, prompt: "Activity 3, question 3: How many survey questions does Khalifa discuss in the main findings? *(Hint: the results are about hours of sleep, feeling tired and bedtime.)*",
          options: ["three", "five", "one"],
          why: { five: "The survey had five questions, but **not all** are in the main findings (Activity 2!).", one: "Count the topics: hours of sleep, feeling tired, bedtime." },
          ex: "Three: **how many hours**, **tired when you wake up**, **bedtime**. A report discusses the **most important** findings only." } },
        { k: "q", q: { type: "mcq", sk: "reading", topic: "details", read: REPORT, prompt: "Activity 3, question 4: What conclusion does Khalifa make? *(Hint: the first sentence of the Conclusion.)*",
          options: ["His classmates could improve their sleep habits.", "His classmates sleep too much.", "Sleep isn't important for teenagers."],
          why: { "His classmates sleep too much.": "Most sleep **less** than 7 hours.", "Sleep isn't important for teenagers.": "The report says sleep is very important." },
          ex: "*In conclusion*, his classmates **could improve their sleep habits**." } },
        { k: "q", q: { type: "fill", sk: "reading", topic: "details", read: REPORT, prompt: "Activity 3, question 5: He recommends that they go to bed ___ . *(Hint: the opposite of later.)*", answer: "earlier",
          ex: "Go to bed **earlier** to get 8 to 10 hours of sleep." } },
        { k: "learn", tag: "Activity 3, question 6", h: "The tenses of the report", body: [
          { table: [["Tense", "Used for", "Example"], ["**present simple**", "facts and the results: what is true now", "*Sleep **is** very important. Most of my classmates **get** less than 7 hours.*"], ["**past simple**", "what the writer **did** (the survey)", "*I **did** a survey… I **asked** 15 students.*"], ["**will**", "what the writer is going to do in the report", "*I **will** discuss the main findings below.*"]] },
          { note: "So the report is mostly in the **present simple**, with the **past simple** for the survey." }
        ] },
        { k: "q", q: { type: "mcq", sk: "grammar", topic: "tenses", prompt: "*I asked 15 students.* Which tense is this, and why? *(Hint: it describes what Khalifa did.)*",
          options: ["past simple: the survey is finished", "present simple: a fact", "past continuous: an action in progress"],
          why: { "present simple: a fact": "*asked* has **-ed**: it's past.", "past continuous: an action in progress": "That would be *was asking*." },
          ex: "What the writer **did** → **past simple**." } }
      ] },

      /* ---------------------------------------------------------------- Stage 5 */
      { id: "s5", title: "Independent practice: report language", skill: "writing", about: "Describe results with most of / only / seven of, give reasons and recommendations.", steps: [
        { k: "learn", h: "Useful language for reports", body: [
          { table: [["Section", "Useful phrases"], ["Survey", "*I did a survey to learn about… · The survey had … questions · I asked … students.*"], ["Main findings", "*The main finding is that… · Most of my classmates… · Only one / two people… · Seven of my classmates… · Based on the survey results, I think…*"], ["Conclusion", "*In conclusion, … · I recommend that they + base verb…*"]] },
          { note: "**Most of my classmates** + plural verb: *Most of my classmates **get**…* · **Only one person** + singular: *Only one person **gets**…*" }
        ] },
        { k: "q", q: { type: "mcq", sk: "grammar", topic: "language", prompt: "Only one person ___ more than 9 hours of sleep.",
          options: ["gets", "get", "getting"], why: { get: "**one person** is singular: add **-s**.", getting: "We need a present simple verb." },
          ex: "*Only one person **gets**…*" } },
        { k: "q", q: { type: "mcq", sk: "grammar", topic: "language", prompt: "12 of the 15 students sleep less than 7 hours. How do you report it?",
          options: ["Most of my classmates sleep less than 7 hours.", "Only a few of my classmates sleep less than 7 hours.", "None of my classmates sleep less than 7 hours."],
          why: { "Only a few of my classmates sleep less than 7 hours.": "12 out of 15 is **most**, not a few.", "None of my classmates sleep less than 7 hours.": "12 students do!" },
          ex: "More than half = **most (of)**." } },
        { k: "q", q: { type: "build", sk: "building", topic: "language", prompt: "Build the conclusion sentence.", answer: "I recommend that they go to bed earlier.",
          ex: "**I recommend that** + subject + **base verb**.",
          retry: { type: "build", sk: "building", prompt: "Build the sentence from the main findings.", answer: "The main finding is that my classmates do not get enough sleep.", ex: "**The main finding is that** + sentence." } } },
        { k: "q", q: { type: "spot", sk: "correction", topic: "language", sentence: "I recommend that they goes to bed earlier.", wrong: 4, fix: "go",
          ex: "After **recommend that they**, use the base verb: *go*." } },
        { k: "q", q: { type: "sort", sk: "writing", topic: "sections", prompt: "Survey section or Conclusion?",
          groups: [{ name: "Survey", items: ["The survey had five questions.", "I asked 15 students."] }, { name: "Conclusion", items: ["In conclusion, …", "I recommend that…"] }],
          ex: "About the survey → **Survey**. Summary and advice → **Conclusion**." } },
        { k: "q", q: { type: "mcq", sk: "writing", topic: "sections", prompt: "Which sentence should **not** be in a report?",
          options: ["The moon was as white as a ghost.", "Most students drink fizzy drinks at break.", "I asked 20 students."],
          whyAll: "Which one sounds like a story?",
          ex: "Similes and story language don't belong in a report: give **facts**." } }
      ] },

      /* ---------------------------------------------------------------- Stage 6 */
      { id: "s6", title: "Lesson readiness challenge", skill: "writing", about: "Turn new survey results into a short report.", steps: [
        { k: "read", tag: "Challenge", h: "Salma's survey results", body: WATER.body },
        { k: "q", q: { type: "mcq", sk: "writing", topic: "language", read: WATER, prompt: "What is Salma's **main finding**?",
          options: ["Most of her classmates don't drink enough water.", "Most of her classmates carry a water bottle.", "All her classmates drink water at break."],
          why: { "Most of her classmates carry a water bottle.": "Only 3 do.", "All her classmates drink water at break.": "Only 4 drink water at break." },
          ex: "12 of 20 drink fewer than 4 glasses: **most don't drink enough** (we need 8–10, Lesson 2)." } },
        { k: "q", q: { type: "mcq", sk: "writing", topic: "language", read: WATER, prompt: "Choose the correct sentence for the main findings.",
          options: ["Only two people drink 8 or more glasses a day.", "Only two people drinks 8 or more glasses a day.", "Most of my classmates carries a water bottle."],
          why: { "Only two people drinks 8 or more glasses a day.": "*two people* is plural: **drink**.", "Most of my classmates carries a water bottle.": "Wrong verb **and** wrong fact (only 3 do)." },
          ex: "*Only two people **drink**…*" } },
        { k: "q", q: { type: "mcq", sk: "writing", topic: "sections", read: WATER, prompt: "Which recommendation fits the results best?",
          options: ["I recommend that they carry a water bottle and drink water at break.", "I recommend that they drink more fizzy drinks.", "I recommend that they sleep less."],
          whyAll: "What problem do the results show?",
          ex: "The recommendation should **solve** the problem in the findings." } },
        { k: "write", h: "Write the report", body: [
          "Write a short report about Salma's survey (70–120 words) with the four sub-headings: **Background information, Survey, Main findings, Conclusion**. Use *most of*, *only*, *The main finding is that…* and *I recommend that…*"
        ], checks: [{ t: "At least 70 words", min: 70 }, { t: "You use the four sub-headings", re: "background[\\s\\S]*survey[\\s\\S]*finding[\\s\\S]*conclusion" }, { t: "You describe results (most / only / … of my classmates)", re: "most|only|of my classmates|students" }, { t: "You make a recommendation", re: "recommend|should" }],
          model: "Background information: Water is very important. Dehydration can cause headaches and affect our mood. We should drink 8 to 10 glasses a day. Survey: I did a survey about my classmates' drinking habits. It had four questions and I asked 20 students. Main findings: The main finding is that my classmates do not drink enough water. Most of them drink fewer than 4 glasses a day, and only two people drink 8 or more. Eleven students drink fizzy drinks at break, and 13 get headaches in the afternoon. Conclusion: In conclusion, my classmates could improve their habits. I recommend that they carry a water bottle and drink water at break." }
      ] }
    ],

    /* ---------------------------------------------------------------- final assessment: no hints, no second tries */
    assess: {
      topics: {
        vocab: { name: "Report words (findings, conclusion, recommend, concentrate…)", stage: "words" },
        title: { name: "A title for the report (Activity 1)", stage: "s1" },
        sections: { name: "The four sections of a report (Activity 2)", stage: "s3" },
        details: { name: "Understanding Khalifa's report (Activity 3)", stage: "s4" },
        tenses: { name: "The tenses of the report (Activity 3, question 6)", stage: "s4" },
        language: { name: "Report language (most of, only, I recommend that…)", stage: "s5" }
      },
      qs: [
        { type: "match", sk: "vocabulary", topic: "vocab", prompt: "Match each word with its meaning.", pairs: [["findings", "what you found out"], ["conclusion", "the last part of a report"], ["recommend", "say someone should do something"], ["concentrate", "think carefully"], ["maintain", "keep at a good level"]] },
        { type: "mcq", sk: "vocabulary", topic: "vocab", prompt: "A question where you choose the answer from a list is a ___ question.", whyAll: "Choose from a list.", options: ["multiple choice", "background", "conclusion"], ex: "**multiple choice**." },
        { type: "mcq", sk: "writing", topic: "title", prompt: "Which is a good title for a report about students' breakfast habits?", whyAll: "A report title says clearly what was studied.", options: ["Breakfast Habits of Grade 10 Students", "The Hungry Lion", "Once Upon a Morning"], ex: "Clear and factual." },
        { type: "order", sk: "writing", topic: "sections", prompt: "Put the sections in order.", items: ["Background information", "Survey", "Main findings", "Conclusion"], ex: "Background → Survey → Main findings → Conclusion." },
        { type: "mcq", sk: "writing", topic: "sections", prompt: "Which section says how many people answered the survey?", why: { "Main findings": "Main findings give the results.", Conclusion: "The conclusion summarises and recommends." }, options: ["Survey", "Main findings", "Conclusion"], ex: "**Survey**." },
        { type: "mcq", sk: "writing", topic: "sections", prompt: "Which section gives the writer's recommendation?", why: { "Background information": "That gives general facts." }, options: ["Conclusion", "Background information"], ex: "**Conclusion**." },
        { type: "truefalse", sk: "writing", topic: "sections", prompt: "The Main findings section must include the results of every survey question.", answer: false, ex: "It discusses the **most important** findings only." },
        { type: "mcq", sk: "reading", topic: "details", prompt: "How many students did Khalifa ask?", why: { "5": "5 is the number of questions." }, options: ["15", "5"], ex: "15 students." },
        { type: "mcq", sk: "reading", topic: "details", prompt: "According to Khalifa, what is the main reason his classmates don't get enough sleep?", whyAll: "Read the end of the main findings.", options: ["They go to bed quite late.", "They drink too much water.", "They exercise too much."], ex: "They go to bed quite late." },
        { type: "fill", sk: "reading", topic: "details", prompt: "Khalifa recommends that his classmates go to bed ___ .", answer: "earlier", ex: "**earlier**." },
        { type: "sort", sk: "reading", topic: "details", prompt: "Why is sleep important, according to the report?", groups: [{ name: "In the report", items: ["concentrate at school", "feel happy", "maintain a healthy weight"] }, { name: "Not in the report", items: ["grow taller"] }], ex: "Concentrate, feel happy, healthy weight." },
        { type: "mcq", sk: "grammar", topic: "tenses", prompt: "Which tense is used most in the report, for facts and results?", why: { "past continuous": "There are no *was/were + -ing* forms." }, options: ["present simple", "past continuous"], ex: "**Present simple**, with past simple for the survey." },
        { type: "mcq", sk: "grammar", topic: "tenses", prompt: "*I ___ a survey to learn about the sleep habits of my classmates.*", why: { do: "The survey is finished: past simple.", "will do": "He has already done it." }, options: ["did", "do", "will do"], ex: "**did** (past simple)." },
        { type: "mcq", sk: "grammar", topic: "language", prompt: "Most of my classmates ___ less than 7 hours of sleep.", why: { gets: "*Most of my classmates* is plural." }, options: ["get", "gets"], ex: "**get**." },
        { type: "spot", sk: "correction", topic: "language", sentence: "I recommend that they drinks more water.", wrong: 4, fix: "drink", ex: "*they* is plural, and after *recommend that* we use the base verb: *they **drink***." },
        { type: "build", sk: "building", topic: "language", prompt: "Build the sentence.", answer: "In conclusion, my classmates could improve their sleep habits.", ex: "**In conclusion**, + summary." }
      ]
    }
  });
})();
