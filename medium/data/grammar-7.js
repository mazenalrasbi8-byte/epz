/* Medium Level / Grammar / Part 7: First Conditional */
(function (E) {
  var h = E.h, m = h.m, tf = h.tf, f = h.f, c = h.c, cs = h.cs, ms = h.ms, b = h.b, mt = h.mt, T = h.T;
  E.parts["grammar-7"] = {
    learn: [
      { k: "intro", kick: "What is it?", e: "🔀", h: "The First Conditional", p: ["The **first conditional** talks about **real and possible** situations in the future and their likely results.", "It has two parts: the **if-clause** (the condition) and the **main clause** (the result)."], ex: [["If you study, you **will pass**.", "a real possibility and its result"], ["If it rains, we **won't go** out.", "a negative result"], ["You **will miss** the bus if you **don't hurry**.", "the result can come first"]] },
      { k: "table", kick: "Sentence structure", h: "If + Present Simple, will + base verb", head: ["If-clause (condition)", "Main clause (result)"], rows: [["If + **present simple**", "**will / won't** + base verb"], ["If it **is** sunny,", "we **will go** to the beach."], ["If you **don't water** the plants,", "they **will die**."], ["If Fahad **calls**,", "I **will tell** him the news."]], note: "Use the **present simple** after if, even though we are talking about the future: ~~If it will rain~~ → If it **rains**." },
      { k: "table", kick: "Positive, negative and questions", h: "All three forms", head: ["Form", "Example"], rows: [["positive", "If we **leave** now, we **will arrive** on time."], ["negative (if-clause)", "If you **don't sleep** enough, you **will feel** tired."], ["negative (result)", "If it **rains**, the match **won't start** on time."], ["question", "What **will** you **do** if you **don't get** the job?"], ["yes/no question", "**Will** you **come** if I **invite** you?"]] },
      { k: "table", kick: "Clause order and commas", h: "Two orders, same meaning", head: ["Order", "Punctuation", "Example"], rows: [["If-clause first", "**comma** after the if-clause", "If you need help**,** call me."], ["Main clause first", "**no comma**", "Call me if you need help."], ["If-clause first", "comma", "If the shop is open**,** I'll buy some bread."], ["Main clause first", "no comma", "I'll buy some bread if the shop is open."]] },
      { k: "table", kick: "Unless", h: "Unless = if ... not", head: ["With if ... not", "With unless"], rows: [["If you **don't** practise, you won't improve.", "**Unless** you practise, you won't improve."], ["I won't go if Ali **doesn't** come.", "I won't go **unless** Ali comes."], ["If you **don't** hurry, you'll be late.", "**Unless** you hurry, you'll be late."]], note: "After **unless**, the verb is **positive**: ~~unless you don't practise~~ → **unless you practise**." },
      { k: "examples", kick: "Other result forms", h: "Not only will", items: [["If you finish early, you **can** go home.", "can = permission or ability"], ["If it's cold tonight, you **should** take a jacket.", "should = advice"], ["If you see Salim, **tell** him to call me.", "an instruction (imperative)"], ["If the weather is good, we **might** go camping.", "might = possibility (less sure)"]] },
      { k: "examples", kick: "Compare", h: "First conditional or zero conditional?", items: [["If you **heat** ice, it **melts**.", "zero conditional: a general truth, always true"], ["If you **leave** the ice cream in the sun, it **will melt**.", "first conditional: one real situation in the future"]] },
      { k: "passage", kick: "In context", h: "Advice before the exam", text: "Our teacher said: 'If you revise a little every day, you **will remember** much more. If you **stay** up all night before the exam, you **won't be** able to concentrate. **Unless** you **read** the questions carefully, you **will make** silly mistakes. And if you **finish** early, check your answers again.'", p: "Each sentence links a real possible situation to its likely result." },
      { k: "mistakes", h: "Watch out for these", items: [["If it will rain, we will stay home.", "If it **rains**, we will stay home.", "Use the present simple after if."], ["If you will study, you pass.", "If you **study**, you **will pass**.", "Present simple in the if-clause, will in the result."], ["Unless you don't hurry, you'll be late.", "**Unless you hurry**, you'll be late.", "Unless already means 'if not'."], ["If she come, I will be happy.", "If she **comes**, I will be happy.", "He/she/it + present simple needs -s."], ["You'll be late, if you don't hurry.", "You'll be late **if** you don't hurry.", "No comma when the main clause comes first."]] },
      { k: "tip", h: "Quick tips", items: ["Remember the pattern: **if + present, will + base verb**.", "Comma rule: **If-clause first → comma**. Main clause first → no comma.", "**Unless = if not**, so the verb after unless is positive.", "You can use **can, should, might** or an instruction instead of will in the result."] },
      { k: "practice", h: "Short practice", p: "Choose or type the answer, then check.", qs: [m("If it ___ tomorrow, we will stay inside.", ["rains", "will rain", "rained"], "Present simple after if."), f("If you study hard, you ___ (pass) the test. Type will + verb.", "will pass", "Result: will pass."), m("___ you hurry, you'll miss the bus.", ["Unless", "If", "When not"], "Unless = if not."), ms("Choose the correctly punctuated sentence.", ["If you need help, call me.", "If you need help call me.", "If, you need help call me."], "If-clause first → comma."), c("If she will come, I will be happy.", "If she comes, I will be happy.", "Present simple after if: comes.")] }
    ],
    tests: [
      T("If + Will", "Choose the correct verb forms for the first conditional.", [
        m("If it ___ sunny tomorrow, we will go to the beach.", ["is", "will be", "was", "be"], "Present simple after if."),
        m("If you study hard, you ___ the exam.", ["will pass", "pass", "passed", "would pass"], "Result: will + base verb."),
        m("If I ___ time, I will help you.", ["have", "will have", "had", "having"], "Present simple after if."),
        m("She ___ angry if you forget her birthday.", ["will be", "is", "be", "was"], "Result: will be."),
        m("If my father ___ home early, we will play football.", ["comes", "come", "will come", "coming"], "He + present simple: comes."),
        f("If we leave now, we ___ (catch) the bus. Type will + verb.", "will catch", "Result: will catch."),
        f("If Saif ___ (practise) every day, he will get better. Type the present simple.", "practises|practices", "He + present simple: practises (British spelling)."),
        tf("'If it will rain, we will cancel the trip' is correct.", false, "Use rains after if."),
        m("What will you do if you ___ the bus?", ["miss", "will miss", "missed", "missing"], "Present simple after if."),
        m("If the shop ___ open, I'll buy some milk.", ["is", "will be", "be", "are"], "The shop = it, present simple: is.")
      ]),
      T("Negatives and Questions", "Use won't, don't and doesn't, and make first conditional questions.", [
        m("If you don't hurry, you ___ the start of the film.", ["will miss", "would missed", "won't miss", "missed"], "Not hurrying leads to missing: will miss."),
        m("If it rains, we ___ play outside.", ["won't", "don't", "will", "aren't"], "Negative result: won't."),
        m("If he ___ eat breakfast, he will be hungry later.", ["doesn't", "don't", "won't", "isn't"], "He + negative present simple: doesn't."),
        m("___ you come to my party if I invite you?", ["Will", "Do", "Are", "Would"], "A question about the result: Will you ...?"),
        m("What will happen if the electricity ___ off?", ["goes", "will go", "go", "went"], "Present simple after if: goes."),
        f("If you ___ (not / water) the plants, they will die. Type the negative present simple.", "don't water|do not water", "Negative present simple: don't water."),
        f("If it rains, the match ___ (not / start) on time. Type the negative of will + verb.", "won't start|will not start", "Negative result: won't start."),
        b("Put the words in order to make a question.", "What will you do if you lose your phone?", "Question word + will + subject + verb + if-clause."),
        c("If she don't call me, I will call her.", "If she doesn't call me, I will call her.", "She + doesn't."),
        m("Which sentence is correct?", ["If you don't wear a coat, you'll be cold.", "If you won't wear a coat, you'll be cold.", "If you don't wear a coat, you be cold.", "If you not wear a coat, you'll be cold."], "Negative present simple, then will + base verb.")
      ]),
      T("Unless", "Use unless (= if not) correctly.", [
        m("___ you practise, you won't improve.", ["Unless", "If", "When", "So"], "Unless = if not."),
        m("I won't go to the match unless my brother ___ with me.", ["comes", "doesn't come", "will come", "come"], "After unless, use a positive verb."),
        m("Which sentence means the same as 'If you don't hurry, you'll be late'?", ["Unless you hurry, you'll be late.", "Unless you don't hurry, you'll be late.", "If you hurry, you'll be late.", "Unless you hurry, you won't be late."], "Unless + positive verb = if ... not."),
        f("You won't get a good mark ___ you revise. Type the word that means 'if not'.", "unless", "Unless = if not."),
        f("Unless it ___ (stop) raining, we will stay at home. Type the present simple.", "stops", "Positive present simple after unless: stops."),
        tf("'Unless you don't study, you will fail' is correct.", false, "Unless you study, you will fail."),
        c("Unless you don't wear a helmet, you can't ride the bike.", "Unless you wear a helmet, you can't ride the bike.", "The verb after unless is positive."),
        m("Rewrite: 'If Ali doesn't help us, we won't finish.' → 'We won't finish ___ Ali helps us.'", ["unless", "if", "when", "so"], "If ... not = unless."),
        b("Put the words in order.", "Unless you leave now, you will miss the train.", "Unless + present simple, will + base verb."),
        m("Which sentence is correct?", ["I won't buy it unless it's cheaper.", "I won't buy it unless it isn't cheaper.", "I don't buy it unless it will be cheaper.", "I won't buy it unless it will be cheaper."], "Unless + positive present simple.")
      ]),
      T("Clause Order and Commas", "Change the order of the clauses and use commas correctly.", [
        ms("Choose the correctly punctuated sentence.", ["If you need help, ask your teacher.", "If you need help ask your teacher.", "If, you need help ask your teacher.", "If you need, help ask your teacher."], "If-clause first → comma after it."),
        ms("Choose the correctly punctuated sentence.", ["Ask your teacher if you need help.", "Ask your teacher, if you need help.", "Ask your teacher if, you need help.", "Ask, your teacher if you need help."], "Main clause first → no comma."),
        cs("Add the missing comma: If the weather is good we will have a picnic.", "If the weather is good, we will have a picnic.", "If-clause first → comma."),
        cs("Remove the extra comma: We will have a picnic, if the weather is good.", "We will have a picnic if the weather is good.", "Main clause first → no comma."),
        tf("The meaning changes when you put the main clause first.", false, "The meaning stays the same; only the comma changes."),
        m("Rewrite: 'If you are tired, you should rest.' → 'You should rest ___'", ["if you are tired.", ", if you are tired.", "if you will be tired.", "unless you are tired."], "Main clause first, no comma, same meaning."),
        b("Put the words in order.", "You will feel better if you drink more water.", "Main clause + if-clause, no comma."),
        b("Put the words in order.", "If the bus is late, I will take a taxi.", "If-clause + comma + main clause."),
        m("Which result is an instruction, not will?", ["If you see Ahmed, tell him to call me.", "If you see Ahmed, you will tell him.", "If you see Ahmed, he will call me.", "If you see Ahmed, I will be happy."], "An imperative can be the result: tell him."),
        m("If you finish your work early, you ___ leave.", ["can", "will can", "cans", "could to"], "Can for permission in the result.")
      ]),
      T("Real Situations: Mixed Challenge", "Choose, type or correct the first conditional.", [
        f("If we ___ (recycle) more, there will be less rubbish. Type the present simple.", "recycle", "Present simple after if: recycle."),
        f("If you eat too many sweets, you ___ (have) problems with your teeth. Type will + verb.", "will have", "Result: will have."),
        f("I'll lend you my book ___ you promise to return it. Type if or unless.", "if", "A positive condition: if."),
        c("If he will study, he will pass.", "If he studies, he will pass.", "Present simple after if: studies."),
        c("You'll get wet, if you don't take an umbrella.", "You'll get wet if you don't take an umbrella.", "Main clause first → no comma."),
        b("Put the words in order.", "If it is cold tonight, you should wear a jacket.", "If-clause + comma + should for advice."),
        cs("Correct the capital letter and punctuation: if you heat ice it melts", "If you heat ice, it melts.", "A general truth (zero conditional) still needs a comma after the if-clause."),
        mt("Match each condition with its result.", [["If you don't sleep enough,", "you'll feel tired."], ["If the team wins on Friday,", "they'll be champions."], ["If you mix blue and yellow,", "you get green."], ["Unless you book early,", "there won't be any seats."]], "Each condition leads to a logical result."),
        m("Which sentence is a general truth (zero conditional), not the first conditional?", ["If you heat water to 100°C, it boils.", "If it's sunny tomorrow, we'll go out.", "If you call me, I'll answer.", "If he comes, I'll tell him."], "A scientific fact: present + present."),
        m("Choose the best ending: 'If you don't charge your phone, ...'", ["the battery will die.", "the battery dies yesterday.", "the battery would died.", "the battery will dies."], "Will + base verb: will die.")
      ])
    ]
  };
})(window.EPZ_MEDIUM);
