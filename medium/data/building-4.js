/* Medium Level / Build Sentences / Part 4: Sentence Transformation */
(function (E) {
  var h = E.h, m = h.m, tf = h.tf, f = h.f, c = h.c, cs = h.cs, ms = h.ms, b = h.b, mt = h.mt, T = h.T;
  E.parts["building-4"] = {
    learn: [
      { k: "intro", kick: "Building skill", e: "🔄", h: "Saying the same thing in a different way", p: ["**Sentence transformation** means rewriting a sentence so that it has a **different structure** but **the same meaning**.", "It is an important skill for exams, and it helps you avoid repeating the same patterns in your writing. You must change the grammar while keeping every idea from the original."], ex: [["Although it was raining, we played. → **Despite the rain**, we played.", "although + clause → despite + noun"], ["Someone stole my bike. → **My bike was stolen.**", "active → passive"]] },
      { k: "table", kick: "Common transformations", h: "Patterns you can use", head: ["From", "To", "Example"], rows: [["**although** + clause", "**despite** + noun / -ing", "Although he was ill → Despite being ill / Despite his illness"], ["**because** + clause", "**because of** + noun", "because it rained → because of the rain"], ["active", "**passive**", "They built the fort in 1650. → The fort was built in 1650."], ["**too** + adjective + to", "**not** + adjective + **enough** + to", "He is too young to drive. → He is not old enough to drive."], ["two sentences", "one sentence with **who / which**", "I met a man. He was a pilot. → I met a man who was a pilot."], ["**It takes** + time + to", "spend + time + -ing", "It takes me an hour to do my homework. → I spend an hour doing my homework."]] },
      { k: "table", kick: "Active and passive", h: "When to use the passive", head: ["Active", "Passive"], rows: [["The workers **built** the bridge in 2010.", "The bridge **was built** in 2010 (by the workers)."], ["People **speak** Arabic in Oman.", "Arabic **is spoken** in Oman."], ["Someone **has stolen** my phone.", "My phone **has been stolen**."], ["They **will open** the museum next year.", "The museum **will be opened** next year."]], note: "Passive = **be** (in the right tense) + **past participle**. Use it when the action is more important than who did it, or when we don't know who did it." },
      { k: "steps", kick: "Strategy", h: "How to transform a sentence", q: "Rewrite with 'despite': 'Although the tickets were expensive, the concert was full.'", items: [["Identify the meaning", "Contrast: expensive tickets, but a full concert."], ["Check the grammar of the new word", "despite + **noun** or **-ing**."], ["Make the noun phrase", "the tickets were expensive → **the expensive tickets** / **the high price of the tickets**."], ["Write and compare", "**Despite the expensive tickets**, the concert was full. Same meaning ✓"]] },
      { k: "examples", kick: "Guided examples", h: "Same meaning, new structure", items: [["The test was so hard that nobody finished. → It was **such a hard test that** nobody finished.", "so + adjective → such a + adjective + noun"], ["I haven't seen him for two years. → **The last time** I saw him **was two years ago**.", "present perfect → past simple"], ["'I am tired,' said Ali. → Ali said **that he was tired**.", "direct → reported speech"], ["Maybe it will rain. → It **might** rain.", "maybe + will → might"], ["You must not smoke here. → Smoking **is not allowed** here.", "modal → passive"]] },
      { k: "table", kick: "Combining sentences", h: "Two ideas, one sentence", head: ["Sentences", "Combined"], rows: [["It was hot. We went swimming.", "**Because** it was hot, we went swimming. / It was hot, **so** we went swimming."], ["He is rich. He is not happy.", "**Although** he is rich, he is not happy. / He is rich, **but** he is not happy."], ["She studied. She passed.", "**After studying**, she passed. / She passed **because** she studied."]] },
      { k: "examples", kick: "Checking the meaning", h: "Does the new sentence really mean the same?", items: [["Original: **Because of** the rain, we stayed in. → ~~Despite the rain, we stayed in.~~", "✗ despite shows contrast, not reason: the meaning changed"], ["Original: He **has lived** here for ten years. → He **moved here ten years ago**.", "✓ same meaning, different tense and structure"], ["Original: The museum **is closed** on Fridays. → ~~They close the museum every day.~~", "✗ an idea (Fridays) is missing"], ["Original: She **can't** swim. → She **is not able to** swim.", "✓ same meaning"]] },
      { k: "mistakes", h: "Common mistakes", items: [["Despite he was ill, he came.", "**Despite being ill** / **Despite his illness**, he came.", "Despite + noun or -ing, not a clause."], ["The fort was build in 1650.", "The fort was **built** in 1650.", "Passive needs the past participle."], ["He is too old enough to drive.", "He is **old enough** to drive.", "Don't mix too and enough."], ["I spend an hour to do my homework.", "I spend an hour **doing** my homework.", "Spend + time + -ing."]] },
      { k: "tip", h: "Practical tips", items: ["Underline every idea in the original, then check each one is in your new sentence.", "Learn the grammar after each key word: despite + noun, because of + noun, spend + -ing.", "Check the **tense** stays the same, unless the structure needs a change.", "Read both sentences aloud: do they really mean the same thing?"] },
      { k: "practice", h: "Sentence-building practice", p: "Build or choose the sentence, then check.", qs: [b("Rewrite in the passive: 'They built the fort in 1650.'", "The fort was built in 1650.", "be + past participle."), b("Rewrite with 'despite': 'Although it rained, we played.'", "Despite the rain, we played.", "Despite + noun."), m("'He is too young to drive' means ___.", ["He is not old enough to drive.", "He is old enough to drive.", "He drives too much."], "Too young = not old enough."), m("Which sentence means the same as 'Maybe it will snow'?", ["It might snow.", "It must snow.", "It snowed."], "Might = maybe will.")] }
    ],
    tests: [
      T("Although, Despite and Because Of", "Rewrite the sentences without changing the meaning.", [
        b("Rewrite with 'despite': 'Although it was very hot, they played football.'", "Despite the heat, they played football.", "Despite + noun."),
        b("Rewrite with 'because of': 'The flight was delayed because the weather was bad.'", "The flight was delayed because of the bad weather.", "Because of + noun phrase."),
        b("Rewrite with 'although': 'Despite his injury, he finished the race.'", "Although he was injured, he finished the race.", "Although + clause."),
        b("Rewrite with 'despite': 'Although she was tired, she kept working.'", "Despite being tired, she kept working.", "Despite + being + adjective."),
        b("Rewrite with 'because': 'We stayed inside because of the storm.'", "We stayed inside because there was a storm.", "Because + clause."),
        m("Which sentence means the same as 'Although the phone was cheap, it worked well'?", ["Despite its low price, the phone worked well.", "Because the phone was cheap, it worked well.", "The phone was cheap, so it worked badly.", "Despite the phone worked well, it was cheap."], "Despite + noun phrase, same meaning."),
        m("Rewrite: 'The match was cancelled because it rained heavily.' → 'The match was cancelled because of ___.'", ["the heavy rain", "it rained heavily", "rain heavily", "raining heavy"], "Because of + noun phrase."),
        f("Complete: 'Although he trained hard, he lost.' = '___ training hard, he lost.' Type one word.", "Despite", "Despite + -ing."),
        c("Despite it was late, the shop was open.", "Despite the late hour, the shop was open.|Although it was late, the shop was open.", "Despite + noun, or although + clause."),
        tf("'Because of' is followed by a noun or noun phrase.", true, "Because of the rain.")
      ]),
      T("Active and Passive", "Rewrite the sentences in the passive or active.", [
        b("Rewrite in the passive: 'People speak Arabic in Oman.'", "Arabic is spoken in Oman.", "Present simple passive: is spoken."),
        b("Rewrite in the passive: 'Someone has stolen my bike.'", "My bike has been stolen.", "Present perfect passive: has been stolen."),
        b("Rewrite in the passive: 'They will open the new library next month.'", "The new library will be opened next month.", "Future passive: will be opened."),
        b("Rewrite in the passive: 'The students planted fifty trees.'", "Fifty trees were planted by the students.", "Past passive + by."),
        b("Rewrite in the active: 'The window was broken by Hamad.'", "Hamad broke the window.", "Past simple active."),
        m("Choose the passive form of 'They make dates into syrup.'", ["Dates are made into syrup.", "Dates make into syrup.", "Dates were make into syrup.", "Dates are making into syrup."], "Present passive: are made."),
        m("Why do we use the passive in 'My wallet was stolen'?", ["We don't know who stole it.", "The thief is very famous.", "It happened in the future.", "It is a question."], "The doer is unknown."),
        f("The bridge ___ built in 2015. Type the missing word.", "was", "Past passive: was built."),
        c("The letter was wrote by my grandfather.", "The letter was written by my grandfather.", "Write → written."),
        tf("Passive sentences use be + past participle.", true, "e.g. is spoken, was built.")
      ]),
      T("Too, Enough and Other Patterns", "Rewrite using too, enough, so, such, spend and might.", [
        b("Rewrite with 'enough': 'He is too young to vote.'", "He is not old enough to vote.", "Too young = not old enough."),
        b("Rewrite with 'too': 'The box is not light enough to carry.'", "The box is too heavy to carry.", "Not light enough = too heavy."),
        b("Rewrite with 'such': 'The film was so funny that we laughed for hours.'", "It was such a funny film that we laughed for hours.", "Such a + adjective + noun."),
        b("Rewrite with 'spend': 'It takes me an hour to do my homework.'", "I spend an hour doing my homework.", "Spend + time + -ing."),
        b("Rewrite with 'might': 'Maybe it will rain this evening.'", "It might rain this evening.", "Maybe + will = might."),
        m("Which sentence means the same as 'The water was too cold to swim in'?", ["The water wasn't warm enough to swim in.", "The water was warm enough to swim in.", "The water was cold enough to swim in.", "The water was too warm to swim in."], "Too cold = not warm enough."),
        m("Rewrite: 'The test was so easy that everyone passed.' → 'It was ___ test that everyone passed.'", ["such an easy", "so an easy", "such easy", "too easy a"], "Such an + adjective + noun."),
        f("Complete: 'He is too short to reach the shelf.' = 'He isn't ___ enough to reach the shelf.' Type one word.", "tall", "Too short = not tall enough."),
        c("I spend two hours to play football every day.", "I spend two hours playing football every day.", "Spend + time + -ing."),
        tf("'It might rain' means the same as 'It will definitely rain'.", false, "Might = maybe.")
      ]),
      T("Combining and Reporting", "Combine sentences and rewrite direct speech without changing the meaning.", [
        b("Combine: 'It was very hot.' + 'We went swimming.' (use because)", "Because it was very hot, we went swimming.", "Because + reason first, then comma."),
        b("Combine: 'He is rich.' + 'He is not happy.' (use although)", "Although he is rich, he is not happy.", "Although + contrast."),
        b("Combine: 'I met a woman.' + 'She was a famous writer.'", "I met a woman who was a famous writer.", "She → who."),
        b("Rewrite in reported speech: 'I am hungry,' said Salim.", "Salim said that he was hungry.", "am → was, I → he."),
        b("Rewrite with 'The last time': 'I haven't seen him for two years.'", "The last time I saw him was two years ago.", "Present perfect → past simple."),
        m("Combine: 'She finished her homework.' + 'She went out.' Which keeps the meaning?", ["After finishing her homework, she went out.", "Before finishing her homework, she went out.", "She went out, so she finished her homework.", "Although she finished her homework, she went out."], "After + -ing keeps the order."),
        m("Reported speech of 'Where do you live?' asked the teacher.", ["The teacher asked me where I lived.", "The teacher asked me where did I live.", "The teacher asked where do I live?", "The teacher asked me where I live?"], "Normal word order, tense back."),
        f("Complete: 'You must not run here.' = 'Running is not ___ here.' Type one word.", "allowed", "Not allowed = must not."),
        c("He said me that he was busy.", "He told me that he was busy.|He said that he was busy.", "Tell + person; say without a person."),
        tf("In sentence transformation, you may change the meaning a little if the grammar is correct.", false, "The meaning must stay the same.")
      ]),
      T("Sentence Transformation: Mixed Challenge", "Rewrite the sentences. Keep the meaning exactly the same.", [
        b("Rewrite in the passive: 'They built Nizwa Fort in the 17th century.'", "Nizwa Fort was built in the 17th century.", "Past passive."),
        b("Rewrite with 'despite': 'Although the road was flooded, the bus arrived.'", "Despite the flooded road, the bus arrived.", "Despite + noun phrase."),
        b("Rewrite with 'enough': 'The room is too small for twenty students.'", "The room is not big enough for twenty students.", "Too small = not big enough."),
        b("Combine with 'which': 'The museum is in Manah.' + 'It opened in 2023.'", "The museum which opened in 2023 is in Manah.", "It → which, after the noun."),
        b("Rewrite with 'might': 'Perhaps the shop will close early today.'", "The shop might close early today.", "Perhaps + will = might."),
        c("Despite he studied hard, he failed the exam.", "Despite studying hard, he failed the exam.|Although he studied hard, he failed the exam.", "Despite + -ing."),
        c("The results was announced yesterday.", "The results were announced yesterday.", "Plural subject: were."),
        cs("Rewrite in reported speech with correct punctuation: \"We are ready,\" said the players.", "The players said that they were ready.|The players said they were ready.", "No quotation marks; are → were; full stop."),
        mt("Match each sentence with its transformation.", [["He is too young to drive.", "He is not old enough to drive."], ["They cleaned the beach.", "The beach was cleaned."], ["Although it rained, we went out.", "Despite the rain, we went out."], ["Maybe he will come.", "He might come."]], "Same meaning, new structure."),
        m("Which rewrite changes the meaning? Original: 'Because of the traffic, we were late.'", ["Despite the traffic, we were late.", "We were late because there was a lot of traffic.", "The traffic made us late.", "We were late due to the traffic."], "Despite shows contrast, not reason.")
      ])
    ]
  };
})(window.EPZ_MEDIUM);
