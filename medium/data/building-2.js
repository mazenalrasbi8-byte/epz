/* Medium Level / Build Sentences / Part 2: Joining Ideas with Conjunctions */
(function (E) {
  var h = E.h, m = h.m, tf = h.tf, f = h.f, c = h.c, cs = h.cs, ms = h.ms, b = h.b, mt = h.mt, T = h.T;
  E.parts["building-2"] = {
    learn: [
      { k: "intro", kick: "Building skill", e: "🔗", h: "Joining ideas", p: ["**Linking words** join ideas and show how they are connected: **adding** an idea, showing **contrast**, giving a **reason**, or showing a **result**.", "Using the right linking word makes your meaning clear. Each type has its own grammar and punctuation, so learning them carefully prevents many mistakes."], ex: [["It was raining, **but** we went out.", "contrast"], ["We stayed home **because** it was raining.", "reason"], ["It was raining. **Therefore**, the match was cancelled.", "result"]] },
      { k: "table", kick: "Coordinating conjunctions", h: "FANBOYS: join two independent clauses", head: ["Word", "Meaning", "Example"], rows: [["**and**", "adds", "I washed the car, **and** my brother cleaned the windows."], ["**but**", "contrast", "The phone is cheap, **but** the camera is excellent."], ["**so**", "result", "I was hungry, **so** I made a sandwich."], ["**or**", "choice", "We can walk, **or** we can take a taxi."], ["**yet**", "surprising contrast", "He trained every day, **yet** he lost the race."]], note: "FANBOYS = For, And, Nor, But, Or, Yet, So. Put a **comma before** them when they join two full clauses." },
      { k: "table", kick: "Subordinating conjunctions", h: "Reason, contrast and time", head: ["Word", "Meaning", "Example"], rows: [["**because / since / as**", "reason", "We left early **because** the road was busy."], ["**although / even though**", "contrast", "**Although** it was late, the shop was open."], ["**while / whereas**", "contrast between two things", "Ali likes maths, **while** his brother prefers art."], ["**while / when**", "time", "**While** I was cooking, the lights went out."]] },
      { k: "table", kick: "Linking adverbs", h: "However and therefore", head: ["Word", "Meaning", "Punctuation", "Example"], rows: [["**however**", "contrast", "full stop or semicolon before, comma after", "The test was hard. **However,** most students passed."], ["**therefore**", "result", "full stop or semicolon before, comma after", "The road was flooded. **Therefore,** the school closed."], ["**as a result**", "result", "same as therefore", "He trained hard. **As a result,** he won."], ["**moreover / in addition**", "adds", "same as however", "The phone is fast. **Moreover,** it is cheap."]], note: "However and therefore **cannot** join two clauses with only a comma: ~~It was hard, however we passed.~~" },
      { k: "table", kick: "Despite and in spite of", h: "Contrast + a noun or -ing", head: ["Pattern", "Example"], rows: [["**despite** + noun", "**Despite the rain,** we played."], ["**in spite of** + noun", "**In spite of the heat,** they finished the race."], ["**despite** + verb-ing", "**Despite feeling** tired, he finished his homework."], ["**despite the fact that** + clause", "**Despite the fact that** it rained, we played."]], note: "Despite is **not** followed directly by a clause: ~~Despite it was raining~~ → **Although** it was raining / **Despite the rain**." },
      { k: "examples", kick: "Same idea, different linkers", h: "Contrast in four ways", items: [["The exam was difficult, **but** I passed.", "but + clause"], ["**Although** the exam was difficult, I passed.", "although + clause"], ["The exam was difficult. **However,** I passed.", "full stop + however,"], ["**Despite the difficult exam,** I passed.", "despite + noun phrase"]] },
      { k: "steps", kick: "Strategy", h: "Choosing the right linker", q: "Join: 'Prices went up.' + 'People still bought the new phone.'", items: [["Find the relationship", "Surprising result → **contrast**."], ["Pick a linker", "although, but, however, despite..."], ["Check the grammar after it", "although + clause; despite + noun."], ["Write it", "**Although** prices went up, people still bought the new phone. / **Despite the higher prices,** people still bought the new phone."]] },
      { k: "mistakes", h: "Common mistakes", items: [["Despite it was raining, we played.", "**Despite the rain** / **Although it was raining**, we played.", "Despite + noun, although + clause."], ["The test was hard, however I passed.", "The test was hard. **However,** I passed.", "However needs a full stop (or semicolon) before it."], ["Although it was late but the shop was open.", "**Although** it was late, the shop was open.", "Do not use although and but together."], ["I was tired so, I slept.", "I was tired, **so** I slept.", "The comma goes before so."]] },
      { k: "tip", h: "Practical tips", items: ["Learn each linker with its **grammar**: although + clause, despite + noun, however + comma.", "**because** gives a reason; **so / therefore** give a result.", "Don't overuse **and**. Try but, so, although, however.", "In formal writing, **however**, **therefore** and **moreover** sound more academic."] },
      { k: "practice", h: "Sentence-building practice", p: "Build or choose the sentence, then check.", qs: [b("Build the sentence.", "Despite the heat, they finished the race.", "Despite + noun + comma."), b("Build the sentence.", "I was hungry, so I made a sandwich.", "Comma + so."), m("The road was closed. ___, we took another route.", ["Therefore", "Although", "Despite"], "A result: therefore."), m("___ it was cold, he didn't wear a jacket.", ["Although", "Despite", "However"], "Although + clause."), c("Despite it was late, we continued.", "Despite the late hour, we continued.|Although it was late, we continued.", "Despite + noun / although + clause.")] }
    ],
    tests: [
      T("And, But, So, Or", "Join the ideas with the right coordinating conjunction.", [
        m("I wanted to go to the beach, ___ it was too windy.", ["but", "so", "and", "or"], "Contrast: but."),
        m("It was getting dark, ___ we turned on the lights.", ["so", "but", "or", "yet"], "Result: so."),
        m("You can pay by card, ___ you can pay in cash.", ["or", "so", "but", "yet"], "Choice: or."),
        b("Build the sentence.", "He studied all night, yet he still failed the test.", "Comma + yet (surprising contrast)."),
        m("He studied all night, ___ he still failed the test.", ["yet", "so", "or", "and so"], "Surprising contrast: yet."),
        b("Build the sentence.", "I was very thirsty, so I drank two glasses of water.", "Comma + so (result)."),
        b("Build the sentence.", "The car is old, but it never breaks down.", "Comma + but (contrast)."),
        b("Build the sentence.", "We can watch a film, or we can play chess.", "Comma + or (choice)."),
        b("Build the sentence.", "Mazin cooked dinner, and his brother washed the dishes.", "Comma + and."),
        c("I was tired so, I went to bed early.", "I was tired, so I went to bed early.", "The comma goes before so.")
      ]),
      T("Because, Although and While", "Use subordinating conjunctions for reason, contrast and time.", [
        m("We didn't go out ___ it was too hot.", ["because", "although", "while", "or"], "Reason: because."),
        m("___ the test was difficult, most students passed.", ["Although", "Because", "So", "Or"], "Contrast: although."),
        m("Hamad likes football, ___ his brother prefers swimming.", ["while", "because", "so", "unless"], "Contrast between two people: while."),
        m("___ I was waiting for the bus, I read a book.", ["While", "Because", "Although", "So"], "Time: while."),
        b("Build the sentence.", "I'm staying at home since I have a cold.", "Since = because."),
        b("Build the sentence.", "Although the shop was small, it sold everything.", "Although-clause + comma."),
        b("Build the sentence.", "We cancelled the picnic because it was raining.", "Main clause + because."),
        b("Build the sentence.", "My father drinks coffee, while my mother prefers tea.", "While = contrast."),
        b("Build the sentence.", "Even though he was nervous, he gave a great speech.", "Even though + clause + comma."),
        c("Although it was late, but we kept working.", "Although it was late, we kept working.", "Don't use although and but together.")
      ]),
      T("However and Therefore", "Use linking adverbs with the correct punctuation.", [
        m("The hotel was expensive. ___, it was very comfortable.", ["However", "Therefore", "Because", "So"], "Contrast: however."),
        m("It rained all night. ___, the roads were flooded.", ["Therefore", "However", "Although", "But"], "Result: therefore."),
        b("Build the sentence.", "It was too windy. Therefore, the boat trip was cancelled.", "Full stop + Therefore + comma."),
        m("The phone has a great camera. ___, its battery lasts two days.", ["Moreover", "However", "Therefore", "Although"], "Adding: moreover."),
        ms("Choose the correctly punctuated sentence.", ["The film was long. However, it was exciting.", "The film was long, however it was exciting.", "The film was long however, it was exciting.", "The film was long. However it, was exciting."], "Full stop + However + comma."),
        b("Build the sentence.", "The road was closed. Therefore, we took the coast road.", "Full stop + Therefore + comma."),
        b("Build the sentence.", "The test was hard. However, everyone passed.", "Full stop + However + comma."),
        b("Build the sentence.", "He trained every day. As a result, he won the gold medal.", "As a result + comma."),
        b("Build the sentence.", "The laptop is light. Moreover, it is very fast.", "Moreover + comma."),
        cs("Correct the punctuation: The bus was late, therefore we missed the start.", "The bus was late. Therefore, we missed the start.", "Therefore needs a full stop before it and a comma after it.")
      ]),
      T("Despite and In Spite Of", "Use despite and in spite of with nouns and -ing forms.", [
        m("___ the rain, the match continued.", ["Despite", "Although", "However", "Because"], "Despite + noun."),
        b("Build the sentence.", "In spite of feeling nervous, he answered every question.", "In spite of + -ing."),
        m("___ feeling ill, he went to school.", ["Despite", "Although", "However", "Because"], "Despite + -ing."),
        m("Which is correct?", ["Despite the noise, I fell asleep.", "Despite it was noisy, I fell asleep.", "Despite of the noise, I fell asleep.", "Despite that noisy, I fell asleep."], "Despite + noun, no of."),
        m("Rewrite: 'Although he was tired, he finished the race.' → '___ tired, he finished the race.'", ["Despite being", "Despite he was", "Although being", "In spite he was"], "Despite + being."),
        b("Build the sentence.", "Despite the traffic, we arrived on time.", "Despite + noun + comma."),
        b("Build the sentence.", "In spite of the cold, they swam in the sea.", "In spite of + noun + comma."),
        b("Build the sentence.", "Despite studying hard, he found the exam difficult.", "Despite + -ing."),
        b("Build the sentence.", "We enjoyed the trip despite the bad weather.", "Main clause + despite + noun."),
        c("Despite it was very hot, we played football.", "Despite the heat, we played football.|Although it was very hot, we played football.|Despite the fact that it was very hot, we played football.", "Despite + noun, or although + clause.")
      ]),
      T("Linking Ideas: Mixed Challenge", "Build, choose or correct the sentences.", [
        b("Build the sentence.", "Although I set two alarms, I woke up late.", "Contrast with although."),
        b("Build the sentence.", "The flight was delayed. As a result, we missed our connection.", "Result + comma."),
        b("Build the sentence.", "Despite her fear of heights, she climbed the mountain.", "Despite + noun phrase."),
        b("Build the sentence.", "I'm learning Spanish because I want to travel to Spain.", "Reason: because."),
        b("Build the sentence.", "Some students walk to school, whereas others take the bus.", "Whereas = contrast between two groups."),
        c("The test was hard, however I passed it.", "The test was hard. However, I passed it.|The test was hard, but I passed it.", "However needs a full stop before it."),
        c("In spite of it was late, the shop was open.", "In spite of the late hour, the shop was open.|Although it was late, the shop was open.", "In spite of + noun."),
        cs("Add the missing commas: It was late so we took a taxi but the driver got lost.", "It was late, so we took a taxi, but the driver got lost.", "Commas before so and but."),
        mt("Match each linker with its meaning.", [["therefore", "result"], ["however", "contrast"], ["because", "reason"], ["moreover", "adding information"]], "Linkers show relationships."),
        m("Which sentence is correct?", ["Although it was expensive, the phone sold well.", "Although it was expensive, but the phone sold well.", "Despite it was expensive, the phone sold well.", "However it was expensive, the phone sold well."], "Although + clause, no but.")
      ])
    ]
  };
})(window.EPZ_MEDIUM);
