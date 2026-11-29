/* Medium Level / Grammar / Part 5: Modal Verbs */
(function (E) {
  var h = E.h, m = h.m, tf = h.tf, f = h.f, c = h.c, cs = h.cs, b = h.b, mt = h.mt, T = h.T;
  E.parts["grammar-5"] = {
    learn: [
      { k: "intro", kick: "What are they?", e: "🧭", h: "Modal verbs", p: ["**Modal verbs** add meaning to the main verb. They show **ability**, **advice**, **obligation**, **prohibition**, **permission** and **possibility**.", "The main modal verbs are **can, could, should, must, may, might** and **will/would**. **Have to** works like a modal but is a normal verb."], ex: [["You **should** study regularly.", "advice"], ["Students **must** follow the rules.", "strong obligation"], ["It **might** rain tomorrow.", "possibility"]] },
      { k: "table", kick: "Grammar rules", h: "How modals work", head: ["Rule", "Example"], rows: [["modal + **base verb** (no to)", "She can **swim**. (not ~~can to swim~~)"], ["no **-s** with he/she/it", "He **must** go. (not ~~musts~~)"], ["negative: modal + **not**", "You **shouldn't** worry. We **can't** stay."], ["question: modal + subject + verb", "**Can** you help me? **Should** I call him?"]], note: "**Have to** is different: it changes for the subject and needs do/does in questions and negatives: She **has to** leave. **Does** she **have to** leave? She **doesn't have to** leave." },
      { k: "table", kick: "Ability", h: "Can and could", head: ["Use", "Example"], rows: [["present ability: **can / can't**", "Hassan **can** speak three languages."], ["past ability: **could / couldn't**", "I **couldn't** swim when I was six."], ["polite request: **could**", "**Could** you open the window, please?"], ["permission: **can / could / may**", "**May** I leave early today?"]] },
      { k: "table", kick: "Advice", h: "Should and shouldn't", head: ["Use", "Example"], rows: [["giving advice", "You **should** drink more water in summer."], ["saying something is a bad idea", "You **shouldn't** stay up so late."], ["asking for advice", "What **should** I do? **Should** I tell the teacher?"]], note: "**Should** is softer than must. It is your opinion, not a rule." },
      { k: "table", kick: "Obligation and prohibition", h: "Must, mustn't, have to, don't have to", head: ["Form", "Meaning", "Example"], rows: [["**must**", "strong obligation (often the speaker's feeling or a written rule)", "Drivers **must** wear a seatbelt."], ["**have to**", "obligation from outside (rules, situations)", "I **have to** wear a uniform at school."], ["**mustn't**", "**prohibition**: it is not allowed", "You **mustn't** use your phone during the exam."], ["**don't have to**", "**no obligation**: it is not necessary", "You **don't have to** bring lunch. Food is provided."]], note: "**Mustn't** and **don't have to** are very different! Mustn't = don't do it. Don't have to = you can do it if you want, but it isn't necessary." },
      { k: "table", kick: "Possibility", h: "May, might, could", head: ["Form", "Example"], rows: [["**may** (about 50%)", "The flight **may** be late because of the storm."], ["**might** (less sure)", "I **might** go to the beach, but I'm not sure."], ["**could** (it is possible)", "Take an umbrella. It **could** rain."], ["**might not / may not**", "He **might not** come to the party."]], note: "Do not use **can** for a possibility about one future event: ~~It can rain tomorrow~~ → It **might** rain tomorrow." },
      { k: "examples", kick: "Compare", h: "Similar meanings, different strength", items: [["You **must** see a doctor. → You **should** see a doctor.", "must is stronger than should"], ["I **have to** finish this today. → I **don't have to** finish it today.", "obligation → no obligation"], ["You **mustn't** touch that wire.", "prohibition: danger"], ["It **will** rain. → It **might** rain.", "certain → possible"]] },
      { k: "passage", kick: "In context", h: "Rules for the science lab", text: "Welcome to the lab. Before you start, you **must** read the safety card. You **have to** wear goggles at all times, and you **mustn't** eat or drink near the equipment. You **don't have to** wear a lab coat today because we are only using water.\nIf you feel unwell, you **should** tell me immediately. Some experiments **might** take longer than expected, so you **may** need to stay a few minutes after the bell.", p: "Notice the difference: must / have to (obligation), mustn't (not allowed), don't have to (not necessary), should (advice), might / may (possibility)." },
      { k: "mistakes", h: "Watch out for these", items: [["She can to play the piano.", "She can **play** the piano.", "No 'to' after a modal."], ["He musts finish his work.", "He **must** finish his work.", "Modals never take -s."], ["You don't have to smoke in the hospital.", "You **mustn't** smoke in the hospital.", "It is not allowed, so use mustn't."], ["Do you should go?", "**Should** you go?", "Modals make questions without do."], ["It can rain later.", "It **might** rain later.", "Use might / may / could for a possibility."]] },
      { k: "tip", h: "Quick tips", items: ["After every modal: **base verb**, no to, no -s.", "**Mustn't** = forbidden. **Don't have to** = not necessary.", "**Should** gives advice; **must** gives a strong rule.", "For the past, use **had to** (obligation) and **could** (ability): Yesterday I **had to** walk home."] },
      { k: "practice", h: "Short practice", p: "Choose or type the answer, then check.", qs: [m("You ___ drink plenty of water when it's hot.", ["should", "mustn't", "can't"], "Advice: should."), m("You ___ wear a uniform on Fridays. It's optional.", ["don't have to", "mustn't", "must"], "Optional = not necessary: don't have to."), m("Students ___ cheat in exams.", ["mustn't", "don't have to", "might"], "It is not allowed: mustn't."), f("When I was five, I ___ ride a bike. Type the modal for past ability.", "could", "Past ability: could."), c("He can to speak French.", "He can speak French.", "No to after can.")] }
    ],
    tests: [
      T("Ability and Permission", "Choose the correct modal for ability, requests and permission.", [
        m("My little brother ___ read yet. He's only four.", ["can't", "mustn't", "shouldn't", "doesn't have to"], "No ability: can't."),
        m("When I was ten, I ___ run five kilometres.", ["could", "can", "must", "should"], "Past ability: could."),
        m("___ you pass me the salt, please?", ["Could", "Must", "Should", "Have to"], "A polite request: Could."),
        m("___ I use your phone? Mine has no battery.", ["May", "Must", "Should", "Have"], "Asking permission: May."),
        m("Tariq ___ speak English, Arabic and Hindi.", ["can", "cans", "can to", "is can"], "Ability: can + base verb."),
        f("I ___ open the jar. It was too tight. Type the past negative of can.", "couldn't|could not", "Past inability: couldn't."),
        tf("'She can plays the guitar' is correct.", false, "She can play the guitar."),
        m("A: Can I borrow your bike? B: Yes, you ___.", ["can", "must", "should", "have"], "Giving permission: you can."),
        c("Can you to help me with this box?", "Can you help me with this box?", "No to after can."),
        m("Which sentence is a polite request?", ["Could you close the door, please?", "You must close the door.", "You should close the door.", "You might close the door."], "Could you ...? is a polite request.")
      ]),
      T("Advice", "Use should and shouldn't to give advice.", [
        m("You look tired. You ___ go to bed earlier.", ["should", "shouldn't", "mustn't", "can't"], "Advice: should."),
        m("You ___ eat so much fast food. It isn't healthy.", ["shouldn't", "should", "must", "can"], "A bad idea: shouldn't."),
        m("A: I have a terrible toothache. B: You ___ see a dentist.", ["should", "shouldn't", "mustn't", "don't have to"], "Advice: should."),
        m("What ___ I wear for the interview?", ["should", "must to", "do I should", "have"], "Asking for advice: What should I ...?"),
        f("You ___ spend so much time on your phone. Type the negative of should.", "shouldn't|should not", "Advice against something: shouldn't."),
        m("Which is the strongest?", ["You must stop now.", "You should stop now.", "You might stop now.", "You could stop now."], "Must is stronger than should."),
        tf("'Should' is usually a rule from a school or a government.", false, "Should is advice or opinion. Rules use must or have to."),
        b("Put the words in order.", "Should I tell my teacher about the problem?", "Should + subject + base verb?"),
        c("You should to revise every day.", "You should revise every day.", "No to after should."),
        m("A: I failed my driving test. B: You ___ give up. Try again!", ["shouldn't", "should", "must", "can"], "Advice: don't give up = shouldn't.")
      ]),
      T("Obligation and Prohibition", "Choose must, have to, mustn't or don't have to.", [
        m("All passengers ___ wear a seatbelt.", ["must", "mustn't", "don't have to", "might"], "A strong rule: must."),
        m("You ___ park here. It's a hospital entrance.", ["mustn't", "don't have to", "should", "can"], "Not allowed: mustn't."),
        m("You ___ pay. The museum is free on Fridays.", ["don't have to", "mustn't", "must", "have to"], "Not necessary: don't have to."),
        m("My dad ___ get up at 5 a.m. for work.", ["has to", "have to", "must to", "has"], "He has to (obligation, he/she/it)."),
        m("___ we have to bring our books tomorrow?", ["Do", "Must", "Are", "Have"], "Questions with have to use do/does."),
        f("Yesterday I ___ walk home because the bus broke down. Type the past of have to.", "had to", "Past obligation: had to."),
        mt("Match each sentence with its meaning.", [["You mustn't run near the pool.", "It is not allowed."], ["You don't have to come early.", "It is not necessary."], ["You must show your ticket.", "It is a strong rule."], ["You should take a jacket.", "It is good advice."]], "Each modal has a different meaning."),
        tf("'You don't have to talk in the library' means talking is forbidden.", false, "Forbidden = mustn't. Don't have to = not necessary."),
        c("She don't have to wear a uniform.", "She doesn't have to wear a uniform.", "She takes doesn't."),
        m("In Oman, cars ___ drive on the right.", ["have to", "don't have to", "mustn't", "might"], "A law: have to.")
      ]),
      T("Possibility", "Use may, might and could for possibility.", [
        m("Take your umbrella. It ___ rain later.", ["might", "must", "should", "has to"], "Possibility: might."),
        m("I'm not sure. Mazin ___ be at the library.", ["may", "must to", "has to", "should to"], "Possibility: may."),
        m("The match ___ be cancelled because of the storm.", ["could", "can to", "musts", "has"], "Possibility: could."),
        m("Don't wait for me. I ___ be late.", ["might", "must", "should", "can't"], "Possibility: might."),
        f("Hamid ___ not come to the party. He isn't feeling well. Type may or might.", "might|may", "A negative possibility: might not / may not."),
        tf("'It can rain tomorrow' is the best way to talk about tomorrow's weather.", false, "Use might / may / could for one future possibility."),
        m("Which sentence is the least certain?", ["He might come.", "He will come.", "He is coming.", "He must come."], "Might shows the weakest possibility."),
        b("Put the words in order.", "We might go to the beach this weekend.", "Subject + might + base verb + rest."),
        c("They might to visit us next week.", "They might visit us next week.", "No to after might."),
        m("A: Where's Salim? B: I don't know. He ___ be at football practice.", ["could", "must not", "has to", "should not"], "A possible explanation: could.")
      ]),
      T("Rules and Advice: Mixed Challenge", "Choose, type or correct the modal verb.", [
        f("You ___ touch that wire. It's dangerous! Type the modal for prohibition.", "mustn't|must not", "Forbidden and dangerous: mustn't."),
        f("You ___ bring anything. We have all the equipment. Type the phrase for no obligation.", "don't have to|do not have to", "Not necessary: don't have to."),
        f("If you feel sick, you ___ go home. Type the modal for advice.", "should", "Advice: should."),
        c("Students must to switch off their phones.", "Students must switch off their phones.", "No to after must."),
        c("Does she must leave now?", "Does she have to leave now?|Must she leave now?", "Must makes questions without does; have to uses does."),
        b("Put the words in order.", "You don't have to wear a tie on Fridays.", "Subject + don't have to + base verb."),
        cs("Correct the punctuation and capital letter: could you help me please", "Could you help me, please?", "Capital C, a comma before please, and a question mark."),
        m("Which sentence is correct?", ["We had to wait for an hour yesterday.", "We must waited for an hour yesterday.", "We musted wait for an hour yesterday.", "We have to waited for an hour yesterday."], "Past obligation: had to + base verb."),
        m("Sign at the beach: 'Swimming is not allowed after 6 p.m.' This means you ___ swim after 6.", ["mustn't", "don't have to", "might", "should"], "Not allowed: mustn't."),
        tf("'You don't have to come, but you can if you want' is a correct use of don't have to.", true, "Don't have to = it is optional.")
      ])
    ]
  };
})(window.EPZ_MEDIUM);
