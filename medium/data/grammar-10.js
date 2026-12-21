/* Medium Level / Grammar / Part 10: Present Perfect Continuous */
(function (E) {
  var h = E.h, m = h.m, tf = h.tf, f = h.f, c = h.c, cs = h.cs, b = h.b, mt = h.mt, T = h.T;
  E.parts["grammar-10"] = {
    learn: [
      { k: "intro", kick: "What is it?", e: "⏳", h: "The Present Perfect Continuous", p: ["We use the **Present Perfect Continuous** for an activity that **started in the past** and is **still happening now**, or has **just stopped** and we can see the result.", "It focuses on the **activity** and **how long** it has lasted."], ex: [["I **have been studying** for two hours.", "I started two hours ago and I am still studying."], ["She **has been running**. She's out of breath.", "She has just stopped; we can see the result."]] },
      { k: "table", kick: "Structure", h: "have / has + been + verb-ing", head: ["Subject", "have / has", "been", "verb-ing"], rows: [["I / You / We / They", "**have** ('ve)", "**been**", "work**ing**"], ["He / She / It", "**has** ('s)", "**been**", "wait**ing**"]], note: "**been** never changes. Spelling of -ing is the same as the Present Continuous: make → making, swim → swimming." },
      { k: "table", kick: "Forms", h: "Negatives and questions", head: ["Form", "Example"], rows: [["negative", "I **haven't been sleeping** well lately."], ["negative", "He **hasn't been feeling** well."], ["yes/no question", "**Have** you **been waiting** long?"], ["short answers", "Yes, I **have**. / No, I **haven't**."], ["How long...?", "**How long have** you **been learning** English?"]] },
      { k: "examples", kick: "Use 1", h: "Started in the past, still continuing", items: [["We **have been living** in Sohar **for** ten years.", "We still live there."], ["It **has been raining since** this morning.", "It is still raining."], ["**How long have** you **been playing** the piano?", "asks about the length of the activity"]] },
      { k: "examples", kick: "Use 2", h: "Just stopped, and you can see the result", items: [["Your eyes are red. **Have** you **been crying**?", "the result: red eyes"], ["I'm tired because I**'ve been working** in the garden.", "the result: I'm tired"], ["The ground is wet. It **has been raining**.", "the result: wet ground"]] },
      { k: "table", kick: "for or since?", h: "Two ways to talk about time", head: ["for + a period of time", "since + a starting point"], rows: [["**for** two hours", "**since** 9 o'clock"], ["**for** three days", "**since** Monday"], ["**for** a long time", "**since** 2020"], ["**for** ages", "**since** I was a child"]] },
      { k: "table", kick: "Compare", h: "Present Perfect or Present Perfect Continuous?", head: ["Present Perfect (result, how many)", "Present Perfect Continuous (activity, how long)"], rows: [["I **have read** three books this month.", "I **have been reading** all afternoon."], ["She **has written** two emails.", "She **has been writing** emails for an hour."], ["I**'ve painted** the room. (It's finished.)", "I**'ve been painting** the room. (Maybe it isn't finished.)"]], note: "Use the **Present Perfect** for **how many / how much** and finished results. Use the **Continuous** for **how long** and the activity itself." },
      { k: "table", kick: "Watch out", h: "State verbs don't use the continuous", head: ["Wrong", "Right"], rows: [["I've been knowing him for years.", "I**'ve known** him for years."], ["She's been having this phone since May.", "She**'s had** this phone since May."], ["They've been liking football for a long time.", "They**'ve liked** football for a long time."]], note: "State verbs (know, like, love, want, believe, understand, have = own) use the **Present Perfect**, even with for and since." },
      { k: "passage", kick: "In context", h: "A busy Saturday", text: "Maryam **has been preparing** for the school science fair **since** 8 o'clock this morning. She **has been building** a model of a volcano **for** three hours, and her hands are covered in paint.\nHer brother looked in and laughed. 'What **have** you **been doing**? There's paint everywhere!'\n'I**'ve been working** hard,' said Maryam. 'And I**'ve finished** the volcano. Now I just need to write the poster.'", p: "has been preparing / has been building / have been working: activities and how long. I've finished: a completed result (Present Perfect)." },
      { k: "mistakes", h: "Watch out for these", items: [["I have been wait for an hour.", "I have been **waiting** for an hour.", "been + verb-ing."], ["She have been working all day.", "She **has** been working all day.", "He / she / it + has."], ["I am studying English since 2020.", "I **have been studying** English since 2020.", "Started in the past and still going: Present Perfect Continuous."], ["We've been living here since five years.", "We've been living here **for** five years.", "A period of time: for."], ["I've been knowing Sara for ages.", "I've **known** Sara for ages.", "know is a state verb: no continuous."], ["I've been writing three letters.", "I've **written** three letters.", "How many (a number): Present Perfect."]] },
      { k: "tip", h: "Quick tips", items: ["Ask **How long?** → Present Perfect Continuous. Ask **How many?** → Present Perfect.", "**for** + a length of time, **since** + a starting point.", "See a **result** of a recent activity (wet, tired, dirty)? Use the Continuous to explain it.", "State verbs (know, like, have = own) stay in the **Present Perfect**."] },
      { k: "practice", h: "Short practice", p: "Choose or type the answer, then check.", qs: [m("I ___ for the bus for 20 minutes.", ["have been waiting", "am waiting", "have waited been"], "Started in the past, still going: have been waiting."), f("It ___ (rain) since this morning.", "has been raining|'s been raining", "It + has been + raining."), m("We've been living here ___ 2019.", ["since", "for", "from"], "A starting point: since."), c("She has been knowing him for years.", "She has known him for years.", "know is a state verb."), m("I've ___ three chapters today.", ["read", "been reading", "been read"], "How many: Present Perfect.")] }
    ],
    tests: [
      T("Recognising the form", "Choose the correct Present Perfect Continuous form.", [
        m("I ___ English for five years.", ["have been learning", "has been learning", "have learning"], "I + have been + verb-ing."),
        m("She ___ all morning.", ["has been working", "have been working", "has working"], "She + has been + verb-ing."),
        m("They ___ football since 4 o'clock.", ["have been playing", "have been play", "are been playing"], "have been + playing."),
        m("It ___ since yesterday.", ["has been snowing", "has snowing", "have been snowing"], "It + has been + verb-ing."),
        m("How long ___ you been waiting?", ["have", "has", "are"], "you + have."),
        m("He ___ well lately.", ["hasn't been sleeping", "haven't been sleeping", "hasn't been sleep"], "He + hasn't been + verb-ing."),
        m("Which sentence is in the Present Perfect Continuous?", ["We have been talking for an hour.", "We talked for an hour.", "We are talking now."], "have been + verb-ing."),
        tf("In this tense, 'been' changes for he, she and it.", false, "been never changes. Only have / has changes."),
        f("Complete: I have ___ cooking since noon. Type one word.", "been", "have + been + verb-ing."),
        f("Complete: She has been ___ (swim) for an hour.", "swimming", "Double the m: swimming.")
      ]),
      T("Building sentences", "Type the verbs and build the sentences.", [
        f("We ___ (live) in Nizwa for ten years.", "have been living|'ve been living", "We + have been + living."),
        f("My father ___ (drive) since 6 a.m.", "has been driving|'s been driving", "He + has been + driving."),
        f("I ___ (not / feel) well this week. Type the short form.", "haven't been feeling|have not been feeling", "I + haven't been + feeling."),
        f("___ have you been studying? Type two words to ask about the length of time.", "How long", "How long + have + you + been + verb-ing?"),
        f("The children ___ (play) outside all afternoon.", "have been playing|'ve been playing", "They + have been + playing."),
        b("Put the words in order.", "I have been waiting for an hour.", "Subject + have been + verb-ing + for."),
        b("Put the words in order to make a question.", "How long have you been learning English?", "How long + have + subject + been + verb-ing?"),
        m("Have you been waiting long? — Yes, I ___.", ["have", "am", "did"], "Short answer: Yes, I have."),
        m("Has it been raining? — No, it ___.", ["hasn't", "isn't", "doesn't"], "Short answer: No, it hasn't."),
        tf("'She has been run for an hour.' is correct.", false, "been + verb-ing: has been running.")
      ]),
      T("for, since and uses", "Choose the right time word or the meaning.", [
        m("I've been reading ___ two hours.", ["for", "since", "from"], "A period of time: for."),
        m("He's been working here ___ January.", ["since", "for", "during"], "A starting point: since."),
        m("They've been travelling ___ a long time.", ["for", "since", "at"], "A period: for."),
        m("It has been raining ___ I woke up.", ["since", "for", "ago"], "A starting point (a time): since."),
        m("Your hands are dirty. What ___?", ["have you been doing", "are you doing yesterday", "did you been doing"], "A result we can see now: have you been doing."),
        m("'I've been running.' Why is he tired?", ["Because he was running until a moment ago.", "Because he will run later.", "Because he runs every year."], "Use 2: just stopped, we see the result."),
        mt("Match each time phrase with for or since.", [["three weeks", "for"], ["last Monday", "since"], ["10 o'clock", "since (a starting point)"], ["ages", "for (a period)"]], "for + period, since + starting point."),
        f("We've been friends ___ we were six. Type for or since.", "since", "A starting point: since."),
        f("She's been practising the piano ___ an hour. Type for or since.", "for", "A period: for."),
        tf("'It has been raining' can explain why the street is wet now.", true, "A recent activity with a result we can see.")
      ]),
      T("Simple or continuous? Find and fix", "Choose the best tense and correct the mistakes.", [
        m("I ___ three emails this morning.", ["have written", "have been writing", "am writing"], "How many: Present Perfect."),
        m("I ___ emails all morning. I'm tired!", ["have been writing", "have written", "wrote been"], "How long, the activity: Continuous."),
        m("I ___ Ahmed since primary school.", ["have known", "have been knowing", "am knowing"], "know is a state verb: Present Perfect."),
        c("I have been wait for you for an hour.", "I have been waiting for you for an hour.", "been + verb-ing."),
        c("She have been studying all night.", "She has been studying all night.", "She + has."),
        c("I am learning Spanish since 2022.", "I have been learning Spanish since 2022.", "Started in the past, still going."),
        c("We've been living here since five years.", "We've been living here for five years.", "A period: for."),
        c("He has been having that bike since May.", "He has had that bike since May.", "have = own is a state verb."),
        c("I've been reading four books this year.", "I've read four books this year.", "How many: Present Perfect."),
        tf("'They've been liking football for years.' is correct.", false, "like is a state verb: They've liked football for years.")
      ]),
      T("Present Perfect Continuous in context", "Read and complete or correct the text.", [
        f("Maryam ___ (prepare) for the science fair since 8 o'clock.", "has been preparing|'s been preparing", "She + has been + preparing."),
        f("She has been building the model ___ three hours. Type for or since.", "for", "A period: for."),
        f("Her brother asked: 'What ___ you been doing?'", "have", "you + have."),
        f("'I ___ (work) hard all day,' she said.", "have been working|'ve been working", "I + have been + working."),
        f("'And I ___ (finish) the volcano.' It is complete now.", "have finished|'ve finished", "A finished result: Present Perfect."),
        c("Her brother has been knowing about the fair for weeks.", "Her brother has known about the fair for weeks.", "know is a state verb."),
        c("Their father is helping her since lunchtime.", "Their father has been helping her since lunchtime.", "Started in the past, still going."),
        b("Put the words in order.", "She has been painting since noon.", "Subject + has been + verb-ing + since."),
        m("Why are Maryam's hands covered in paint?", ["Because she has been painting the model.", "Because she will paint tomorrow.", "Because she has known about paint."], "A recent activity with a visible result."),
        m("Which question asks about the length of the activity?", ["How long has she been working?", "How many models has she made?", "Did she work yesterday?"], "How long + Present Perfect Continuous.")
      ])
    ]
  };
})(window.EPZ_MEDIUM);
