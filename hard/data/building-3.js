/* Hard Level / Build Sentences / Part 3: Conditional Sentence Construction (zero, first, second, third; no mixed conditionals) */
(function (E) {
  var h = E.h, m = h.m, tf = h.tf, f = h.f, c = h.c, cs = h.cs, ms = h.ms, b = h.b, mt = h.mt, T = h.T;
  E.parts["building-3"] = {
    learn: [
      { k: "intro", kick: "Building skill", e: "🔀", h: "Building conditional sentences", p: ["A **conditional sentence** has two parts: a **condition** (if...) and a **result**. English has four main types, and each one shows a different **time** and a different level of **reality**.", "In this lesson you will build all four types accurately, use **unless** and **provided that**, and choose the right conditional for each situation."], ex: [["If you heat ice, it **melts**.", "zero: always true"], ["If it **rains** tomorrow, we**'ll stay** home.", "first: real possibility in the future"], ["If I **had** wings, I**'d fly** to Salalah.", "second: imaginary now"], ["If we **had left** earlier, we **wouldn't have missed** the plane.", "third: imaginary past"]] },
      { k: "table", kick: "The four conditionals", h: "Form and use", head: ["Type", "If clause", "Result clause", "Use"], rows: [["**zero**", "Present Simple", "Present Simple", "facts, general truths"], ["**first**", "Present Simple", "will / can / may + verb", "real future possibilities"], ["**second**", "Past Simple (were)", "would / could / might + verb", "unreal or unlikely present/future"], ["**third**", "Past Perfect (had + pp)", "would / could / might have + pp", "unreal past, regrets"]], note: "Never put **will** or **would** in the if clause." },
      { k: "table", kick: "Compare", h: "Same topic, four meanings", head: ["Sentence", "Meaning"], rows: [["If I **study**, I **get** good marks.", "general truth about me (zero)"], ["If I **study** tonight, I'**ll get** a good mark tomorrow.", "real plan (first)"], ["If I **studied** more, I'**d get** better marks.", "but I don't study much (second)"], ["If I **had studied**, I'**d have got** a better mark.", "but I didn't study (third)"]] },
      { k: "table", kick: "Other conditional words", h: "unless, provided that, as long as, in case", head: ["Word", "Meaning", "Example"], rows: [["**unless**", "if not", "You'll miss the bus **unless** you hurry."], ["**provided (that)**", "only if (formal)", "You can borrow it **provided that** you return it."], ["**as long as**", "only if (informal)", "I'll come **as long as** I finish work early."], ["**in case**", "because it might happen", "Take an umbrella **in case** it rains."], ["**otherwise**", "if not (between two sentences)", "Hurry. **Otherwise**, you'll be late."]], note: "**Unless** and **provided that** are followed by a present tense for the future: unless it **rains** (not ~~will rain~~)." },
      { k: "steps", kick: "Strategy", h: "Choosing the right conditional", q: "Situation: Laila didn't bring her umbrella yesterday, and she got wet. Write a conditional.", items: [["When is it?", "yesterday → **past**"], ["Is it real or imaginary?", "imaginary: she didn't bring it"], ["Choose the type.", "past + imaginary → **third conditional**"], ["Build the form.", "If + had + pp, would have + pp"], ["Make the facts opposite.", "If Laila **had brought** her umbrella, she **wouldn't have got** wet."]] },
      { k: "examples", kick: "Guided examples", h: "From situation to sentence", items: [["Fact: Water boils at 100°C. → If you **heat** water to 100°C, it **boils**.", "zero"], ["Plan: Maybe I'll finish early. → If I **finish** early, I'**ll call** you.", "first"], ["Unreal: I don't live near the sea. → If I **lived** near the sea, I'**d swim** every day.", "second"], ["Advice: → If I **were** you, I'**d apologise**.", "second (advice)"], ["Regret: He didn't wear a helmet. → If he **had worn** a helmet, he **wouldn't have been** hurt.", "third"]] },
      { k: "table", kick: "Word order and punctuation", h: "Two possible orders", head: ["If clause first", "Result first"], rows: [["If it rains, we'll stay inside.", "We'll stay inside if it rains."], ["Unless you hurry, you'll be late.", "You'll be late unless you hurry."], ["Provided that you study, you'll pass.", "You'll pass provided that you study."]], note: "Use a **comma** when the condition comes **first**. No comma when the result comes first." },
      { k: "mistakes", h: "Common mistakes", items: [["If it will rain, we'll stay home.", "If it **rains**, we'll stay home.", "No will in the if clause."], ["If I would be rich, I'd travel.", "If I **were** rich, I'd travel.", "Second conditional: past simple / were."], ["If he had studied, he would pass.", "If he had studied, he **would have passed**.", "Third conditional result: would have + pp."], ["Unless you don't hurry, you'll miss it.", "**Unless you hurry**, you'll miss it.", "Unless already means if not."], ["Take a coat in case it will be cold.", "Take a coat in case it **is** cold.", "In case + present."]] },
      { k: "tip", h: "Practical tips", items: ["Ask two questions: **What time is it about?** and **Is it real or imaginary?**", "Real future → **first**. Imaginary now → **second**. Imaginary past → **third**. Always true → **zero**.", "Check the **result clause** matches the **if clause**: had + pp goes with would have + pp.", "For formal writing, use **provided that**; in speech, **as long as** is more common."] },
      { k: "words", kick: "Vocabulary", h: "Useful conditional phrases", items: [["🤝", "provided that", "only if (formal)", "pruh-VY-did THAT", "You may enter **provided that** you have a ticket."], ["👍", "as long as", "only if (informal)", "az LONG az", "You can play **as long as** you finish your homework."], ["☂️", "in case", "because something might happen", "in KAYS", "Save your work **in case** the computer crashes."], ["⚠️", "otherwise", "if not", "UTH-er-wyz", "Leave now. **Otherwise**, you'll be late."], ["🚫", "unless", "if not", "un-LES", "Don't call **unless** it's urgent."], ["💭", "if I were you", "used to give advice", "if eye wur YOO", "**If I were you**, I'd take the job."]] },
      { k: "practice", h: "Sentence-building practice", p: "Build or choose the sentence, then check.", qs: [b("Build a first conditional: 'it / rain / tomorrow / we / stay / home'", "If it rains tomorrow, we will stay home.", "If + present, will + verb."), b("Build a third conditional: 'Ali didn't study, so he failed.'", "If Ali had studied, he would have passed.", "Opposite facts in the past."), m("Which conditional is about an imaginary present?", ["If I had a car, I would drive.", "If I have a car, I will drive.", "If I had had a car, I would have driven."], "Second conditional."), f("Complete: 'Take a jacket ___ case it gets cold.' Type one word.", "in", "In case.")] }
    ],
    tests: [
      T("Zero and First Conditionals", "Build sentences about facts and real future possibilities.", [
        b("Build a zero conditional: 'you / mix / blue and yellow / you / get / green'", "If you mix blue and yellow, you get green.", "Zero: present + present."),
        b("Build a first conditional: 'it / be / sunny / tomorrow / we / go / to the beach'", "If it is sunny tomorrow, we will go to the beach.", "First: present + will."),
        b("Build a first conditional: 'you / not hurry / you / miss / the bus'", "If you don't hurry, you will miss the bus.", "Negative condition."),
        b("Build a zero conditional: 'plants / not get / water / they / die'", "If plants don't get water, they die.", "A general truth."),
        b("Build a first conditional with 'can': 'I / finish / early / I / help / you'", "If I finish early, I can help you.", "First conditional with can."),
        m("Which sentence is a zero conditional?", ["If you press this button, the machine stops.", "If you pressed this button, the machine would stop.", "If you press this button, the machine will stop tomorrow.", "If you had pressed this button, the machine would have stopped."], "Present + present."),
        m("Choose the correct form: 'If she ___ the bus, she'll be late.'", ["misses", "will miss", "missed", "would miss"], "Present in the if clause."),
        f("Complete: 'If you heat ice, it ___.' Type the verb.", "melts", "Zero: present simple."),
        c("If it will snow, the schools will close.", "If it snows, the schools will close.", "No will in the if clause."),
        tf("The first conditional talks about real possibilities in the future.", true, "If + present, will + verb.")
      ]),
      T("Second and Third Conditionals", "Build sentences about imaginary present and past situations.", [
        b("Build a second conditional: 'I / have / more money / I / buy / a new laptop'", "If I had more money, I would buy a new laptop.", "Past + would."),
        b("Build a second conditional with 'were': 'I / be / you / I / accept / the offer'", "If I were you, I would accept the offer.", "Advice."),
        b("Build a third conditional: 'we / leave / earlier / we / catch / the train'", "If we had left earlier, we would have caught the train.", "Had + pp, would have + pp."),
        b("Build a third conditional (negative result): 'she / check / the map / she / not get / lost'", "If she had checked the map, she wouldn't have got lost.", "Wouldn't have + pp."),
        b("Build a second conditional with 'could': 'he / live / closer / he / walk / to school'", "If he lived closer, he could walk to school.", "Could + verb."),
        m("Choose the correct form: 'If I ___ his number, I would call him.'", ["knew", "know", "had known", "would know"], "Second: past simple."),
        m("Choose the correct form: 'If they had trained harder, they ___ the match.'", ["would have won", "would win", "will win", "won"], "Third: would have + pp."),
        f("Complete: 'If I ___ (be) taller, I'd play basketball.' Type the verb.", "were|was", "Second conditional: were."),
        c("If he had asked me, I would help him.", "If he had asked me, I would have helped him.", "Third: would have + pp."),
        c("If I would have time, I would visit you.", "If I had time, I would visit you.", "Second: past simple in the if clause.")
      ]),
      T("Unless, Provided That and In Case", "Build sentences with other conditional words.", [
        b("Rewrite with 'unless': 'If you don't water the plants, they will die.'", "Unless you water the plants, they will die.", "Unless = if not."),
        b("Rewrite with 'provided that': 'You can borrow my car only if you drive carefully.'", "You can borrow my car provided that you drive carefully.", "Provided that = only if."),
        b("Rewrite with 'as long as': 'You can stay out late only if you call me.'", "You can stay out late as long as you call me.", "As long as = only if."),
        b("Build with 'in case': 'Take some snacks.' + 'You might get hungry.'", "Take some snacks in case you get hungry.", "In case + present."),
        b("Rewrite with 'otherwise': 'If you don't leave now, you'll be late.' (start with 'Leave now.')", "Leave now. Otherwise, you'll be late.", "Otherwise = if not."),
        m("Which sentence means the same as 'You won't succeed unless you work hard'?", ["You will succeed only if you work hard.", "You will succeed if you don't work hard.", "You won't succeed if you work hard.", "You will never succeed."], "Unless = if not."),
        m("Choose the best word: 'Save your work regularly ___ the computer crashes.'", ["in case", "unless", "provided that", "otherwise"], "Because it might happen."),
        f("Complete: 'I'll come ___ long as I finish my homework.' Type one word.", "as", "As long as."),
        c("Unless it doesn't rain, we'll have a picnic.", "Unless it rains, we'll have a picnic.|If it doesn't rain, we'll have a picnic.", "Unless already contains not."),
        tf("'Provided that' is more formal than 'as long as'.", true, "Both mean only if.")
      ]),
      T("Choosing the Right Conditional", "Read the situation and build the correct conditional.", [
        b("Situation: It might rain later. Your plan is to stay inside. (first conditional)", "If it rains later, we will stay inside.", "A real future possibility."),
        b("Situation: You don't speak Chinese, so you can't understand the film. (second conditional)", "If I spoke Chinese, I could understand the film.", "Imaginary present."),
        b("Situation: Hamad forgot his ticket, so he couldn't enter the stadium. (third conditional)", "If Hamad hadn't forgotten his ticket, he could have entered the stadium.", "Imaginary past."),
        b("Situation: A general fact about water and cold. (zero conditional)", "If water gets very cold, it turns into ice.", "Always true."),
        b("Situation: Your friend has a headache. Give advice. (second conditional)", "If I were you, I would take a rest.", "Advice."),
        m("Situation: You didn't see the sign, so you parked in the wrong place. Which sentence fits?", ["If I had seen the sign, I wouldn't have parked there.", "If I see the sign, I won't park there.", "If I saw the sign, I wouldn't park there.", "If I see the sign, I don't park there."], "Past → third conditional."),
        m("Situation: You might win the competition next week. Which sentence fits?", ["If I win, I'll be so happy.", "If I had won, I would have been happy.", "If I won, I'd be happy.", "If I win, I'd have been happy."], "Real possibility → first."),
        f("Situation: You don't have a pet, but you'd like one. 'If I ___ a pet, I'd take it for walks.' Type the verb.", "had", "Imaginary present → had."),
        c("If I had known about the party, I will come.", "If I had known about the party, I would have come.", "Third conditional result."),
        mt("Match each situation with the best conditional type.", [["a scientific fact", "zero"], ["a real plan for tomorrow", "first"], ["an imaginary present situation", "second"], ["a regret about yesterday", "third"]], "Time + reality decide the type.")
      ]),
      T("Conditionals: Mixed Challenge", "Build, correct and punctuate conditional sentences.", [
        b("Build a third conditional: 'the driver / be / careful / the accident / not happen'", "If the driver had been careful, the accident wouldn't have happened.", "Imaginary past."),
        b("Build a second conditional: 'I / win / the lottery / I / build / a school'", "If I won the lottery, I would build a school.", "Imaginary future."),
        b("Rewrite with 'unless': 'If we don't leave now, we'll miss the start.'", "Unless we leave now, we'll miss the start.", "Unless = if not."),
        b("Build a first conditional with 'may': 'you / not wear / sunscreen / you / get / burnt'", "If you don't wear sunscreen, you may get burnt.", "Possible result: may."),
        b("Rewrite with 'provided that': 'You can join the trip only if your parents agree.'", "You can join the trip provided that your parents agree.", "Formal condition."),
        f("Complete: 'If they ___ (practise) more, they would have won.' Type the verb.", "had practised|had practiced", "Third: had + pp."),
        c("If I would be you, I would study abroad.", "If I were you, I would study abroad.", "If I were you."),
        c("Take a coat in case it will be cold tonight.", "Take a coat in case it is cold tonight.|Take a coat in case it gets cold tonight.", "In case + present."),
        cs("Add the correct punctuation: if you need help call me", "If you need help, call me.", "Capital I, comma after the if clause, full stop."),
        ms("Which sentence is punctuated correctly?", ["We'll go out if it stops raining.", "We'll go out, if it stops raining.", "We'll go out if, it stops raining.", "We'll, go out if it stops raining."], "No comma when the result comes first.")
      ])
    ]
  };
})(window.EPZ_HARD);
