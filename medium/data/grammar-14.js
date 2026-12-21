/* Medium Level / Grammar / Part 14: Linking Words and Conjunctions */
(function (E) {
  var h = E.h, m = h.m, tf = h.tf, f = h.f, c = h.c, cs = h.cs, ms = h.ms, b = h.b, mt = h.mt, T = h.T;
  E.parts["grammar-14"] = {
    learn: [
      { k: "intro", kick: "What are they?", e: "🔗", h: "Linking words and conjunctions", p: ["**Linking words** (connectors) join ideas inside a sentence or between sentences. They show **how** the ideas are related: adding, contrast, reason, result or order.", "Good linking words make your writing clear and easy to follow."], ex: [["I was tired, **but** I finished my homework.", "contrast"], ["It was raining, **so** we stayed at home.", "result"], ["**Although** the test was hard, I passed.", "contrast"]] },
      { k: "table", kick: "The big picture", h: "Five jobs of linking words", head: ["Job", "Linking words"], rows: [["**adding**", "and, also, as well as, in addition, moreover"], ["**contrast**", "but, although, however, despite, while"], ["**reason**", "because, because of, since, as"], ["**result**", "so, therefore, as a result"], ["**order**", "first, then, after that, finally"]] },
      { k: "table", kick: "Short conjunctions", h: "and, but, or, so", head: ["Word", "Use", "Example"], rows: [["**and**", "adds a similar idea", "I like reading **and** drawing."], ["**but**", "shows a contrast", "The phone is nice, **but** it's expensive."], ["**or**", "gives a choice", "Do you want tea **or** coffee?"], ["**so**", "shows a result", "I was hungry, **so** I made a sandwich."]], note: "Put a **comma** before but and so when they join two full sentences." },
      { k: "table", kick: "Contrast", h: "although, however, despite", head: ["Word", "Grammar", "Example"], rows: [["**although / though**", "+ subject + verb", "**Although** it was cold, we went swimming."], ["**however**", "starts a new sentence, then a comma", "It was cold. **However**, we went swimming."], ["**despite / in spite of**", "+ noun or verb-ing", "**Despite the cold**, we went swimming. **Despite being** tired, she ran."], ["**while / whereas**", "compares two different things", "My brother likes football, **while** I prefer tennis."]], note: "Never use **although** and **but** in the same sentence." },
      { k: "table", kick: "Reason and result", h: "because or because of? so or therefore?", head: ["Word", "Grammar", "Example"], rows: [["**because / since / as**", "+ subject + verb", "We stayed inside **because it was** raining."], ["**because of**", "+ noun", "We stayed inside **because of the rain**."], ["**so**", "joins two parts with a comma", "It was raining, **so** we stayed inside."], ["**therefore / as a result**", "starts a new sentence, then a comma", "It was raining. **Therefore**, we stayed inside."]], note: "**because** gives the **reason**; **so** gives the **result**." },
      { k: "table", kick: "Adding ideas", h: "also, as well as, in addition, moreover", head: ["Word", "Position", "Example"], rows: [["**also**", "before the main verb, after be", "She **also** speaks French. He is **also** a teacher."], ["**as well as**", "+ noun or verb-ing", "**As well as** football, he plays tennis."], ["**in addition / moreover**", "start of a sentence + comma (formal)", "The hotel is cheap. **Moreover**, it is near the beach."]] },
      { k: "examples", kick: "Order", h: "Linking words for steps and stories", items: [["**First**, wash the rice.", "the first step"], ["**Then** / **Next**, put it in the pot.", "the next step"], ["**After that**, add water and salt.", "another step"], ["**Finally**, cook it for 20 minutes.", "the last step"]] },
      { k: "table", kick: "Punctuation", h: "Where do the commas go?", head: ["Pattern", "Example"], rows: [["Sentence**,** but / so + sentence.", "I studied hard**, so** I passed."], ["Although + clause**,** main clause.", "Although I studied**,** I failed."], ["Main clause + although + clause. (no comma)", "I failed although I studied."], ["Sentence**. However,** sentence.", "I studied**. However,** I failed."]] },
      { k: "passage", kick: "In context", h: "My first job", text: "Last summer I worked in my uncle's shop. **At first**, it was difficult **because** I didn't know the prices. **However**, my uncle was very patient, **so** I learned quickly.\n**Although** the hours were long, I enjoyed the work. **As well as** serving customers, I helped with the accounts. **In addition**, I improved my English **because of** the tourists. **Finally**, at the end of the summer, my uncle gave me a bonus!", p: "Order (At first, Finally), reason (because, because of), contrast (However, Although), result (so), adding (As well as, In addition)." },
      { k: "mistakes", h: "Watch out for these", items: [["Although it was late, but we kept working.", "Although it was late, we kept working.", "Don't use although and but together."], ["We stayed home because the rain.", "We stayed home **because of** the rain.", "because of + noun."], ["Despite it was cold, we swam.", "**Although** it was cold, we swam. / **Despite the cold**, we swam.", "despite + noun, not a clause."], ["I was tired, however I finished.", "I was tired. **However,** I finished.", "however starts a new sentence (or follows a semicolon) and needs a comma."], ["She is also clever and also kind.", "She is clever **and** kind.", "Don't repeat also; use and."], ["I was hungry, because I ate.", "I was hungry, **so** I ate.", "The second part is the result: so."]] },
      { k: "tip", h: "Quick tips", items: ["**because / although** + a clause (subject + verb). **because of / despite** + a noun or -ing.", "**however, therefore, moreover, in addition** usually start a new sentence and need a **comma**.", "**because** = the reason, **so** = the result.", "One linking word is enough: never **although ... but**."] },
      { k: "practice", h: "Short practice", p: "Choose or type the answer, then check.", qs: [m("I was tired, ___ I went to bed early.", ["so", "because", "although"], "The result: so."), m("___ the rain, the match continued.", ["Despite", "Although", "However"], "despite + noun."), f("We stayed home because ___ the storm. Type one word.", "of", "because of + noun."), c("Although she was ill, but she came to school.", "Although she was ill, she came to school.", "Don't use but with although."), m("It was expensive. ___, I bought it.", ["However", "Because", "Despite"], "Contrast, new sentence: However,.")] }
    ],
    tests: [
      T("What is the job of the linking word?", "Choose the best linking word.", [
        m("I like tea ___ coffee.", ["and", "but", "so"], "Adding a similar idea: and."),
        m("The car is fast, ___ it is very expensive.", ["but", "so", "or"], "Contrast: but."),
        m("Would you like rice ___ bread?", ["or", "so", "but"], "A choice: or."),
        m("It was late, ___ we took a taxi.", ["so", "but", "or"], "A result: so."),
        m("We went inside ___ it was raining.", ["because", "so", "but"], "A reason: because."),
        m("___, wash your hands. Then start cooking.", ["First", "Finally", "However"], "The first step: First."),
        mt("Match each linking word with its job.", [["however", "contrast"], ["therefore", "result"], ["moreover", "adding"], ["because", "reason"]], "Five jobs: adding, contrast, reason, result, order."),
        tf("'Finally' shows the last step.", true, "Finally = the last step."),
        tf("'because' introduces a result.", false, "because introduces a reason; so introduces a result."),
        f("I wanted to go out, ___ I had too much homework. (contrast) Type one word.", "but", "Contrast: but.")
      ]),
      T("Contrast: although, however, despite", "Choose or type the correct contrast word.", [
        m("___ it was cold, we went to the beach.", ["Although", "Despite", "However"], "although + subject + verb."),
        m("___ the cold weather, we went to the beach.", ["Despite", "Although", "But"], "despite + noun."),
        m("The test was hard. ___, everyone passed.", ["However", "Although", "Despite"], "New sentence + comma: However."),
        m("___ being tired, she finished the race.", ["Despite", "Although", "However"], "despite + verb-ing."),
        m("My sister loves maths, ___ I prefer art.", ["while", "despite", "because of"], "Comparing two different things: while."),
        f("___ he was ill, he came to school. Type one word (contrast + clause).", "Although|Though", "although + subject + verb."),
        f("In spite ___ the noise, I slept well. Type one word.", "of", "in spite of + noun."),
        f("I didn't study. ___, I passed the test. Type one word.", "However", "New sentence + comma: However."),
        b("Put the words in order.", "Although it was late, we kept playing.", "Although + clause, main clause."),
        b("Put the words in order.", "Despite the rain, the match continued.", "Despite + noun, main clause.")
      ]),
      T("Reason, result and adding", "Choose the linking word that fits the grammar.", [
        m("We stayed at home ___ the storm.", ["because of", "because", "so"], "because of + noun."),
        m("We stayed at home ___ it was stormy.", ["because", "because of", "despite"], "because + subject + verb."),
        m("The road was closed. ___, we were late.", ["As a result", "Because", "Although"], "A result, new sentence: As a result,."),
        m("He trained every day. ___, he won the race.", ["Therefore", "Despite", "Because of"], "A result: Therefore,."),
        m("___ English, she speaks Arabic and French.", ["As well as", "Also", "Moreover"], "as well as + noun."),
        m("The hotel is cheap. ___, it is close to the beach.", ["Moreover", "Because", "Although"], "Adding a formal idea: Moreover,."),
        m("She plays the piano. She ___ sings.", ["also", "as well as", "in addition"], "also goes before the main verb."),
        f("I was hungry, ___ I made a sandwich. (result) Type one word.", "so", "A result: so."),
        f("The flight was cancelled because ___ the fog. Type one word.", "of", "because of + noun."),
        tf("'In addition' usually starts a sentence and is followed by a comma.", true, "In addition, ...")
      ]),
      T("Find and fix the mistakes", "Correct the linking word mistakes.", [
        c("Although it was late, but we kept working.", "Although it was late, we kept working.", "Don't use although and but together."),
        c("We stayed home because the rain.", "We stayed home because of the rain.", "because of + noun."),
        c("Despite it was cold, we swam.", "Despite the cold, we swam.|Although it was cold, we swam.|In spite of the cold, we swam.", "despite + noun; although + clause."),
        c("I was hungry, because I ate a sandwich.", "I was hungry, so I ate a sandwich.", "The second part is a result: so."),
        c("She is also clever and also kind.", "She is clever and kind.", "Join with and; don't repeat also."),
        c("Because of it was hot, we stayed inside.", "Because it was hot, we stayed inside.", "because + clause."),
        cs("I was tired, however I finished my work.", "I was tired. However, I finished my work.|I was tired; however, I finished my work.", "however starts a new sentence (or follows a semicolon) and takes a comma."),
        m("Which sentence is correct?", ["He failed although he studied.", "He failed, although, he studied.", "He failed although but he studied."], "Main clause + although + clause: no comma."),
        m("Which sentence is correct?", ["It was raining, so we stayed inside.", "It was raining so, we stayed inside.", "It was raining, so, we stayed inside."], "Comma before so."),
        tf("'Despite feeling ill, she went to work.' is correct.", true, "despite + verb-ing.")
      ]),
      T("Linking words in a story", "Read the story and complete or correct it.", [
        f("At ___, the job was difficult. (the beginning) Type one word.", "first", "At first = at the beginning."),
        f("It was difficult ___ I didn't know the prices. (reason) Type one word.", "because|as|since", "A reason + clause: because."),
        f("My uncle was patient, ___ I learned quickly. (result) Type one word.", "so", "A result: so."),
        f("___ the hours were long, I enjoyed the work. (contrast + clause) Type one word.", "Although|Though", "although + clause."),
        f("As well ___ serving customers, I helped with the accounts. Type one word.", "as", "as well as + verb-ing."),
        f("I improved my English because ___ the tourists. Type one word.", "of", "because of + noun."),
        f("___, my uncle gave me a bonus. (the last event) Type one word.", "Finally", "The last event: Finally."),
        c("Despite I was tired, I enjoyed every day.", "Although I was tired, I enjoyed every day.|Though I was tired, I enjoyed every day.|Despite being tired, I enjoyed every day.", "despite + noun or -ing; although + clause."),
        c("The shop was busy. However I stayed calm.", "The shop was busy. However, I stayed calm.", "However + comma."),
        m("Which sentence shows a result?", ["The tourists spoke English, so I practised a lot.", "Although the tourists spoke English, I was shy.", "As well as tourists, local people came."], "so introduces a result.")
      ])
    ]
  };
})(window.EPZ_MEDIUM);
