/* Hard Level / Grammar / Part 9: Advanced Gerunds and Infinitives */
(function (E) {
  var h = E.h, m = h.m, tf = h.tf, f = h.f, c = h.c, cs = h.cs, b = h.b, mt = h.mt, T = h.T;
  E.parts["grammar-9"] = {
    learn: [
      { k: "intro", kick: "What is it?", e: "🧩", h: "Gerunds and infinitives", p: ["A **gerund** is a verb + **-ing** used like a noun: **Reading** is relaxing.", "An **infinitive** is **to** + base verb: I want **to read**. Some verbs are followed by a gerund, some by an infinitive, and some by both, sometimes with a **change in meaning**."], ex: [["I enjoy **reading**.", "enjoy + gerund"], ["She decided **to study** abroad.", "decide + infinitive"], ["He stopped **smoking**.", "he gave up the habit"], ["He stopped **to answer** the phone.", "he stopped (what he was doing) in order to answer"]] },
      { k: "table", kick: "Gerund structures", h: "Where do we use -ing?", head: ["Use", "Example"], rows: [["as the **subject** of a sentence", "**Swimming** is good exercise."], ["after **prepositions**", "She's good **at drawing**. / Thanks **for helping**."], ["after certain **verbs**", "I **enjoy cooking**. He **avoided answering**."], ["after some **expressions**", "It's **no use crying**. / It's **worth visiting**. / I **can't help laughing**."]], note: "After **any preposition** (at, in, of, about, for, without, before, after), use the **-ing** form." },
      { k: "table", kick: "Infinitive structures", h: "Where do we use to + verb?", head: ["Use", "Example"], rows: [["to show **purpose** (why)", "I went to the shop **to buy** milk."], ["after certain **verbs**", "We **hope to win**. She **refused to help**."], ["after **adjectives**", "It's **difficult to understand**. I'm **happy to help**."], ["after **too / enough**", "It's **too hot to sleep**. He's **old enough to drive**."], ["after **question words**", "I don't know **what to say** / **how to fix** it."]] },
      { k: "table", kick: "Verb patterns", h: "Common verbs + gerund or + infinitive", head: ["Verb + gerund (-ing)", "Verb + infinitive (to)"], rows: [["**enjoy, finish, mind**", "**want, hope, decide**"], ["**avoid, suggest, consider**", "**plan, promise, refuse**"], ["**keep, practise, miss**", "**agree, manage, learn**"], ["**deny, admit, imagine**", "**expect, afford, offer**"], ["**give up, look forward to, can't stand**", "**seem, tend, would like**"]], note: "**Look forward to** ends with a preposition: I look forward to **seeing** you (not ~~to see~~)." },
      { k: "table", kick: "Verb + object + infinitive", h: "Telling, asking, wanting someone", head: ["Pattern", "Example"], rows: [["**ask / tell** + someone + to", "The teacher **told us to sit** down."], ["**want / would like** + someone + to", "My parents **want me to become** a doctor."], ["**advise / encourage** + someone + to", "She **encouraged him to apply**."], ["**let / make** + someone + base verb (no to)", "My dad **let me drive**. / She **made us wait**."]], note: "**Make** and **let** are followed by the base verb **without to**." },
      { k: "table", kick: "Both forms, different meanings", h: "stop, remember, forget, try", head: ["Verb", "+ -ing", "+ to"], rows: [["**stop**", "He **stopped smoking**. (He doesn't smoke anymore.)", "He **stopped to answer** the phone. (He stopped in order to answer.)"], ["**remember**", "I **remember locking** the door. (I locked it and I have the memory.)", "**Remember to lock** the door. (Don't forget to do it.)"], ["**forget**", "I'll never **forget meeting** him. (a past memory)", "I **forgot to call** her. (I didn't call.)"], ["**try**", "**Try drinking** water. (as an experiment)", "I **tried to lift** the box. (I made an effort; it was hard.)"]], note: "With **remember / forget**: **-ing** looks back at the past; **to** looks forward to a task." },
      { k: "examples", kick: "Examples in context", h: "Gerunds and infinitives in everyday English", items: [["**Getting** up early is hard in winter.", "gerund as the subject"], ["I'm tired **of waiting** for the bus.", "preposition + gerund"], ["She called the shop **to ask** about the price.", "infinitive of purpose (why)"], ["I can't decide **what to wear** to the wedding.", "question word + infinitive"], ["It's **worth booking** early in the holidays.", "expression + gerund"]] },
      { k: "table", kick: "Both forms, same meaning", h: "like, love, hate, start, begin, continue", head: ["Verb", "Example"], rows: [["**start / begin**", "It started **raining**. = It started **to rain**."], ["**like / love / hate**", "I love **swimming**. = I love **to swim**."], ["**continue**", "She continued **talking**. = She continued **to talk**."], ["**would like / would love**", "only **to**: I'd like **to come**."]] },
      { k: "passage", kick: "In context", h: "A new hobby", text: "Last year, Aisha decided **to learn** the oud. At first, she found it difficult **to play** even simple songs, and she considered **giving up**. Her teacher encouraged her **to keep practising**.\nNow she enjoys **playing** for her family. She still remembers **feeling** nervous at her first concert, and she is looking forward to **performing** again next month.", p: "Notice the patterns: decide + to, find it difficult + to, consider + -ing, encourage + someone + to, keep + -ing, enjoy + -ing, remember + -ing, look forward to + -ing." },
      { k: "steps", kick: "Guided example", h: "Choosing the form step by step", q: "I'll never forget ___ (see) the sea for the first time.", items: [["Find the verb before the gap.", "forget"], ["Is it a verb that changes meaning?", "Yes: forget + -ing or forget + to."], ["Is it a memory of the past or a task?", "a past memory (the first time I saw the sea)"], ["Choose the form.", "memory → -ing: **seeing**"]], p: "Answer: I'll never forget **seeing** the sea for the first time." },
      { k: "mistakes", h: "Watch out for these", items: [["I enjoy to read novels.", "I enjoy **reading** novels.", "Enjoy + -ing."], ["She decided studying abroad.", "She decided **to study** abroad.", "Decide + to."], ["I'm looking forward to see you.", "I'm looking forward to **seeing** you.", "To here is a preposition: + -ing."], ["He is good at play chess.", "He is good at **playing** chess.", "After a preposition: -ing."], ["My mother made me to clean my room.", "My mother made me **clean** my room.", "Make + object + base verb (no to)."], ["I went to the library for borrowing a book.", "I went to the library **to borrow** a book.", "Purpose: to + verb."]] },
      { k: "tip", h: "Quick tips", items: ["After a **preposition** → always **-ing**.", "To say **why** (purpose) → **to** + verb.", "**Remember / forget + -ing** = past memory. **Remember / forget + to** = a task to do.", "**Stop + -ing** = quit. **Stop + to** = pause in order to do something else.", "Learn verbs in groups: **enjoy, avoid, finish, mind + -ing**; **want, decide, hope, refuse + to**."] },
      { k: "practice", h: "Short practice", p: "Choose or type the answer, then check.", qs: [m("I'm looking forward to ___ you.", ["seeing", "see", "to see"], "Look forward to + -ing."), f("She refused ___ (answer) the question. Type the verb with to.", "to answer", "Refuse + to."), m("He stopped ___ the phone. (He paused his work.)", ["to answer", "answering", "answer"], "Stop + to = in order to."), tf("'Remember to buy bread' is about a past memory.", false, "Remember + to = a task to do."), c("My father let me to drive his car.", "My father let me drive his car.", "Let + object + base verb.")] }
    ],
    tests: [
      T("Gerund or Infinitive?", "Choose the form that follows each verb.", [
        m("I enjoy ___ long walks on the beach.", ["taking", "to take", "take", "to taking"], "Enjoy + -ing."),
        m("They decided ___ a new house.", ["to buy", "buying", "buy", "to buying"], "Decide + to."),
        m("Would you mind ___ the door?", ["closing", "to close", "close", "closed"], "Mind + -ing."),
        m("We hope ___ the final this year.", ["to reach", "reaching", "reach", "to reaching"], "Hope + to."),
        m("He avoided ___ my question.", ["answering", "to answer", "answer", "to answering"], "Avoid + -ing."),
        f("She managed ___ (finish) the project on time. Type the verb with to.", "to finish", "Manage + to."),
        f("Have you finished ___ (write) your essay? Type the verb.", "writing", "Finish + -ing."),
        tf("'She promised helping me' is correct.", false, "Promise + to: She promised to help me."),
        m("I can't afford ___ a new phone.", ["to buy", "buying", "buy", "bought"], "Afford + to."),
        m("They suggested ___ to the museum.", ["going", "to go", "go", "to going"], "Suggest + -ing.")
      ]),
      T("Prepositions, Purpose and Adjectives", "Use -ing after prepositions, and to for purpose and after adjectives.", [
        m("She's very good at ___ problems.", ["solving", "to solve", "solve", "solved"], "After a preposition: -ing."),
        m("I went to the bank ___ some money.", ["to get", "for getting", "getting", "for get"], "Purpose: to + verb."),
        m("It's difficult ___ this book. The words are too small.", ["to read", "reading", "read", "for reading"], "Adjective + to."),
        m("He left without ___ goodbye.", ["saying", "to say", "say", "said"], "After without: -ing."),
        m("Thank you for ___ me with my homework.", ["helping", "to help", "help", "helped"], "After for: -ing."),
        f("I'm looking forward to ___ (visit) my cousins in Salalah. Type the verb.", "visiting", "Look forward to + -ing."),
        f("He saved money ___ (buy) a laptop. Type the verb with to.", "to buy", "Purpose: to + verb."),
        tf("'She is interested in learning Japanese' is correct.", true, "After in: -ing."),
        c("Before to leave, please switch off the lights.", "Before leaving, please switch off the lights.", "After before: -ing."),
        mt("Match the beginnings with the correct endings.", [["She's afraid of", "flying."], ["We're ready", "to start."], ["It's too cold", "to swim."], ["He's tired of", "waiting."]], "Preposition + -ing; adjective / too + to.")
      ]),
      T("Verb + Object + Infinitive", "Use the correct pattern after ask, tell, want, make and let.", [
        m("The teacher told us ___ quiet.", ["to be", "be", "being", "to being"], "Tell + object + to."),
        m("My parents want me ___ medicine.", ["to study", "study", "studying", "that I study"], "Want + object + to."),
        m("The coach made us ___ ten laps.", ["run", "to run", "running", "ran"], "Make + object + base verb."),
        m("Will your father let you ___ to the concert?", ["go", "to go", "going", "went"], "Let + object + base verb."),
        m("She asked me ___ her bag.", ["to carry", "carry", "carrying", "carried"], "Ask + object + to."),
        f("The doctor advised him ___ (rest) for a week. Type the verb with to.", "to rest", "Advise + object + to."),
        f("Our teacher made us ___ (rewrite) the essay. Type the verb.", "rewrite", "Make + object + base verb."),
        tf("'She encouraged me to enter the competition' is correct.", true, "Encourage + object + to."),
        c("My mum doesn't let me to stay up late.", "My mum doesn't let me stay up late.", "Let + object + base verb."),
        c("They want that we come early.", "They want us to come early.", "Want + object + to.")
      ]),
      T("Changes in Meaning", "Decide what stop, remember, forget and try mean.", [
        m("He's healthier now because he stopped ___ fast food.", ["eating", "to eat", "eat", "ate"], "Stop + -ing = quit the habit."),
        m("On the way home, we stopped ___ some bread.", ["to buy", "buying", "buy", "bought"], "Stop + to = pause in order to."),
        m("Please remember ___ the lights before you leave.", ["to turn off", "turning off", "turn off", "turned off"], "Remember + to = a task."),
        m("I remember ___ to Jordan when I was six. It was amazing.", ["going", "to go", "go", "went"], "Remember + -ing = a past memory."),
        m("I'm sorry, I forgot ___ you. I was so busy.", ["to call", "calling", "call", "called"], "Forget + to = I didn't do it."),
        f("If you can't sleep, try ___ (drink) warm milk. Type the verb.", "drinking", "Try + -ing = as an experiment."),
        f("I tried ___ (open) the jar, but it was too tight. Type the verb with to.", "to open", "Try + to = make an effort."),
        tf("'I'll never forget visiting the Grand Mosque' is about a memory.", true, "Forget + -ing = a past memory."),
        c("Don't forget locking the door when you go out.", "Don't forget to lock the door when you go out.", "Forget + to = a task."),
        mt("Match each sentence with its meaning.", [["He stopped talking.", "He was silent after that."], ["He stopped to talk.", "He paused in order to talk."], ["I remember posting the letter.", "I have a memory of doing it."], ["Remember to post the letter.", "Don't forget to do it."]], "The form changes the meaning.")
      ]),
      T("Verb Patterns in Context: Mixed Challenge", "Read each sentence carefully. Choose, type or correct the answer.", [
        f("She considered ___ (move) to Dubai, but she stayed in Muscat. Type the verb.", "moving", "Consider + -ing."),
        f("I'll never forget ___ (meet) my favourite footballer. Type the verb.", "meeting", "A past memory: forget + -ing."),
        f("We stopped at a café ___ (have) a rest. Type the verb with to.", "to have", "Purpose: to + verb."),
        c("I'm thinking about to join the drama club.", "I'm thinking about joining the drama club.", "After about: -ing."),
        c("She refused helping us with the project.", "She refused to help us with the project.", "Refuse + to."),
        c("The film made me to cry.", "The film made me cry.", "Make + object + base verb."),
        b("Put the words in order.", "It's worth visiting the old souq in Mutrah.", "It's worth + -ing."),
        b("Put the words in order.", "My teacher encouraged me to enter the competition.", "Encourage + object + to."),
        cs("Correct the capital letter and the full stop: learning a new language takes time and patience", "Learning a new language takes time and patience.", "Capital L and a full stop; the gerund is the subject."),
        m("Which sentence is correct?", ["I don't know what to do.", "I don't know what doing.", "I don't know what do.", "I don't know to do what."], "Question word + to + verb.")
      ])
    ]
  };
})(window.EPZ_HARD);
