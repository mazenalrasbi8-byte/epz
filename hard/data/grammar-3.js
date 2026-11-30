/* Hard Level / Grammar / Part 3: Second Conditional */
(function (E) {
  var h = E.h, m = h.m, tf = h.tf, f = h.f, c = h.c, cs = h.cs, b = h.b, mt = h.mt, T = h.T;
  E.parts["grammar-3"] = {
    learn: [
      { k: "intro", kick: "What is it?", e: "💭", h: "The Second Conditional", p: ["We use the **Second Conditional** to talk about **imaginary** or **unlikely** situations in the **present or future**, and their imaginary results.", "Even though the verb after **if** looks like the past, the meaning is **now or the future**, not the past."], ex: [["If I **had** more time, I **would learn** another language.", "But I don't have more time (the situation is not real)."], ["If I **were** you, I **would accept** the offer.", "I am not you; this is advice."]] },
      { k: "table", kick: "Sentence structure", h: "If + Past Simple, would + base verb", head: ["If clause (condition)", "Main clause (result)"], rows: [["If + subject + **Past Simple**", "subject + **would** + base verb"], ["If I **won** the lottery,", "I **would buy** a house for my parents."], ["If she **lived** near the sea,", "she **would go** swimming every day."], ["If we **didn't have** exams,", "we **would travel** more."]], note: "The short form of would is **'d**: I**'d** buy, she**'d** go. Never put would in the if clause." },
      { k: "table", kick: "Forms", h: "Positive, negative and questions", head: ["Form", "Example"], rows: [["Positive", "If he **studied** more, he **would get** better marks."], ["Negative result", "If it **rained**, we **wouldn't play** outside."], ["Negative condition", "If I **didn't have** a phone, I **would read** more books."], ["Yes/No question", "**Would** you **help** me if I **asked** you?"], ["Wh- question", "What **would** you **do** if you **found** a wallet?"]], note: "In questions, the result clause comes first: **What would you do if...?**" },
      { k: "examples", kick: "When do we use it?", h: "Imaginary, unlikely, advice", items: [["1. Imaginary present situations: If I **could** fly, I **would visit** every country.", "impossible now"], ["2. Unlikely future events: If you **got** the job in Canada, **would** you **move**?", "possible but not expected"], ["3. Giving advice: If I **were** you, I **would talk** to the teacher.", "the fixed phrase If I were you"], ["4. Polite requests or offers: It **would be** great if you **could** help me.", "softer and more polite"]] },
      { k: "table", kick: "If I were you", h: "Was or were?", head: ["Use", "Example"], rows: [["**were** with all subjects (standard, best in writing)", "If I **were** rich, ... / If she **were** here, ..."], ["**If I were you** for advice (always were)", "**If I were you**, I'd apologise."], ["**was** with I / he / she / it in informal speech", "If he **was** taller, he'd play basketball."]], note: "For tests and formal English, choose **were**. Always say **If I were you**, never ~~If I was you~~ for advice." },
      { k: "table", kick: "Could and might", h: "Changing the result", head: ["Modal", "Meaning", "Example"], rows: [["**would**", "a definite imaginary result", "If I had a car, I **would drive** to work."], ["**could**", "an imaginary ability or possibility", "If I had a car, I **could drive** you home."], ["**might**", "a possible, not certain, result", "If I had a car, I **might drive** to Jebel Akhdar."], ["**could** in the if clause", "= if I were able to", "If I **could** speak Chinese, I **would work** in Beijing."]] },
      { k: "table", kick: "Clause order", h: "Either clause can come first", head: ["If clause first (comma)", "Result first (no comma)"], rows: [["If I **knew** the answer, I **would tell** you.", "I **would tell** you if I **knew** the answer."], ["If it **were** cheaper, we **would buy** it.", "We **would buy** it if it **were** cheaper."]], note: "Use a **comma** only when the if clause comes first." },
      { k: "table", kick: "Compare", h: "First or Second Conditional?", head: ["First Conditional (real, likely)", "Second Conditional (imaginary, unlikely)"], rows: [["If + Present Simple, **will** + verb", "If + Past Simple, **would** + verb"], ["If it **rains** tomorrow, we **will stay** home.", "If it **snowed** in Muscat, we **would build** a snowman."], ["(It might really rain.)", "(It almost never snows in Muscat.)"], ["If I **see** him, I'**ll tell** him.", "If I **saw** a lion in the street, I'**d run**."]], note: "The choice depends on **how real** the speaker thinks the situation is." },
      { k: "steps", kick: "Guided example", h: "Building the sentence step by step", q: "I don't have enough money, so I can't buy a new laptop. (Make a Second Conditional.)", items: [["Find the real situation.", "I **don't have** enough money."], ["Make the opposite, imaginary condition in the Past Simple.", "If I **had** enough money,"], ["Make the opposite result with would or could.", "I **would buy** / **could buy** a new laptop."], ["Check: no would in the if clause; comma after it.", "If I had enough money, I would buy a new laptop."]], p: "Answer: If I **had** enough money, I **would buy** a new laptop." },
      { k: "mistakes", h: "Watch out for these", items: [["If I would have more time, I would travel.", "If I **had** more time, I would travel.", "Never use would in the if clause."], ["If I was you, I would study harder.", "If I **were** you, I would study harder.", "Advice always uses If I were you."], ["If she had a car, she will drive to school.", "If she had a car, she **would** drive to school.", "Past in the if clause goes with would, not will."], ["If I won the prize, I would bought a phone.", "If I won the prize, I would **buy** a phone.", "After would, use the base verb."], ["What you would do if you lost your passport?", "What **would you** do if you lost your passport?", "In questions: would + subject + verb."]] },
      { k: "tip", h: "Quick tips", items: ["Past form after **if** + **would** in the result = imaginary now or future.", "Turn a real fact into a Second Conditional by making **both** clauses the opposite: I'm not tall → If I **were** tall...", "**If I were you, I'd...** is the most natural way to give advice.", "Ask: does the speaker think this is **likely**? Likely → First. Unlikely or impossible → Second."] },
      { k: "practice", h: "Short practice", p: "Choose or type the answer, then check.", qs: [m("If I ___ the answer, I would tell you.", ["knew", "know", "would know"], "If + Past Simple."), f("If I were you, I ___ (apologise) to her. Type the verb with would.", "would apologise|'d apologise|would apologize|'d apologize", "Advice: would + base verb."), m("What would you do if you ___ a million rials?", ["had", "have", "would have"], "If + Past Simple."), tf("'If it rains tomorrow, we will stay home' is a Second Conditional.", false, "Present + will is the First Conditional."), c("If he would study more, he would pass.", "If he studied more, he would pass.", "No would in the if clause.")] }
    ],
    tests: [
      T("Forming the Second Conditional", "Choose or type the correct form.", [
        m("If I ___ a car, I would drive to school.", ["had", "have", "would have", "will have"], "If + Past Simple."),
        m("If she lived closer, she ___ us more often.", ["would visit", "will visit", "visited", "would visited"], "Would + base verb in the result."),
        m("If we ___ so much homework, we would go out more.", ["didn't have", "don't have", "wouldn't have", "hadn't"], "Negative condition: didn't + base verb."),
        m("If it ___ cheaper, I would buy it.", ["were", "is", "would be", "be"], "Were with all subjects in the Second Conditional."),
        m("He ___ happier if he slept more.", ["would be", "will be", "was", "would been"], "Result clause: would + be."),
        f("If I ___ (be) taller, I would join the basketball team. Type the verb.", "were|was", "Were is standard; was is informal."),
        f("If they had more players, they ___ (win) more matches. Type the verb with would.", "would win|'d win", "Would + base verb."),
        tf("In the Second Conditional, the if clause uses the Past Simple but talks about the present or future.", true, "The past form shows that the situation is imaginary."),
        m("Choose the correct sentence.", ["If I had wings, I would fly.", "If I would have wings, I would fly.", "If I have wings, I would fly.", "If I had wings, I will fly."], "If + Past Simple, would + base verb."),
        m("If you ___ more vegetables, you would feel healthier.", ["ate", "eat", "would eat", "eaten"], "If + Past Simple.")
      ]),
      T("If I Were You: Advice", "Choose or type the best advice.", [
        m("If I ___ you, I would see a doctor.", ["were", "am", "would be", "be"], "The fixed phrase: If I were you."),
        m("If I were you, I ___ that jacket. It's too expensive.", ["wouldn't buy", "won't buy", "didn't buy", "wouldn't bought"], "Negative advice: wouldn't + base verb."),
        m("'I've had a headache all day.' 'If I were you, I ___ some rest.'", ["would get", "will get", "got", "get"], "Would + base verb."),
        m("Which sentence gives advice?", ["If I were you, I'd tell your parents.", "If I tell your parents, you will be angry.", "If you were me, you told them.", "If I was told, I would."], "If I were you, I'd... is the pattern for advice."),
        f("If I were you, I ___ (not / worry) about it. Type the answer.", "wouldn't worry|would not worry", "Negative advice: wouldn't + base verb."),
        f("If I ___ (be) you, I would start revising now. Type the verb.", "were", "Always 'If I were you' for advice."),
        tf("'If I was you, I would accept the offer' is the best form for a formal letter.", false, "Use were in formal English: If I were you."),
        mt("Match each problem with the best advice.", [["I'm always late for school.", "If I were you, I'd set two alarms."], ["My phone keeps freezing.", "If I were you, I'd restart it."], ["I can't understand the lesson.", "If I were you, I'd ask the teacher."], ["I feel tired every day.", "If I were you, I'd go to bed earlier."]], "Each piece of advice uses If I were you, I'd + base verb."),
        c("If I were you, I will call her today.", "If I were you, I would call her today.|If I were you, I'd call her today.", "Use would (not will) after If I were you."),
        m("Where is the comma? 'If I were you I would ask for help.'", ["after 'you'", "after 'I'", "after 'would'", "No comma is needed."], "Put a comma after the if clause when it comes first.")
      ]),
      T("Would, Could and Might", "Choose the modal that fits the meaning.", [
        m("If I had a car, I ___ give you a lift. (I would be able to.)", ["could", "would", "might", "will"], "Could = would be able to."),
        m("If we left now, we ___ catch the train, but I'm not sure.", ["might", "would", "will", "can"], "Might = a possible, uncertain result."),
        m("If I ___ speak French, I would work in Paris.", ["could", "can", "would", "might"], "Could in the if clause = if I were able to."),
        m("If you asked him nicely, he ___ help you. It's possible.", ["might", "will", "can", "must"], "A possible result: might."),
        m("If I had more money, I ___ definitely buy a new laptop.", ["would", "might", "could not", "will"], "Definitely shows a certain imaginary result: would."),
        f("If she practised every day, she ___ (could / win) the competition. Type the two words.", "could win", "Could + base verb for imaginary possibility."),
        f("If it stopped raining, we ___ (might / go) to the beach. Type the two words.", "might go", "Might + base verb for an uncertain result."),
        tf("'If I could swim, I would join the club' means I can't swim now.", true, "The Second Conditional shows an imaginary present."),
        c("If I had time, I could to help you.", "If I had time, I could help you.", "After could, use the base verb without to."),
        mt("Match each sentence with its meaning.", [["If he trained, he would win.", "a certain imaginary result"], ["If he trained, he might win.", "a possible imaginary result"], ["If he trained, he could win.", "he would be able to win"], ["If he could train, he would win.", "he is not able to train now"]], "Would = certain; might = possible; could = ability.")
      ]),
      T("First or Second Conditional?", "Decide how real the situation is.", [
        m("If it ___ tomorrow, we will cancel the trip. (Rain is forecast.)", ["rains", "rained", "would rain", "will rain"], "Likely future: First Conditional."),
        m("If I ___ a famous singer, I would travel the world. (I'm not.)", ["were", "am", "will be", "be"], "Imaginary: Second Conditional."),
        m("If you finish early, you ___ go home.", ["can", "could have", "would", "had"], "Real possibility: First Conditional with can."),
        m("If aliens ___ on Earth, what would you do?", ["landed", "land", "will land", "would land"], "Very unlikely: Second Conditional."),
        m("Which sentence shows the speaker thinks the situation is unlikely?", ["If I won the competition, I'd be amazed.", "If I win the competition, I'll be amazed.", "When I win the competition, I'll be amazed.", "If I win the competition, I'm amazed."], "Past + would = unlikely."),
        f("If you heat ice, it ___ (melt). Type the verb. (This is always true.)", "melts", "A general fact uses the Present Simple in both clauses."),
        f("If I see Hamed tomorrow, I ___ (give) him your message. Type the verb with will.", "will give|'ll give", "Likely future: will + base verb."),
        tf("'If I lived on the Moon, I would weigh less' is a First Conditional.", false, "It is imaginary, so it is a Second Conditional."),
        c("If I will see her, I will tell her.", "If I see her, I will tell her.|If I see her, I'll tell her.", "No will in the if clause."),
        c("If I had a dog, I will walk it every day.", "If I had a dog, I would walk it every day.|If I had a dog, I'd walk it every day.", "Past + would in the Second Conditional.")
      ]),
      T("Imaginary Situations: Mixed Challenge", "Read each sentence carefully. Choose, type or correct the answer.", [
        f("I don't know her number, so I can't call her. If I ___ (know) her number, I would call her. Type the verb.", "knew", "Imaginary present: knew."),
        f("He isn't here, so he can't help. If he were here, he ___ (help) us. Type the verb with would.", "would help|'d help", "Would + base verb."),
        c("If I would be rich, I would buy an island.", "If I were rich, I would buy an island.|If I was rich, I would buy an island.", "No would in the if clause."),
        c("What you would do if you saw a ghost?", "What would you do if you saw a ghost?", "Question: what + would + subject + verb."),
        c("If she studied harder, she would got better marks.", "If she studied harder, she would get better marks.", "After would, use the base verb."),
        b("Put the words in order to make a question.", "What would you do if you lost your phone?", "Question word + would + subject + verb + if clause."),
        b("Put the words in order.", "If I had more free time, I would learn to cook.", "If + Past Simple, would + base verb."),
        cs("Correct the capital letter and the comma: if we lived in Salalah we would visit the beach every weekend.", "If we lived in Salalah, we would visit the beach every weekend.", "Capital I, and a comma after the if clause."),
        m("Rewrite with the same meaning: 'I'm not tall enough, so I can't reach the shelf.'", ["If I were taller, I could reach the shelf.", "If I am taller, I can reach the shelf.", "If I was taller, I can reach the shelf.", "If I would be taller, I could reach the shelf."], "Opposite condition (Past) + opposite result (could)."),
        m("Which sentence is correct?", ["We wouldn't be late if we left now.", "We won't be late if we left now.", "We wouldn't be late if we would leave now.", "We wouldn't late if we left now."], "Result first, then if + Past Simple, no comma.")
      ])
    ]
  };
})(window.EPZ_HARD);
