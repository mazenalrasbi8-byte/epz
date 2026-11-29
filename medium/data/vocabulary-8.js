/* Medium Level / Vocabulary / Part 8: Phrasal Verbs */
(function (E) {
  var h = E.h, m = h.m, tf = h.tf, f = h.f, c = h.c, cs = h.cs, b = h.b, mt = h.mt, T = h.T;
  E.parts["vocabulary-8"] = {
    learn: [
      { k: "intro", kick: "Topic", e: "🧷", h: "Phrasal verbs", p: ["A **phrasal verb** is a verb + a small word (a **particle**) such as **up, out, off, on, after, down**. Together they often have a **new meaning**.", "Phrasal verbs are very common in spoken English. Learning them helps you understand conversations, films and songs."], ex: [["Don't **give up**! You can do it.", "give up = stop trying"], ["Who will **look after** your little brother?", "look after = take care of"]] },
      { k: "words", kick: "Word list 1", h: "Everyday phrasal verbs", items: [["🏳️", "give up", "stop trying or stop doing something", "giv UP", "My father **gave up** smoking five years ago."], ["👶", "look after", "take care of someone or something", "luk AF-ter", "My grandmother **looks after** us when my parents work late."], ["💡", "find out", "discover information", "fynd OWT", "I need to **find out** when the exam starts."], ["▶️", "carry on", "continue", "KAR-ee on", "**Carry on** with your work while I make a call."], ["⏸️", "put off", "delay; move to a later time", "put OFF", "They **put off** the match because of the rain."], ["🫙", "run out of", "use all of something so there is none left", "run OWT uv", "We've **run out of** milk. Can you buy some?"]] },
      { k: "words", kick: "Word list 2", h: "People and relationships", items: [["🏅", "take part in", "join an activity or event", "tayk PART in", "Thirty schools **took part in** the quiz."], ["🤝", "get along with", "have a friendly relationship with", "get uh-LONG with", "I **get along with** my classmates very well."], ["⬆️", "grow up", "become an adult", "groh UP", "My father **grew up** in a village near Ibri."], ["👀", "look up to", "respect and admire someone", "luk UP too", "Many young players **look up to** their coach."], ["😞", "let (someone) down", "disappoint someone", "let DOWN", "I promised to help, and I won't **let** you **down**."], ["🧭", "show up", "arrive, often late or unexpectedly", "shoh UP", "Only half the team **showed up** for training."]] },
      { k: "words", kick: "Word list 3", h: "Studying and problem solving", items: [["📖", "look up", "search for information in a dictionary or online", "luk UP", "**Look up** new words in a dictionary."], ["🧩", "figure out", "understand or solve something after thinking", "FIG-er OWT", "I can't **figure out** this maths problem."], ["📝", "fill in", "complete a form with information", "fil IN", "Please **fill in** this application form."], ["✋", "hand in", "give your work to a teacher", "hand IN", "**Hand in** your essays by Thursday."], ["🔁", "go over", "check or study something carefully again", "goh OH-ver", "Let's **go over** the answers together."], ["🛑", "turn down", "refuse an offer; or make quieter", "turn DOWN", "She **turned down** the job because it was too far away."]] },
      { k: "examples", kick: "Words in context", h: "Phrasal verbs in a story", items: [["Ali **grew up** in Sur. He always **looked up to** his older brother, a sailor.", "grow up, look up to"], ["When he **found out** about a sailing competition, he decided to **take part in** it.", "find out, take part in"], ["During the race they nearly **ran out of** water, but Ali didn't **give up**.", "run out of, give up"], ["He **carried on**, and his team finished second. He didn't **let** anyone **down**.", "carry on, let down"]] },
      { k: "table", kick: "Structure", h: "Separable and inseparable phrasal verbs", head: ["Type", "Rule", "Examples"], rows: [["**separable**", "the object can go between the verb and the particle", "Fill **in the form**. / Fill **the form** in."], ["separable + pronoun", "a pronoun (it, them, him) **must** go in the middle", "Fill **it** in. (not ~~fill in it~~)"], ["**inseparable**", "the object always goes after the particle", "Look **after the baby**. / Look **after her**."], ["**three-part**", "never separated", "We ran **out of** time. I get **along with** him."]], note: "Common separable: put off, turn down, fill in, look up, give up (something), let down. Common inseparable: look after, get along with, take part in, run out of, look up to." },
      { k: "table", kick: "Literal and non-literal", h: "Same verb, different meaning", head: ["Literal (clear meaning)", "Non-literal (new meaning)"], rows: [["**Look up** at the stars.", "**Look up** a word in a dictionary."], ["**Turn down** the corner of the page.", "**Turn down** an invitation. (refuse)"], ["**Put** your bag **off** the table. (rare)", "**Put off** the meeting. (delay)"], ["**Give up** your seat. (offer it to someone)", "**Give up** sugar. (stop)"]], note: "If the meaning is not clear from the two words, learn it like a new word." },
      { k: "table", kick: "Synonyms", h: "Formal one-word verbs", head: ["Phrasal verb (informal)", "One-word verb (formal)"], rows: [["find out", "discover"], ["put off", "postpone"], ["carry on", "continue"], ["turn down", "refuse / reject"], ["look after", "care for"], ["take part in", "participate in"]] },
      { k: "mistakes", h: "Common mistakes", items: [["I looked up it in the dictionary.", "I looked **it** up in the dictionary.", "With a pronoun, put it in the middle of a separable verb."], ["She looks her brother after.", "She looks **after her brother**.", "Look after cannot be separated."], ["We ran out milk.", "We ran out **of** milk.", "Run out of needs of before the object."], ["I get along my brother.", "I get along **with** my brother.", "Get along with: three parts."], ["Don't give up to study!", "Don't give up **studying**!", "Give up + -ing."]] },
      { k: "tip", h: "Memory tips", items: ["Learn each phrasal verb with an **example sentence**, not alone.", "Group them by **particle**: up (give up, grow up, look up), out (find out, run out of, figure out).", "Remember: pronoun **in the middle** for separable verbs: turn **it** down, fill **it** in.", "In formal writing, use the one-word synonym: postpone, discover, participate."] },
      { k: "practice", h: "Short practice", p: "Choose or type the answer, then check.", qs: [m("Don't ___ up! You're almost there.", ["give", "take", "get"], "Give up = stop trying."), m("We've run out ___ bread.", ["of", "from", "with"], "Run out of."), f("Please ___ in this form. Type the verb.", "fill", "Fill in a form."), m("Which is correct?", ["Turn it down, please.", "Turn down it, please.", "Turn it, down please."], "Pronoun in the middle."), c("I get along my classmates.", "I get along with my classmates.", "Get along with.")] }
    ],
    tests: [
      T("Everyday Phrasal Verbs", "Choose the phrasal verb that matches each meaning.", [
        m("Stop trying.", ["give up", "give in to", "give out", "give back"], "Give up."),
        m("Take care of someone.", ["look after", "look for", "look up", "look into"], "Look after."),
        m("Discover information.", ["find out", "find in", "find up", "find over"], "Find out."),
        m("Continue.", ["carry on", "carry off", "carry out of", "carry up"], "Carry on."),
        m("Delay; move to a later time.", ["put off", "put on", "put up", "put in"], "Put off."),
        f("We've run out ___ sugar. Type the missing word.", "of", "Run out of."),
        f("They put ___ the match until next week because of the storm. Type the particle.", "off", "Put off = delay."),
        tf("'Look after' and 'look for' mean the same thing.", false, "Look after = take care of; look for = try to find."),
        mt("Match each phrasal verb with its meaning.", [["give up", "stop trying"], ["find out", "discover"], ["carry on", "continue"], ["put off", "delay"]], "Everyday phrasal verbs."),
        c("Who will look after of your cat when you travel?", "Who will look after your cat when you travel?", "Look after (no of).")
      ]),
      T("People and Relationships", "Use phrasal verbs about people.", [
        m("Join an activity or event.", ["take part in", "take off", "take after", "take over"], "Take part in."),
        m("Have a friendly relationship with someone.", ["get along with", "get over", "get by", "get through"], "Get along with."),
        m("Become an adult.", ["grow up", "grow out", "grow in", "grow over"], "Grow up."),
        m("Respect and admire someone.", ["look up to", "look down on", "look out for", "look back on"], "Look up to."),
        m("Disappoint someone.", ["let down", "let in", "let off", "let out"], "Let down."),
        f("Only six players ___ up for training. Type the past of show.", "showed", "Show up = arrive."),
        f("My father ___ up in a small village near Ibri. Type the past of grow.", "grew", "Grow up → grew up."),
        tf("If you 'look up to' someone, you respect them.", true, "Look up to = admire."),
        c("I get along my cousins very well.", "I get along with my cousins very well.", "Get along with."),
        m("Twenty schools ___ the science competition.", ["took part in", "took part on", "took part of", "took in part"], "Take part in.")
      ]),
      T("Studying and Problem Solving", "Choose and type phrasal verbs for school and solving problems.", [
        m("Search for a word in a dictionary.", ["look up", "look after", "look up to", "look out"], "Look up."),
        m("Understand or solve something after thinking.", ["figure out", "figure in", "figure up", "figure on"], "Figure out."),
        m("Complete a form with information.", ["fill in", "fill up with", "fill off", "fill over"], "Fill in."),
        m("Give your work to the teacher.", ["hand in", "hand out", "hand over to", "hand on"], "Hand in."),
        m("Refuse an offer.", ["turn down", "turn up", "turn off", "turn over"], "Turn down."),
        f("Let's go ___ the answers together before the test. Type the particle.", "over", "Go over = check again."),
        f("Please ___ in your homework by Thursday. Type the verb.", "hand", "Hand in."),
        tf("'Hand in' and 'hand out' have the same meaning.", false, "Hand in = give to the teacher; hand out = give to everyone."),
        c("I can't figure it this problem out.", "I can't figure out this problem.|I can't figure this problem out.", "Figure out + object (no extra it)."),
        m("She ___ the job because the salary was too low.", ["turned down", "turned up", "turned off", "turned into"], "Turn down = refuse.")
      ]),
      T("Separable and Inseparable", "Put the object and pronoun in the right place.", [
        m("Choose the correct sentence.", ["I looked it up in the dictionary.", "I looked up it in the dictionary.", "I looked it in the dictionary up.", "I up looked it in the dictionary."], "Pronoun in the middle of a separable verb."),
        m("Choose the correct sentence.", ["Please fill in the form. / Please fill the form in.", "Please fill the in form.", "Please in fill the form.", "Please fill form the in."], "Separable: both orders work with a noun."),
        m("Choose the correct sentence.", ["She looks after her little sister.", "She looks her little sister after.", "She after looks her little sister.", "She looks after to her little sister."], "Look after is inseparable."),
        m("Choose the correct sentence.", ["The music is too loud. Turn it down.", "The music is too loud. Turn down it.", "The music is too loud. Turn it, down.", "The music is too loud. Down turn it."], "Pronoun in the middle."),
        m("Which phrasal verb is inseparable?", ["take part in", "fill in", "put off", "turn down"], "Three-part verbs cannot be separated."),
        f("Your room is a mess. Please tidy ___ up before dinner. Type the pronoun that goes in the middle.", "it", "Tidy it up: a pronoun goes in the middle."),
        f("I haven't finished the report. Can we put ___ off until Monday? Type the pronoun.", "it", "Put it off."),
        b("Put the words in order.", "Could you fill it in for me?", "Separable verb with pronoun in the middle."),
        tf("With a separable phrasal verb, a pronoun can go after the particle: 'Turn down it.'", false, "The pronoun must go in the middle: Turn it down."),
        c("I don't know this word. I'll look up it.", "I don't know this word. I'll look it up.", "Pronoun in the middle.")
      ]),
      T("Phrasal Verbs: Mixed Challenge", "Choose, type or correct the phrasal verb.", [
        f("Hamad ___ up smoking last year. Type the past of give.", "gave", "Give up → gave up."),
        f("We nearly ran ___ of fuel in the desert. Type the missing word.", "out", "Run out of."),
        f("The trip was ___ off because of the cyclone. Type the past participle of put.", "put", "Put off → put (irregular)."),
        c("Don't give up to practise. You're improving!", "Don't give up practising. You're improving!|Don't give up practicing. You're improving!", "Give up + -ing."),
        c("She looks up her older brother. He's her hero.", "She looks up to her older brother. He's her hero.", "Look up to = admire."),
        b("Put the words in order.", "We need to find out what time the museum opens.", "Need to + find out + question word clause."),
        cs("Correct the capital letter and punctuation: have you handed in your project yet", "Have you handed in your project yet?", "A capital H and a question mark."),
        mt("Match each phrasal verb with a formal synonym.", [["find out", "discover"], ["put off", "postpone"], ["take part in", "participate in"], ["turn down", "reject"]], "Informal → formal."),
        m("In a formal email, which is best? 'The meeting has been ___ until next week.'", ["postponed", "put off", "pushed back to", "shoved off"], "Postpone is the formal choice."),
        m("Which sentence uses 'look up' with a literal meaning?", ["Look up at the stars tonight.", "Look up the word in a dictionary.", "Things are looking up this year.", "Look him up when you're in Muscat."], "Literal = raise your eyes.")
      ])
    ]
  };
})(window.EPZ_MEDIUM);
