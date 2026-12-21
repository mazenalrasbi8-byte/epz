/* Hard Level / Grammar / Part 12: Future Perfect */
(function (E) {
  var h = E.h, m = h.m, tf = h.tf, f = h.f, c = h.c, cs = h.cs, b = h.b, mt = h.mt, T = h.T;
  E.parts["grammar-12"] = {
    learn: [
      { k: "intro", kick: "What is it?", e: "🏁", h: "The Future Perfect", p: ["We use the **Future Perfect** to say that an action **will be finished before** a certain time in the future.", "We imagine ourselves at a point in the future and **look back** at something already completed."], ex: [["By 6 p.m., I **will have finished** my project.", "At 6 p.m. the project will already be complete."], ["By the time you arrive, the film **will have started**.", "The film starts before you arrive."]] },
      { k: "table", kick: "Structure", h: "will have + past participle", head: ["Form", "Example"], rows: [["positive", "She **will have left** by noon."], ["short form", "They**'ll have arrived** by then."], ["negative", "I **won't have finished** by Friday."], ["question", "**Will** you **have done** it by tomorrow?"], ["short answers", "Yes, I **will**. / No, I **won't**."]], note: "**will have** never changes: I / she / they will have. After it, use the **past participle**: finished, gone, written, eaten." },
      { k: "table", kick: "Past participles", h: "Common irregular past participles", head: ["Verb", "Past participle", "Verb", "Past participle"], rows: [["go", "**gone**", "write", "**written**"], ["eat", "**eaten**", "take", "**taken**"], ["do", "**done**", "see", "**seen**"], ["leave", "**left**", "build", "**built**"], ["begin", "**begun**", "spend", "**spent**"]] },
      { k: "timeline", kick: "How it works", h: "Looking back from the future", items: [["now (March)", "I start saving money."], ["May", "I finish saving. (the action is complete)"], ["June (the future point)", "By June, I **will have saved** enough for a laptop."]], note: "The action finishes **before** the future point. We don't know exactly when, only that it is complete." },
      { k: "table", kick: "Time expressions", h: "by, by the time, before, in ... time", head: ["Expression", "Example"], rows: [["**by** + time", "**By** 2030, scientists **will have found** a cure."], ["**by the time** + present simple", "**By the time** we **get** there, the shop **will have closed**."], ["**before** + present simple", "I**'ll have finished** **before** you **wake up**."], ["**in** + period (+ **'s time**)", "**In** two years' time, I**'ll have graduated**."]], note: "**by** = not later than. After **by the time, before, when**, use the **present simple**, not will." },
      { k: "examples", kick: "Duration", h: "How long, up to a future point", items: [["By next June, we **will have lived** here **for** ten years.", "duration up to the future point"], ["By the end of the course, you **will have studied** 40 lessons.", "a total by a future point"], ["Next month, my grandparents **will have been** married **for** 50 years.", "be: will have been"]] },
      { k: "table", kick: "Compare", h: "Future Continuous or Future Perfect?", head: ["Future Continuous (in progress)", "Future Perfect (finished)"], rows: [["At 8 p.m., I **will be cooking** dinner.", "By 8 p.m., I **will have cooked** dinner."], ["At noon, she **will be writing** the report.", "By noon, she **will have written** the report."]], note: "**at** + time often goes with the Continuous (in the middle). **by** + time often goes with the Perfect (already done)." },
      { k: "table", kick: "Compare", h: "by or until?", head: ["by (not later than)", "until (up to that time, then stop)"], rows: [["I'll have finished **by** Friday.", "I'll be working on it **until** Friday."], ["Will you have left **by** 6?", "I won't leave **until** 6."]] },
      { k: "passage", kick: "In context", h: "A plan for the year", text: "Khalid has a big plan for Grade 12. 'By December, I **will have finished** all the maths units,' he says. 'By the time the exams **start**, I **will have done** at least twenty practice papers.'\nHis sister is doubtful. 'You **won't have read** half of those books by then!'\nKhalid laughs. 'Wait and see. In six months' time, I **will have proved** you wrong. And by next summer, I **will have saved** enough money for a new laptop.'", p: "will have + past participle for actions complete before a future point; by the time + present simple (start)." },
      { k: "mistakes", h: "Watch out for these", items: [["By Friday I will have finish the essay.", "By Friday I will have **finished** the essay.", "will have + past participle."], ["She will has left by then.", "She will **have** left by then.", "will + have (never has)."], ["By the time you will arrive, we'll have eaten.", "By the time you **arrive**, we'll have eaten.", "Present simple after by the time."], ["I'll have finished until 5.", "I'll have finished **by** 5.", "by = not later than."], ["By tomorrow he will have went home.", "By tomorrow he will have **gone** home.", "Past participle of go: gone."], ["At 8 I will have watched TV. (I'll be in the middle of it.)", "At 8 I **will be watching** TV.", "In progress → Future Continuous."]] },
      { k: "tip", h: "Quick tips", items: ["See **by + a time**? Ask: will the action be **complete** then? → **will have + past participle**.", "Always check the **past participle**: gone, written, eaten, taken.", "After **by the time, before, when**: **present simple**.", "**At** 8 → in progress (will be doing). **By** 8 → finished (will have done)."] },
      { k: "practice", h: "Short practice", p: "Choose or type the answer, then check.", qs: [m("By 2030, they ___ a new airport.", ["will have built", "will built", "will have build"], "will have + past participle."), f("By the time you come, I ___ (finish) dinner.", "will have finished|'ll have finished", "will have + past participle."), m("By the time the guests ___, we'll have cleaned the house.", ["arrive", "will arrive", "will have arrived"], "Present simple after by the time."), c("By tomorrow she will have went.", "By tomorrow she will have gone.", "gone is the past participle."), m("I'll have finished the book ___ Sunday.", ["by", "until", "since"], "by = not later than.")] }
    ],
    tests: [
      T("Forming the Future Perfect", "Choose the correct form.", [
        m("By 5 o'clock, I ___ my homework.", ["will have finished", "will finished", "will have finish", "will has finished"], "will have + past participle."),
        m("She ___ by the time we get there.", ["will have left", "will have leave", "will left", "will has left"], "will have + left."),
        m("They ___ the bridge by next year.", ["will have built", "will have build", "will built", "will be build"], "built is the past participle of build."),
        m("By Friday, he ___ all the money.", ["will have spent", "will have spend", "will spent", "will have spended"], "spent is the past participle."),
        m("I ___ the report by tomorrow; I need more time.", ["won't have finished", "won't finished", "will have not finish", "don't have finished"], "won't have + past participle."),
        m("___ you have done the shopping by six?", ["Will", "Have", "Do", "Are"], "Will + subject + have + past participle."),
        tf("'will have' becomes 'will has' with he, she and it.", false, "will have never changes."),
        tf("'By tonight, we will have eaten all the cake.' is correct.", true, "will have + eaten."),
        f("Write the past participle of 'write': will have ___.", "written", "write → written."),
        f("Write the past participle of 'go': will have ___.", "gone", "go → gone.")
      ]),
      T("Building sentences", "Type the verbs and build the sentences.", [
        f("By 2030, scientists ___ (find) a cure for the disease.", "will have found|'ll have found", "will have + found."),
        f("By the end of the year, I ___ (read) twenty books.", "will have read|'ll have read", "will have + read."),
        f("By next June, we ___ (live) here for ten years.", "will have lived|'ll have lived", "Duration up to a future point."),
        f("She ___ (not / finish) the essay by Monday. Type the short form.", "won't have finished|will not have finished", "won't have + past participle."),
        f("Next month, my parents ___ (be) married for 25 years.", "will have been|'ll have been", "be → will have been."),
        b("Put the words in order.", "By noon I will have written the report.", "By + time, subject + will have + past participle."),
        b("Put the words in order to make a question.", "Will you have finished by six?", "Will + subject + have + past participle?"),
        m("Choose the correct sentence.", ["In two years' time, I'll have graduated.", "In two years' time, I'll graduated have.", "In two years' time, I'll have graduate."], "will have + past participle."),
        m("Choose the correct short answer: Will they have arrived by 9? — Yes, ___.", ["they will", "they have", "they will have arrived by"], "Short answer: Yes, they will."),
        tf("'By the weekend, he will have took the test.' is correct.", false, "take → taken: will have taken.")
      ]),
      T("Time expressions and meaning", "Choose the best answer for the meaning.", [
        m("By the time we ___ at the cinema, the film will have started.", ["arrive", "will arrive", "will have arrived", "arrived"], "Present simple after by the time."),
        m("I'll have finished ___ you wake up.", ["before", "until", "since", "for"], "before + present simple."),
        m("I'll have sent the email ___ 3 p.m. at the latest.", ["by", "until", "since", "during"], "by = not later than."),
        m("I'll be working on it ___ midnight, then I'll stop.", ["until", "by", "since", "before"], "until = up to that time, then stop."),
        m("At 8 p.m. I ___ dinner, so I can't talk.", ["will be cooking", "will have cooked", "cook", "have cooked"], "at + time, in progress: Future Continuous."),
        m("By 8 p.m. I ___ dinner, so we can eat then.", ["will have cooked", "will be cooking", "cook", "am cooking"], "by + time, finished: Future Perfect."),
        m("'By 2040, people will have built cities on Mars.' When will the cities be finished?", ["before 2040 or in 2040", "after 2040", "now"], "The action is complete by the future point."),
        f("By the time the teacher ___ (come), we'll have tidied the room.", "comes", "Present simple after by the time."),
        f("I'll have saved enough money ___ December. Type by or until.", "by", "by = not later than."),
        mt("Match each sentence with its meaning.", [["At 6 I'll be running.", "in the middle of running at 6"], ["By 6 I'll have run 5 km.", "the 5 km finished before 6"], ["I'll run until 6.", "running up to 6, then stopping"]], "at → in progress; by → finished; until → up to.")
      ]),
      T("Find and fix the mistakes", "Correct the Future Perfect mistakes.", [
        c("By Friday I will have finish the essay.", "By Friday I will have finished the essay.", "will have + past participle."),
        c("She will has left by then.", "She will have left by then.", "will + have."),
        c("By the time you will arrive, we'll have eaten.", "By the time you arrive, we'll have eaten.", "Present simple after by the time."),
        c("I'll have finished until 5 o'clock.", "I'll have finished by 5 o'clock.", "by = not later than."),
        c("By tomorrow he will have went home.", "By tomorrow he will have gone home.", "go → gone."),
        c("By next year they will have build the new school.", "By next year they will have built the new school.", "build → built."),
        c("Before the guests will come, I'll have cleaned the house.", "Before the guests come, I'll have cleaned the house.", "Present simple after before."),
        m("Which sentence is correct?", ["By July, she will have worked here for a year.", "By July, she will have work here for a year.", "By July, she will worked here for a year."], "will have + past participle."),
        m("Which sentence is correct?", ["At 9 tomorrow I will be taking the exam.", "At 9 tomorrow I will have taking the exam.", "At 9 tomorrow I will have be taking the exam."], "In progress at 9: Future Continuous."),
        tf("'By the time she gets home, her brother will have eaten everything.' is correct.", true, "Present simple after by the time + Future Perfect.")
      ]),
      T("The Future Perfect in context", "Read the text and complete or correct it.", [
        f("'By December, I ___ (finish) all the maths units,' says Khalid.", "will have finished|'ll have finished", "Finished before December."),
        f("'By the time the exams ___ (start), I'll have done twenty papers.' Present simple.", "start", "Present simple after by the time."),
        f("'I ___ (do) at least twenty practice papers.'", "will have done|'ll have done", "will have + done."),
        f("His sister: 'You ___ (not / read) half of those books by then!' Type the short form.", "won't have read|will not have read", "won't have + read."),
        f("'In six months' time, I ___ (prove) you wrong.'", "will have proved|'ll have proved|will have proven|'ll have proven", "will have + past participle."),
        f("'By next summer, I ___ (save) enough money for a laptop.'", "will have saved|'ll have saved", "will have + saved."),
        c("By the end of Grade 12, Khalid will have took ten exams.", "By the end of Grade 12, Khalid will have taken ten exams.", "take → taken."),
        c("By the time the results will come out, he'll have relaxed.", "By the time the results come out, he'll have relaxed.", "Present simple after by the time."),
        b("Put the words in order.", "By June he will have saved enough money.", "By + time, will have + past participle."),
        m("Khalid says, 'By December, I'll have finished the maths units.' What does he mean?", ["The units will be complete before or in December.", "He will start the units in December.", "He will be in the middle of the units in December."], "Future Perfect: complete by that time.")
      ])
    ]
  };
})(window.EPZ_HARD);
