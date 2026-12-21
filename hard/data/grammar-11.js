/* Hard Level / Grammar / Part 11: Future Continuous */
(function (E) {
  var h = E.h, m = h.m, tf = h.tf, f = h.f, c = h.c, cs = h.cs, b = h.b, mt = h.mt, T = h.T;
  E.parts["grammar-11"] = {
    learn: [
      { k: "intro", kick: "What is it?", e: "🛫", h: "The Future Continuous", p: ["We use the **Future Continuous** for an action that will be **in progress** at a particular moment in the future. It started before that moment and continues after it.", "It also sounds **natural and polite** when we talk about plans that will happen as part of the normal course of events."], ex: [["This time tomorrow, I **will be flying** to London.", "At that moment, the flight will be in progress."], ["Don't call at 8. We **will be having** dinner.", "Dinner will be in progress at 8."]] },
      { k: "table", kick: "Structure", h: "will be + verb-ing", head: ["Form", "Example"], rows: [["positive", "She **will be working** at 10 a.m."], ["short form", "I**'ll be waiting** for you outside."], ["negative", "They **won't be using** the car tonight."], ["question", "**Will** you **be studying** at 9?"], ["short answers", "Yes, I **will**. / No, I **won't**."]], note: "**will be** never changes: I / he / they will be + verb-ing. Never ~~will being~~ or ~~will be work~~." },
      { k: "timeline", kick: "Use 1", h: "In progress at a future moment", items: [["8:00 tomorrow", "The exam starts."], ["10:00 tomorrow", "We **will be writing** the exam. (in progress)"], ["11:00 tomorrow", "The exam finishes."]], note: "Typical time phrases: **this time tomorrow / next week**, **at 10 o'clock tomorrow**, **in two hours' time**, **all day tomorrow**." },
      { k: "examples", kick: "Use 2", h: "A longer action interrupted by a shorter one", items: [["When you **arrive**, I **will be cooking** dinner.", "the longer action: will be cooking; the short one: arrive"], ["I**'ll be waiting** at the gate when your bus **comes**.", "the bus comes in the middle of my waiting"]], p: "The shorter action uses the **present simple** after **when**." },
      { k: "table", kick: "Grammar rule", h: "Time clauses: present simple, not will", head: ["Wrong", "Right"], rows: [["When you will arrive, I'll be cooking.", "When you **arrive**, I'll be cooking."], ["While she will be studying, I'll be shopping.", "While she **is studying**, I'll be shopping."], ["Before you will leave, call me.", "Before you **leave**, call me."]], note: "After **when, while, before, after, until, as soon as**, use a **present** tense for the future." },
      { k: "examples", kick: "Use 3", h: "Things that will happen anyway (routine or already arranged)", items: [["I**'ll be passing** the bakery on my way home. Do you need anything?", "I go that way every day."], ["The team **will be playing** in Muscat next Friday.", "it's part of the schedule"], ["Our flight **will be landing** in ten minutes.", "an announcement of a normal event"]] },
      { k: "examples", kick: "Use 4", h: "Polite questions about someone's plans", items: [["**Will** you **be using** the laptop this evening?", "I want to borrow it, but I'm asking politely."], ["**Will** you **be coming** to the meeting tomorrow?", "a polite way to ask about plans"]], p: "Compare: **Will you come** to the meeting? can sound like a request or invitation. **Will you be coming...?** just asks about the plan." },
      { k: "table", kick: "Compare", h: "will + verb or will be + verb-ing?", head: ["will + verb", "will be + verb-ing"], rows: [["a complete action / decision: At 7 I **will leave**.", "an action in progress: At 7 I **will be leaving**. (I'll be in the middle of it)"], ["a request: **Will** you **help** me?", "a polite question about plans: **Will** you **be going** to the shop?"], ["a promise: I **will call** you.", "a normal event: I**'ll be seeing** him at work anyway."]] },
      { k: "table", kick: "Watch out", h: "State verbs stay simple", head: ["Wrong", "Right"], rows: [["This time next year, I'll be knowing the answer.", "This time next year, I **will know** the answer."], ["She'll be having a new car by then.", "She **will have** a new car by then."]], note: "know, believe, want, own, have (= possess), like do not normally use continuous forms." },
      { k: "passage", kick: "In context", h: "The big day", text: "Tomorrow is the regional robotics final. At 9 o'clock, our team **will be setting up** the robot in the main hall, and at 11 the judges **will be watching** every move. My parents can't come because my father **will be working**, but my aunt **will be sitting** in the front row.\nI've asked my teacher, 'Excuse me, sir, **will** you **be driving** us to the hall?' He smiled: 'Yes. I**'ll be waiting** outside the school at 7:30. When you **arrive**, I**'ll be loading** the boxes into the van.'", p: "Actions in progress at future times, a polite question about plans, and a time clause with the present simple (When you arrive)." },
      { k: "mistakes", h: "Watch out for these", items: [["At 8 tomorrow I will be watch the match.", "At 8 tomorrow I will be **watching** the match.", "will be + verb-ing."], ["This time next week she will being on holiday.", "This time next week she **will be** on holiday. / she **will be relaxing** on holiday.", "will + be, not will being."], ["When you will get home, I'll be sleeping.", "When you **get** home, I'll be sleeping.", "Present simple after when."], ["I'll be knowing my results next week.", "I'll **know** my results next week.", "know is a state verb."], ["Will you be lend me your pen?", "Will you **lend** me your pen?", "For a request, use will + verb."]] },
      { k: "tip", h: "Quick tips", items: ["Picture a **specific future moment**. Will the action be in the **middle** of happening? Use **will be + -ing**.", "After **when, while, before, until, as soon as**, use the **present simple** for the future.", "Use **Will you be ...ing?** to ask about plans politely without making a request.", "State verbs (know, own, believe) use **will + verb**."] },
      { k: "practice", h: "Short practice", p: "Choose or type the answer, then check.", qs: [m("This time tomorrow, we ___ over the Indian Ocean.", ["will be flying", "will fly", "fly"], "In progress at a future moment."), f("At 9 p.m. I ___ (study) for my exam. Use will.", "will be studying|'ll be studying", "will be + verb-ing."), m("When you ___, I'll be waiting at the door.", ["arrive", "will arrive", "will be arriving"], "Present simple after when."), c("Next week I will be knowing the answer.", "Next week I will know the answer.", "know is a state verb."), m("___ you be using the car tonight? I need it.", ["Will", "Are", "Do"], "A polite question about plans: Will you be ...ing?")] }
    ],
    tests: [
      T("Forming the Future Continuous", "Choose the correct form.", [
        m("At 10 a.m. tomorrow, I ___ my driving test.", ["will be taking", "will taking", "will be take", "am take"], "will be + verb-ing."),
        m("This time next week, they ___ on the beach in Salalah.", ["will be relaxing", "will relaxing", "will be relax", "relaxed"], "will be + verb-ing."),
        m("She ___ late tonight, so don't wait for her.", ["will be working", "will be work", "will works", "be working will"], "will be + verb-ing."),
        m("We ___ the car this weekend, so you can borrow it.", ["won't be using", "won't using", "will not use be", "don't be using"], "won't be + verb-ing."),
        m("___ you be watching the final tonight?", ["Will", "Are", "Do", "Have"], "Will + subject + be + verb-ing."),
        m("Will they be coming to dinner? — No, they ___.", ["won't", "don't", "aren't", "willn't"], "Short answer: No, they won't."),
        tf("In the Future Continuous, 'will be' changes to 'will is' after he and she.", false, "will be never changes."),
        tf("'I'll be waiting for you at the station.' is a Future Continuous sentence.", true, "will be + waiting."),
        f("Complete: In two hours, we will ___ landing in Muscat. Type one word.", "be", "will + be + verb-ing."),
        f("Complete: At midnight she'll be ___ (sleep).", "sleeping", "will be + verb-ing.")
      ]),
      T("Building sentences", "Type the verbs and build the sentences.", [
        f("At 7 o'clock tomorrow, I ___ (drive) to work.", "will be driving|'ll be driving", "In progress at a future moment."),
        f("This time next month, my brother ___ (study) in Canada.", "will be studying|'ll be studying", "will be + verb-ing."),
        f("Don't phone at 8. We ___ (have) dinner.", "will be having|'ll be having", "have (= eat) can be continuous."),
        f("They ___ (not / play) on Friday because of the weather. Type the short form.", "won't be playing|will not be playing", "won't be + verb-ing."),
        f("___ you be using the printer this afternoon? Type one word.", "Will", "Will + subject + be + verb-ing."),
        b("Put the words in order.", "This time tomorrow we will be flying to Cairo.", "Time phrase + subject + will be + verb-ing."),
        b("Put the words in order to make a question.", "Will you be coming to the meeting?", "Will + subject + be + verb-ing?"),
        m("Choose the correct sentence.", ["At noon the students will be writing their essays.", "At noon the students will writing their essays.", "At noon the students will be write their essays."], "will be + verb-ing."),
        m("Choose the correct negative.", ["I won't be working tomorrow.", "I won't working tomorrow.", "I will not be work tomorrow."], "won't be + verb-ing."),
        tf("'He'll be watch TV at nine.' is correct.", false, "will be + verb-ing: He'll be watching TV.")
      ]),
      T("Uses and time clauses", "Choose the best form for the meaning.", [
        m("When you ___ home, I'll be cooking dinner.", ["get", "will get", "will be getting", "got"], "Present simple after when."),
        m("I ___ when your bus arrives, so look for me.", ["will be waiting", "wait", "am waiting", "waited"], "The longer action in progress."),
        m("I ___ the pharmacy on my way home anyway. Do you need anything?", ["will be passing", "will have passed", "passed", "had passed"], "Something that will happen anyway: will be passing."),
        m("Which question asks politely about plans, NOT a request?", ["Will you be using the laptop tonight?", "Will you give me the laptop?", "Give me the laptop, please."], "Will you be ...ing? = asking about plans."),
        m("'Our flight will be landing in ten minutes.' This is:", ["a normal, expected event", "a sudden decision", "a promise"], "Use 3: things that will happen anyway."),
        m("Before you ___, please switch off the lights.", ["leave", "will leave", "will be leaving", "left"], "Present simple after before."),
        mt("Match each sentence with its use.", [["At 8 tomorrow I'll be teaching.", "in progress at a future time"], ["When he calls, I'll be driving.", "interrupted by a shorter action"], ["Will you be going to the shop later?", "polite question about plans"], ["I'll be seeing Omar at work anyway.", "a normal, expected event"]], "The four uses of the Future Continuous."),
        f("While you ___ (sleep), we'll be driving through the desert. Present tense.", "are sleeping|'re sleeping", "Present continuous after while."),
        f("I'll call you as soon as I ___ (land).", "land", "Present simple after as soon as."),
        tf("'This time next year, I will be knowing English very well.' is correct.", false, "know is a state verb: I will know.")
      ]),
      T("Simple or continuous? Find and fix", "Choose the correct future form and correct the mistakes.", [
        m("I promise I ___ you tonight.", ["will call", "will be calling", "am calling", "call"], "A promise: will + verb."),
        m("At 6 p.m. I ___ on the bus, so I can't answer.", ["will be sitting", "will sit", "sit", "sat"], "In progress at that moment."),
        m("By then she ___ a new phone.", ["will have", "will be having", "is having", "has had"], "have (= own) is a state verb."),
        c("At 8 tomorrow I will be watch the match.", "At 8 tomorrow I will be watching the match.", "will be + verb-ing."),
        c("This time next week she will being in Paris.", "This time next week she will be in Paris.|This time next week she will be staying in Paris.", "will be, not will being."),
        c("When you will get home, I'll be sleeping.", "When you get home, I'll be sleeping.", "Present simple after when."),
        c("I'll be knowing my results next week.", "I'll know my results next week.", "know is a state verb."),
        c("Will you be lend me your pen, please?", "Will you lend me your pen, please?", "A request: will + verb."),
        c("They won't playing tennis tomorrow.", "They won't be playing tennis tomorrow.", "won't be + verb-ing."),
        tf("'As soon as the bell rings, the students will be leaving the classroom.' uses the present simple correctly after 'as soon as'.", true, "as soon as + present simple (rings).")
      ]),
      T("The Future Continuous in context", "Read the text and complete or correct it.", [
        f("At 9 o'clock tomorrow, our team ___ (set up) the robot in the hall.", "will be setting up|'ll be setting up", "In progress at a future time."),
        f("At 11, the judges ___ (watch) every move.", "will be watching|'ll be watching", "will be + verb-ing."),
        f("My father can't come because he ___ (work).", "will be working|'ll be working", "In progress at that time."),
        f("'Excuse me, sir, ___ you be driving us to the hall?' Type one word.", "will", "A polite question about plans."),
        f("'When you ___ (arrive), I'll be loading the boxes.' Present simple.", "arrive", "Present simple after when."),
        f("'I ___ (wait) outside the school at 7:30.'", "will be waiting|'ll be waiting", "In progress at a future moment."),
        c("My aunt will be sit in the front row.", "My aunt will be sitting in the front row.", "will be + verb-ing."),
        c("After the final will finish, we'll be celebrating.", "After the final finishes, we'll be celebrating.", "Present simple after after."),
        b("Put the words in order.", "At eleven the judges will be watching us.", "Time + subject + will be + verb-ing."),
        m("Why does the writer ask 'Will you be driving us?' and not 'Will you drive us?'", ["It asks politely about the teacher's plan.", "It is a promise.", "It describes a finished action."], "Will you be ...ing? asks about plans without making a request.")
      ])
    ]
  };
})(window.EPZ_HARD);
