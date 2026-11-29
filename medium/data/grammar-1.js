/* Medium Level / Grammar / Part 1: Past Continuous */
(function (E) {
  var h = E.h, m = h.m, tf = h.tf, f = h.f, c = h.c, cs = h.cs, ms = h.ms, b = h.b, mt = h.mt, T = h.T;
  E.parts["grammar-1"] = {
    learn: [
      { k: "intro", kick: "What is it?", e: "⏳", h: "The Past Continuous", p: ["The **Past Continuous** describes an action that was **in progress** at a moment in the past. The action had started before that moment and had not finished yet.", "We use it to set the scene in a story, to say what was happening at a particular time, and to show an action that was **interrupted** by another, shorter action."], ex: [["At 8 p.m. yesterday, I **was studying** for my science test.", "The studying started before 8 p.m. and continued after it."], ["She **was cooking** when the phone **rang**.", "The cooking was in progress; the phone call interrupted it."]] },
      { k: "table", kick: "Sentence structure", h: "was / were + verb-ing", head: ["Subject", "Positive", "Negative"], rows: [["I / he / she / it", "**was** working", "**was not (wasn't)** working"], ["you / we / they", "**were** working", "**were not (weren't)** working"]], note: "Use **was** with I, he, she, it and singular nouns. Use **were** with you, we, they and plural nouns." },
      { k: "table", kick: "Questions", h: "Was / Were + subject + verb-ing?", head: ["Question", "Short answer"], rows: [["**Was** he **sleeping** at midnight?", "Yes, he **was**. / No, he **wasn't**."], ["**Were** they **playing** football at 5?", "Yes, they **were**. / No, they **weren't**."], ["What **were** you **doing** at 9 p.m.?", "I **was reading** a novel."], ["Why **was** Hamad **running**?", "Because he **was** late for the bus."]], note: "In wh- questions, put the question word first: **What / Where / Why / Who** + was/were + subject + verb-ing." },
      { k: "examples", kick: "When do we use it?", h: "Four main uses", items: [["1. An action in progress at a specific past time: At 7 o'clock this morning, my father **was driving** to work.", "a clear time in the past"], ["2. An action interrupted by a shorter one: I **was walking** home **when** it **started** to rain.", "long action (Past Continuous) + short action (Past Simple)"], ["3. Two long actions at the same time: **While** Salim **was washing** the car, his brother **was cutting** the grass.", "both actions in progress together"], ["4. Background in a story: The sun **was shining** and the birds **were singing**. Suddenly, ...", "it sets the scene before the main event"]] },
      { k: "timeline", kick: "Picture it", h: "An interrupted action", p: "Imagine a long line for the action in progress and a short point for the action that interrupts it.", items: [["6:00 p.m.", "Ali **was doing** his homework (the long action starts)."], ["6:20 p.m.", "The lights **went** out (the short action happens in the middle)."], ["6:20 p.m. onwards", "Ali **stopped** working because he could not see."]], note: "Sentence: Ali **was doing** his homework **when** the lights **went** out." },
      { k: "table", kick: "Signal words", h: "When and while", head: ["Word", "Usually followed by", "Example"], rows: [["**while**", "the long action (Past Continuous)", "**While** I **was waiting** for the bus, I met my teacher."], ["**when**", "the short action (Past Simple)", "We **were having** dinner **when** the guests **arrived**."], ["**at + time**", "Past Continuous", "**At ten o'clock** I **was sleeping**."], ["**all day / all evening**", "Past Continuous", "It **was raining all day**."]], note: "When the time clause comes first, put a comma after it: **When the bell rang, we were talking.**" },
      { k: "table", kick: "Compare", h: "Past Continuous or Past Simple?", head: ["Past Continuous", "Past Simple"], rows: [["an action **in progress** (not finished)", "a **completed** action"], ["I **was reading** a book last night.", "I **read** a book last night. (I finished it.)"], ["the background, the long action", "the main events, the short actions"], ["He **was crossing** the road when he **saw** an accident.", "He **crossed** the road and **saw** an accident. (one after the other)"]], note: "Stative verbs such as **know, believe, want, like, own** are not normally used in the continuous: I **knew** the answer (not ~~I was knowing~~)." },
      { k: "table", kick: "Spelling", h: "Adding -ing", head: ["Rule", "Examples"], rows: [["most verbs: + ing", "play → **playing**, study → **studying**"], ["ending in -e: drop the e", "make → **making**, write → **writing**"], ["short verb, consonant-vowel-consonant: double the last letter", "run → **running**, stop → **stopping**, swim → **swimming**"], ["ending in -ie: change to y", "lie → **lying**, die → **dying**"]] },
      { k: "passage", kick: "In context", h: "A story opening", text: "It was a hot afternoon in Nizwa. The market **was getting** busy, and the traders **were calling** to their customers. My grandfather **was showing** me the old fort while my cousins **were buying** dates.\nSuddenly, a small boy **ran** past us. He **was crying** because he **had lost** his mother. We **helped** him, and a few minutes later we **found** her near the gate.", p: "The Past Continuous sets the scene (was getting, were calling, was showing). The Past Simple tells the main events (ran, helped, found)." },
      { k: "mistakes", h: "Watch out for these", items: [["They was playing football.", "They **were** playing football.", "Use **were** with they, we and you."], ["I was study when you called.", "I was **studying** when you called.", "Do not forget **-ing** after was/were."], ["While I watched TV, the phone was ringing.", "While I **was watching** TV, the phone **rang**.", "The long action takes the Past Continuous; the short interruption takes the Past Simple."], ["I was knowing the answer.", "I **knew** the answer.", "**Know** is a stative verb, so use the Past Simple."], ["Were you play tennis at 4?", "Were you **playing** tennis at 4?", "Questions also need verb**-ing**."]] },
      { k: "tip", h: "Quick tips", items: ["Ask yourself: was the action **in progress** at that moment? If yes, use was/were + -ing.", "**While** + long action, **when** + short action is a safe pattern.", "In a story, describe the background with the Past Continuous, then tell what happened with the Past Simple.", "Check the subject: singular → **was**, plural or you → **were**."] },
      { k: "practice", h: "Short practice", p: "Choose or type the answer, then check.", qs: [m("At 9 p.m. last night, we ___ a film.", ["were watching", "watched", "was watching"], "An action in progress at a specific time takes were + -ing with we."), f("She was ___ (write) an email when the power cut happened. Type the verb.", "writing", "Write drops the e: writing."), m("I was walking to school when I ___ an old friend.", ["met", "was meeting", "meet"], "The short action that interrupts takes the Past Simple."), tf("'While they were playing, it started to rain.' is correct.", true, "While + long action (Past Continuous), short action (Past Simple)."), c("He were sleeping when we arrived.", "He was sleeping when we arrived.", "He takes was.")] }
    ],
    tests: [
      T("At the Same Moment", "Choose the correct form of the Past Continuous.", [
        m("At six o'clock yesterday, my brother ___ his homework.", ["was doing", "were doing", "did", "is doing"], "My brother = he, so was + doing."),
        m("We ___ breakfast when the school bus arrived.", ["were having", "was having", "had", "are having"], "We takes were."),
        m("What ___ you ___ at 10 p.m. last night?", ["were / doing", "was / doing", "did / doing", "were / do"], "Were + you + verb-ing."),
        m("The students ___ quietly when the head teacher came in.", ["were working", "was working", "worked", "working"], "Plural subject: were working."),
        m("It ___ all morning, so the match was cancelled.", ["was raining", "were raining", "rained", "is raining"], "All morning shows an action in progress for a long time."),
        f("I ___ (listen) to music, so I didn't hear the doorbell. Type the verb with was or were.", "was listening", "I takes was: was listening."),
        m("___ Khalid sleeping when you phoned him?", ["Was", "Were", "Did", "Is"], "Khalid = he, so Was."),
        m("They ___ football at 4 p.m.; they were at the library.", ["weren't playing", "wasn't playing", "didn't playing", "not were playing"], "Negative with they: weren't + -ing."),
        tf("'She was cooking dinner at 7 p.m.' describes an action in progress at a past time.", true, "At 7 p.m. the cooking had started and was not finished."),
        m("My parents ___ the news when I got home.", ["were watching", "was watching", "watched", "are watching"], "My parents = they, so were watching.")
      ]),
      T("Interrupted Actions", "Decide which action was in progress and which one interrupted it.", [
        m("I was crossing the street when I ___ my wallet on the ground.", ["saw", "was seeing", "see", "seen"], "The short action that interrupts takes the Past Simple."),
        m("While Yousuf ___ the car, it started to rain.", ["was washing", "washed", "were washing", "washes"], "While + long action in progress."),
        m("The phone rang while we ___ dinner.", ["were having", "had", "was having", "have"], "The long action after while: were having."),
        m("He ___ off his bike while he was riding to school.", ["fell", "was falling", "falls", "has fallen"], "Falling off is a short, sudden action."),
        f("We were playing in the garden when it ___ (start) to rain. Type the verb.", "started", "The interruption takes the Past Simple: started."),
        f("While my mother was shopping, she ___ (meet) her old teacher. Type the verb.", "met", "Meet is irregular: met."),
        m("Choose the correct sentence.", ["When the teacher came in, the boys were talking.", "When the teacher was coming in, the boys talked.", "When the teacher came in, the boys was talking.", "When the teacher come in, the boys were talking."], "The long action (were talking) is interrupted by came in."),
        tf("'I was reading when the lights went out' means the lights went out first and then I started reading.", false, "The reading was already in progress when the lights went out."),
        m("Saeed cut his finger while he ___ vegetables.", ["was chopping", "chopped", "were chopping", "chops"], "The long action in progress: was chopping (double the p)."),
        mt("Match each beginning with the best ending.", [["While I was waiting for the bus,", "I met my neighbour."], ["The children were sleeping", "when the storm began."], ["When the alarm rang,", "we were still studying."], ["He was driving home", "when his tyre burst."]], "Each pair joins a long action with a short interrupting action.")
      ]),
      T("While and When", "Use while, when, and the correct tense in each sentence.", [
        m("___ I was doing my homework, my sister was watching TV.", ["While", "When", "During", "Then"], "While joins two long actions happening at the same time."),
        m("We were eating lunch ___ the fire alarm rang.", ["when", "while", "during", "as soon"], "When introduces the short interrupting action."),
        m("While the teacher was explaining, Hilal ___ notes.", ["was taking", "took", "takes", "were taking"], "Two long actions at the same time: both Past Continuous."),
        m("___ the match, it started to rain.", ["During", "While", "When", "Meanwhile"], "During is followed by a noun (the match), not a clause."),
        f("While Ahmed ___ (read), his little brother was drawing. Type the verb with was or were.", "was reading", "Two parallel long actions: was reading."),
        m("Choose the correctly punctuated sentence.", ["When the bell rang, we were talking.", "When the bell rang we, were talking.", "When, the bell rang we were talking.", "When the bell, rang we were talking."], "Put a comma after the time clause when it comes first."),
        tf("'While' is usually followed by the long action in the Past Continuous.", true, "While + Past Continuous is the common pattern."),
        m("I hurt my knee ___ I was playing basketball.", ["while", "during", "then", "after"], "While + clause (I was playing)."),
        c("While I watched TV, my phone was ringing.", "While I was watching TV, my phone rang.", "The long action is was watching; the short one is rang."),
        m("They were singing ___ we were clapping.", ["while", "during", "when then", "so"], "While joins two actions in progress at the same time.")
      ]),
      T("Past Continuous or Past Simple?", "Choose the tense that fits the meaning.", [
        m("Last night I ___ a whole book. I finished it at midnight.", ["read", "was reading", "were reading", "am reading"], "The book was finished, so use the Past Simple."),
        m("At midnight I ___ a book, so I was still awake.", ["was reading", "read", "reads", "had read"], "At midnight the reading was in progress."),
        m("Mazin ___ the answer, so he put up his hand.", ["knew", "was knowing", "were knowing", "knows"], "Know is a stative verb: use the Past Simple."),
        m("The sun ___ and people were walking along the beach in Muscat.", ["was shining", "were shining", "is shining", "shining"], "Background description: was shining."),
        m("She opened the door, ___ the room and switched on the light.", ["entered", "was entering", "were entering", "enters"], "A series of completed actions takes the Past Simple."),
        f("When I arrived, my friends ___ (wait) for me outside the cinema. Type the verb with was or were.", "were waiting", "The waiting was in progress when I arrived."),
        f("Yesterday we ___ (visit) Bahla Fort and took many photos. Type the verb.", "visited", "A completed action in a list: Past Simple."),
        m("Which sentence shows two actions one after the other?", ["He stood up and left the room.", "He was standing up when he left the room.", "He was leaving the room while he stood up.", "He was standing and was leaving."], "Past Simple + Past Simple shows actions in sequence."),
        tf("'I was wanting a new phone' is the best way to say this.", false, "Want is stative: 'I wanted a new phone.'"),
        c("We was walking home when we saw the accident.", "We were walking home when we saw the accident.", "We takes were.")
      ]),
      T("Story Time: Mixed Challenge", "Read each sentence carefully. Choose, type or correct the answer.", [
        f("It was a cold evening. The wind ___ (blow) and the streets were empty. Type the verb with was or were.", "was blowing", "Background in a story: was blowing."),
        f("While I ___ (walk) home, I heard a strange noise. Type the verb with was or were.", "was walking", "The long action after while: was walking."),
        f("I turned around and ___ (see) a small cat. Type the verb.", "saw", "A short completed action: saw."),
        c("The cat were shaking because it was cold.", "The cat was shaking because it was cold.", "The cat = it, so was."),
        c("I picked it up while it cry.", "I picked it up while it was crying.", "The crying was in progress: was crying."),
        b("Put the words in order to make a question.", "What were you doing at eight o'clock?", "Question word + were + subject + verb-ing + time."),
        b("Put the words in order.", "She was studying when the lights went out.", "Long action (was studying) + when + short action (went out)."),
        cs("Correct the punctuation and capital letter: when the guests arrived we were still cooking.", "When the guests arrived, we were still cooking.", "Capital W, and a comma after the time clause that comes first."),
        m("Which sentence is correct?", ["They weren't listening when the teacher gave the instructions.", "They wasn't listening when the teacher gave the instructions.", "They weren't listen when the teacher gave the instructions.", "They didn't listening when the teacher gave the instructions."], "Negative with they: weren't + verb-ing."),
        m("Choose the best ending: 'Mum was preparing iftar when ...'", ["the doorbell rang.", "the doorbell was ringing all day.", "the doorbell rings.", "the doorbell has rung."], "A short action interrupts the long one: rang.")
      ])
    ]
  };
})(window.EPZ_MEDIUM);
