/* Hard Level / Build Sentences / Part 2: Complex Sentence Structures */
(function (E) {
  var h = E.h, m = h.m, tf = h.tf, f = h.f, c = h.c, cs = h.cs, ms = h.ms, b = h.b, mt = h.mt, T = h.T;
  E.parts["building-2"] = {
    learn: [
      { k: "intro", kick: "Building skill", e: "🏗️", h: "Complex sentence structures", p: ["A **complex sentence** has one **main clause** (which can stand alone) and at least one **subordinate clause** (which cannot stand alone). Good writers use complex sentences to show **how ideas connect**: time, reason, contrast, purpose and condition.", "At Hard level, you will build sentences with **several clauses**, use **embedded clauses** (a clause inside another clause), and avoid two common errors: **fragments** and **run-on sentences**."], ex: [["**Although it was late**, the children, **who were very excited**, didn't want to sleep.", "main clause + two subordinate clauses"], ["I don't know **what time the film starts**.", "an embedded clause as the object"]] },
      { k: "table", kick: "Subordinating words", h: "Words that start subordinate clauses", head: ["Meaning", "Words", "Example"], rows: [["**time**", "when, while, as soon as, until, before, after, once", "**As soon as** the bell rang, everyone left."], ["**reason**", "because, since, as", "**Since** you're here, can you help me?"], ["**contrast**", "although, even though, while, whereas", "Sami is quiet, **whereas** his brother is very talkative."], ["**purpose**", "so that, in order that", "Speak slowly **so that** everyone can understand."], ["**condition**", "if, unless, as long as, in case", "Take an umbrella **in case** it rains."]] },
      { k: "table", kick: "Embedded clauses", h: "A clause inside a sentence", head: ["Type", "Example", "Note"], rows: [["**what / where / why / how** + clause", "I can't remember **where I put my keys**.", "normal word order: where I put (not ~~where did I put~~)"], ["**whether / if** + clause", "I'm not sure **whether she will come**.", "for yes/no ideas"], ["**that** + clause", "The problem is **that we have no time**.", "after be, say, think, believe"], ["clause as the subject", "**What she said** surprised everyone.", "a whole clause works like a noun"], ["relative clause in the middle", "The man **who lives next door** is a pilot.", "no commas when it identifies the person"]] },
      { k: "table", kick: "Sentence patterns", h: "Building longer sentences", head: ["Pattern", "Example"], rows: [["subordinate + main", "**When I got home,** I made some tea."], ["main + subordinate", "I made some tea **when I got home.**"], ["main + relative + subordinate", "We visited the fort, **which was built in 1650,** **before** we had lunch."], ["subordinate + main + subordinate", "**Although** he was tired, he kept working **until** the job was done."]], note: "Put a **comma** after a subordinate clause at the **start** of a sentence. Usually no comma when it comes at the end." },
      { k: "table", kick: "Fragments and run-ons", h: "Two errors to avoid", head: ["Error", "Example", "Correction"], rows: [["**fragment** (not a full sentence)", "Because the bus was late.", "We missed the start **because the bus was late.**"], ["**fragment**", "The girl who won the prize.", "The girl who won the prize **is my cousin.**"], ["**run-on** (two sentences with no joining)", "It was hot we went swimming.", "It was hot, **so** we went swimming. / It was hot. We went swimming."], ["**comma splice** (only a comma)", "I'm tired, I'm going to bed.", "I'm tired, **so** I'm going to bed. / I'm tired; I'm going to bed."]] },
      { k: "steps", kick: "Strategy", h: "Building a complex sentence", q: "Join into one sentence: 'The museum is in Nizwa.' 'It opened last year.' 'We visited it.' 'It was raining.'", items: [["Find the main idea.", "We visited the museum."], ["Add extra information about the museum.", "**which opened last year** / **in Nizwa**"], ["Add the time or contrast.", "**even though it was raining**"], ["Order the clauses and punctuate.", "Even though it was raining, we visited the museum in Nizwa, which opened last year."]], p: "One clear sentence, four ideas, correct commas." },
      { k: "examples", kick: "Guided examples", h: "From simple to complex", items: [["Simple: It rained. We stayed inside.", "Complex: **Because it rained**, we stayed inside."], ["Simple: I don't know. Where is the station?", "Complex: I don't know **where the station is**."], ["Simple: She studied hard. She wanted to pass.", "Complex: She studied hard **so that she could pass**."], ["Simple: Bring water. You might get thirsty.", "Complex: Bring water **in case you get thirsty**."], ["Simple: He is a doctor. He works in Sohar. He helped my grandfather.", "Complex: The doctor **who helped my grandfather** works in Sohar."]] },
      { k: "mistakes", h: "Common mistakes", items: [["I don't know where does she live.", "I don't know **where she lives**.", "Embedded questions use normal word order."], ["Although he was tired, but he continued.", "Although he was tired, he continued.", "Don't use although and but together."], ["Because I was hungry.", "I made a sandwich **because I was hungry**.", "A because clause alone is a fragment."], ["The film was long I enjoyed it.", "The film was long, **but** I enjoyed it.", "Join two main clauses with a conjunction."], ["Take a coat in case it will be cold.", "Take a coat in case it **is** cold.", "In case + present for the future."]] },
      { k: "tip", h: "Practical tips", items: ["Every sentence needs at least one **main clause** with a subject and a verb.", "Use **one** linking word per connection: although **or** but, not both.", "In embedded questions, write **subject + verb**: where she lives, what he wants.", "Read long sentences aloud: if you run out of breath and lose the meaning, **split** them."] },
      { k: "table", kick: "Clarity", h: "Long is not always better", head: ["Unclear", "Clear"], rows: [["The report which the students who were in the class that won wrote was excellent.", "The students in the winning class wrote an excellent report."], ["Because it was late and because we were tired and because the road was dark we stopped.", "We stopped **because** it was late, dark, and we were tired."]], note: "A good complex sentence connects ideas **clearly**. If it is hard to follow, rewrite it." },
      { k: "practice", h: "Sentence-building practice", p: "Build or choose the sentence, then check.", qs: [b("Join: 'I don't know.' + 'Where is the library?'", "I don't know where the library is.", "Embedded question, normal order."), b("Join with 'so that': 'She saved money.' + 'She could buy a laptop.'", "She saved money so that she could buy a laptop.", "Purpose."), m("Which is a fragment?", ["Because the shop was closed.", "The shop was closed.", "We went home because the shop was closed."], "It can't stand alone."), m("Which corrects 'It was cold we stayed in'?", ["It was cold, so we stayed in.", "It was cold we, stayed in.", "It was cold, we stayed in."], "Add a conjunction.")] }
    ],
    tests: [
      T("Subordinate Clauses", "Join the ideas with the word given to make one complex sentence.", [
        b("Join with 'as soon as': 'The rain stopped.' + 'We went outside.'", "As soon as the rain stopped, we went outside.", "Time clause first, then comma."),
        b("Join with 'whereas': 'Muscat is humid.' + 'Nizwa is dry.'", "Muscat is humid, whereas Nizwa is dry.", "Contrast."),
        b("Join with 'so that': 'He spoke slowly.' + 'Everyone could understand.'", "He spoke slowly so that everyone could understand.", "Purpose."),
        b("Join with 'in case': 'Take some water.' + 'You might get thirsty.'", "Take some water in case you get thirsty.", "In case + present."),
        b("Join with 'even though': 'She was nervous.' + 'She gave an excellent speech.'", "Even though she was nervous, she gave an excellent speech.", "Contrast clause first."),
        m("Which word best completes: '___ you're already here, could you help me carry these boxes?'", ["Since", "Unless", "Whereas", "Until"], "Since = because."),
        m("Which word best completes: 'Wait here ___ I come back.'", ["until", "whereas", "so that", "although"], "Until = up to the time."),
        f("Complete: 'I'll lend you the book ___ long as you return it next week.' Type one word.", "as", "As long as = on condition that."),
        c("Although it was raining, but we played football.", "Although it was raining, we played football.|It was raining, but we played football.", "Use although or but, not both."),
        tf("A subordinate clause can stand alone as a complete sentence.", false, "It needs a main clause.")
      ]),
      T("Embedded Clauses", "Put a question or statement inside another sentence.", [
        b("Join: 'Can you tell me?' + 'What time does the bank open?'", "Can you tell me what time the bank opens?", "Embedded question: normal word order."),
        b("Join: 'I wonder.' + 'Will it rain tomorrow?'", "I wonder whether it will rain tomorrow.", "Whether for yes/no questions."),
        b("Join: 'Nobody knows.' + 'Why did he leave early?'", "Nobody knows why he left early.", "Normal order, past tense kept."),
        b("Make one sentence: 'She said something.' + 'It surprised everyone.' (start with 'What')", "What she said surprised everyone.", "A clause as the subject."),
        b("Join: 'The problem is.' + 'We don't have enough time.'", "The problem is that we don't have enough time.", "That-clause after be."),
        m("Which sentence is correct?", ["Do you know where the museum is?", "Do you know where is the museum?", "Do you know where the museum is it?", "Do you know where does the museum is?"], "Normal word order."),
        m("Which sentence is correct?", ["I'm not sure if she has finished.", "I'm not sure has she finished.", "I'm not sure if has she finished.", "I'm not sure she has finished if."], "If + subject + verb."),
        f("Complete: 'I can't remember ___ I put my phone.' Type one word.", "where", "Where = place."),
        c("Could you tell me how much does this cost?", "Could you tell me how much this costs?", "Embedded question: this costs."),
        c("I don't understand what does this word mean.", "I don't understand what this word means.", "Normal word order.")
      ]),
      T("Fragments and Run-ons", "Correct the sentences so each one is complete and clear.", [
        b("Fix the fragment by adding a main clause: 'Because the road was closed.'", "We took another route because the road was closed.", "Add a main clause."),
        b("Fix the run-on with 'so': 'It was very late we went to bed.'", "It was very late, so we went to bed.", "Comma + so."),
        b("Fix the comma splice with 'but': 'The test was hard, I passed it.'", "The test was hard, but I passed it.", "Add but."),
        b("Fix the fragment: 'The boy who found the wallet.' (add 'returned it to the police')", "The boy who found the wallet returned it to the police.", "Add the main verb."),
        b("Fix the run-on with 'because': 'We stayed at home it was raining.'", "We stayed at home because it was raining.", "Add because."),
        m("Which is a complete sentence?", ["When the plane landed, the passengers clapped.", "When the plane landed.", "The passengers who clapped.", "Because the plane landed safely."], "It has a main clause."),
        m("Which is a run-on sentence?", ["I love reading I read every night.", "I love reading, so I read every night.", "I love reading. I read every night.", "Because I love reading, I read every night."], "No joining word or full stop."),
        f("Complete to fix the comma splice: 'I'm tired, ___ I'm going to bed.' Type one word.", "so", "So shows the result."),
        c("Although the film was long.", "Although the film was long, I enjoyed it.|Although the film was long, we enjoyed it.|Although the film was long, it was interesting.", "Add a main clause."),
        tf("'I was hungry, I ate a sandwich' is correctly punctuated.", false, "It's a comma splice.")
      ]),
      T("Building Longer Sentences", "Combine three or more ideas into one clear sentence.", [
        b("Combine: 'We visited Bahla Fort.' + 'It is a World Heritage Site.' + 'We were on holiday.' (use 'which' and 'while')", "While we were on holiday, we visited Bahla Fort, which is a World Heritage Site.", "Time clause + main + relative."),
        b("Combine: 'The girl won the prize.' + 'She is in my class.' + 'She is only fourteen.' (use 'who' and 'although')", "The girl who won the prize is in my class, although she is only fourteen.", "Relative + contrast."),
        b("Combine: 'He trained every day.' + 'He wanted to win.' + 'His knee hurt.' (use 'so that' and 'even though')", "He trained every day so that he could win, even though his knee hurt.", "Purpose + contrast."),
        b("Combine: 'Call me.' + 'You arrive at the airport.' + 'I'll pick you up.' (use 'when' and 'and')", "Call me when you arrive at the airport, and I'll pick you up.", "Time clause + second main clause."),
        b("Combine: 'I don't know.' + 'Why is the shop closed?' + 'It's only five o'clock.' (use 'why' and 'although')", "I don't know why the shop is closed, although it's only five o'clock.", "Embedded question + contrast."),
        m("Which sentence is the clearest?", ["Although it was raining, the match, which was the final, continued.", "The match although raining which was the final continued.", "It was raining the match was the final it continued.", "Although raining, but the match which final continued."], "Clear clauses and commas."),
        m("Where should the comma go? 'As soon as the teacher arrived the lesson began.'", ["after 'arrived'", "after 'soon'", "after 'teacher'", "No comma is needed."], "After the opening clause."),
        f("Complete: 'The man ___ car was stolen called the police.' Type one word.", "whose", "Whose = possession."),
        c("The book that I borrowed it from the library is very interesting.", "The book that I borrowed from the library is very interesting.", "Don't repeat the object in a relative clause."),
        tf("A comma usually follows a subordinate clause at the start of a sentence.", true, "As soon as he arrived, we left.")
      ]),
      T("Complex Sentences: Mixed Challenge", "Build, correct and punctuate complex sentences.", [
        b("Join with 'unless': 'You won't improve.' + 'You practise every day.'", "You won't improve unless you practise every day.", "Unless = if not."),
        b("Join: 'Do you know?' + 'When does the next bus leave?'", "Do you know when the next bus leaves?", "Embedded question."),
        b("Combine with 'who' and 'because': 'The students were tired.' + 'They had stayed up late.' + 'They found the test difficult.'", "The students who had stayed up late found the test difficult because they were tired.", "Relative + reason."),
        b("Combine with 'whereas': 'My sister loves science.' + 'I prefer literature.'", "My sister loves science, whereas I prefer literature.", "Contrast."),
        b("Fix the fragment: 'Since the shop was closed.' (add 'we went home')", "Since the shop was closed, we went home.", "Add a main clause."),
        f("Complete: 'I'm not sure ___ he will come or not.' Type one word.", "whether", "Whether ... or not."),
        c("Can you tell me where is the exit?", "Can you tell me where the exit is?", "Embedded question order."),
        c("It started to rain we ran inside.", "It started to rain, so we ran inside.|When it started to rain, we ran inside.|It started to rain and we ran inside.", "Fix the run-on."),
        cs("Add the correct punctuation: although the exam was difficult most students passed", "Although the exam was difficult, most students passed.", "Capital A, comma after the clause, full stop."),
        ms("Which sentence is punctuated correctly?", ["When the guests arrived, we served dinner.", "When the guests arrived we, served dinner.", "When, the guests arrived we served dinner.", "When the guests, arrived we served dinner."], "Comma after the opening clause.")
      ])
    ]
  };
})(window.EPZ_HARD);
