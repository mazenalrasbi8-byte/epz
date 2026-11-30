/* Hard Level / Grammar / Part 6: Modal Verbs of Deduction */
(function (E) {
  var h = E.h, m = h.m, tf = h.tf, f = h.f, c = h.c, cs = h.cs, b = h.b, mt = h.mt, T = h.T;
  E.parts["grammar-6"] = {
    learn: [
      { k: "intro", kick: "What is it?", e: "🔍", h: "Making deductions", p: ["A **deduction** is a conclusion we reach by looking at **evidence**, like a detective. We are not 100% sure, but we use clues to decide how likely something is.", "We use **must**, **might / may / could** and **can't** to show **how sure** we are."], ex: [["He's been working for twelve hours. He **must be** tired.", "I'm almost sure (strong evidence)."], ["She isn't answering. She **might be** at home, or she **might be** driving.", "It's possible; I'm not sure."], ["That **can't be** the correct answer. It's a negative number.", "I'm almost sure it is impossible."]] },
      { k: "table", kick: "The certainty scale", h: "How sure are you?", head: ["How sure?", "Modal", "Example"], rows: [["about 95% sure it's true", "**must** + base verb", "The lights are on. They **must be** at home."], ["about 50% (possible)", "**might / may / could** + base verb", "They **might be** at home."], ["less sure than may", "**might not / may not**", "They **may not be** at home."], ["about 95% sure it's NOT true", "**can't** + base verb", "They **can't be** at home. Their car's gone."]], note: "Use **can't** (not ~~mustn't~~) for negative deductions. **Mustn't** means 'it is not allowed'." },
      { k: "table", kick: "Sentence structure", h: "modal + base verb (present)", head: ["Form", "Structure", "Example"], rows: [["State", "modal + **be**", "She **must be** hungry."], ["Action now", "modal + **be** + verb-ing", "He **might be sleeping**."], ["General fact", "modal + base verb", "They **must live** near here."], ["Negative", "**can't / might not** + base verb", "It **can't be** true. / He **might not know**."]], note: "Modals never take -s or to: she **must be** (not ~~musts be~~, ~~must to be~~)." },
      { k: "examples", kick: "Evidence and conclusion", h: "From clues to deductions", items: [["Clue: Salim is wearing a football shirt and carrying boots. → He **must be** going to training.", "strong evidence → must"], ["Clue: The phone is ringing but nobody answers. → They **might be** busy, or they **could be** out.", "several possibilities → might / could"], ["Clue: Sara ate a huge lunch ten minutes ago. → She **can't be** hungry already.", "evidence against → can't"], ["Clue: The shop has a 'Sale' sign. → Prices **must be** lower than usual.", "logical conclusion → must"]] },
      { k: "table", kick: "Compare", h: "Certainty or possibility?", head: ["Sentence", "Meaning"], rows: [["He **must be** at school.", "I'm almost certain (I have evidence)."], ["He **might be** at school.", "It's possible, but I don't know."], ["He **can't be** at school.", "I'm almost certain it isn't true."], ["He **is** at school.", "I know it for a fact."]], note: "Use **is** for facts you know. Use modals when you are guessing from evidence." },
      { k: "table", kick: "A first look at the past", h: "Deductions about the past (introduction)", head: ["Modal", "Example", "Meaning"], rows: [["**must have** + past participle", "The ground is wet. It **must have rained**.", "I'm almost sure it rained."], ["**might have** + past participle", "She **might have missed** the bus.", "It's possible she missed it."], ["**can't have** + past participle", "He **can't have seen** me. He was asleep.", "I'm sure he didn't see me."]], note: "This is only a preview. **Part 7: Modal Verbs in the Past** teaches these forms fully." },
      { k: "passage", kick: "In context", h: "The missing cake", text: "When Huda came home, the cake on the table was half gone. 'Who ate it?' she asked.\n'It **can't be** Dad,' said her brother. 'He's been at work all day.' 'It **might be** Grandma,' said Huda. 'She loves chocolate.'\nThen they noticed chocolate on the cat's nose. 'It **must be** Mishmish!' they laughed.", p: "The children use clues to move from possibility (might) to strong certainty (must), and to rule out impossible answers (can't)." },
      { k: "steps", kick: "Guided example", h: "Choosing the modal step by step", q: "Mazin has been running for an hour in the heat. He ___ thirsty.", items: [["Find the evidence.", "running for an hour in the heat"], ["Decide how strong it is.", "very strong: anyone would be thirsty"], ["Positive or negative?", "positive: he is probably thirsty"], ["Choose the modal + base verb.", "must + be"]], p: "Answer: He **must be** thirsty." },
      { k: "mistakes", h: "Watch out for these", items: [["He mustn't be at home. The car isn't there.", "He **can't** be at home. The car isn't there.", "For impossibility, use can't, not mustn't."], ["She must to be tired.", "She must **be** tired.", "No to after modals."], ["They might are in the library.", "They might **be** in the library.", "Modal + base verb (be)."], ["It can be true! (meaning: maybe it is true)", "It **could / might** be true.", "For a possibility about a specific situation, use might, may or could."], ["He must be sleep.", "He must be **sleeping**.", "For an action now: must be + verb-ing."]] },
      { k: "tip", h: "Quick tips", items: ["**Must** = I'm sure it's true. **Can't** = I'm sure it's not true. **Might / may / could** = maybe.", "The opposite of **must** for deductions is **can't**, not mustn't.", "Look for **evidence words** in the sentence: because, look, the lights are on, he's wearing...", "For something happening now, use modal + **be + -ing**: She **must be sleeping**."] },
      { k: "practice", h: "Short practice", p: "Choose or type the answer, then check.", qs: [m("He has worked all night. He ___ exhausted.", ["must be", "can't be", "mustn't be"], "Strong evidence: must."), f("That ___ be Ali. He's in London this week. Type the modal.", "can't|cannot", "Impossible: can't."), m("I'm not sure where she is. She ___ be in the library.", ["might", "must", "can't"], "A possibility: might."), tf("'She mustn't be at home' is the correct way to say 'I'm sure she isn't at home'.", false, "Use can't for negative deductions."), c("They must are hungry.", "They must be hungry.", "Modal + base verb.")] }
    ],
    tests: [
      T("Must, Might and Can't", "Choose the modal that fits the evidence.", [
        m("Rashid has had no sleep for two days. He ___ very tired.", ["must be", "can't be", "might not be", "mustn't be"], "Strong evidence that it's true: must."),
        m("That ___ be the right bus. It says 'Airport' and we're going to the beach.", ["can't", "must", "might", "should"], "Evidence that it's not true: can't."),
        m("I don't know where Laila is. She ___ be at the gym.", ["might", "must", "can't", "mustn't"], "A possibility: might."),
        m("You've just eaten a big lunch. You ___ be hungry again!", ["can't", "must", "might", "may"], "Not logical: can't."),
        m("Everyone is wearing coats. It ___ be cold outside.", ["must", "can't", "mustn't", "couldn't"], "Clear evidence: must."),
        f("He speaks Spanish perfectly. He ___ have lived in Spain. Type the modal.", "must", "Strong evidence: must (have lived)."),
        f("I'm not sure, but the answer ___ be 42. Type a modal of possibility.", "might|may|could", "Uncertain: might, may or could."),
        tf("'Can't' expresses that something is almost certainly not true.", true, "Can't = I'm sure it's impossible."),
        m("Which modal shows the most certainty?", ["must", "might", "may", "could"], "Must is the strongest positive deduction."),
        m("The phone is ringing but nobody answers. They ___ be out.", ["may", "can't", "mustn't", "must not to"], "A possible explanation: may.")
      ]),
      T("Evidence and Conclusions", "Read the clue and choose the best deduction.", [
        m("Clue: There's a wet umbrella by the door. Deduction:", ["It must be raining.", "It can't be raining.", "It mustn't be raining.", "It must rains."], "The wet umbrella is strong evidence."),
        m("Clue: Badr's car isn't outside his house. Deduction:", ["He can't be at home.", "He must be at home.", "He mustn't be at home.", "He can be at home now."], "Evidence against: can't."),
        m("Clue: Noor is smiling and holding her exam results. Deduction:", ["She must have good marks.", "She can't have good marks.", "She must has good marks.", "She mustn't have good marks."], "Strong positive evidence."),
        m("Clue: The restaurant is completely empty at 8 p.m. Deduction:", ["The food might not be very good.", "The food must to be bad.", "The food can't be not good.", "The food mustn't be good."], "A possible explanation: might not."),
        mt("Match each clue with the best deduction.", [["He's yawning all the time.", "He must be tired."], ["She's just come back from a month in Paris.", "She can't be tired of travelling yet."], ["I can hear music from his room.", "He might be listening to the radio."], ["The baby is crying and it's lunchtime.", "She must be hungry."]], "Match the strength of the evidence to the modal."),
        f("Clue: Hamad is wearing a school uniform on Friday. He ___ be going to a school event. Type a modal of possibility.", "might|may|could", "Possible, not certain."),
        f("Clue: Muna got 100% on every test. She ___ be a very good student. Type the modal.", "must", "Strong evidence: must."),
        tf("If you have strong evidence that something is true, you should use 'might'.", false, "Strong evidence: must."),
        c("Look at all those people. The concert mustn't be finished yet.", "Look at all those people. The concert can't be finished yet.", "Negative deduction: can't."),
        m("Clue: The lights are off and the curtains are closed. Deduction:", ["They may be asleep.", "They must are asleep.", "They can't be sleep.", "They mustn't be asleep."], "A possible explanation: may be asleep.")
      ]),
      T("Present Actions and States", "Use modal + be, modal + be + -ing, or modal + verb.", [
        m("Listen! Someone ___ the piano upstairs.", ["must be playing", "must play now", "must be play", "must playing"], "An action happening now: must be + -ing."),
        m("He's not answering. He ___ a shower.", ["might be having", "might have", "might be have", "might having"], "Possibly happening now: might be + -ing."),
        m("They ___ near here. I see them at the shop every day.", ["must live", "must be live", "must living", "must lives"], "A general fact: must + base verb."),
        m("She ___ English. She never speaks it.", ["might not know", "might not knows", "mustn't know", "can't be know"], "Possible negative: might not + base verb."),
        m("You ___ serious! That's a terrible idea.", ["can't be", "mustn't be", "must not to be", "can't being"], "Can't be = I don't believe it."),
        f("The children are very quiet. They ___ (must / sleep). Type the answer.", "must be sleeping", "Action now: must be + -ing."),
        f("He has three cars and a big house. He ___ (must / earn) a lot of money. Type the answer.", "must earn", "A general state: must + base verb."),
        tf("'She must be studying' is about an action happening now.", true, "Must be + -ing = happening now."),
        c("He might be work in the garden.", "He might be working in the garden.", "Action now: might be + -ing."),
        c("They can't knowing the answer.", "They can't know the answer.", "Can't + base verb.")
      ]),
      T("Fact, Certainty or Possibility?", "Choose the sentence that matches what the speaker knows.", [
        m("The speaker knows for a fact that Ali is at school. Which sentence?", ["Ali is at school.", "Ali must be at school.", "Ali might be at school.", "Ali can't be at school."], "A known fact needs no modal."),
        m("The speaker is guessing, with strong evidence. Which sentence?", ["She must be Ahmed's sister. They look so alike.", "She is Ahmed's sister. I met her parents.", "She might be his sister, or his cousin.", "She can't be his sister."], "Strong evidence: must."),
        m("The speaker has no real evidence. Which sentence?", ["The parcel might arrive today.", "The parcel must arrive today.", "The parcel arrives today.", "The parcel can't arrive today."], "No evidence: might."),
        m("Choose the sentence with the same meaning: 'I'm sure he isn't Omani.'", ["He can't be Omani.", "He mustn't be Omani.", "He might not be Omani.", "He must not to be Omani."], "Can't = sure it's not true."),
        m("Choose the sentence with the same meaning: 'Perhaps she is busy.'", ["She may be busy.", "She must be busy.", "She can't be busy.", "She is busy."], "Perhaps = may."),
        f("Rewrite: 'I'm sure this is your bag.' This ___ be your bag. Type the modal.", "must", "Sure it's true: must."),
        f("Rewrite: 'It's possible that the bank is closed.' The bank ___ be closed. Type the modal.", "might|may|could", "Possible: might, may or could."),
        tf("'He may be at home' and 'He might be at home' have almost the same meaning.", true, "Both express possibility."),
        c("I'm sure she's not lying. She mustn't be lying.", "I'm sure she's not lying. She can't be lying.", "Negative deduction: can't."),
        b("Put the words in order.", "That can't be the right answer.", "Subject + can't + be + complement.")
      ]),
      T("The Detective: Mixed Challenge", "Read each sentence carefully. Choose, type or correct the answer.", [
        f("The window is broken and there's a ball on the floor. Someone ___ have kicked it through the window. Type the modal.", "must", "Strong evidence: must have."),
        f("The teacher isn't in her classroom. She ___ be in the staff room, but I'm not sure. Type a modal of possibility.", "might|may|could", "Uncertain: might, may or could."),
        f("He ___ be the new manager. He's only sixteen! Type the modal.", "can't|cannot", "Impossible: can't."),
        c("They must to be very proud of their son.", "They must be very proud of their son.", "No to after must."),
        c("It mustn't be Friday today. The shops are open.", "It can't be Friday today. The shops are open.", "Negative deduction: can't."),
        c("She might be cook dinner now.", "She might be cooking dinner now.", "Action now: might be + -ing."),
        b("Put the words in order.", "He must be waiting for the bus.", "Must be + -ing for an action now."),
        b("Put the words in order.", "She might not know about the meeting.", "Might not + base verb."),
        cs("Correct the capital letter and the question mark: could that be our teacher at the door", "Could that be our teacher at the door?", "Capital C and a question mark."),
        m("Which sentence is correct?", ["The shop can't be closed. The lights are on and people are inside.", "The shop mustn't be closed. The lights are on and people are inside.", "The shop can't closed. The lights are on and people are inside.", "The shop must be not closed. The lights are on and people are inside."], "Can't + be for a negative deduction.")
      ])
    ]
  };
})(window.EPZ_HARD);
