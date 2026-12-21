/* Easy Level / Grammar / Part 8: Future Simple (Will) */
(function (E) {
  var h = E.h, m = h.m, tf = h.tf, f = h.f, c = h.c, b = h.b, mt = h.mt, T = h.T;
  E.parts["grammar-8"] = {
    learn: [
      { k: "intro", kick: "What is it?", e: "🔮", h: "The future simple: will", p: ["We use **will** + the base verb to talk about the **future**.", "Will is the same for every subject: I will, you will, he will, they will."], ex: [["It **will rain** tomorrow."], ["I **will help** you."], ["We **will see** you next week."]] },
      { k: "table", kick: "Positive sentences", h: "Subject + will + base verb", head: ["Subject", "will", "Base verb"], rows: [["I / You / We / They", "**will** ('ll)", "play, help, come"], ["He / She / It", "**will** ('ll)", "play, help, come"]], note: "Short form: I will = **I'll**, she will = **she'll**, they will = **they'll**. Never add s or to: She will **go** (not ~~will goes~~, not ~~will to go~~)." },
      { k: "table", kick: "Negative sentences", h: "will not = won't", head: ["Positive", "Negative"], rows: [["I will call you.", "I **will not** (**won't**) call you."], ["She will come.", "She **won't come**."], ["It will be cold.", "It **won't be** cold."]], note: "**won't** is the short form of **will not**." },
      { k: "table", kick: "Questions", h: "Start with Will", head: ["Question", "Short answers"], rows: [["**Will** you help me?", "Yes, I **will**. / No, I **won't**."], ["**Will** it rain tomorrow?", "Yes, it **will**. / No, it **won't**."], ["When **will** they arrive?", "They will arrive at 6."]], note: "Will + subject + base verb: Will she **come**? (not ~~Will she comes?~~)" },
      { k: "examples", kick: "When do we use it?", h: "Four uses of will", items: [["I think it **will be** sunny tomorrow.", "1. a prediction (what we think)"], ["I **will call** you tonight. I promise.", "2. a promise"], ["Your bag looks heavy. I**'ll carry** it.", "3. an offer to help"], ["The phone is ringing. I**'ll answer** it.", "4. a quick decision, made now"]] },
      { k: "examples", kick: "Signal words", h: "Words that show the future", items: [["I'll see you **tomorrow**."], ["We will travel **next week**."], ["She will finish **soon**."], ["People will live on the Moon **in 2080**."], ["I **think** / I'm **sure** / **probably** he will win."]], p: "**Probably** goes after will: He will **probably** come. In the negative it goes before won't: He **probably won't** come." },
      { k: "passage", kick: "In context", h: "Tomorrow's school trip", text: "Tomorrow we **will visit** the science museum. The bus **will leave** at 8 o'clock. I think it **will be** a great day.\nMy friend Salim can't find his water bottle. 'Don't worry,' I said. 'I**'ll bring** two bottles. I promise I **won't forget**!'", p: "Predictions: will visit, will be. A promise and an offer: I'll bring, I won't forget." },
      { k: "mistakes", h: "Be careful with these", items: [["She will goes to school.", "She will **go** to school.", "After will, use the base verb. No s."], ["I will to help you.", "I will **help** you.", "No to after will."], ["Will you comes tomorrow?", "Will you **come** tomorrow?", "Will + subject + base verb."], ["He willn't come.", "He **won't** come.", "The negative is will not or won't."], ["I will help you yesterday.", "I **helped** you yesterday.", "Will is for the future, not the past."]] },
      { k: "tip", h: "Quick tips", items: ["**will** never changes: I will, he will, they will.", "After will, always use the **base verb**: will go, will eat, will be.", "Offers and promises often use **I'll**: I'll help you. I'll call you later.", "Use **I think** + will for your opinion about the future."] },
      { k: "practice", h: "Short practice", p: "Choose or type the answer.", qs: [m("It ___ cold tomorrow.", ["will be", "will is", "will being"], "Will + base verb: will be."), f("I ___ (not / forget) your birthday. Type the short form.", "won't forget|will not forget", "will not = won't, then the base verb."), c("She will comes later.", "She will come later.", "After will, no s."), m("___ you help me, please?", ["Will", "Do", "Are"], "A question about the future starts with Will.")] }
    ],
    tests: [
      T("Will + base verb", "Choose the correct future form.", [
        m("I ___ you tomorrow.", ["will call", "will calls", "will to call"], "Will + base verb: will call."),
        m("She ___ to the party.", ["will come", "will comes", "will coming"], "After will, use the base verb with no s."),
        m("They ___ happy.", ["will be", "will are", "will is"], "After will, use be."),
        m("We ___ the bus at 7.", ["will take", "will took", "will takes"], "Will + base verb: will take."),
        m("My brother ___ 15 next year.", ["will be", "is will", "will being"], "Next year is the future: will be."),
        m("Which is the short form of 'I will'?", ["I'll", "I'd", "Iwl"], "I will = I'll."),
        m("Which is the short form of 'will not'?", ["won't", "willn't", "don't"], "will not = won't."),
        tf("'He will plays football.' is correct.", false, "After will, use the base verb: He will play football."),
        tf("'We will see you soon.' is correct.", true, "Will + base verb: will see."),
        tf("We use 'will' for the same form with every subject.", true, "I will, she will, they will: will never changes.")
      ]),
      T("Making sentences with will", "Type or build the future sentence.", [
        f("I ___ (help) you with your homework.", "will help|'ll help", "Will + base verb: will help."),
        f("It ___ (be) hot in Muscat tomorrow.", "will be|'ll be", "Will + be."),
        f("They ___ (not / come) today. Type the short form.", "won't come|will not come", "won't + base verb."),
        f("She ___ (win) the race, I think.", "will win|'ll win", "A prediction: will win."),
        f("We ___ (not / be) late. Type the short form.", "won't be|will not be", "won't + be."),
        b("Put the words in order.", "I will call you tonight.", "Subject + will + base verb."),
        b("Put the words in order.", "She won't be late.", "Subject + won't + base verb."),
        m("Choose the negative of 'He will play.'", ["He won't play.", "He will plays not.", "He doesn't will play."], "Negative: won't + base verb."),
        m("Choose the correct sentence.", ["They'll arrive at 6.", "They'll arrives at 6.", "They'll to arrive at 6."], "'ll + base verb."),
        tf("'I willn't go.' is the correct negative.", false, "The negative is won't or will not.")
      ]),
      T("Questions and short answers", "Make questions with will and answer them.", [
        m("___ you come to my house tomorrow?", ["Will", "Do", "Did"], "A future question starts with Will."),
        m("Will it rain tomorrow? — Yes, it ___.", ["will", "does", "is"], "Short answer: Yes, it will."),
        m("Will they win? — No, they ___.", ["won't", "don't", "willn't"], "Short answer: No, they won't."),
        m("Choose the correct question.", ["Will she help us?", "Will she helps us?", "She will help us?"], "Will + subject + base verb."),
        m("When ___ the film start?", ["will", "does will", "is"], "Wh- word + will + subject + base verb."),
        c("Will you comes to the match?", "Will you come to the match?", "After will + subject, use the base verb."),
        c("Will be it sunny tomorrow?", "Will it be sunny tomorrow?", "Order: Will + subject + base verb."),
        b("Put the words in order to make a question.", "Will you help me?", "Will + subject + base verb."),
        f("___ your father drive us to school tomorrow? Type the first word.", "Will", "A future question starts with Will."),
        mt("Match each question with its answer.", [["Will you call me?", "Yes, I will."], ["Will Ali come?", "No, he won't."], ["What time will you leave?", "At 7 o'clock."], ["Where will they stay?", "In a hotel."]], "Answer with will or won't, or give the information.")
      ]),
      T("Uses of will", "Read the situation and choose or type the best answer.", [
        m("Your friend's bag is heavy. You say:", ["I'll carry it for you.", "I carry it yesterday.", "I carried it for you tomorrow."], "An offer to help: I'll + base verb."),
        m("The phone is ringing. You decide now:", ["I'll answer it.", "I answered it.", "I answer it yesterday."], "A quick decision made now: I'll."),
        m("You promise your mother:", ["I won't be late.", "I wasn't late tomorrow.", "I'm not late yesterday."], "A promise: won't + base verb."),
        m("I think Oman ___ the match.", ["will win", "won", "wins yesterday"], "A prediction with I think: will win."),
        mt("Match each sentence with its use.", [["I think it will rain.", "prediction"], ["I'll help you with that box.", "offer"], ["I will never tell anyone. I promise.", "promise"], ["It's cold. I'll close the window.", "quick decision"]], "These are the four uses of will."),
        m("Where does 'probably' go? He ___ come.", ["will probably", "probably will to", "will to probably"], "Probably goes after will: will probably come."),
        f("I'm sure you ___ (pass) the test.", "will pass|'ll pass", "A prediction: will pass."),
        f("I'm hungry. I ___ (make) a sandwich. Type the short form.", "'ll make|will make", "A quick decision: I'll make."),
        tf("'I'll help you' can be an offer.", true, "I'll + verb is often an offer."),
        tf("We use will for things that happened yesterday.", false, "Will is for the future. Yesterday needs the past simple.")
      ]),
      T("Find and fix: will in a story", "Fix the mistakes and complete the sentences.", [
        c("Tomorrow we will visits the zoo.", "Tomorrow we will visit the zoo.", "After will, use the base verb."),
        c("I will to bring my camera.", "I will bring my camera.", "No to after will."),
        c("My sister willn't come with us.", "My sister won't come with us.", "The negative is won't."),
        c("Will the zoo opens at 9?", "Will the zoo open at 9?", "Will + subject + base verb."),
        f("The weather ___ (be) nice, I think.", "will be|'ll be", "A prediction: will be."),
        f("Don't worry. I ___ (not / lose) the tickets. Type the short form.", "won't lose|will not lose", "A promise: won't lose."),
        f("___ the lions be awake? Type the first word.", "Will", "A future question starts with Will."),
        b("Put the words in order.", "We will see the elephants.", "Subject + will + base verb."),
        m("Read: 'Tomorrow I will go to the zoo. I think I will see many animals.' When is the trip?", ["tomorrow", "yesterday", "today, now"], "Will and tomorrow show the future."),
        tf("'It'll be fun!' means 'It will be fun!'", true, "It'll = it will.")
      ])
    ]
  };
})(window.EPZ_EASY);
