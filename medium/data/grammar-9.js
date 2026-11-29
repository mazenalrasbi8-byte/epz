/* Medium Level / Grammar / Part 9: Gerunds and Infinitives */
(function (E) {
  var h = E.h, m = h.m, tf = h.tf, f = h.f, c = h.c, cs = h.cs, b = h.b, mt = h.mt, T = h.T;
  E.parts["grammar-9"] = {
    learn: [
      { k: "intro", kick: "What are they?", e: "🧩", h: "Gerunds and infinitives", p: ["A **gerund** is a verb + **-ing** used like a noun: **reading, swimming, travelling**.", "An **infinitive** is **to + base verb**: **to read, to swim, to travel**. Some verbs are followed by a gerund, some by an infinitive, and some by both."], ex: [["I enjoy **reading**.", "enjoy + gerund"], ["She decided **to leave**.", "decide + infinitive"], ["He wants **to learn** English.", "want + infinitive"]] },
      { k: "table", kick: "Gerunds", h: "Where do we use verb + -ing?", head: ["Use", "Example"], rows: [["as the **subject** of a sentence", "**Swimming** is good exercise."], ["after **prepositions** (in, at, of, about, before, after, without...)", "She's good **at drawing**. Thank you **for helping** me."], ["after certain **verbs**", "I **enjoy cooking**. He **finished doing** his homework."], ["after **go** for activities", "We **go fishing** every Friday."]] },
      { k: "table", kick: "Infinitives", h: "Where do we use to + base verb?", head: ["Use", "Example"], rows: [["to show a **purpose** (why)", "I went to the shop **to buy** bread."], ["after certain **verbs**", "We **decided to stay** at home."], ["after many **adjectives**", "It's **easy to learn**. I'm **happy to help**."], ["after **too / enough**", "It's **too hot to play** outside. He's **old enough to drive**."]] },
      { k: "table", kick: "Verb patterns", h: "Verbs followed by a gerund", head: ["Verb", "Example"], rows: [["enjoy", "I **enjoy playing** chess."], ["finish", "Have you **finished writing**?"], ["avoid", "**Avoid eating** too much sugar."], ["mind", "Do you **mind waiting** a minute?"], ["suggest", "He **suggested going** to the park."], ["practise", "You should **practise speaking** every day."], ["keep", "She **kept talking** during the film."], ["can't stand / don't mind", "I **can't stand waiting** in queues."]] },
      { k: "table", kick: "Verb patterns", h: "Verbs followed by an infinitive", head: ["Verb", "Example"], rows: [["want / would like", "I **want to become** a pilot."], ["decide", "They **decided to move** to Sohar."], ["hope", "We **hope to win** the cup."], ["plan", "I'm **planning to visit** my aunt."], ["learn", "My sister is **learning to drive**."], ["promise", "He **promised to help** me."], ["need", "You **need to rest**."], ["agree / refuse", "She **refused to answer**."]] },
      { k: "table", kick: "Both forms", h: "Verbs that can take both", head: ["Verb", "Meaning"], rows: [["like / love / hate / start / begin", "little or no difference: I **like swimming** = I **like to swim**. It **started raining** = It **started to rain**."], ["**stop** + -ing", "stop an activity: He **stopped smoking**. (He doesn't smoke now.)"], ["**stop** + to", "stop one thing in order to do another: He **stopped to buy** water. (He stopped walking so that he could buy water.)"], ["**remember** + -ing", "remember something you did before: I **remember meeting** him in 2020."], ["**remember** + to", "remember a duty: **Remember to lock** the door."], ["**forget** + to", "not do a duty: I **forgot to bring** my book."], ["**try** + to / -ing", "**try to** = make an effort; **try** + -ing = test a method: **Try drinking** water if you have hiccups."]] },
      { k: "examples", kick: "Common patterns", h: "Useful phrases to learn", items: [["I'm looking forward **to seeing** you.", "look forward to + -ing (to is a preposition here)"], ["It's no use **crying** about it.", "it's no use + -ing"], ["I'm used **to getting** up early.", "be used to + -ing = it is normal for me"], ["Would you like **to join** us?", "would like + to"], ["He's **too tired to study**. / She's **clever enough to win**.", "too / enough + to"]] },
      { k: "passage", kick: "In context", h: "My summer plans", text: "This summer I **want to learn** something new. I **enjoy building** things, so I **decided to join** a robotics course. My brother **suggested taking** a coding class too, but I don't **want to be** busy every day. I also **hope to visit** Jebel Akhdar, because **walking** in the mountains is my favourite hobby.\nI must **remember to buy** a new water bottle before the trip!", p: "Want, decide, hope, remember + to. Enjoy, suggest + -ing. Walking is the subject of the sentence." },
      { k: "mistakes", h: "Watch out for these", items: [["I enjoy to read.", "I enjoy **reading**.", "Enjoy is followed by a gerund."], ["She decided going home.", "She decided **to go** home.", "Decide is followed by an infinitive."], ["I'm interested in learn Spanish.", "I'm interested in **learning** Spanish.", "After a preposition, use -ing."], ["I went to the library for study.", "I went to the library **to study**.", "Use to + verb for purpose."], ["He stopped to smoke ten years ago.", "He stopped **smoking** ten years ago.", "Stop + -ing = he doesn't do it any more."]] },
      { k: "tip", h: "Quick tips", items: ["After a **preposition**, always use **-ing**: interested in, good at, before, after, without.", "To say **why** you do something, use **to + verb**.", "Learn the lists in pairs: **enjoy / finish / avoid / suggest + -ing**; **want / decide / hope / promise + to**.", "Be careful with **stop, remember, forget, try**: the meaning changes."] },
      { k: "practice", h: "Short practice", p: "Choose or type the answer, then check.", qs: [m("I enjoy ___ football with my friends.", ["playing", "to play", "play"], "Enjoy + -ing."), m("We decided ___ the museum.", ["to visit", "visiting", "visit"], "Decide + to."), f("She is good at ___ (draw). Type the correct form.", "drawing", "After a preposition: -ing."), m("I went to the bank ___ some money.", ["to get", "for getting", "getting"], "Purpose: to + verb."), c("I want going home.", "I want to go home.", "Want + to.")] }
    ],
    tests: [
      T("Gerund or Infinitive?", "Choose the correct form after each verb.", [
        m("I enjoy ___ to music in the evening.", ["listening", "to listen", "listen", "listened"], "Enjoy + -ing."),
        m("They decided ___ a new car.", ["to buy", "buying", "buy", "bought"], "Decide + to."),
        m("He wants ___ an engineer.", ["to become", "becoming", "become", "became"], "Want + to."),
        m("Have you finished ___ your essay?", ["writing", "to write", "write", "wrote"], "Finish + -ing."),
        m("We hope ___ the final this year.", ["to reach", "reaching", "reach", "reached"], "Hope + to."),
        m("Please avoid ___ your phone while driving.", ["using", "to use", "use", "used"], "Avoid + -ing."),
        f("My cousin promised ___ (help) me with maths. Type the correct form.", "to help", "Promise + to."),
        f("Do you mind ___ (open) the window? Type the correct form.", "opening", "Mind + -ing."),
        tf("'I want going to the beach' is correct.", false, "I want to go to the beach."),
        m("She suggested ___ to the new park.", ["going", "to go", "go", "went"], "Suggest + -ing.")
      ]),
      T("Gerunds as Subjects and After Prepositions", "Use -ing as a subject and after prepositions.", [
        m("___ is my favourite sport.", ["Swimming", "Swim", "To swimming", "Swims"], "A gerund as the subject."),
        m("I'm interested in ___ how computers work.", ["learning", "to learn", "learn", "learned"], "After in: -ing."),
        m("Thank you for ___ me.", ["helping", "to help", "help", "helped"], "After for: -ing."),
        m("He left without ___ goodbye.", ["saying", "to say", "say", "said"], "After without: -ing."),
        m("Before ___ the exam, read all the questions.", ["starting", "to start", "start", "started"], "After before: -ing."),
        f("Ali is very good at ___ (fix) bikes. Type the correct form.", "fixing", "After at: -ing."),
        f("___ (eat) too much sugar is bad for your teeth. Type the gerund with a capital letter.", "Eating", "A gerund as the subject."),
        tf("After a preposition, we normally use the infinitive (to + verb).", false, "After a preposition we use -ing."),
        c("I'm tired of wait for the bus.", "I'm tired of waiting for the bus.", "After of: waiting."),
        m("We go ___ in the wadi every winter.", ["camping", "to camp", "camp", "camped"], "Go + -ing for activities.")
      ]),
      T("Infinitives of Purpose and After Adjectives", "Use to + verb for purpose, after adjectives, and with too / enough.", [
        m("I went to the shop ___ some bread.", ["to buy", "for buy", "buying", "for to buy"], "Purpose: to + verb."),
        m("It's easy ___ this game.", ["to learn", "learning", "learn", "for learn"], "Adjective + to."),
        m("This box is too heavy ___.", ["to carry", "carrying", "for carrying it", "carry"], "Too + adjective + to."),
        m("He isn't old enough ___ a car.", ["to drive", "driving", "drive", "for driving"], "Enough + to."),
        m("I'm happy ___ you with your project.", ["to help", "helping", "help", "for help"], "Adjective + to."),
        f("We saved money ___ (buy) a new laptop. Type the infinitive.", "to buy", "Purpose: to buy."),
        f("It's important ___ (drink) water in hot weather. Type the infinitive.", "to drink", "Adjective + to."),
        tf("'I came here for learning English' is the best way to show purpose.", false, "I came here to learn English."),
        b("Put the words in order.", "The water is too cold to swim in.", "Too + adjective + to + verb."),
        c("She called me for ask about the homework.", "She called me to ask about the homework.", "Purpose: to + verb.")
      ]),
      T("Changes in Meaning", "Choose the form that gives the correct meaning with stop, remember, forget and try.", [
        m("My grandfather stopped ___ years ago. He doesn't smoke now.", ["smoking", "to smoke", "smoke", "smoked"], "Stop + -ing = stop the activity."),
        m("On the way home, we stopped ___ some juice.", ["to buy", "buying", "buy", "bought"], "Stop + to = stop in order to do something."),
        m("Remember ___ the lights when you leave.", ["to turn off", "turning off", "turn off", "turned off"], "Remember + to = a duty."),
        m("I remember ___ to the zoo when I was five.", ["going", "to go", "go", "went"], "Remember + -ing = a memory of the past."),
        m("Oh no! I forgot ___ my homework.", ["to bring", "bringing", "bring", "brought"], "Forget + to = not do a duty."),
        m("If you can't sleep, try ___ a book.", ["reading", "to reading", "read", "reads"], "Try + -ing = test a method."),
        mt("Match each sentence with its meaning.", [["He stopped running.", "He was running, then he stopped."], ["He stopped to run.", "He stopped something else so he could run."], ["I remember locking the door.", "I locked it and I have the memory."], ["Remember to lock the door.", "Don't forget to do it."]], "The meaning changes with -ing and to."),
        tf("'I like swimming' and 'I like to swim' have almost the same meaning.", true, "Like can take both forms with little difference."),
        f("It started ___ (rain) after lunch. Type the -ing form.", "raining", "Start can take both forms: started raining / started to rain."),
        m("Please stop ___ noise! I'm trying to study.", ["making", "to make", "make", "made"], "Stop + -ing = stop the activity.")
      ]),
      T("Verb Patterns: Mixed Challenge", "Choose, type or correct the gerund or infinitive.", [
        f("My brother is learning ___ (drive). Type the correct form.", "to drive", "Learn + to."),
        f("I can't stand ___ (wait) in long queues. Type the correct form.", "waiting", "Can't stand + -ing."),
        f("They agreed ___ (meet) at six o'clock. Type the correct form.", "to meet", "Agree + to."),
        c("I'm looking forward to see you.", "I'm looking forward to seeing you.", "Look forward to + -ing (to is a preposition here)."),
        c("She refused answering my question.", "She refused to answer my question.", "Refuse + to."),
        b("Put the words in order.", "We are planning to visit Salalah in August.", "Plan + to + verb."),
        b("Put the words in order.", "Reading every day improves your vocabulary.", "A gerund as the subject."),
        cs("Correct the capital letter and punctuation: do you enjoy playing chess", "Do you enjoy playing chess?", "A question needs a capital letter and a question mark."),
        m("Which sentence is correct?", ["He kept asking the same question.", "He kept to ask the same question.", "He kept ask the same question.", "He kept asked the same question."], "Keep + -ing."),
        m("Which sentence is correct?", ["I'd like to order a pizza, please.", "I'd like ordering a pizza, please.", "I'd like order a pizza, please.", "I'd like ordered a pizza, please."], "Would like + to.")
      ])
    ]
  };
})(window.EPZ_MEDIUM);
