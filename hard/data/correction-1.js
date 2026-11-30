/* Hard Level / Fix the Mistake / Part 1: Advanced Grammar Errors */
(function (E) {
  var h = E.h, m = h.m, tf = h.tf, f = h.f, c = h.c, cs = h.cs, ms = h.ms, b = h.b, mt = h.mt, T = h.T;
  E.parts["correction-1"] = {
    learn: [
      { k: "intro", kick: "Editing skill", e: "🛠️", h: "Advanced grammar errors", p: ["At Hard level, mistakes are often **hidden inside longer sentences**: a wrong tense in a story, a conditional with the wrong verb form, a passive without 'be', a relative clause that repeats a pronoun, a modal followed by 'to', or a verb followed by the wrong pattern.", "In this lesson you will **find** each error, **explain** why it is wrong, and **correct** it without changing the meaning."], ex: [["~~If I would have known, I would have helped.~~", "✗ would in the if clause"], ["**If I had known, I would have helped.**", "✓ third conditional"]] },
      { k: "table", kick: "Error types", h: "The six main grammar errors", head: ["Area", "Wrong", "Right"], rows: [["**tense**", "When I arrived, the film already started.", "When I arrived, the film **had** already started."], ["**conditional**", "If it will rain, we stay home.", "If it **rains**, we**'ll** stay home."], ["**passive**", "The results announced yesterday.", "The results **were** announced yesterday."], ["**relative clause**", "The man which lives next door...", "The man **who** lives next door..."], ["**modal**", "You must to wear a helmet.", "You must **wear** a helmet."], ["**gerund / infinitive**", "I enjoy to read.", "I enjoy **reading**."]] },
      { k: "steps", kick: "Strategy", h: "Find it, explain it, fix it", q: "Correct: 'She has visited Salalah last summer.'", items: [["Find the verb and the time words.", "has visited + **last summer**"], ["Name the rule.", "a finished time (last summer) needs the **past simple**"], ["Explain the error.", "The present perfect can't be used with a finished past time."], ["Fix only what is wrong.", "She **visited** Salalah last summer."], ["Re-read the whole sentence.", "Does it still mean the same? ✓"]] },
      { k: "table", kick: "Tense errors", h: "Common tense problems", head: ["Wrong", "Right", "Rule"], rows: [["I live here since 2018.", "I **have lived** here since 2018.", "since/for up to now → present perfect"], ["I have seen him yesterday.", "I **saw** him yesterday.", "finished time → past simple"], ["While I cooked, the phone was ringing.", "While I **was cooking**, the phone **rang**.", "long action → past continuous"], ["I'll call you when I will arrive.", "I'll call you when I **arrive**.", "future time clause → present"]] },
      { k: "table", kick: "Conditionals and modals", h: "Forms that go together", head: ["Wrong", "Right"], rows: [["If I would be rich, I would travel.", "If I **were** rich, I would travel."], ["If he had asked, I would help him.", "If he had asked, I **would have helped** him."], ["You should went to the doctor.", "You **should have gone** to the doctor."], ["She can't to swim.", "She **can't swim**."], ["He mustn't be at home; his car is gone.", "He **can't** be at home; his car is gone."]] },
      { k: "table", kick: "Passive and relative clauses", h: "Missing or extra words", head: ["Wrong", "Right", "Why"], rows: [["The bridge built in 2010.", "The bridge **was** built in 2010.", "passive needs be"], ["The project will completed soon.", "The project will **be** completed soon.", "will be + pp"], ["The book that I bought it is great.", "The book that I bought is great.", "don't repeat the object"], ["My uncle, that lives in Sur, is a fisherman.", "My uncle, **who** lives in Sur, is a fisherman.", "no that with commas"], ["The girl who her bike was stolen...", "The girl **whose** bike was stolen...", "possession → whose"]] },
      { k: "table", kick: "Verb patterns", h: "Gerund or infinitive?", head: ["Wrong", "Right"], rows: [["I'm looking forward to see you.", "I'm looking forward to **seeing** you."], ["She suggested to go to the beach.", "She suggested **going** to the beach."], ["He refused helping us.", "He refused **to help** us."], ["They made me to wait.", "They made me **wait**."], ["I'm used to wake up early.", "I'm used to **waking** up early."]] },
      { k: "mistakes", h: "Errors students often miss", items: [["Neither of the answers are correct.", "Neither of the answers **is** correct.", "Neither of + plural noun takes a singular verb in careful English."], ["Everyone have finished.", "Everyone **has** finished.", "Everyone is singular."], ["I didn't used to like fish.", "I didn't **use** to like fish.", "After didn't → use to."], ["If I were you, I will apologise.", "If I were you, I **would** apologise.", "Second conditional → would."], ["The news are good.", "The news **is** good.", "News is uncountable."]] },
      { k: "tip", h: "Practical editing tips", items: ["Underline every **verb**, then check its tense, form and subject.", "In conditionals, **check both halves** match the same type.", "After every **modal**, check for a base verb (no to, no -s, no -ed).", "Keep a personal list of the errors **you** make most often."] },
      { k: "examples", kick: "Errors in context", h: "A paragraph with grammar errors", items: [["~~Last year, my school has organised a trip to Jordan.~~", "→ Last year, my school **organised** a trip to Jordan. (finished time)"], ["~~We visited Petra, that is an ancient city.~~", "→ We visited Petra, **which** is an ancient city."], ["~~If we had more time, we would have stayed longer.~~", "→ If we **had had** more time, we would have stayed longer."], ["~~The trip was enjoyed by everyone and I'm looking forward to go again.~~", "→ ...I'm looking forward to **going** again."]] },
      { k: "practice", h: "Correction practice", p: "Correct the mistakes, then check.", qs: [c("I have finished my homework yesterday.", "I finished my homework yesterday.", "Yesterday → past simple."), c("If it will rain, we will cancel the trip.", "If it rains, we will cancel the trip.|If it rains, we'll cancel the trip.", "No will in the if clause."), c("The new library opened by the minister last week.", "The new library was opened by the minister last week.", "Passive needs was."), m("Which sentence is correct?", ["You should have told me.", "You should told me.", "You should to tell me."], "Should have + pp.")] }
    ],
    tests: [
      T("Tense Errors", "Find and correct the tense mistakes.", [
        c("I have visited Turkey in 2019.", "I visited Turkey in 2019.", "In 2019 = finished time → past simple."),
        c("She lives in Muscat since she was a child.", "She has lived in Muscat since she was a child.|She's lived in Muscat since she was a child.|She has been living in Muscat since she was a child.", "Since → present perfect."),
        c("When we got to the airport, the plane already left.", "When we got to the airport, the plane had already left.", "Earlier action → past perfect."),
        c("While I walked home, I was seeing an accident.", "While I was walking home, I saw an accident.", "Long action → past continuous; short → past simple."),
        c("I will text you as soon as I will arrive.", "I will text you as soon as I arrive.|I'll text you as soon as I arrive.", "Future time clause → present."),
        m("Which sentence is correct?", ["By the time we arrived, the shop had closed.", "By the time we arrived, the shop has closed.", "By the time we arrived, the shop closes.", "By the time we will arrive, the shop had closed."], "By the time + past simple, then past perfect."),
        m("Which sentence is correct?", ["I've known her for ten years.", "I know her for ten years.", "I'm knowing her for ten years.", "I knew her since ten years."], "For + present perfect; know is stative."),
        f("Correct the verb: 'Look! It ___ (snow) on the mountain!' Type the correct form.", "is snowing|'s snowing", "Happening now → present continuous."),
        tf("'He has left the office an hour ago' is correct.", false, "Ago → past simple: He left an hour ago."),
        mt("Match each error with its correction.", [["I live here since 2020.", "I have lived here since 2020."], ["I have seen him last week.", "I saw him last week."], ["When I came, they already ate.", "When I came, they had already eaten."], ["I'll call when I will finish.", "I'll call when I finish."]], "Tense errors fixed.")
      ]),
      T("Conditional and Modal Errors", "Correct the mistakes in conditionals and modal verbs.", [
        c("If I would have more money, I would buy a car.", "If I had more money, I would buy a car.|If I had more money, I'd buy a car.", "Second conditional: past simple."),
        c("If she had studied harder, she would pass the exam.", "If she had studied harder, she would have passed the exam.", "Third conditional result: would have + pp."),
        c("If I was you, I will accept the offer.", "If I were you, I would accept the offer.|If I were you, I'd accept the offer.", "If I were you, I would..."),
        c("You must to show your ticket at the gate.", "You must show your ticket at the gate.", "Must + base verb."),
        c("He should went to the doctor earlier.", "He should have gone to the doctor earlier.", "Past criticism: should have + pp."),
        m("Which sentence is correct?", ["She can't have seen me; she was asleep.", "She mustn't have seen me; she was asleep.", "She can't saw me; she was asleep.", "She couldn't to see me; she was asleep."], "Negative deduction: can't have."),
        m("Which sentence is correct?", ["Unless you hurry, you'll miss the bus.", "Unless you don't hurry, you'll miss the bus.", "Unless you will hurry, you miss the bus.", "Unless you hurried, you'll miss the bus."], "Unless = if not."),
        f("Correct the modal: 'Your bag ___ be in the car. I saw you put it there.' Type the modal of certainty.", "must", "Strong deduction: must."),
        tf("'If I had known, I would have come' is correct.", true, "A correct third conditional."),
        c("They might to arrive late tonight.", "They might arrive late tonight.", "Might + base verb.")
      ]),
      T("Passive and Relative Clause Errors", "Correct the mistakes in passives and relative clauses.", [
        c("The new stadium built in 2015.", "The new stadium was built in 2015.", "Passive: was + pp."),
        c("The results will announced tomorrow.", "The results will be announced tomorrow.", "Future passive: will be + pp."),
        c("The road is repairing at the moment.", "The road is being repaired at the moment.", "Present continuous passive."),
        c("The phone that I bought it last week is broken.", "The phone that I bought last week is broken.|The phone which I bought last week is broken.", "Don't repeat the object."),
        c("The student who his essay won is in my class.", "The student whose essay won is in my class.", "Possession → whose."),
        ms("Which sentence is correct?", ["My grandfather, who lives in Ibri, is ninety.", "My grandfather, that lives in Ibri, is ninety.", "My grandfather who, lives in Ibri, is ninety.", "My grandfather, which lives in Ibri, is ninety."], "Non-defining: who + commas."),
        m("Which sentence is correct?", ["The accident happened at night.", "The accident was happened at night.", "The accident was happen at night.", "The accident has been happened at night."], "Happen can't be passive."),
        f("Correct the word: 'This is the village ___ my father was born.' Type the relative word for a place.", "where", "Where = place."),
        tf("'The rules must be followed by everyone' is a correct modal passive.", true, "Must be + pp."),
        c("Nizwa, that is famous for its fort, attracts many tourists.", "Nizwa, which is famous for its fort, attracts many tourists.", "No that in non-defining clauses.")
      ]),
      T("Verb Pattern Errors", "Correct the mistakes with gerunds, infinitives and used to.", [
        c("I'm looking forward to meet your family.", "I'm looking forward to meeting your family.", "Look forward to + -ing."),
        c("She suggested to visit the museum.", "She suggested visiting the museum.|She suggested that we visit the museum.", "Suggest + -ing."),
        c("He refused answering my question.", "He refused to answer my question.", "Refuse + to."),
        c("My parents made me to clean my room.", "My parents made me clean my room.", "Make + object + base verb."),
        c("I'm not used to get up so early.", "I'm not used to getting up so early.", "Be used to + -ing."),
        m("Which sentence is correct?", ["Did you use to live in Sur?", "Did you used to live in Sur?", "Do you used to live in Sur?", "Were you use to live in Sur?"], "After did → use to."),
        m("Which sentence is correct?", ["Remember to lock the door when you leave.", "Remember locking the door when you will leave.", "Remember lock the door when you leave.", "Remember to locking the door when you leave."], "Remember to = a task."),
        f("Correct the verb: 'It's no use ___ (cry) about it now.' Type the correct form.", "crying", "It's no use + -ing."),
        tf("'He stopped to smoke' means he gave up smoking.", false, "Stopped smoking = gave up; stopped to smoke = paused in order to smoke."),
        c("We enjoyed to swim in the wadi.", "We enjoyed swimming in the wadi.", "Enjoy + -ing.")
      ]),
      T("Grammar Errors: Mixed Challenge", "Each sentence has one or two grammar mistakes. Correct them.", [
        c("If we had left earlier, we would catch the train.", "If we had left earlier, we would have caught the train.", "Third conditional result."),
        c("The museum visited by thousands of people every year.", "The museum is visited by thousands of people every year.", "Present simple passive."),
        c("I have met my best friend when I was six.", "I met my best friend when I was six.", "When I was six = finished time."),
        c("You should apologise to her yesterday.", "You should have apologised to her yesterday.|You should have apologized to her yesterday.", "Past: should have + pp."),
        c("The teacher which helped me has retired.", "The teacher who helped me has retired.|The teacher that helped me has retired.", "Who for people."),
        c("Everyone in the class have finished the test.", "Everyone in the class has finished the test.", "Everyone is singular."),
        c("She's used to drive on busy roads now.", "She's used to driving on busy roads now.", "Be used to + -ing."),
        f("Correct the verb: 'Neither of my brothers ___ (be) at home yesterday.' Type the correct past form.", "was", "Neither of + singular verb."),
        m("Which sentence has NO mistakes?", ["Having finished his work, he went home.", "Having finish his work, he went home.", "Having finished his work, the office was closed.", "Having finished his work, he go home."], "Same subject; correct form."),
        tf("'The news are very worrying' is correct.", false, "News is uncountable: The news is.")
      ])
    ]
  };
})(window.EPZ_HARD);
