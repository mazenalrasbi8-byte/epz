/* Medium Level / Fix the Mistake / Part 1: Verb Tense Consistency */
(function (E) {
  var h = E.h, m = h.m, tf = h.tf, f = h.f, c = h.c, cs = h.cs, ms = h.ms, b = h.b, mt = h.mt, T = h.T;
  E.parts["correction-1"] = {
    learn: [
      { k: "intro", kick: "Editing skill", e: "⏱️", h: "Keeping your tenses consistent", p: ["**Tense consistency** means using the same tense when you describe events in the same time frame. If you are telling a story in the past, the main events should stay in the past.", "Changing tense without a reason confuses the reader: they don't know when things happened. This is one of the most common mistakes in student writing."], ex: [["~~Yesterday I go to the souq and bought dates.~~", "✗ go (present) and bought (past) are mixed"], ["Yesterday I **went** to the souq and **bought** dates.", "✓ both past"]] },
      { k: "table", kick: "Rules", h: "When to keep and when to change the tense", head: ["Rule", "Example"], rows: [["Keep the **same tense** for the same time frame.", "Every morning I **wake** up, **eat** breakfast and **go** to school."], ["Change the tense only when the **time changes**.", "I **lived** in Sur when I was a child, but now I **live** in Muscat."], ["Facts that are **always true** can stay in the present.", "Our teacher told us that water **boils** at 100 °C."], ["Use the **past perfect** for an earlier past action.", "When I **arrived**, the film **had started**."]] },
      { k: "table", kick: "Time expressions", h: "Words that tell you the tense", head: ["Time words", "Usual tense"], rows: [["yesterday, last week, ago, in 2020", "past simple"], ["every day, usually, always, on Fridays", "present simple"], ["now, at the moment, look!", "present continuous"], ["tomorrow, next year, soon", "will / going to"], ["since, for, already, yet, ever", "present perfect"]] },
      { k: "steps", kick: "How to identify the error", h: "Check the tense in four steps", q: "Last summer we visit Salalah and stayed in a hotel near the beach.", items: [["Find the time expression", "**Last summer** → past."], ["Underline every verb", "**visit**, **stayed**."], ["Check each verb against the time", "stayed ✓ past; **visit ✗ present**."], ["Correct it", "Last summer we **visited** Salalah and stayed in a hotel near the beach."]] },
      { k: "examples", kick: "Incorrect and corrected", h: "Examples in context", items: [["✗ Ali opened the door and sees a cat. → ✓ Ali opened the door and **saw** a cat.", "one past story, so both verbs past"], ["✗ Every Friday we went to the beach and swim. → ✓ Every Friday we **go** to the beach and swim.", "a habit now → present simple"], ["✗ I have visited Nizwa last year. → ✓ I **visited** Nizwa last year.", "last year → past simple"], ["✗ When I got home, my mother cooks dinner. → ✓ When I got home, my mother **was cooking** dinner.", "an action in progress in the past"]] },
      { k: "examples", kick: "Why it happens", h: "Reasons for tense mistakes", items: [["Students think in the present while writing about the past.", "Re-read every verb at the end."], ["Irregular verbs: students forget the past form (go → went).", "Learn the common irregular verbs."], ["Long sentences: the writer forgets the first tense.", "Check verbs joined by **and** and **but**."], ["Mixing the present perfect with finished time words.", "No present perfect with yesterday, ago, last..."]] },
      { k: "mistakes", h: "Common mistakes", items: [["She come home and made tea.", "She **came** home and made tea.", "Both actions are in the past."], ["I have finished my homework two hours ago.", "I **finished** my homework two hours ago.", "Ago → past simple."], ["Tomorrow we visited my uncle.", "Tomorrow we **will visit** my uncle.", "Tomorrow → future."], ["While I was walking, I see an accident.", "While I was walking, I **saw** an accident.", "Keep the story in the past."]] },
      { k: "tip", h: "Practical editing tips", items: ["Decide the **time frame** of your paragraph before you write.", "Underline all the verbs when you check your writing.", "Look for time expressions: they tell you the right tense.", "Only change tense when the **time** really changes."] },
      { k: "table", kick: "Paragraph check", h: "Editing a short paragraph", head: ["Before (mixed)", "After (consistent)"], rows: [["Last Eid, my family **travels** to Ibri.", "Last Eid, my family **travelled** to Ibri."], ["We **visit** my grandparents and **ate** shuwa.", "We **visited** my grandparents and ate shuwa."], ["In the evening, my cousins **play** football.", "In the evening, my cousins **played** football."]] },
      { k: "practice", h: "Correction practice", p: "Correct the mistakes, then check.", qs: [c("Yesterday I go to the library.", "Yesterday I went to the library.", "Yesterday → past: went."), c("He opened the box and finds a watch.", "He opened the box and found a watch.", "Keep the past: found."), m("Which sentence is consistent?", ["Every day she walks to school and meets her friends.", "Every day she walked to school and meets her friends.", "Every day she walks to school and met her friends."], "Habit → present for both."), tf("'I have seen him yesterday' is correct.", false, "Use I saw him yesterday.")] }
    ],
    tests: [
      T("Past Stories", "Find and correct the tense mistakes in these past stories.", [
        c("Last Friday we drive to Wadi Shab and swam in the pools.", "Last Friday we drove to Wadi Shab and swam in the pools.", "Last Friday → past: drove."),
        c("When I arrived at school, I realise I had forgotten my bag.", "When I arrived at school, I realised I had forgotten my bag.|When I arrived at school, I realized I had forgotten my bag.", "Keep the story in the past: realised."),
        c("My grandfather told me a story and laughs at the end.", "My grandfather told me a story and laughed at the end.", "Both verbs in the past."),
        c("Yesterday the match starts at six and finished at eight.", "Yesterday the match started at six and finished at eight.", "Yesterday → started."),
        m("Which verb is in the wrong tense? 'Last week, Hamad visits his cousin, played football and ate dinner with them.'", ["visits", "played", "ate", "week"], "Visits should be visited."),
        m("Choose the consistent sentence.", ["She picked up the phone and called her mother.", "She picks up the phone and called her mother.", "She picked up the phone and calls her mother.", "She pick up the phone and called her mother."], "Both past."),
        f("Last summer, we ___ (stay) in Salalah for two weeks. Type the correct form.", "stayed", "Last summer → past."),
        f("Two days ago, my brother ___ (break) his phone. Type the correct form.", "broke", "Ago → past: broke."),
        tf("In a story about yesterday, all the main events should usually be in the past.", true, "Same time frame, same tense."),
        mt("Match each time expression with its usual tense.", [["yesterday", "past simple"], ["every morning", "present simple"], ["next week", "future"], ["at the moment", "present continuous"]], "Time expressions show the tense.")
      ]),
      T("Habits and Routines", "Correct the tense mistakes in sentences about present habits.", [
        c("Every morning my father drank coffee and reads the newspaper.", "Every morning my father drinks coffee and reads the newspaper.", "A habit → present: drinks."),
        c("On Fridays we usually visited our grandparents and have lunch together.", "On Fridays we usually visit our grandparents and have lunch together.", "A habit now → present: visit."),
        c("She always gets up early, but she arrived late every day.", "She always gets up early, but she arrives late every day.", "Keep the present for the routine."),
        c("My brother plays football every evening and went to bed at ten.", "My brother plays football every evening and goes to bed at ten.", "Routine → goes."),
        m("Which sentence is consistent?", ["He usually walks to school and takes the bus home.", "He usually walked to school and takes the bus home.", "He usually walks to school and took the bus home.", "He usually walking to school and takes the bus home."], "Present for both habits."),
        m("Which verb is wrong? 'Every day, Saif wakes up at six, prayed and eats breakfast.'", ["prayed", "wakes", "eats", "day"], "Prayed should be prays."),
        f("My mother ___ (cook) dinner every evening at seven. Type the correct form.", "cooks", "Habit → cooks."),
        f("We never ___ (watch) TV on school nights. Type the correct form.", "watch", "Habit → watch."),
        tf("'Usually' and 'every day' usually go with the present simple.", true, "They show habits."),
        c("Every year the school organises a science fair and invited parents.", "Every year the school organises a science fair and invites parents.|Every year the school organizes a science fair and invites parents.", "Routine → invites.")
      ]),
      T("Changing Time Correctly", "Decide when the tense should change and when it should not.", [
        m("Which sentence changes tense correctly?", ["I lived in Sur as a child, but now I live in Muscat.", "I live in Sur as a child, but now I lived in Muscat.", "I lived in Sur as a child, but now I lived in Muscat.", "I living in Sur as a child, but now I live in Muscat."], "Past for childhood, present for now."),
        m("Which sentence is correct?", ["Our teacher explained that the Earth goes around the Sun.", "Our teacher explains that the Earth went around the Sun.", "Our teacher explained that the Earth go around the Sun.", "Our teacher explaining that the Earth goes around the Sun."], "A fact that is always true can stay in the present."),
        c("When we got to the cinema, the film already started.", "When we got to the cinema, the film had already started.", "Earlier past action → past perfect."),
        c("Tomorrow we visited the new museum.", "Tomorrow we will visit the new museum.|Tomorrow we are going to visit the new museum.|Tomorrow we are visiting the new museum.", "Tomorrow → future."),
        c("I have met him last month.", "I met him last month.", "Last month → past simple."),
        c("Since 2020 my family lived in this house.", "Since 2020 my family has lived in this house.|Since 2020 my family has been living in this house.", "Since → present perfect."),
        f("Ahmed ___ (work) at the bank since 2019. Type the present perfect.", "has worked|has been working", "Since → has worked."),
        f("When I opened my bag, I saw that I ___ (forget) my lunch. Type the past perfect.", "had forgotten", "Earlier → had forgotten."),
        tf("You should never change tense inside a paragraph.", false, "You can change it when the time really changes."),
        m("Why is 'When I was young, I live in Ibri' wrong?", ["'When I was young' is past, so 'live' should be 'lived'.", "Ibri should be in capital letters.", "There should be no comma.", "'Young' is the wrong word."], "Past time frame → lived.")
      ]),
      T("Continuous and Perfect Tenses", "Correct mistakes with continuous and perfect tenses.", [
        c("While I walked home, it started to rain.", "While I was walking home, it started to rain.", "The long action in progress → past continuous."),
        c("Look! The children play in the rain.", "Look! The children are playing in the rain.", "Look! → present continuous."),
        c("I have finished my homework an hour ago.", "I finished my homework an hour ago.", "Ago → past simple."),
        c("She was cooking when the phone rings.", "She was cooking when the phone rang.", "Keep the past: rang."),
        c("Have you ever went to Musandam?", "Have you ever been to Musandam?|Have you ever gone to Musandam?", "Present perfect: have + been."),
        m("Which sentence is correct?", ["I am studying now, so I can't come.", "I study now, so I can't come.", "I studied now, so I can't come.", "I have study now, so I can't come."], "Now → present continuous."),
        m("Which sentence is correct?", ["We have lived here for ten years.", "We live here for ten years.", "We lived here since ten years.", "We are living here since ten years."], "For + unfinished time → present perfect."),
        f("At 9 p.m. yesterday, I ___ (watch) the match. Type the past continuous.", "was watching", "At a time in the past → was watching."),
        f("Right now, my sister ___ (talk) on the phone. Type the present continuous.", "is talking", "Right now → is talking."),
        tf("'Ago' can be used with the present perfect.", false, "Ago goes with the past simple.")
      ]),
      T("Editing a Paragraph: Mixed Challenge", "Correct the tense mistakes in these sentences from student paragraphs.", [
        c("Last Eid, my family travels to Ibri to visit my grandparents.", "Last Eid, my family travelled to Ibri to visit my grandparents.|Last Eid, my family traveled to Ibri to visit my grandparents.", "Last Eid → past."),
        c("We arrived in the evening and my grandmother makes harees for us.", "We arrived in the evening and my grandmother made harees for us.", "Keep the past: made."),
        c("The next day, my cousins and I play football in the wadi.", "The next day, my cousins and I played football in the wadi.", "Past story → played."),
        c("While we were playing, my uncle calls us for lunch.", "While we were playing, my uncle called us for lunch.", "Past → called."),
        c("It was the best Eid I ever had.", "It was the best Eid I had ever had.|It was the best Eid I have ever had.", "Superlative + ever: past perfect (or present perfect if still true)."),
        cs("Correct the tense and add the missing full stop: Yesterday I see a shooting star", "Yesterday I saw a shooting star.", "Saw (past) and a full stop."),
        f("Every summer, our family ___ (go) to Salalah. Type the correct form.", "goes", "A habit → goes."),
        f("When the police arrived, the thief ___ (escape). Type the past perfect.", "had escaped", "Earlier action → had escaped."),
        m("Which paragraph is consistent?", ["Last week our class visited the museum. We saw old coins and learnt about trade.", "Last week our class visits the museum. We saw old coins and learnt about trade.", "Last week our class visited the museum. We see old coins and learn about trade.", "Last week our class visit the museum. We seen old coins and learnt about trade."], "All past."),
        ms("Choose the correctly written sentence.", ["Yesterday, I went to the souq.", "Yesterday, I go to the souq.", "yesterday, I went to the souq.", "Yesterday I go to the souq"], "Past tense, capital letter and full stop.")
      ])
    ]
  };
})(window.EPZ_MEDIUM);
