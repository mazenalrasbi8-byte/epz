/* Medium Level / Build Sentences / Part 1: Complex Sentences */
(function (E) {
  var h = E.h, m = h.m, tf = h.tf, f = h.f, c = h.c, cs = h.cs, ms = h.ms, b = h.b, mt = h.mt, T = h.T;
  E.parts["building-1"] = {
    learn: [
      { k: "intro", kick: "Building skill", e: "🏗️", h: "Simple, compound and complex sentences", p: ["A **clause** is a group of words with a **subject** and a **verb**. An **independent clause** can stand alone as a sentence. A **dependent (subordinate) clause** cannot: it needs an independent clause to complete its meaning.", "Using different sentence types makes your writing clearer and more interesting. Short sentences only can sound childish; long sentences only can be confusing."], ex: [["**I stayed at home.**", "simple: one independent clause"], ["I stayed at home, **but** my brother went out.", "compound: two independent clauses + and/but/so"], ["I stayed at home **because I was ill**.", "complex: an independent clause + a dependent clause"]] },
      { k: "table", kick: "Sentence types", h: "The three main types", head: ["Type", "Structure", "Example"], rows: [["**simple**", "one independent clause", "Majid plays football."], ["**compound**", "independent + **, and / , but / , so / , or** + independent", "Majid plays football, **but** his brother prefers basketball."], ["**complex**", "independent + **subordinator** + dependent", "Majid plays football **when** he finishes his homework."]] },
      { k: "table", kick: "Subordinators", h: "Words that start a dependent clause", head: ["Meaning", "Subordinators"], rows: [["time", "when, while, before, after, until, as soon as"], ["reason", "because, since, as"], ["contrast", "although, even though, while"], ["condition", "if, unless"], ["purpose", "so that"]], note: "A clause that starts with a subordinator is **dependent**: 'Because I was tired.' is **not** a complete sentence." },
      { k: "table", kick: "Punctuation", h: "Where does the comma go?", head: ["Order", "Comma?", "Example"], rows: [["dependent clause **first**", "**yes**, after the dependent clause", "**When the bell rang,** the students left."], ["independent clause **first**", "**no** comma (usually)", "The students left **when the bell rang**."], ["compound sentence", "comma **before** and / but / so", "It was hot**, so** we stayed inside."]] },
      { k: "steps", kick: "Strategy", h: "How to build a complex sentence", q: "Join: 'I was late.' + 'The bus broke down.'", items: [["Find the relationship", "The second sentence gives the **reason**."], ["Choose a subordinator", "Reason → **because**."], ["Decide the order", "I was late **because** the bus broke down. / **Because** the bus broke down**,** I was late."], ["Check the punctuation", "Dependent clause first → add a comma."]] },
      { k: "examples", kick: "Guided examples", h: "Building up from simple to complex", items: [["Simple: Hamad studied hard. → He passed the exam.", "two simple sentences"], ["Compound: Hamad studied hard**, so** he passed the exam.", "so = result"], ["Complex: **Because** Hamad studied hard**,** he passed the exam.", "because = reason"], ["Complex: Hamad passed the exam **although** it was very difficult.", "although = contrast"], ["Complex: **After** Hamad passed the exam**,** he celebrated with his family.", "after = time"]] },
      { k: "examples", kick: "Independent or dependent?", h: "Test the clause", items: [["My father works in Sohar.", "independent ✓ (it makes sense alone)"], ["When my father works in Sohar", "dependent ✗ (When...? What happens?)"], ["Although the test was long", "dependent ✗ (we need more information)"], ["The test was long.", "independent ✓"]] },
      { k: "mistakes", h: "Common mistakes", items: [["Because I was tired. I went to bed.", "**Because I was tired, I went to bed.**", "A dependent clause alone is a fragment. Join it to the main clause."], ["When the match ended we went home.", "When the match ended**,** we went home.", "Dependent clause first → comma."], ["Although it was raining, but we played.", "**Although** it was raining, we played.", "Use although **or** but, not both."], ["I like football, I play every day.", "I like football, **so** I play every day.", "Two independent clauses need a conjunction, not only a comma."]] },
      { k: "tip", h: "Practical tips", items: ["Every sentence needs at least one **independent clause**.", "If your sentence starts with because, when, if or although, check that it has a **main clause** too.", "Dependent clause first → **comma**. Main clause first → usually no comma.", "Mix short and long sentences for clear, interesting writing."] },
      { k: "practice", h: "Sentence-building practice", p: "Build or choose the sentence, then check.", qs: [b("Build a complex sentence.", "We stayed inside because it was very hot.", "Main clause + because + reason."), b("Build a complex sentence with a comma.", "When the rain stopped, we went to the beach.", "Dependent clause first + comma."), m("Which is a complete sentence?", ["Although the film was long, we enjoyed it.", "Although the film was long.", "Because we enjoyed it."], "It has a main clause."), m("Which sentence is compound?", ["It was late, so we went home.", "We went home because it was late.", "When it was late, we went home."], "Two independent clauses + so.")] }
    ],
    tests: [
      T("Simple, Compound or Complex?", "Identify the sentence type and build correct sentences.", [
        m("'Saif reads every night.' What type of sentence is this?", ["simple", "compound", "complex", "a fragment"], "One independent clause."),
        m("'Saif reads every night, but his brother watches TV.' What type is this?", ["compound", "simple", "complex", "a fragment"], "Two independent clauses + but."),
        m("'Saif reads every night because he loves stories.' What type is this?", ["complex", "compound", "simple", "a fragment"], "Independent + because clause."),
        m("'Because he loves stories.' What is this?", ["a fragment (not a complete sentence)", "a simple sentence", "a compound sentence", "a complex sentence"], "A dependent clause alone."),
        b("Build a compound sentence.", "The shop was closed, so we went home.", "Independent + , so + independent."),
        b("Build a complex sentence.", "I drink water when I feel tired.", "Main clause + when + dependent clause."),
        b("Build a complex sentence with the dependent clause first.", "If you need help, ask your teacher.", "If-clause first + comma."),
        b("Build a simple sentence.", "My grandfather grows dates in Nizwa.", "One subject + one verb."),
        b("Build a complex sentence.", "Although the road was busy, we arrived on time.", "Although-clause first + comma."),
        tf("A dependent clause can stand alone as a complete sentence.", false, "It needs an independent clause.")
      ]),
      T("Independent and Dependent Clauses", "Find the clauses and build complete sentences.", [
        m("Which is an independent clause?", ["the match started late", "when the match started", "because the match started late", "although the match started"], "It can stand alone."),
        m("Which is a dependent clause?", ["after we finished lunch", "we finished lunch", "the lunch was delicious", "we ate lunch together"], "After makes it dependent."),
        b("Build a complex sentence.", "We left early because we were tired.", "Main clause + because + dependent clause."),
        m("In 'While Ali was studying, his phone rang', the independent clause is ___.", ["his phone rang", "while Ali was studying", "Ali was studying", "while his phone"], "It can stand alone."),
        f("When the bell rang, the students ___ the classroom. Type the past of leave to finish the main clause.", "left", "The main clause: the students left the classroom."),
        b("Build a complex sentence.", "We went to the park after we finished our homework.", "Main clause + after + dependent clause."),
        b("Build a complex sentence.", "Before you leave, switch off the lights.", "Dependent clause first + comma + instruction."),
        b("Build a complex sentence.", "The team celebrated because they won the cup.", "Main clause + because + reason."),
        b("Build a complex sentence.", "As soon as I got home, I called my mother.", "As soon as + clause + comma + main clause."),
        c("Because the shop was closed.", "Because the shop was closed, we went home.|We went home because the shop was closed.", "Add a main clause to complete the fragment.")
      ]),
      T("Commas in Complex Sentences", "Use commas correctly when you build complex and compound sentences.", [
        ms("Choose the correctly punctuated sentence.", ["When the film ended, we went home.", "When the film ended we, went home.", "When, the film ended we went home.", "When the film, ended we went home."], "Dependent clause first → comma after it."),
        ms("Choose the correctly punctuated sentence.", ["We went home when the film ended.", "We went home, when the film ended.", "We went, home when the film ended.", "We went home when, the film ended."], "Main clause first → no comma."),
        ms("Choose the correctly punctuated compound sentence.", ["It was raining, so we stayed inside.", "It was raining so, we stayed inside.", "It was, raining so we stayed inside.", "It was raining so we, stayed inside."], "Comma before so."),
        cs("Add the missing comma: Although he was tired he finished his essay.", "Although he was tired, he finished his essay.", "Although-clause first → comma."),
        cs("Remove the extra comma: She smiled, because she was happy.", "She smiled because she was happy.", "Main clause first → no comma."),
        b("Build a sentence with a comma.", "If it rains tomorrow, the match will be cancelled.", "If-clause first + comma."),
        b("Build a sentence with no comma.", "The match will be cancelled if it rains tomorrow.", "Main clause first: no comma."),
        b("Build a compound sentence.", "I wanted to call you, but my phone was dead.", "Comma + but."),
        b("Build a complex sentence.", "While we were waiting, the bus arrived.", "While-clause first + comma."),
        b("Build a sentence with the dependent clause first.", "Because the road was closed, we took a different route.", "Dependent clause first + comma.")
      ]),
      T("Joining Ideas into Complex Sentences", "Join the two ideas using the best subordinator.", [
        m("Join: 'I missed the bus.' + 'I woke up late.' → I missed the bus ___ I woke up late.", ["because", "although", "unless", "so that"], "The second gives the reason."),
        m("Join: 'It was very hot.' + 'They played football.' → ___ it was very hot, they played football.", ["Although", "Because", "If", "Until"], "Contrast: although."),
        m("Join: 'You study.' + 'You will pass.' → ___ you study, you will pass.", ["If", "Although", "Because", "While"], "Condition: if."),
        b("Join: 'Wait here.' + 'I come back.' Build the joined sentence.", "Wait here until I come back.", "Time: until."),
        m("Join: 'She saved money.' + 'She could buy a laptop.' → She saved money ___ she could buy a laptop.", ["so that", "although", "unless", "until"], "Purpose: so that."),
        b("Build the joined sentence.", "I missed the bus because I woke up late.", "Reason: because."),
        b("Build the joined sentence.", "Although it was very hot, they played football.", "Contrast: although + comma."),
        b("Build the joined sentence.", "She saved money so that she could buy a laptop.", "Purpose: so that."),
        b("Build the joined sentence.", "Unless you hurry, you will miss the train.", "Unless = if not."),
        c("Although we were tired, but we kept walking.", "Although we were tired, we kept walking.|We were tired, but we kept walking.", "Use although or but, not both.")
      ]),
      T("Complex Sentences: Mixed Challenge", "Build, choose or correct the sentences.", [
        b("Build a complex sentence.", "After the guests left, we cleaned the house.", "After-clause first + comma."),
        b("Build a complex sentence.", "My brother learnt to swim when he was six.", "Main clause + when-clause."),
        b("Build a compound sentence.", "The museum was interesting, and the guide was very friendly.", "Comma + and."),
        b("Build a complex sentence.", "Even though it was late, the shop was still open.", "Even though-clause first + comma."),
        b("Build a complex sentence.", "We will go camping if the weather is good.", "Main clause + if-clause."),
        c("When I arrived at the station. The train had already left.", "When I arrived at the station, the train had already left.", "Join the fragment to the main clause with a comma."),
        c("I like science, I want to be an engineer.", "I like science, so I want to be an engineer.|I like science because I want to be an engineer.", "Use a conjunction to join two independent clauses."),
        cs("Add the missing comma and full stop: As soon as the rain stopped we went outside", "As soon as the rain stopped, we went outside.", "Comma after the dependent clause and a full stop."),
        mt("Match each subordinator with its meaning.", [["because", "reason"], ["although", "contrast"], ["when", "time"], ["if", "condition"]], "Subordinators show relationships."),
        m("Which sentence is NOT complete?", ["While I was walking to school.", "I was walking to school.", "While I was walking to school, I saw an accident.", "I saw an accident while I was walking to school."], "A while-clause alone is a fragment.")
      ])
    ]
  };
})(window.EPZ_MEDIUM);
