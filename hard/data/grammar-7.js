/* Hard Level / Grammar / Part 7: Modal Verbs in the Past */
(function (E) {
  var h = E.h, m = h.m, tf = h.tf, f = h.f, c = h.c, cs = h.cs, b = h.b, mt = h.mt, T = h.T;
  E.parts["grammar-7"] = {
    learn: [
      { k: "intro", kick: "What is it?", e: "🕰️", h: "Modal verbs in the past", p: ["To talk about the past with modal verbs, we use **modal + have + past participle**.", "These forms help us express **regret**, **criticism**, **missed opportunities**, and **deductions** about what happened."], ex: [["You **should have studied** earlier.", "You didn't study early; that was a mistake."], ["I **could have helped** you.", "It was possible, but I didn't help."], ["She **might have forgotten** the meeting.", "Perhaps she forgot."], ["He **must have left** already.", "I'm almost sure he left."]] },
      { k: "table", kick: "Sentence structure", h: "modal + have + past participle", head: ["Form", "Meaning", "Example"], rows: [["**should have** done", "it was a good idea, but it didn't happen", "I **should have called** you."], ["**shouldn't have** done", "it was a bad idea, but it happened", "You **shouldn't have shouted**."], ["**could have** done", "it was possible, but it didn't happen", "We **could have won**."], ["**might / may have** done", "perhaps it happened", "They **might have got** lost."], ["**must have** done", "I'm almost sure it happened", "She **must have heard** the news."], ["**can't / couldn't have** done", "I'm almost sure it didn't happen", "He **can't have seen** us."]], note: "In speech, **have** is short: should've, could've, must've. In writing, never use ~~should of~~." },
      { k: "examples", kick: "Regret and criticism", h: "should have / shouldn't have", items: [["Regret (about yourself): I **should have revised** more. I failed the test.", "I didn't revise enough."], ["Regret: I **shouldn't have eaten** so much. I feel sick.", "I ate too much."], ["Criticism (about others): You **should have told** me you were coming.", "You didn't tell me."], ["Criticism: He **shouldn't have driven** so fast.", "He drove too fast."]] },
      { k: "examples", kick: "Missed opportunities", h: "could have", items: [["We **could have gone** to the beach, but we stayed at home.", "it was possible, but we didn't go"], ["You **could have asked** me for help!", "a mild criticism: why didn't you?"], ["She **could have been** a famous singer.", "she had the ability, but it didn't happen"], ["That was dangerous. You **could have fallen**!", "it was possible, luckily it didn't happen"]] },
      { k: "table", kick: "Deductions about the past", h: "must have / might have / can't have", head: ["How sure?", "Modal", "Example"], rows: [["about 95% it happened", "**must have** + pp", "The streets are wet. It **must have rained**."], ["about 50%", "**might / may / could have** + pp", "She's late. She **might have missed** the bus."], ["about 95% it didn't happen", "**can't / couldn't have** + pp", "He **can't have stolen** it. He was with me."]], note: "This builds on the preview in Part 6: present deduction (must be) → past deduction (must have been)." },
      { k: "table", kick: "Compare", h: "Same verb, different meanings", head: ["Sentence", "Meaning"], rows: [["She **should have called**.", "It was a good idea, but she didn't."], ["She **could have called**.", "It was possible, but she didn't (or maybe she did; we don't know)."], ["She **might have called**.", "Perhaps she called; I'm not sure."], ["She **must have called**.", "I'm almost sure she called."], ["She **can't have called**.", "I'm almost sure she didn't call."]], note: "**Should have** = advice too late. **Could have** = possibility not used. **Must / might / can't have** = guessing what happened." },
      { k: "table", kick: "Negatives and questions", h: "Forms", head: ["Form", "Example"], rows: [["Negative", "You **shouldn't have spent** all your money."], ["Negative deduction", "They **can't have finished** already."], ["Question", "**Should** I **have told** him?"], ["Question", "**Could** she **have taken** the wrong bus?"], ["Wh- question", "Where **could** I **have left** my keys?"]] },
      { k: "passage", kick: "In context", h: "A terrible trip", text: "Our trip to Jebel Shams was a disaster. We **should have checked** the weather forecast, because it was freezing at the top. We **could have taken** warm jackets, but we didn't think of it.\nOn the way back, Faisal couldn't find his phone. 'You **must have dropped** it at the viewpoint,' I said. 'Or someone **might have picked** it up.' Luckily, it was in the car. He **can't have looked** very carefully!", p: "The writer uses should have (regret), could have (missed chance), must / might have (guesses) and can't have (impossible)." },
      { k: "steps", kick: "Guided example", h: "Choosing the modal step by step", q: "Ahmed failed his driving test. He didn't practise enough. He ___ (practise) more.", items: [["Is this about the past?", "Yes: the test is finished."], ["What does the speaker want to say?", "It was a good idea to practise more, but he didn't."], ["Choose the meaning.", "advice too late / regret → **should have**"], ["Add the past participle.", "should have + practised"]], p: "Answer: He **should have practised** more." },
      { k: "mistakes", h: "Watch out for these", items: [["You should of told me.", "You should **have** told me.", "Write have, not of."], ["She must have went home.", "She must have **gone** home.", "Use the past participle."], ["I should studied harder.", "I should **have studied** harder.", "Past: should + have + past participle."], ["He mustn't have seen me.", "He **can't have** seen me.", "Negative deduction: can't have."], ["You could have call me.", "You could have **called** me.", "Have + past participle (called)."]] },
      { k: "tip", h: "Quick tips", items: ["Every form has three parts: **modal + have + past participle**.", "**Should have** = 'it was a good idea, but...'. **Shouldn't have** = 'it was a bad idea, but...'.", "**Could have** often means 'it was possible, but it didn't happen'.", "For guessing about the past: **must have** (sure), **might have** (maybe), **can't have** (impossible)."] },
      { k: "practice", h: "Short practice", p: "Choose or type the answer, then check.", qs: [m("I failed. I ___ harder.", ["should have studied", "must have studied", "should studied"], "Regret: should have + pp."), f("The ground is wet. It ___ (must / rain). Type the answer.", "must have rained", "Sure it happened: must have + pp."), m("You ___ me! I would have helped.", ["could have asked", "must have asked", "can't have asked"], "A missed opportunity."), tf("'He can't have seen me' means I'm sure he didn't see me.", true, "Can't have = impossible."), c("She should of called.", "She should have called.", "Write have, not of.")] }
    ],
    tests: [
      T("Regret and Criticism", "Use should have and shouldn't have.", [
        m("I'm so tired. I ___ to bed earlier.", ["should have gone", "should go", "must have gone", "should have went"], "Regret about the past: should have + pp."),
        m("You ___ the window open. Now the room is full of insects.", ["shouldn't have left", "should have left", "shouldn't leave", "mustn't have left"], "A bad idea that happened: shouldn't have."),
        m("They ___ us that the shop was closed. We wasted our time.", ["should have told", "should told", "should have tell", "must have told"], "Criticism: should have + told."),
        m("He ___ so much money on games. Now he can't buy a bike.", ["shouldn't have spent", "shouldn't spend", "shouldn't have spend", "can't have spent"], "Shouldn't have + pp."),
        m("Which sentence expresses regret?", ["I should have listened to my teacher.", "I must listen to my teacher.", "I might have listened to my teacher.", "I listened to my teacher."], "Should have = a good idea that didn't happen."),
        f("We missed the start of the film. We ___ (leave) earlier. Type the answer with should have.", "should have left|should've left", "Should have + left."),
        f("You ___ (not / shout) at your sister. She's upset now. Type the answer.", "shouldn't have shouted|should not have shouted", "Shouldn't have + pp."),
        tf("'You should have told me' means you told me.", false, "It means you didn't tell me, but it was a good idea."),
        m("Choose the best response: 'I forgot my umbrella and got wet.'", ["You should have taken it.", "You must have taken it.", "You can't have taken it.", "You should take it yesterday."], "Criticism about the past."),
        m("'I ___ that last piece of cake.' I feel sick now.", ["shouldn't have eaten", "shouldn't eat", "can't have eaten", "should have eaten"], "Regret: shouldn't have.")
      ]),
      T("Missed Opportunities", "Use could have to talk about past possibilities.", [
        m("We ___ the match, but we made too many mistakes.", ["could have won", "could won", "could have win", "must have won"], "Possible but didn't happen: could have + pp."),
        m("Why didn't you call me? I ___ you a lift.", ["could have given", "could give", "should give", "might give"], "A missed opportunity."),
        m("You ___ hurt! Never climb on the roof again.", ["could have been", "could be", "must have been", "should have been"], "Possible danger that didn't happen."),
        m("She ___ a doctor, but she chose to be an artist.", ["could have become", "could become", "must have become", "should become"], "An ability she didn't use."),
        m("Which sentence shows a missed opportunity?", ["We could have visited Petra, but we didn't have time.", "We must have visited Petra.", "We visited Petra last year.", "We can't have visited Petra."], "Could have + but... didn't."),
        f("I ___ (could / help) you with your project if you had asked. Type the answer.", "could have helped|could've helped", "Could have + pp."),
        f("That was dangerous! The car ___ (could / hit) you. Type the answer.", "could have hit|could've hit", "Hit - hit - hit."),
        tf("'We could have taken the bus' can mean that taking the bus was possible, but we didn't.", true, "That is the missed-opportunity meaning."),
        c("You could have tell me earlier.", "You could have told me earlier.", "Could have + past participle."),
        mt("Match each sentence with its meaning.", [["I should have studied.", "It was a good idea, but I didn't."], ["I could have studied.", "It was possible, but I didn't."], ["I must have studied.", "I'm sure I did."], ["I shouldn't have studied so late.", "I did, and it was a bad idea."]], "Each modal + have gives a different meaning.")
      ]),
      T("Deductions About the Past", "Use must have, might have and can't have.", [
        m("The streets are wet. It ___ during the night.", ["must have rained", "must rain", "can't have rained", "must have rain"], "Strong evidence: must have."),
        m("He ___ the message. His phone was switched off.", ["can't have received", "must have received", "should have received", "mustn't have received"], "Sure it didn't happen: can't have."),
        m("I'm not sure where my keys are. I ___ them at school.", ["might have left", "must leave", "can't have left", "might left"], "A possibility: might have."),
        m("She got 100%. She ___ very hard.", ["must have studied", "can't have studied", "should have studied", "must studied"], "Logical conclusion: must have."),
        m("They ___ already. Their car is still here.", ["can't have left", "must have left", "might leave", "mustn't have left"], "Evidence against: can't have."),
        f("Nobody answered the door. They ___ (must / go) out. Type the answer.", "must have gone|must've gone", "Must have + gone."),
        f("I'm not sure why he's late. He ___ (might / miss) the bus. Type the answer.", "might have missed|might've missed|may have missed", "Might have + pp."),
        tf("'She mustn't have heard you' is the correct negative deduction.", false, "Use can't have / couldn't have."),
        c("He must have forget his password.", "He must have forgotten his password.", "Forget - forgot - forgotten."),
        b("Put the words in order.", "She can't have finished the book already.", "Can't have + past participle.")
      ]),
      T("Choosing the Right Past Modal", "Decide the meaning and choose the modal.", [
        m("'I'm sure Ali took my pen.' = Ali ___ my pen.", ["must have taken", "should have taken", "could have taken", "can't have taken"], "Sure = must have."),
        m("'Perhaps Ali took my pen.' = Ali ___ my pen.", ["might have taken", "must have taken", "should have taken", "can't have taken"], "Perhaps = might have."),
        m("'It was a good idea to take a pen, but Ali didn't.' = Ali ___ a pen.", ["should have taken", "must have taken", "might have taken", "can't have taken"], "Advice too late = should have."),
        m("'I'm sure Ali didn't take my pen.' = Ali ___ my pen.", ["can't have taken", "mustn't have taken", "shouldn't have taken", "might not take"], "Sure it didn't happen = can't have."),
        m("'It was possible for Ali to take a taxi, but he walked.' = Ali ___ a taxi.", ["could have taken", "must have taken", "can't have taken", "should take"], "Possible but didn't = could have."),
        f("Rewrite: 'It was a mistake to tell her.' I ___ (not / tell) her. Type the answer.", "shouldn't have told|should not have told", "A bad idea that happened."),
        f("Rewrite: 'I'm sure they forgot.' They ___ (forget). Type the answer.", "must have forgotten|must've forgotten", "Sure = must have."),
        tf("'He could have been hurt' means he was definitely hurt.", false, "It means it was possible, but probably he wasn't."),
        c("We should have bring more water.", "We should have brought more water.", "Bring - brought - brought."),
        c("You can't of seen him. He was in Dubai.", "You can't have seen him. He was in Dubai.", "Write have, not of.")
      ]),
      T("Looking Back: Mixed Challenge", "Read each sentence carefully. Choose, type or correct the answer.", [
        f("I got lost because I didn't take a map. I ___ (take) a map. Type the answer with should have.", "should have taken|should've taken", "Regret: should have + taken."),
        f("Her bag is still here, so she ___ (can't / leave) the building. Type the answer.", "can't have left|cannot have left|couldn't have left", "Impossible: can't have + left."),
        f("We had enough time. We ___ (could / visit) the museum. Type the answer.", "could have visited|could've visited", "Missed opportunity."),
        c("She might have went to the library.", "She might have gone to the library.", "Go - went - gone."),
        c("You shouldn't eaten all the sweets.", "You shouldn't have eaten all the sweets.", "Shouldn't + have + pp."),
        c("He mustn't have known about the party.", "He can't have known about the party.|He couldn't have known about the party.", "Negative deduction: can't have."),
        b("Put the words in order to make a question.", "Where could I have left my glasses?", "Wh- + could + subject + have + pp."),
        b("Put the words in order.", "They must have missed the last bus.", "Must have + pp."),
        cs("Correct the capital letter and the comma: when I saw the price I realised I should have bought it earlier.", "When I saw the price, I realised I should have bought it earlier.", "Capital W, and a comma after the time clause."),
        m("Choose the best sentence for this situation: 'Your friend drove through a red light. Nobody was hurt.'", ["You could have caused an accident. You shouldn't have done that.", "You must have caused an accident. You should have done that.", "You can't have caused an accident. You should do that.", "You might cause an accident. You shouldn't do that yesterday."], "Could have = possible danger; shouldn't have = criticism.")
      ])
    ]
  };
})(window.EPZ_HARD);
