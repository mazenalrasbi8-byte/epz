/* Medium Level / Grammar / Part 2: Present Perfect */
(function (E) {
  var h = E.h, m = h.m, tf = h.tf, f = h.f, c = h.c, cs = h.cs, b = h.b, mt = h.mt, T = h.T;
  E.parts["grammar-2"] = {
    learn: [
      { k: "intro", kick: "What is it?", e: "🔗", h: "The Present Perfect", p: ["The **Present Perfect** connects the **past** with the **present**. Something happened before now, and it matters now.", "We do **not** say exactly when it happened. If we give a finished time (yesterday, in 2020, last week), we use the Past Simple instead."], ex: [["I **have visited** Dubai.", "a life experience: some time before now"], ["She **has already finished** her homework.", "a recent action with a result now: the homework is done"], ["**Have** you **ever tried** sushi?", "asking about experience in your life up to now"]] },
      { k: "table", kick: "Sentence structure", h: "have / has + past participle", head: ["Subject", "Positive", "Negative"], rows: [["I / you / we / they", "**have (’ve)** finished", "**have not (haven't)** finished"], ["he / she / it", "**has (’s)** finished", "**has not (hasn't)** finished"]], note: "Regular verbs add **-ed** (work → worked). Irregular verbs have their own past participle: go → **gone**, see → **seen**, write → **written**, eat → **eaten**, be → **been**." },
      { k: "table", kick: "Questions", h: "Have / Has + subject + past participle?", head: ["Question", "Short answer"], rows: [["**Have** you **finished** the project?", "Yes, I **have**. / No, I **haven't**."], ["**Has** Faisal **called** you?", "Yes, he **has**. / No, he **hasn't**."], ["How long **have** you **lived** in Sohar?", "I**'ve lived** here **for** six years."], ["**Have** they **ever been** to Salalah?", "No, they **have never been** there."]] },
      { k: "examples", kick: "When do we use it?", h: "Three main uses", items: [["1. Life experiences (no exact time): I **have climbed** Jebel Shams twice.", "ever, never, once, twice, many times"], ["2. Recent actions with a result now: I **have lost** my key, so I can't open the door.", "just, already, yet"], ["3. Situations that started in the past and continue now: We **have known** each other **since** Grade 7.", "for, since, how long"]] },
      { k: "table", kick: "Signal words", h: "Ever, never, already, yet, just", head: ["Word", "Meaning", "Position and example"], rows: [["**ever**", "at any time in your life", "questions: Have you **ever** seen a whale?"], ["**never**", "not at any time", "before the participle: I have **never** flown."], ["**already**", "sooner than expected", "before the participle: He has **already** left."], ["**yet**", "until now (expected)", "end of negatives and questions: I haven't eaten **yet**. Have you finished **yet**?"], ["**just**", "a very short time ago", "before the participle: The bus has **just** arrived."]] },
      { k: "table", kick: "For or since?", h: "Talking about duration", head: ["for + a period of time", "since + a starting point"], rows: [["**for** two hours", "**since** 8 o'clock"], ["**for** three weeks", "**since** Monday"], ["**for** ten years", "**since** 2016"], ["**for** a long time", "**since** I was a child"]], note: "I have studied English **for** five years. = I have studied English **since** I was ten." },
      { k: "table", kick: "Compare", h: "Present Perfect or Past Simple?", head: ["Present Perfect", "Past Simple"], rows: [["no finished time: I **have seen** that film.", "finished time: I **saw** that film **last week**."], ["result now: He **has broken** his arm. (It is still broken.)", "finished story: He **broke** his arm in 2022."], ["unfinished period: I **have drunk** two coffees **today**.", "finished period: I **drank** two coffees **yesterday**."], ["question about experience: **Have** you **been** to Egypt?", "question about a specific time: **When did** you **go** there?"]], note: "**Yesterday, last year, ago, in 2019, when I was young** all go with the Past Simple, never the Present Perfect." },
      { k: "table", kick: "Been or gone?", h: "Two past participles of 'go'", head: ["Sentence", "Meaning"], rows: [["Majid **has gone** to Muscat.", "He went there and he is still there (not here now)."], ["Majid **has been** to Muscat.", "He visited Muscat and came back."]] },
      { k: "passage", kick: "In context", h: "A message to a friend", text: "Hi Talal! I **have just arrived** in Salalah. The weather is amazing: it **has rained** every day since we came, and everything is green. I **have never seen** the mountains like this before. We **haven't visited** the beaches **yet**, but we **have already eaten** at three different restaurants!\nYesterday we **went** to Al Baleed Park and I **took** about a hundred photos.", p: "The Present Perfect tells news that connects to now. The Past Simple (went, took) is used with the finished time 'yesterday'." },
      { k: "mistakes", h: "Watch out for these", items: [["I have seen him yesterday.", "I **saw** him yesterday.", "Yesterday is a finished time, so use the Past Simple."], ["She have finished her work.", "She **has** finished her work.", "He, she and it take **has**."], ["I have went to the museum.", "I have **gone / been** to the museum.", "Use the past participle, not the past simple form."], ["I live here since 2018.", "I **have lived** here since 2018.", "An action that started in the past and continues needs the Present Perfect."], ["Did you ever try camel milk?", "**Have** you ever **tried** camel milk?", "Questions about life experience use the Present Perfect."]] },
      { k: "tip", h: "Quick tips", items: ["Look for a **finished time**. If there is one (yesterday, ago, last…), use the Past Simple.", "**Just, already, never** go between have/has and the participle. **Yet** goes at the end.", "**For** + how long, **since** + when it started.", "Learn the common irregular participles: been, gone, done, seen, eaten, written, taken, given, made, bought."] },
      { k: "practice", h: "Short practice", p: "Choose or type the answer, then check.", qs: [m("She ___ already finished her homework.", ["has", "have", "is"], "She takes has."), f("I have ___ (eat) breakfast. Type the past participle.", "eaten", "Eat → ate → eaten."), m("We have lived in Ibri ___ 2019.", ["since", "for", "from"], "2019 is a starting point: since."), m("I ___ that film last Friday.", ["watched", "have watched", "has watched"], "Last Friday is a finished time: Past Simple."), c("Have you finish the report yet?", "Have you finished the report yet?", "Have + past participle: finished.")] }
    ],
    tests: [
      T("Have or Has?", "Choose the correct form of the Present Perfect.", [
        m("My cousin ___ visited Egypt three times.", ["has", "have", "is", "had"], "My cousin = he, so has."),
        m("We ___ finished the science project.", ["have", "has", "are", "did"], "We takes have."),
        m("___ you ever eaten shuwa?", ["Have", "Has", "Did", "Are"], "Have + you + past participle."),
        m("They ___ seen the new museum yet.", ["haven't", "hasn't", "didn't", "aren't"], "Negative with they: haven't."),
        f("I have ___ (lose) my phone. I can't find it anywhere. Type the past participle.", "lost", "Past participle of lose: lost."),
        m("The teacher has ___ the test papers.", ["marked", "mark", "marking", "marks"], "Regular verb: mark → marked."),
        m("Abdullah has ___ a letter to the newspaper.", ["written", "wrote", "write", "writing"], "Write → wrote → written."),
        m("Have you ___ the new Omani film?", ["seen", "saw", "see", "seeing"], "See → saw → seen."),
        tf("'She has finished' and 'She's finished' mean the same thing.", true, "'s is the short form of has here."),
        m("It ___ rained here for three months.", ["hasn't", "haven't", "didn't", "isn't"], "It takes hasn't.")
      ]),
      T("Experiences: Ever and Never", "Talk about life experiences using ever, never and the Present Perfect.", [
        m("Have you ___ been to Musandam?", ["ever", "never", "yet", "since"], "Ever is used in questions about experience."),
        m("I have ___ ridden a camel. I'd like to try one day.", ["never", "ever", "already", "yet"], "Never = not at any time in my life."),
        m("Has your father ever ___ a marathon?", ["run", "ran", "runs", "running"], "Run → ran → run."),
        f("Sultan has never ___ (fly) in a plane. Type the past participle.", "flown", "Fly → flew → flown."),
        f("Have you ever ___ (swim) in the sea at night? Type the past participle.", "swum", "Swim → swam → swum."),
        m("This is the most beautiful place I have ever ___.", ["visited", "visit", "visiting", "visits"], "Superlative + have ever + past participle."),
        m("Choose the correct answer to 'Have you ever met a famous person?'", ["No, I haven't.", "No, I didn't.", "No, I don't.", "No, I hasn't."], "Short answers repeat have: No, I haven't."),
        tf("'I have never went to Jordan' is correct.", false, "Use the participle: I have never been / gone to Jordan."),
        c("Did you ever try Omani halwa?", "Have you ever tried Omani halwa?", "Life experience questions use the Present Perfect."),
        m("Rashid ___ to Japan twice, and he wants to go again.", ["has been", "has gone", "have been", "went been"], "Has been = he visited and came back.")
      ]),
      T("Just, Already and Yet", "Put the signal word in the right place and choose the correct form.", [
        m("The match has ___ started. Hurry, you've missed the first two minutes!", ["just", "yet", "ever", "since"], "Just = a very short time ago."),
        m("Have you finished your essay ___?", ["yet", "already", "just", "never"], "Yet goes at the end of questions."),
        m("I don't need to buy bread. I've ___ bought some.", ["already", "yet", "ever", "for"], "Already = sooner than expected or done before now."),
        m("Which sentence is correct?", ["She hasn't replied to my message yet.", "She hasn't yet replied to my message yet.", "She has yet replied to my message.", "She hasn't replied yet to my message yet."], "Yet goes at the end of a negative sentence."),
        m("Which sentence is correct?", ["We have just finished lunch.", "We have finished just lunch.", "We just have finished lunch.", "We have finished lunch just."], "Just goes between have and the past participle."),
        f("The guests have ___ arrived. They came early! Type already or yet.", "already", "Positive sentence, earlier than expected: already."),
        f("I haven't seen the results ___. Type already or yet.", "yet", "Negative sentences use yet at the end."),
        b("Put the words in order.", "Has the bus left yet?", "Has + subject + past participle + yet?"),
        tf("'Already' usually goes at the end of a negative sentence.", false, "That is yet. Already usually goes before the past participle."),
        m("Mum: 'Have you tidied your room?' Son: 'Yes, I ___ it.'", ["have just tidied", "just tidied have", "have tidied just", "has just tidied"], "Have + just + past participle.")
      ]),
      T("For, Since and How Long", "Talk about situations that started in the past and continue now.", [
        m("I have studied English ___ eight years.", ["for", "since", "from", "ago"], "Eight years is a period of time: for."),
        m("They have lived in Sur ___ 2015.", ["since", "for", "ago", "during"], "2015 is a starting point: since."),
        m("We haven't seen our cousins ___ last Eid.", ["since", "for", "ago", "in"], "Last Eid is a starting point: since."),
        m("___ have you known Hamood?", ["How long", "How much", "When", "How often"], "How long asks about duration."),
        f("My father has worked at the hospital ___ twenty years. Type for or since.", "for", "Twenty years is a period: for."),
        f("Saif has been in the team ___ he was twelve. Type for or since.", "since", "He was twelve is a starting point: since."),
        m("Which is correct?", ["I have known him since we were in Grade 5.", "I know him since we were in Grade 5.", "I knew him since we were in Grade 5.", "I am knowing him since we were in Grade 5."], "An unfinished situation from the past to now: Present Perfect."),
        tf("'She has had the same bicycle for 2020' is correct.", false, "2020 is a point in time: since 2020."),
        c("We live in this house since 2012.", "We have lived in this house since 2012.", "From 2012 until now needs the Present Perfect."),
        mt("Match each beginning with the best ending.", [["I've known Salim", "since we were children."], ["She has worked at the bank", "for six months."], ["They haven't eaten anything", "since breakfast."], ["We have waited at the airport", "for over an hour."]], "For + a period of time, since + a starting point.")
      ]),
      T("Present Perfect or Past Simple: Mixed Challenge", "Decide whether the time is finished or connected to now. Choose, type or correct.", [
        m("I ___ my grandparents in Rustaq last weekend.", ["visited", "have visited", "has visited", "visit"], "Last weekend is finished: Past Simple."),
        m("I ___ my grandparents many times this year.", ["have visited", "visited", "visit", "was visiting"], "This year is not finished: Present Perfect."),
        f("Ali ___ (break) his arm in 2023, but it is fine now. Type the verb.", "broke", "A finished time (2023): Past Simple."),
        f("Oh no! I ___ (forget) my password. I can't log in. Type the verb with have or has.", "have forgotten|'ve forgotten", "A past action with a result now: have forgotten."),
        c("I have met him two days ago.", "I met him two days ago.", "Ago shows a finished time: Past Simple."),
        c("She has went home already.", "She has gone home already.", "Go → went → gone."),
        m("A: 'Have you ever been to Jordan?' B: 'Yes, I ___ there last summer.'", ["went", "have gone", "have been", "go"], "The follow-up gives a finished time: Past Simple."),
        b("Put the words in order.", "How long have you lived in Nizwa?", "How long + have + subject + past participle?"),
        cs("Correct the punctuation and capital letter: have you finished your project yet", "Have you finished your project yet?", "A question needs a capital letter and a question mark."),
        m("Which sentence is correct?", ["When did you arrive in Muscat?", "When have you arrived in Muscat?", "When has you arrived in Muscat?", "When you have arrived in Muscat?"], "Questions with when ask about a finished time: Past Simple.")
      ])
    ]
  };
})(window.EPZ_MEDIUM);
