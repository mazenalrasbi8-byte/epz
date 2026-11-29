/* Medium Level / Fix the Mistake / Part 4: Sentence Structure Errors */
(function (E) {
  var h = E.h, m = h.m, tf = h.tf, f = h.f, c = h.c, cs = h.cs, ms = h.ms, b = h.b, mt = h.mt, T = h.T;
  E.parts["correction-4"] = {
    learn: [
      { k: "intro", kick: "Editing skill", e: "🏗️", h: "Sentence structure errors", p: ["A correct sentence needs a **subject**, a **verb**, and a **complete idea**. It must also be joined correctly to other sentences.", "Structure errors make writing hard to read: the reader does not know where one idea ends and the next begins. The most common are **fragments**, **run-on sentences**, **comma splices** and **wrong word order**."], ex: [["~~Because I was tired.~~", "✗ fragment: an incomplete idea"], ["~~I was tired I went to bed.~~", "✗ run-on: two sentences with no joining"], ["**I was tired, so I went to bed.**", "✓ correct"]] },
      { k: "table", kick: "The main errors", h: "Four structure problems", head: ["Error", "What it is", "Example", "Correction"], rows: [["**fragment**", "part of a sentence; no main clause, subject or verb", "~~When the bell rang.~~", "When the bell rang, we left."], ["**run-on**", "two sentences with no punctuation or linker", "~~It was hot we stayed inside.~~", "It was hot, so we stayed inside."], ["**comma splice**", "two sentences joined only by a comma", "~~I like tea, my brother likes coffee.~~", "I like tea, but my brother likes coffee."], ["**word order**", "words in the wrong place", "~~Always I am late.~~", "I am always late."]] },
      { k: "table", kick: "Fixing run-ons and comma splices", h: "Four ways to fix them", head: ["Method", "Example"], rows: [["a **full stop**", "It was hot. We stayed inside."], ["a **comma + and / but / so**", "It was hot, so we stayed inside."], ["a **subordinator**", "Because it was hot, we stayed inside."], ["a **semicolon**", "It was hot; we stayed inside."]] },
      { k: "table", kick: "Word order", h: "Common English word order rules", head: ["Rule", "Correct example"], rows: [["subject + verb + object", "Ahmed **plays** football."], ["frequency adverbs before the main verb (after be)", "I **always** walk. / She **is** always late."], ["adjective before the noun", "a **red** car (not a car red)"], ["questions: auxiliary + subject + verb", "Where **do you** live?"], ["time at the end (or the start)", "We met them **yesterday**."]] },
      { k: "steps", kick: "How to identify the error", h: "Test each sentence", q: "Is 'After we finished the project' a complete sentence?", items: [["Find the subject and verb", "we + finished ✓."], ["Is there a subordinator?", "**After** makes it dependent."], ["Is there a main clause?", "No → it is a **fragment**."], ["Fix it", "After we finished the project, **we celebrated**."]] },
      { k: "examples", kick: "Missing parts", h: "Sentences missing a subject or verb", items: [["✗ Is very hot today. → ✓ **It** is very hot today.", "missing subject"], ["✗ My brother very tall. → ✓ My brother **is** very tall.", "missing verb"], ["✗ Is a good idea to revise. → ✓ **It** is a good idea to revise.", "missing dummy subject 'it'"], ["✗ The students who won the prize. → ✓ The students who won the prize **were** happy.", "no main verb"]] },
      { k: "mistakes", h: "Common mistakes", items: [["Because the road was closed.", "**Because the road was closed, we took a different way.**", "A because-clause needs a main clause."], ["I love football I play every day.", "I love football**, so** I play every day.", "Join two clauses correctly."], ["The test was hard, everybody passed.", "The test was hard, **but** everybody passed.", "A comma alone can't join two sentences."], ["Never I eat fast food.", "I **never** eat fast food.", "Never goes before the main verb."], ["Is raining outside.", "**It** is raining outside.", "English sentences need a subject."]] },
      { k: "tip", h: "Practical editing tips", items: ["Every sentence needs a **subject** and a **verb**, and must make sense alone.", "If a sentence starts with because, when, if or although, check for a **main clause**.", "Can you put a full stop between two parts? Then they need a linker, a full stop or a semicolon, **not just a comma**.", "Read your sentences aloud: run-ons often feel like you have no time to breathe."] },
      { k: "examples", kick: "Sentence clarity", h: "Making long sentences clear", items: [["✗ My friend he lives in Sur. → ✓ My friend lives in Sur.", "don't repeat the subject"], ["✗ The man who I spoke to him was kind. → ✓ The man who I spoke to was kind.", "don't repeat the object"], ["✗ I bought yesterday a new phone. → ✓ I bought a new phone yesterday.", "object before time"]] },
      { k: "practice", h: "Correction practice", p: "Correct the mistakes, then check.", qs: [c("Because it was raining. We stayed inside.", "Because it was raining, we stayed inside.|We stayed inside because it was raining.", "Join the fragment to the main clause."), c("I was hungry I made a sandwich.", "I was hungry, so I made a sandwich.|I was hungry. I made a sandwich.", "Fix the run-on."), m("Which is a comma splice?", ["The film was long, it was boring.", "The film was long, but it was exciting.", "The film was long and boring."], "Two sentences joined only by a comma."), c("Always I drink water after sport.", "I always drink water after sport.", "Always goes before the main verb.")] }
    ],
    tests: [
      T("Fragments", "Correct the sentence fragments to make complete sentences.", [
        c("When I got home. I had dinner.", "When I got home, I had dinner.|I had dinner when I got home.", "Join the fragment to the main clause."),
        c("Because the bus was late. We missed the start.", "Because the bus was late, we missed the start.|We missed the start because the bus was late.", "Join the fragment to the main clause."),
        c("Is very important to drink water.", "It is very important to drink water.", "Add the subject it."),
        c("My sister very good at maths.", "My sister is very good at maths.", "Add the verb is."),
        m("Which is a complete sentence?", ["After the match, we went home.", "After the match.", "When we went home.", "Going home after the match."], "It has a main clause."),
        m("Which is a fragment?", ["Although he trained every day.", "He trained every day.", "He trained every day, but he lost.", "Although he trained every day, he lost."], "No main clause."),
        f("Complete the sentence: 'If you need help, ___ me.' Type the verb that means 'phone'.", "call", "If-clause + main clause (call me)."),
        tf("'The boy who won the prize.' is a complete sentence.", false, "It has no main verb."),
        c("The students who finished early. They went home.", "The students who finished early went home.", "Join them: the relative clause needs the main verb went."),
        mt("Match each fragment with its missing part.", [["Is hot today.", "a subject (It)"], ["My father a doctor.", "a verb (is)"], ["Because I was tired.", "a main clause"], ["The man who lives next door.", "a main verb"]], "Every sentence needs a subject, a verb and a complete idea.")
      ]),
      T("Run-ons and Comma Splices", "Correct the run-on sentences and comma splices.", [
        c("It was very hot we went swimming.", "It was very hot, so we went swimming.|It was very hot. We went swimming.|Because it was very hot, we went swimming.", "Join correctly or separate."),
        c("I like science, my brother likes history.", "I like science, but my brother likes history.|I like science. My brother likes history.|I like science, while my brother likes history.", "A comma alone cannot join two sentences."),
        c("The shop was closed we went home.", "The shop was closed, so we went home.|The shop was closed. We went home.", "Fix the run-on."),
        c("She studied hard, she passed the exam.", "She studied hard, so she passed the exam.|She studied hard. She passed the exam.|Because she studied hard, she passed the exam.", "Fix the comma splice."),
        c("My phone is new it has a great camera.", "My phone is new, and it has a great camera.|My phone is new. It has a great camera.", "Fix the run-on."),
        ms("Which sentence is correct?", ["The rain stopped, so we went out.", "The rain stopped we went out.", "The rain stopped, we went out.", "The rain stopped so, we went out."], "Comma + so."),
        ms("Which is a comma splice?", ["We were tired, we went to bed.", "We were tired, so we went to bed.", "We were tired. We went to bed.", "Because we were tired, we went to bed."], "Two sentences joined only by a comma."),
        f("Fix the run-on with one word: 'The road was closed, ___ we took another route.'", "so", "Comma + so (result)."),
        tf("A semicolon can join two related complete sentences.", true, "It was late; we went home."),
        ms("Choose the correctly punctuated sentence.", ["I wanted to come; however, I was ill.", "I wanted to come, however I was ill.", "I wanted to come however, I was ill.", "I wanted to come; however I was ill"], "Semicolon + however + comma.")
      ]),
      T("Word Order", "Correct the word order mistakes.", [
        c("Always my father wakes up at five.", "My father always wakes up at five.", "Always goes before the main verb."),
        c("I bought yesterday a new bag.", "I bought a new bag yesterday.", "Object before time."),
        c("She has a car red.", "She has a red car.", "Adjective before the noun."),
        c("Where you live?", "Where do you live?", "Question: do + subject + verb."),
        c("He is late never.", "He is never late.", "Never comes after be."),
        m("Which sentence has the correct word order?", ["We often visit our grandparents on Fridays.", "We visit often our grandparents on Fridays.", "Often we our grandparents visit on Fridays.", "We visit our grandparents often on Fridays often."], "Frequency adverb before the main verb."),
        m("Which question is correct?", ["What time does the film start?", "What time the film starts?", "What time starts the film?", "What does time the film start?"], "Question word + does + subject + verb."),
        f("Put the adverb in the right place: 'I ___ drink coffee at night.' Type the adverb that means 'not at any time'.", "never", "I never drink coffee."),
        tf("In English, the adjective usually comes after the noun.", false, "It comes before the noun: a big house."),
        mt("Match each wrong sentence with the rule it breaks.", [["She speaks very well English.", "object before adverb of manner"], ["Usually I am tired.", "frequency adverb position"], ["A house big.", "adjective before noun"], ["Why you are late?", "question word order"]], "Word order rules.")
      ]),
      T("Clause Connections and Clarity", "Correct problems with how clauses are joined and repeated words.", [
        c("Although it was late, but the shop was open.", "Although it was late, the shop was open.|It was late, but the shop was open.", "Use although or but, not both."),
        c("My friend he lives in Sur.", "My friend lives in Sur.", "Don't repeat the subject."),
        c("The man who I spoke to him was very kind.", "The man who I spoke to was very kind.|The man I spoke to was very kind.", "Don't repeat the object."),
        c("Because of it was raining, we stayed home.", "Because it was raining, we stayed home.|Because of the rain, we stayed home.", "Because + clause; because of + noun."),
        c("Despite he was tired, he finished the race.", "Despite being tired, he finished the race.|Although he was tired, he finished the race.", "Despite + -ing/noun; although + clause."),
        m("Which sentence is clear and correct?", ["The book that I borrowed is very interesting.", "The book that I borrowed it is very interesting.", "The book I borrowed it is very interesting.", "The book that it I borrowed is very interesting."], "No repeated it."),
        ms("Which sentence is correct?", ["So that he could pass, he studied every night.", "So that he could pass. He studied every night.", "He studied every night so that. He could pass.", "He studied every night, so that, he could pass."], "So that + clause joined to the main clause."),
        f("Complete: 'The phone was expensive. ___, it sold very well.' Type the linker for contrast that starts with H.", "However", "However + comma."),
        tf("'My sister she is a doctor' is correct in formal English.", false, "My sister is a doctor."),
        ms("Choose the correctly punctuated sentence.", ["Because the bridge was closed, we drove the long way.", "Because the bridge was closed. We drove the long way.", "Because the bridge was closed we, drove the long way.", "Because, the bridge was closed we drove the long way."], "Dependent clause + comma + main clause.")
      ]),
      T("Sentence Structure: Mixed Challenge", "Correct the structure mistakes in these sentences from student writing.", [
        c("Last summer we went to Musandam it was amazing.", "Last summer we went to Musandam. It was amazing.|Last summer we went to Musandam, and it was amazing.", "Fix the run-on."),
        c("Is a good idea to start revising early.", "It is a good idea to start revising early.", "Add the subject it."),
        c("When the teacher came in. The students stood up.", "When the teacher came in, the students stood up.|The students stood up when the teacher came in.", "Join the fragment to the main clause."),
        c("The film was boring, we left early.", "The film was boring, so we left early.|The film was boring. We left early.", "Fix the comma splice."),
        c("Usually late we have dinner on Fridays.", "We usually have dinner late on Fridays.|We usually have a late dinner on Fridays.", "Fix the word order: subject + usually + verb + object + time."),
        cs("Correct the structure and punctuation: my uncle he is a pilot he flies to London", "My uncle is a pilot. He flies to London.|My uncle is a pilot, and he flies to London.", "Remove the repeated subject and fix the run-on."),
        f("Complete: 'If it rains, ___ match will be cancelled.' Type the article.", "the", "If-clause + main clause."),
        f("Put the adverb in the right place: 'She is ___ on time.' Type the adverb that means 'every time'.", "always", "Always comes after be."),
        ms("Which is the best correction of 'I like dates, they are sweet'?", ["I like dates because they are sweet.", "I like dates, they are sweet.", "I like dates they are sweet.", "I like, dates because they are sweet."], "Because joins the reason correctly."),
        ms("Choose the correctly written sentence.", ["Although the road was long, we enjoyed the journey.", "Although the road was long we enjoyed the journey", "although the road was long, we enjoyed the journey.", "Although the road was long, but we enjoyed the journey."], "Capital letter, comma after the clause, full stop, no but.")
      ])
    ]
  };
})(window.EPZ_MEDIUM);
