/* Hard Level / Build Sentences / Part 1: Advanced Sentence Transformation */
(function (E) {
  var h = E.h, m = h.m, tf = h.tf, f = h.f, c = h.c, cs = h.cs, b = h.b, mt = h.mt, T = h.T;
  E.parts["building-1"] = {
    learn: [
      { k: "intro", kick: "Building skill", e: "🔁", h: "Advanced sentence transformation", p: ["**Sentence transformation** means rewriting a sentence with a **different structure** but **exactly the same meaning**. At Hard level, you will transform sentences using the **passive in different tenses**, **conditionals**, **changes of tense and time**, and **formal or informal alternatives**.", "Every transformation has two rules: the new sentence must be **grammatically correct**, and it must keep **every idea** from the original, with no ideas added or lost."], ex: [["They have cancelled the concert. → **The concert has been cancelled.**", "active → passive (present perfect)"], ["I didn't know, so I didn't help. → **If I had known, I would have helped.**", "fact → third conditional"]] },
      { k: "table", kick: "Passive in different tenses", h: "Keep the tense, change the structure", head: ["Active", "Passive"], rows: [["They **are building** a new road.", "A new road **is being built**."], ["Someone **had taken** my seat.", "My seat **had been taken**."], ["They **should repair** the lift.", "The lift **should be repaired**."], ["They **might cancel** the trip.", "The trip **might be cancelled**."], ["People **say** that the fort is haunted.", "**It is said that** the fort is haunted. / The fort **is said to be** haunted."]], note: "**It is said / believed / thought that...** is a formal way to report what people in general say." },
      { k: "table", kick: "Conditional transformations", h: "From facts to conditionals", head: ["Original", "Conditional"], rows: [["I don't have a car, so I can't drive you.", "If I **had** a car, I **could** drive you. (2nd)"], ["She didn't study, so she failed.", "If she **had studied**, she **wouldn't have failed**. (3rd)"], ["You won't pass if you don't practise.", "You won't pass **unless** you practise."], ["Hurry up, or you'll miss the bus.", "**If** you **don't** hurry up, you'll miss the bus."]], note: "In 2nd and 3rd conditionals, change the facts to their **opposites**: didn't → had, can't → could." },
      { k: "table", kick: "Changing tense and time", h: "Same meaning, different time expression", head: ["From", "To"], rows: [["I **started** working here three years ago.", "I **have worked** here **for** three years."], ["I **have never seen** such a big fish.", "It's **the first time I've seen** such a big fish. / This is the biggest fish I've **ever** seen."], ["She **used to** play the piano, but she doesn't now.", "She **no longer** plays the piano. / She **doesn't play** the piano **any more**."], ["I **prefer** walking **to** driving.", "I'd **rather walk than drive**."], ["There's no point in waiting.", "**It's not worth waiting.**"]] },
      { k: "table", kick: "Formal and informal", h: "Changing the style, keeping the meaning", head: ["Informal", "Formal"], rows: [["Can you help me?", "**Could you possibly** help me? / **Would you mind helping** me?"], ["We're sorry we're late.", "**We apologise for** the delay."], ["They decided to close the shop.", "**The decision was made** to close the shop."], ["Lots of people came.", "**A large number of** people attended."], ["Don't use phones here.", "**Phones must not be used** here."]] },
      { k: "steps", kick: "Strategy", h: "How to transform a difficult sentence", q: "Rewrite with 'if': 'Ahmed missed the bus because he woke up late.'", items: [["Find the time.", "past: missed, woke up"], ["Find the cause and result.", "cause: woke up late → result: missed the bus"], ["Choose the structure.", "past + imaginary → **third conditional**"], ["Make both parts opposite.", "woke up late → **hadn't woken up late**; missed → **wouldn't have missed**"], ["Check the meaning.", "If Ahmed hadn't woken up late, he wouldn't have missed the bus. ✓"]] },
      { k: "examples", kick: "Guided examples", h: "Transformations step by step", items: [["The manager must sign the form. → **The form must be signed by the manager.**", "modal passive"], ["Unless it rains, we'll go. → **If it doesn't rain**, we'll go.", "unless = if not"], ["It's three years since I visited Salalah. → **I haven't visited** Salalah **for three years**.", "since + past → present perfect negative"], ["He would rather stay home. → **He prefers staying** home.", "would rather ↔ prefer"], ["We regret that the shop is closed. → **Unfortunately, the shop is closed.**", "formal → neutral"]] },
      { k: "mistakes", h: "Common mistakes", items: [["The road is building now.", "The road **is being built** now.", "Present continuous passive: is being + past participle."], ["If I would have known, I would have come.", "If I **had known**, I would have come.", "No would in the if clause."], ["Unless you don't hurry, you'll be late.", "**Unless you hurry** / **If you don't hurry**, you'll be late.", "Unless already means 'if not'."], ["I'd rather to walk.", "I'd rather **walk**.", "Would rather + base verb."], ["It's not worth to wait.", "It's not worth **waiting**.", "Worth + -ing."]] },
      { k: "tip", h: "Practical tips", items: ["Before writing, **name the meaning**: cause, contrast, condition, time, regret.", "Count the ideas in the original and **tick each one** in your new sentence.", "Keep the **tense** unless the new structure requires a change (for example 'for' + present perfect).", "Check the small words: **worth + -ing**, **rather + base verb**, **unless = if not**."] },
      { k: "table", kick: "Meaning check", h: "Did the meaning change?", head: ["Original", "Rewrite", "Same?"], rows: [["The shop might close early.", "The shop will close early.", "✗ might ≠ will (certainty changed)"], ["She no longer lives here.", "She used to live here.", "✓ (both say: not now)"], ["If you don't call, I'll worry.", "Unless you call, I'll worry.", "✓"], ["He has worked here since 2020.", "He worked here in 2020.", "✗ the second doesn't say he still works there"]] },
      { k: "practice", h: "Sentence-building practice", p: "Build or choose the sentence, then check.", qs: [b("Rewrite in the passive: 'They are painting the classroom.'", "The classroom is being painted.", "Present continuous passive."), b("Rewrite with 'if': 'I didn't know, so I didn't call you.'", "If I had known, I would have called you.", "Third conditional."), m("'She no longer works here' means ___.", ["She worked here before, but not now.", "She has never worked here.", "She will work here soon."], "No longer = not any more."), f("Complete: 'You won't pass unless you study.' = 'You won't pass ___ you don't study.' Type one word.", "if", "Unless = if not.")] }
    ],
    tests: [
      T("Passives in All Tenses", "Rewrite each sentence in the passive. Keep the tense and the meaning.", [
        b("Rewrite in the passive: 'Workers are repairing the main road.'", "The main road is being repaired.", "Present continuous passive."),
        b("Rewrite in the passive: 'Someone had already booked the hall.'", "The hall had already been booked.", "Past perfect passive."),
        b("Rewrite in the passive: 'You should keep this medicine in a cool place.'", "This medicine should be kept in a cool place.", "Modal passive: should be kept."),
        b("Rewrite in the passive: 'They might postpone the final.'", "The final might be postponed.", "Modal passive: might be postponed."),
        b("Rewrite with 'It is said that': 'People say that the old house is haunted.'", "It is said that the old house is haunted.", "Formal reporting passive."),
        m("Choose the passive of 'They were cleaning the beach when we arrived.'", ["The beach was being cleaned when we arrived.", "The beach was cleaned when we arrived.", "The beach had cleaned when we arrived.", "The beach is being cleaned when we arrived."], "Past continuous passive."),
        m("'The thief is believed to be in Muscat.' means ___.", ["People believe that the thief is in Muscat.", "The thief believes he is in Muscat.", "The thief was in Muscat.", "Nobody knows anything about the thief."], "Reporting passive."),
        f("Complete: 'They will have finished the bridge by June.' = 'The bridge will have ___ finished by June.' Type one word.", "been", "Future perfect passive."),
        c("The results are announcing tomorrow.", "The results will be announced tomorrow.|The results are being announced tomorrow.|The results are announced tomorrow.", "Passive needs be + past participle."),
        tf("'The project must be finished today' is a modal passive.", true, "Must be + past participle.")
      ]),
      T("Facts to Conditionals", "Rewrite the facts as conditional sentences, or use unless.", [
        b("Rewrite with 'if': 'I don't have time, so I can't join the club.'", "If I had time, I could join the club.", "Second conditional."),
        b("Rewrite with 'if': 'We didn't leave early, so we missed the start.'", "If we had left early, we wouldn't have missed the start.", "Third conditional."),
        b("Rewrite with 'unless': 'If you don't apologise, she won't forgive you.'", "Unless you apologise, she won't forgive you.", "Unless = if not."),
        b("Rewrite with 'if': 'Wear a helmet, or you could get hurt.'", "If you don't wear a helmet, you could get hurt.", "Or → if not."),
        b("Rewrite with 'if': 'He isn't tall, so he can't play in the team.'", "If he were taller, he could play in the team.", "Second conditional with were."),
        m("Which sentence means the same as 'She didn't study, so she failed'?", ["If she had studied, she wouldn't have failed.", "If she studied, she wouldn't fail.", "If she had studied, she would have failed.", "Unless she studies, she will fail."], "Third conditional, opposites."),
        m("Which sentence means the same as 'You can't go out unless you finish your homework'?", ["You can go out only if you finish your homework.", "You can go out if you don't finish your homework.", "You can't go out if you finish your homework.", "You never go out."], "Unless = if not."),
        f("Complete: 'I don't know the answer, so I can't help.' = 'If I ___ the answer, I could help.' Type one word.", "knew", "Second conditional: knew."),
        c("Unless you don't hurry, you'll be late.", "Unless you hurry, you'll be late.|If you don't hurry, you'll be late.", "Unless already means if not."),
        tf("'If I had a car, I would drive you' means I have a car.", false, "It means I don't have one.")
      ]),
      T("Time and Tense Transformations", "Rewrite with the word given. Keep the meaning.", [
        b("Rewrite with 'for': 'I started learning Chinese two years ago.'", "I have been learning Chinese for two years.", "Present perfect continuous + for."),
        b("Rewrite with 'first time': 'I have never eaten sushi before.'", "It's the first time I have eaten sushi.", "The first time + present perfect."),
        b("Rewrite with 'no longer': 'He used to smoke, but he doesn't now.'", "He no longer smokes.", "No longer = not any more."),
        b("Rewrite with 'rather': 'I prefer reading to watching TV.'", "I would rather read than watch TV.", "Would rather + base verb + than."),
        b("Rewrite with 'worth': 'There's no point in complaining.'", "It's not worth complaining.", "Not worth + -ing."),
        m("Which sentence means the same as 'It's two years since I saw Hilal'?", ["I haven't seen Hilal for two years.", "I saw Hilal two years ago for the first time.", "I have seen Hilal for two years.", "I will see Hilal in two years."], "Since + past → present perfect negative."),
        m("Which sentence means the same as 'This is the best meal I've ever eaten'?", ["I have never eaten a better meal.", "I have eaten better meals.", "This is my first meal.", "I will never eat again."], "Best ever = never better."),
        f("Complete: 'She doesn't play the piano any more.' = 'She ___ longer plays the piano.' Type one word.", "no", "No longer."),
        c("I'd rather to stay at home tonight.", "I'd rather stay at home tonight.", "Would rather + base verb."),
        c("It isn't worth to fix this old phone.", "It isn't worth fixing this old phone.", "Worth + -ing.")
      ]),
      T("Formal and Informal Alternatives", "Rewrite in a more formal or more informal style.", [
        b("Rewrite formally: 'Can you send me the form?' (use 'Could you possibly')", "Could you possibly send me the form?", "A more polite request."),
        b("Rewrite formally: 'Sorry we're late.' (use 'apologise')", "We apologise for the delay.", "Apologise for + noun."),
        b("Rewrite formally: 'Don't eat in the library.' (use the passive)", "Food must not be eaten in the library.", "Formal modal passive."),
        b("Rewrite formally: 'Would you help me?' (use 'mind')", "Would you mind helping me?", "Would you mind + -ing."),
        b("Rewrite informally: 'A large number of people attended the event.' (use 'lots of')", "Lots of people came to the event.", "Informal vocabulary."),
        m("Which sentence is the most formal?", ["We regret to inform you that the flight has been cancelled.", "Sorry, the flight's off.", "The flight got cancelled, sorry!", "No flight today, guys."], "Formal language and passive."),
        m("Which sentence is the informal version of 'The decision was made to close the café'?", ["They decided to close the café.", "It was decided upon to close the café.", "Closure of the café was decided.", "The café's closure decision was made."], "Active, everyday verbs."),
        f("Complete formally: 'Thanks for your help.' = 'I am very ___ for your help.' Type one word.", "grateful", "Grateful for = thankful for."),
        c("Would you mind to open the window?", "Would you mind opening the window?", "Mind + -ing."),
        tf("Formal writing often uses the passive and longer noun phrases.", true, "e.g. The decision was made.")
      ]),
      T("Advanced Transformation: Mixed Challenge", "Rewrite each sentence with the word or structure given. Keep the meaning exactly.", [
        b("Rewrite in the passive: 'They are going to open a new hospital in Ibri.'", "A new hospital is going to be opened in Ibri.", "Going to + be + past participle."),
        b("Rewrite with 'if': 'The goalkeeper made a mistake, so we lost the match.'", "If the goalkeeper hadn't made a mistake, we wouldn't have lost the match.", "Third conditional."),
        b("Rewrite with 'unless': 'We'll go to the beach if it doesn't rain.'", "We'll go to the beach unless it rains.", "Unless = if not."),
        b("Rewrite with 'since': 'I last visited my uncle in March.'", "I haven't visited my uncle since March.", "Since + point in time."),
        b("Rewrite with 'believed': 'People believe that the treasure is under the fort.'", "It is believed that the treasure is under the fort.", "Reporting passive."),
        f("Complete: 'I'd rather walk than take a taxi.' = 'I prefer ___ to taking a taxi.' Type one word.", "walking", "Prefer + -ing + to + -ing."),
        c("The new stadium is building at the moment.", "The new stadium is being built at the moment.", "Present continuous passive."),
        c("If I would know her number, I would call her.", "If I knew her number, I would call her.", "Second conditional: past simple."),
        cs("Rewrite formally with correct punctuation: can you tell me where the station is", "Could you tell me where the station is?|Could you possibly tell me where the station is?", "Polite request: capital C and a question mark."),
        m("Which rewrite changes the meaning? Original: 'The museum might close next year.'", ["The museum will close next year.", "It is possible that the museum will close next year.", "Perhaps the museum will close next year.", "The museum may close next year."], "Will removes the uncertainty.")
      ])
    ]
  };
})(window.EPZ_HARD);
