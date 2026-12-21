/* Hard Level / Grammar / Part 13: Future Perfect Continuous */
(function (E) {
  var h = E.h, m = h.m, tf = h.tf, f = h.f, c = h.c, cs = h.cs, b = h.b, mt = h.mt, T = h.T;
  E.parts["grammar-13"] = {
    learn: [
      { k: "intro", kick: "What is it?", e: "⌛", h: "The Future Perfect Continuous", p: ["We use the **Future Perfect Continuous** to say **how long** an activity will have been in progress **at a point in the future**.", "We stand at a future moment and look back at an activity that has been continuing up to then (and may continue after it)."], ex: [["By 5 p.m., I **will have been studying** for six hours.", "At 5 p.m., the studying will have lasted six hours."], ["In June, she **will have been working** here for ten years.", "Ten years of work, up to June."]] },
      { k: "table", kick: "Structure", h: "will have been + verb-ing", head: ["Form", "Example"], rows: [["positive", "They **will have been travelling** for 12 hours."], ["short form", "I**'ll have been waiting** for an hour."], ["negative", "She **won't have been driving** for long."], ["question", "How long **will** you **have been living** here?"]], note: "Three helpers, always in this order: **will + have + been**, then **verb-ing**. Nothing changes for he, she or it." },
      { k: "timeline", kick: "How it works", h: "Measuring time up to a future point", items: [["9 a.m. (start)", "The team starts climbing the mountain."], ["now: 1 p.m.", "They are still climbing."], ["3 p.m. (future point)", "By 3 p.m., they **will have been climbing** for six hours."]] },
      { k: "examples", kick: "Use 1", h: "Duration up to a future point", items: [["By the end of this month, I **will have been learning** English **for** eight years.", "for + period"], ["When Dad gets home, I**'ll have been cooking** **since** 4 o'clock.", "since + starting point"], ["By the time the match ends, the fans **will have been singing** for two hours.", "by the time + present simple"]], p: "You usually need a **time phrase**: for..., since..., by..., by the time..., when..." },
      { k: "examples", kick: "Use 2", h: "Explaining a situation at a future time", items: [["She'll be exhausted tonight. She **will have been working** all day.", "the cause of the future tiredness"], ["The ground will be wet. It **will have been raining** for hours.", "the cause of the future result"]] },
      { k: "table", kick: "Compare", h: "Future Perfect or Future Perfect Continuous?", head: ["Future Perfect (finished result, how many)", "Future Perfect Continuous (activity, how long)"], rows: [["By noon, I **will have written** three emails.", "By noon, I **will have been writing** emails for two hours."], ["By June, he **will have read** ten books.", "By June, he **will have been reading** for months."], ["By then, they **will have built** the bridge.", "By then, they **will have been building** it for a year."]], note: "Numbers and completed results → **Future Perfect**. Length of an activity → **Future Perfect Continuous**." },
      { k: "table", kick: "Watch out", h: "State verbs use the Future Perfect", head: ["Wrong", "Right"], rows: [["By May, I'll have been knowing her for five years.", "By May, I**'ll have known** her for five years."], ["Next week, he'll have been having that car for a year.", "Next week, he**'ll have had** that car for a year."], ["By then, we'll have been being friends for ages.", "By then, we**'ll have been** friends for ages."]] },
      { k: "table", kick: "Time clauses", h: "Present tenses after by the time, when, before", head: ["Wrong", "Right"], rows: [["By the time you will finish, I'll have been waiting for an hour.", "By the time you **finish**, I'll have been waiting for an hour."], ["When she will arrive, we'll have been driving all day.", "When she **arrives**, we'll have been driving all day."]] },
      { k: "table", kick: "The big picture", h: "All 12 English tenses", head: ["", "Simple", "Continuous", "Perfect", "Perfect Continuous"], rows: [["**Past**", "I worked", "I was working", "I had worked", "I had been working"], ["**Present**", "I work", "I am working", "I have worked", "I have been working"], ["**Future**", "I will work", "I will be working", "I will have worked", "I will have been working"]], note: "The **Perfect Continuous** in each time always means: **how long** an activity has lasted up to a point (past, now, or future)." },
      { k: "passage", kick: "In context", h: "The long flight", text: "Fatma is flying from Muscat to Sydney. The flight left at 9 p.m. and lands at 7 p.m. the next day, local time.\n'By the time we **land**,' she wrote to her friend, 'I **will have been sitting** on planes for almost fifteen hours. I **will have watched** four films and I **will have eaten** three meals. I'll be so tired, because I **won't have been sleeping** much!'\n'And on Saturday,' her friend replied, 'you **will have been travelling** for two whole days!'", p: "will have been sitting / travelling: length of time. will have watched / eaten: numbers and completed results (Future Perfect)." },
      { k: "mistakes", h: "Watch out for these", items: [["By 6 I will have been study for four hours.", "By 6 I will have been **studying** for four hours.", "been + verb-ing."], ["By June she will been working here for a year.", "By June she will **have been** working here for a year.", "will + have + been."], ["She will has been running for an hour.", "She will **have** been running for an hour.", "will + have, never has."], ["By the time you will come, I'll have been waiting for ages.", "By the time you **come**, I'll have been waiting for ages.", "Present simple after by the time."], ["By May I'll have been knowing him for years.", "By May I'll have **known** him for years.", "know is a state verb."], ["By noon I'll have been writing three letters.", "By noon I'll have **written** three letters.", "A number of finished things: Future Perfect."]] },
      { k: "tip", h: "Quick tips", items: ["Look for **for / since** + a **future** point (by..., by the time..., when..., next month...).", "The order is fixed: **will have been + -ing**.", "**How long?** → Future Perfect Continuous. **How many / finished?** → Future Perfect.", "State verbs (know, have = own, be) use **will have + past participle**."] },
      { k: "practice", h: "Short practice", p: "Choose or type the answer, then check.", qs: [m("By 2027, I ___ here for ten years.", ["will have been working", "will be working", "will have working"], "How long up to a future point."), f("By the time she arrives, we ___ (wait) for an hour.", "will have been waiting|'ll have been waiting", "will have been + verb-ing."), m("By noon, he ___ three reports.", ["will have written", "will have been writing", "will be writing"], "A number of finished things: Future Perfect."), c("By June I will have been knowing her for a year.", "By June I will have known her for a year.", "know is a state verb."), m("When we ___ home, we'll have been driving for six hours.", ["get", "will get", "will have got"], "Present simple after when.")] }
    ],
    tests: [
      T("Forming the Future Perfect Continuous", "Choose the correct form.", [
        m("By 6 p.m., I ___ for eight hours.", ["will have been working", "will have working", "will been working", "will have been work"], "will have been + verb-ing."),
        m("Next year she ___ English for ten years.", ["will have been teaching", "will has been teaching", "will be have teaching", "will have teached"], "will have been + verb-ing."),
        m("By the time the film ends, we ___ for three hours.", ["will have been sitting", "will have sitting", "will be sat", "will have been sit"], "will have been + sitting."),
        m("They ___ for long when the storm starts, I hope.", ["won't have been walking", "won't have walking", "won't been walking", "will not walking"], "won't have been + verb-ing."),
        m("How long ___ you have been living in Muscat by next year?", ["will", "have", "do", "are"], "How long + will + subject + have been + verb-ing?"),
        m("Which sentence is in the Future Perfect Continuous?", ["By May, I'll have been saving for a year.", "By May, I'll have saved enough.", "In May, I'll be saving."], "will have been + verb-ing."),
        tf("In this tense, the order is 'will + have + been + verb-ing'.", true, "The order never changes."),
        tf("'He will has been driving for hours.' is correct.", false, "will + have: He will have been driving."),
        f("Complete: By 10 p.m., I will have ___ revising for five hours. Type one word.", "been", "will have been + verb-ing."),
        f("Complete: By Friday, they'll have been ___ (build) the house for a year.", "building", "will have been + verb-ing.")
      ]),
      T("Building sentences", "Type the verbs and build the sentences.", [
        f("By 3 p.m., the climbers ___ (climb) for six hours.", "will have been climbing|'ll have been climbing", "will have been + verb-ing."),
        f("In September, my father ___ (work) at the hospital for twenty years.", "will have been working|'ll have been working", "will have been + verb-ing."),
        f("By the time you arrive, I ___ (cook) since four o'clock.", "will have been cooking|'ll have been cooking", "since + starting point."),
        f("She ___ (not / sleep) much before the exam. Type the short form.", "won't have been sleeping|will not have been sleeping", "won't have been + verb-ing."),
        f("By the end of the match, the fans ___ (sing) for two hours.", "will have been singing|'ll have been singing", "will have been + verb-ing."),
        b("Put the words in order.", "By June I will have been studying here for two years.", "By + time, will have been + verb-ing + for."),
        b("Put the words in order to make a question.", "How long will you have been working here?", "How long + will + subject + have been + verb-ing?"),
        m("Choose the correct sentence.", ["Next month, we'll have been living here for a year.", "Next month, we'll have been live here for a year.", "Next month, we'll been living here for a year."], "will have been + verb-ing."),
        m("Choose the correct negative.", ["They won't have been waiting long.", "They won't have waiting long.", "They won't been waiting long."], "won't have been + verb-ing."),
        tf("'By noon, it will have been raining for six hours.' is correct.", true, "will have been + raining + for.")
      ]),
      T("Choosing the right future perfect", "Choose between the Future Perfect and the Future Perfect Continuous.", [
        m("By noon, I ___ three emails.", ["will have written", "will have been writing", "will be writing", "write"], "A number of finished things: Future Perfect."),
        m("By noon, I ___ emails for two hours.", ["will have been writing", "will have written", "will write", "wrote"], "How long: Future Perfect Continuous."),
        m("By May, I ___ her for five years.", ["will have known", "will have been knowing", "will be knowing", "know"], "know is a state verb."),
        m("She'll be exhausted tonight because she ___ all day.", ["will have been working", "will work", "works", "will have work"], "The cause of a future situation."),
        m("By June, he ___ ten books.", ["will have read", "will have been reading", "will be reading", "reads"], "A number: Future Perfect."),
        m("By the time we ___, we'll have been travelling for two days.", ["arrive", "will arrive", "will have arrived", "will be arriving"], "Present simple after by the time."),
        mt("Match each sentence with its meaning.", [["By 5 I'll have been running for an hour.", "how long the running has lasted"], ["By 5 I'll have run 10 km.", "a finished amount"], ["At 5 I'll be running.", "in the middle of running at 5"]], "Perfect Continuous = how long; Perfect = finished; Continuous = in progress."),
        f("By then, we ___ (be) friends for ten years. Use the Future Perfect.", "will have been|'ll have been", "be is a state verb: will have been."),
        f("The ground will be wet when we get there. It ___ (rain) all morning.", "will have been raining|'ll have been raining", "The cause of a future result."),
        tf("'By next week, he'll have been having that phone for a year.' is correct.", false, "have (= own) is a state verb: he'll have had.")
      ]),
      T("Find and fix the mistakes", "Correct the mistakes in the future perfect tenses.", [
        c("By 6 I will have been study for four hours.", "By 6 I will have been studying for four hours.", "been + verb-ing."),
        c("By June she will been working here for a year.", "By June she will have been working here for a year.", "will + have + been."),
        c("She will has been running for an hour.", "She will have been running for an hour.", "will + have."),
        c("By the time you will come, I'll have been waiting for ages.", "By the time you come, I'll have been waiting for ages.", "Present simple after by the time."),
        c("By May I'll have been knowing him for years.", "By May I'll have known him for years.", "know is a state verb."),
        c("By noon I'll have been writing three letters.", "By noon I'll have written three letters.", "A number: Future Perfect."),
        c("When the bell will ring, we'll have been working for two hours.", "When the bell rings, we'll have been working for two hours.", "Present simple after when."),
        m("Which sentence is correct?", ["By Friday, they'll have been building the wall for a week.", "By Friday, they'll have been build the wall for a week.", "By Friday, they'll been building the wall for a week."], "will have been + verb-ing."),
        m("Which tense is 'I will have been working'?", ["Future Perfect Continuous", "Future Continuous", "Present Perfect Continuous"], "will have been + verb-ing."),
        tf("The Present Perfect Continuous and the Future Perfect Continuous both talk about how long an activity has lasted.", true, "One up to now, one up to a future point.")
      ]),
      T("The Future Perfect Continuous in context", "Read the text and complete or correct it.", [
        f("'By the time we ___ (land), I'll have been sitting on planes for fifteen hours.' Present simple.", "land", "Present simple after by the time."),
        f("'I ___ (sit) on planes for almost fifteen hours.'", "will have been sitting|'ll have been sitting", "How long: will have been + verb-ing."),
        f("'I ___ (watch) four films.' Use the Future Perfect.", "will have watched|'ll have watched", "A number of finished things: Future Perfect."),
        f("'I ___ (eat) three meals.' Use the Future Perfect.", "will have eaten|'ll have eaten", "will have + eaten."),
        f("'I'll be tired because I ___ (not / sleep) much.' Type the short form.", "won't have been sleeping|will not have been sleeping", "won't have been + verb-ing."),
        f("'On Saturday you ___ (travel) for two whole days!'", "will have been travelling|'ll have been travelling|will have been traveling|'ll have been traveling", "How long up to Saturday."),
        c("By Sydney, Fatma will have been knowing the cabin crew for fifteen hours.", "By Sydney, Fatma will have known the cabin crew for fifteen hours.", "know is a state verb."),
        c("When the plane will land, she'll have been flying all day.", "When the plane lands, she'll have been flying all day.", "Present simple after when."),
        b("Put the words in order.", "By Saturday she will have been travelling for two days.", "By + time, will have been + verb-ing + for."),
        m("Why will Fatma be tired?", ["She won't have been sleeping much.", "She will have known the crew.", "She will be landing now."], "The Future Perfect Continuous explains the cause of a future situation.")
      ])
    ]
  };
})(window.EPZ_HARD);
