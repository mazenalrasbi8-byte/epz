/* Medium Level / Grammar / Part 3: Future Forms */
(function (E) {
  var h = E.h, m = h.m, tf = h.tf, f = h.f, c = h.c, cs = h.cs, b = h.b, mt = h.mt, T = h.T;
  E.parts["grammar-3"] = {
    learn: [
      { k: "intro", kick: "What is it?", e: "🔮", h: "Talking about the future", p: ["English has no single future tense. We choose a form depending on **how** we see the future event: a prediction, a quick decision, a plan, or a fixed arrangement.", "The three main forms are **will**, **be going to**, and the **Present Continuous**."], ex: [["I think it **will rain** tomorrow.", "a prediction based on opinion"], ["We **are going to travel** next week.", "a plan or intention"], ["I **am meeting** my friend at 5 tomorrow.", "a fixed arrangement with a time"]] },
      { k: "table", kick: "Structure 1", h: "will + base verb", head: ["Form", "Example"], rows: [["positive", "She **will help** you."], ["negative", "She **will not (won't) help** you."], ["question", "**Will** she **help** you?"], ["short form", "I**'ll** call you later."]], note: "Will is the same for every subject: I will, he will, they will. Never add -s or 'to': ~~will helps~~, ~~will to help~~." },
      { k: "table", kick: "Structure 2", h: "am / is / are + going to + base verb", head: ["Form", "Example"], rows: [["positive", "They **are going to study** medicine."], ["negative", "He **isn't going to come** today."], ["question", "**Are** you **going to watch** the match?"], ["wh- question", "What **are** you **going to do** after school?"]] },
      { k: "table", kick: "Structure 3", h: "Present Continuous for arrangements", head: ["Form", "Example"], rows: [["positive", "We **are flying** to Cairo **on Friday**."], ["negative", "I **am not working** tomorrow."], ["question", "**Are** you **meeting** the coach **this afternoon**?"]], note: "The Present Continuous for the future normally has a **future time expression** (tomorrow, on Friday, at 6, next week), so the listener knows it is not happening now." },
      { k: "table", kick: "When do we use each form?", h: "Choosing the right future", head: ["Use", "Form", "Example"], rows: [["prediction (opinion, I think, probably)", "**will**", "I think Oman **will win** the match."], ["prediction with evidence now", "**going to**", "Look at those clouds! It**'s going to rain**."], ["sudden decision (decided now)", "**will**", "The phone's ringing. I**'ll answer** it."], ["plan or intention (decided before)", "**going to**", "I**'m going to learn** to code this summer."], ["arrangement (time, place, other people)", "**Present Continuous**", "I**'m seeing** the dentist at 4 tomorrow."], ["promise, offer, request", "**will**", "I**'ll help** you carry those bags."]] },
      { k: "examples", kick: "Compare", h: "Same situation, different meaning", items: [["A: We've run out of milk. B: Oh, I**'ll buy** some.", "a decision made at the moment of speaking"], ["I**'m going to buy** milk after school. (I decided this morning.)", "a plan made before"], ["I**'m buying** a new phone on Saturday. I've ordered it at the shop.", "an arrangement that is fixed"], ["The new phone **will be** expensive, I'm sure.", "a prediction"]] },
      { k: "table", kick: "Signal words", h: "Words that often go with each form", head: ["will", "going to", "Present Continuous"], rows: [["I think / I'm sure / probably", "Look! / evidence you can see", "tomorrow at 6 / on Friday"], ["I promise / I hope", "intention words: plan, decide", "this evening / next week"], ["maybe / perhaps", "be careful! (danger now)", "with a booked time or place"]] },
      { k: "passage", kick: "In context", h: "Planning a school trip", text: "Our class **is visiting** the Oman Botanic Garden **next Thursday**. The bus **is leaving** at 7:30, so we**'re going to meet** at the school gate at 7:15. Mr Hamed says it **will be** very hot, so I**'m going to bring** a big bottle of water.\nMy friend Nasser forgot his hat. 'Don't worry,' I said, 'I**'ll lend** you mine.'", p: "Arrangement with a time: is visiting, is leaving. Plans: going to meet, going to bring. Prediction: will be. Sudden offer: I'll lend." },
      { k: "mistakes", h: "Watch out for these", items: [["I will to call you tonight.", "I **will call** you tonight.", "No 'to' after will."], ["She will goes to the market.", "She will **go** to the market.", "After will, use the base verb with no -s."], ["I going to study tonight.", "I **am** going to study tonight.", "Going to needs am / is / are."], ["The phone is ringing. I'm going to answer it.", "The phone is ringing. **I'll answer** it.", "A decision made now uses will."], ["Look at that car! It will crash!", "Look at that car! It**'s going to** crash!", "When you can see the evidence now, use going to."]] },
      { k: "tip", h: "Quick tips", items: ["Did you decide **before** speaking? Use **going to**. Deciding **now**? Use **will**.", "Can you see the **evidence** now? Use **going to** for the prediction.", "Is it in your **diary** with a time and other people? Use the **Present Continuous**.", "Offers and promises almost always use **will**: I'll help, I'll carry it, I won't tell anyone."] },
      { k: "practice", h: "Short practice", p: "Choose or type the answer, then check.", qs: [m("Look at the sky! It ___ rain.", ["is going to", "will", "rains"], "Evidence you can see now: going to."), m("A: The door is locked. B: Don't worry, I ___ open it.", ["will", "am going to", "am opening"], "A decision made now: will."), f("We ___ (fly) to Cairo on Friday. Our tickets are booked. Type the Present Continuous.", "are flying|'re flying", "A fixed arrangement with a time: are flying."), m("I think Oman ___ win the match.", ["will", "is winning", "wins"], "A prediction with 'I think': will."), c("She will helps us tomorrow.", "She will help us tomorrow.", "Will + base verb.")] }
    ],
    tests: [
      T("Predictions", "Choose the best form to make a prediction.", [
        m("I think it ___ sunny in Muscat tomorrow.", ["will be", "is being", "is going be", "be"], "An opinion about the future: will."),
        m("Look at those dark clouds! It ___ rain.", ["is going to", "will to", "is raining to", "going to"], "Evidence you can see now: going to."),
        m("Maybe more people ___ electric cars in the future.", ["will drive", "are driving", "drives", "are going drive"], "Maybe + a general prediction: will."),
        m("Be careful! You ___ fall off that wall.", ["are going to", "will to", "going to", "are falling to"], "Danger you can see now: going to."),
        m("I'm sure you ___ pass the exam. You studied hard.", ["will", "are going", "pass", "are passing"], "I'm sure + prediction: will."),
        m("Our team is losing 4–0 with one minute left. We ___ lose this match.", ["are going to", "will to", "lose", "are losing to"], "The evidence is clear now: going to."),
        tf("'It will rain' and 'It's going to rain' can both be predictions.", true, "Will is more an opinion; going to is based on evidence now."),
        m("___ robots do all our housework one day?", ["Will", "Are", "Do", "Going to"], "A question about a prediction: Will."),
        f("I don't think the shop ___ (be) open on Friday. Type will + verb.", "will be", "An opinion about the future: will be."),
        m("He's driving too fast. He ___ an accident.", ["is going to have", "will having", "has", "is having to"], "Evidence now: going to have.")
      ]),
      T("Decisions and Plans", "Decide if the speaker is deciding now or describing a plan made before.", [
        m("A: I'm thirsty. B: I ___ get you some water.", ["'ll", "'m going to", "am getting to", "get"], "A decision made at the moment of speaking: will."),
        m("I ___ study computer science at university. I decided last year.", ["am going to", "will", "am studying to", "going to"], "A plan made before: going to."),
        m("A: It's very hot in here. B: OK, I ___ open the window.", ["'ll", "'m going to", "open", "'m opening to"], "A sudden decision: will."),
        m("We ___ paint our house this summer. We've already bought the paint.", ["are going to", "will", "paint", "are painting to"], "An intention decided before: going to."),
        f("A: There's no bread. B: I ___ (buy) some on my way home. Type will + verb.", "will buy|'ll buy", "Deciding now: will buy."),
        f("My brother ___ (learn) to drive next year. He has decided. Type is going to + verb.", "is going to learn|'s going to learn", "A plan: is going to learn."),
        m("A: What are your plans for the holiday? B: I ___ visit my uncle in Salalah.", ["'m going to", "'ll", "visit", "'m visiting to"], "Talking about a plan: going to."),
        tf("'I'll help you with your bags' is an offer, so will is correct.", true, "Offers use will."),
        c("I going to join the robotics club.", "I am going to join the robotics club.|I'm going to join the robotics club.", "Going to needs am."),
        m("A: Can someone carry this box? B: I ___!", ["will", "am going to", "carry", "am carrying"], "An immediate offer: I will!")
      ]),
      T("Arrangements", "Use the Present Continuous for fixed arrangements.", [
        m("I ___ the dentist at four o'clock tomorrow.", ["am seeing", "see", "will to see", "seeing"], "An appointment: Present Continuous."),
        m("Our team ___ against Al Seeb on Saturday.", ["is playing", "plays to", "will playing", "play"], "A fixed fixture with a day: is playing."),
        m("___ you doing anything this evening?", ["Are", "Do", "Will", "Is"], "Present Continuous question: Are you doing...?"),
        m("We ___ to Dubai next Friday. The hotel is booked.", ["are driving", "drive", "will to drive", "drove"], "A booked arrangement: are driving."),
        f("My parents ___ (have) a party for my sister on Thursday. Type the Present Continuous.", "are having|'re having", "An arrangement: are having."),
        f("I ___ (not / work) tomorrow. It's my day off. Type the Present Continuous negative.", "am not working|'m not working", "Negative arrangement: am not working."),
        m("Which sentence shows a fixed arrangement?", ["I'm meeting Ahmed at the café at 6.", "I think I'll meet Ahmed one day.", "I meet Ahmed often.", "I met Ahmed at the café."], "A time, a place and another person: Present Continuous."),
        tf("'I'm going to the cinema tonight' can describe the future.", true, "The time expression tonight shows the future."),
        b("Put the words in order.", "What time is your flight leaving tomorrow?", "Question word + is + subject + verb-ing + time."),
        m("A: Can you come to football practice tomorrow? B: Sorry, I can't. I ___ my grandmother.", ["am visiting", "visit", "will visit to", "visited"], "An existing arrangement: am visiting.")
      ]),
      T("Choosing the Future Form", "Read the situation and choose the most natural future form.", [
        m("A: The printer isn't working. B: Don't worry, I ___ fix it.", ["'ll", "'m fixing", "fix", "'m going to fixing"], "A decision now: will."),
        m("The football final ___ at 8 p.m. on Thursday. It's on the schedule.", ["is starting", "will to start", "starting", "is going start"], "A scheduled event: is starting."),
        m("I ___ you a postcard from Zanzibar. I promise!", ["will send", "am sending", "send", "am going sending"], "A promise: will."),
        m("Look at that boy on the bike! He ___ hit the tree!", ["is going to", "will", "is hitting", "hits"], "Evidence now: going to."),
        m("I ___ start going to the gym. I've decided to get fit.", ["am going to", "will", "am starting to", "start"], "An intention decided before: going to."),
        mt("Match each sentence with its use.", [["It'll be cold tonight, I think.", "a prediction"], ["I'll carry that for you.", "an offer"], ["I'm going to save money for a laptop.", "a plan"], ["We're having dinner with Majid at 8.", "an arrangement"]], "Each future form has a typical use."),
        f("A: What are you going to do with that paint? B: I ___ (paint) my bedroom. Type going to + verb with am.", "am going to paint|'m going to paint", "An intention: am going to paint."),
        tf("'I'll to phone you later' is correct.", false, "No to after will: I'll phone you later."),
        c("They will goes on holiday next month.", "They will go on holiday next month.|They are going on holiday next month.|They're going on holiday next month.", "After will, use the base verb."),
        m("Which sentence is a sudden decision?", ["Oh, it's raining. I'll take an umbrella.", "I'm going to take an umbrella tomorrow.", "I'm taking an umbrella to school every day.", "I took an umbrella yesterday."], "A decision made at the moment of speaking: will.")
      ]),
      T("Future Plans: Mixed Challenge", "Choose, type or correct the future form.", [
        f("I think technology ___ (change) schools a lot in the next ten years. Type will + verb.", "will change", "An opinion about the future: will change."),
        f("We ___ (visit) the Royal Opera House next Wednesday. The tickets are booked. Type the Present Continuous.", "are visiting|'re visiting", "A booked arrangement: are visiting."),
        f("A: I've left my pen at home. B: I ___ (lend) you one. Type will + verb.", "will lend|'ll lend", "An offer made now: will lend."),
        c("She is going study abroad after Grade 12.", "She is going to study abroad after Grade 12.|She's going to study abroad after Grade 12.", "Going to + base verb: going to study."),
        c("Look at the traffic! We will be late!", "Look at the traffic! We're going to be late!|Look at the traffic! We are going to be late!", "Evidence now: going to."),
        b("Put the words in order.", "Are you going to enter the competition?", "Are + you + going to + base verb?"),
        b("Put the words in order.", "I won't tell anyone your secret.", "A promise in the negative: won't + base verb."),
        cs("Correct the capital letters and punctuation: will you help me with my project tomorrow", "Will you help me with my project tomorrow?", "A question needs a capital letter and a question mark."),
        m("Which sentence is correct?", ["The train leaves at 6:15 tomorrow, so we're getting up early.", "The train will leaves at 6:15 tomorrow.", "The train is leave at 6:15 tomorrow.", "The train going to leave at 6:15 tomorrow."], "Timetables can use the Present Simple; the plan to get up early is an arrangement."),
        m("A: 'Why are you wearing your trainers?' B: 'I ___ for a run.'", ["'m going to go", "'ll go", "go", "went"], "The trainers show the intention was already decided: going to.")
      ])
    ]
  };
})(window.EPZ_MEDIUM);
