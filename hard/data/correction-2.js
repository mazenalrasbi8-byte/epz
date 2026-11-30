/* Hard Level / Fix the Mistake / Part 2: Word Choice and Usage */
(function (E) {
  var h = E.h, m = h.m, tf = h.tf, f = h.f, c = h.c, cs = h.cs, ms = h.ms, b = h.b, mt = h.mt, T = h.T;
  E.parts["correction-2"] = {
    learn: [
      { k: "intro", kick: "Editing skill", e: "🎯", h: "Word choice and usage", p: ["A sentence can be grammatically correct and still sound wrong because of **word choice**. Common problems are **confusing words** (affect / effect), **wrong collocations** (do a mistake), **wrong word forms** (a success day), words in the **wrong style** (too informal for an essay), and **misused expressions**.", "In this lesson you will learn to notice these problems and choose the **accurate, natural word** for the context."], ex: [["~~The new rules will effect everyone.~~", "✗ effect is usually a noun"], ["**The new rules will affect everyone.**", "✓ affect = verb (to change or influence)"]] },
      { k: "table", kick: "Confusing words", h: "Pairs that students often mix up", head: ["Words", "Meaning", "Example"], rows: [["**affect / effect**", "verb (influence) / noun (result)", "Stress can **affect** sleep. It has a bad **effect**."], ["**lose / loose**", "not have any more / not tight", "Don't **lose** your keys. These trousers are **loose**."], ["**advice / advise**", "noun / verb", "She gave me good **advice**. She **advised** me to rest."], ["**principal / principle**", "head of a school / a rule or belief", "The **principal** has strong **principles**."], ["**borrow / lend**", "take for a time / give for a time", "Can I **borrow** your pen? Can you **lend** me your pen?"], ["**economic / economical**", "about the economy / saving money", "**economic** growth / an **economical** car"]] },
      { k: "table", kick: "Collocations", h: "Words that go together", head: ["Wrong", "Right"], rows: [["do a mistake", "**make** a mistake"], ["make homework", "**do** homework"], ["say a lie", "**tell** a lie"], ["strong rain", "**heavy** rain"], ["take a decision (in some styles) / do a decision", "**make** a decision"], ["make a photo", "**take** a photo"], ["high traffic", "**heavy** traffic"]] },
      { k: "table", kick: "Word forms", h: "The right word class", head: ["Wrong", "Right", "Why"], rows: [["It was a success day.", "It was a **successful** day.", "adjective before a noun"], ["She sings beautiful.", "She sings **beautifully**.", "adverb describes the verb"], ["His explain was clear.", "His **explanation** was clear.", "noun after 'his'"], ["Smoking is danger.", "Smoking is **dangerous**.", "adjective after 'is'"], ["I'm boring in this lesson.", "I'm **bored** in this lesson.", "-ed = how you feel; -ing = what causes it"]] },
      { k: "steps", kick: "Strategy", h: "Checking word choice", q: "Correct: 'The principle of our school gave us an important advise.'", items: [["Read for meaning.", "a person who leads a school gave us a suggestion"], ["Check each key word.", "**principle** = a rule ✗ → **principal**"], ["Check word class.", "'an important ___' needs a **noun** → advice, not advise"], ["Check countability.", "advice is **uncountable** → no 'an'"], ["Write the correction.", "The **principal** of our school gave us **some important advice**."]] },
      { k: "table", kick: "Formal and informal", h: "Choosing the right style", head: ["Too informal for an essay", "Better in formal writing"], rows: [["a lot of / lots of", "many / a large number of / a great deal of"], ["get", "obtain / receive / become"], ["kids", "children"], ["really big", "significant / considerable"], ["stuff / things", "items / factors / issues"], ["gonna / wanna", "going to / want to"]] },
      { k: "examples", kick: "Misused expressions", h: "Expressions with fixed words", items: [["~~On my opinion~~ → **In** my opinion", "fixed preposition"], ["~~According to me~~ → **In my view** / **I believe**", "according to + another person or source"], ["~~I am agree~~ → I **agree**", "agree is a verb"], ["~~Despite of the rain~~ → **Despite** the rain / **In spite of** the rain", "no of after despite"], ["~~Discuss about the problem~~ → **Discuss** the problem", "discuss takes no about"]] },
      { k: "mistakes", h: "Common mistakes", items: [["Can you borrow me your book?", "Can you **lend** me your book?", "Lend = give for a time."], ["I'm very interesting in science.", "I'm very **interested** in science.", "-ed for feelings."], ["We discussed about the plan.", "We **discussed** the plan.", "No about after discuss."], ["The film was very boring, I was boring too.", "The film was very boring; I was **bored**.", "Boring causes; bored feels."], ["Can you give me an information?", "Can you give me **some information**?", "Information is uncountable."]] },
      { k: "tip", h: "Practical tips", items: ["Keep a list of **confusing pairs** you get wrong: affect/effect, lend/borrow, advice/advise.", "Learn words in **collocations**: make a decision, do research, heavy traffic.", "Check the **word class** the sentence needs: noun, verb, adjective or adverb.", "In essays, replace **informal words** (a lot, get, stuff) with precise ones."] },
      { k: "words", kick: "Vocabulary", h: "Words to use accurately", items: [["🧭", "advice (n) / advise (v)", "a suggestion / to suggest", "ad-VYS / ad-VYZ", "My teacher **advised** me to read more."], ["🔁", "affect (v) / effect (n)", "to influence / a result", "uh-FEKT / ih-FEKT", "Noise **affects** concentration."], ["🏫", "principal / principle", "head of a school / a basic rule", "PRIN-sih-pul", "Honesty is an important **principle**."], ["📚", "lend / borrow", "give for a time / take for a time", "LEND / BOR-oh", "Could you **lend** me 5 rials?"], ["💰", "economic / economical", "about the economy / not wasting money", "ee-kuh-NOM-ik / ee-kuh-NOM-ih-kul", "This car is very **economical**."], ["😴", "bored / boring", "feeling / causing the feeling", "BORD / BOR-ing", "The lecture was **boring**, so I felt **bored**."]] },
      { k: "practice", h: "Correction practice", p: "Correct the mistakes, then check.", qs: [c("Can you borrow me a pencil?", "Can you lend me a pencil?", "Lend = give for a time."), c("I did a big mistake in the test.", "I made a big mistake in the test.", "Make a mistake."), c("We discussed about the project.", "We discussed the project.", "No about after discuss."), m("Which word is correct? 'The storm had a terrible ___ on the farms.'", ["effect", "affect", "affection"], "Noun: effect.")] }
    ],
    tests: [
      T("Confusing Words", "Correct the confusing words.", [
        c("The new law will effect all drivers.", "The new law will affect all drivers.", "Affect = verb."),
        c("Can you borrow me your calculator?", "Can you lend me your calculator?|Can I borrow your calculator?", "Lend = give for a time."),
        c("My teacher gave me a useful advise.", "My teacher gave me some useful advice.|My teacher gave me useful advice.|My teacher gave me a useful piece of advice.", "Advice is an uncountable noun."),
        c("Be careful not to loose your passport.", "Be careful not to lose your passport.", "Lose = not have any more."),
        c("The principle spoke to the students in the hall.", "The principal spoke to the students in the hall.", "Principal = head of a school."),
        m("Choose the correct word: 'This small car is very ___; it uses little petrol.'", ["economical", "economic", "economy", "economist"], "Economical = saving money."),
        m("Choose the correct word: 'Lack of sleep can ___ your memory.'", ["affect", "effect", "affection", "effective"], "Verb: affect."),
        f("Type the correct word: 'The doctor ___ me to drink more water.' (advice or advised)", "advised", "Advise = verb."),
        tf("'Loose' means 'not tight'.", true, "Loose clothes."),
        mt("Match each word with its meaning.", [["affect", "to influence"], ["effect", "a result"], ["principle", "a basic rule"], ["principal", "head of a school"]], "Confusing pairs.")
      ]),
      T("Collocation Errors", "Correct the words that don't naturally go together.", [
        c("I did a terrible mistake yesterday.", "I made a terrible mistake yesterday.", "Make a mistake."),
        c("We made our homework together.", "We did our homework together.", "Do homework."),
        c("He said a lie to his parents.", "He told a lie to his parents.|He told his parents a lie.", "Tell a lie."),
        c("There was strong rain all night.", "There was heavy rain all night.", "Heavy rain."),
        c("Can you make a photo of us?", "Can you take a photo of us?", "Take a photo."),
        m("Which phrase is a natural collocation?", ["heavy traffic", "big traffic", "strong traffic", "high traffic"], "Heavy traffic."),
        m("Which phrase is a natural collocation?", ["pay attention", "make attention", "do attention", "give attention to it more"], "Pay attention."),
        f("Type the correct verb: 'Scientists ___ research on desert plants.' (make or do, past tense)", "did", "Do research."),
        tf("'Take a decision' and 'make a decision' are both used, but 'make a decision' is more common.", true, "Make a decision is the safest choice."),
        c("I have to make an exam tomorrow.", "I have to take an exam tomorrow.|I have to sit an exam tomorrow.|I have to do an exam tomorrow.", "Take / sit an exam.")
      ]),
      T("Word Form Errors", "Correct the words that are in the wrong form.", [
        c("It was a very success event.", "It was a very successful event.", "Adjective before a noun."),
        c("She answered the question very confident.", "She answered the question very confidently.", "Adverb describes the verb."),
        c("His explain was not clear.", "His explanation was not clear.", "Noun after his."),
        c("Driving fast in the rain is very danger.", "Driving fast in the rain is very dangerous.", "Adjective after is."),
        c("I'm really interesting in learning Chinese.", "I'm really interested in learning Chinese.", "-ed for feelings."),
        m("Which sentence is correct?", ["The lecture was boring, so the students felt bored.", "The lecture was bored, so the students felt boring.", "The lecture was boring, so the students felt boring.", "The lecture was bored, so the students felt bored."], "-ing causes; -ed feels."),
        m("Which word completes: 'The ___ of the new hospital took three years.'", ["construction", "construct", "constructive", "constructed"], "Noun after the."),
        f("Type the correct form: 'She sings ___.' (beautiful)", "beautifully", "Adverb."),
        tf("'He is a careful driver who drives carefully' uses both forms correctly.", true, "Adjective and adverb."),
        c("The film was so excited that we watched it twice.", "The film was so exciting that we watched it twice.", "-ing = what causes the feeling.")
      ]),
      T("Style and Misused Expressions", "Correct informal words and misused expressions.", [
        c("On my opinion, homework is useful.", "In my opinion, homework is useful.", "In my opinion."),
        c("I am agree with your idea.", "I agree with your idea.", "Agree is a verb."),
        c("Despite of the heat, we went for a walk.", "Despite the heat, we went for a walk.|In spite of the heat, we went for a walk.", "Despite (no of)."),
        c("We need to discuss about this problem.", "We need to discuss this problem.", "Discuss + object."),
        c("Can you give me an information about the course?", "Can you give me some information about the course?|Can you give me information about the course?", "Information is uncountable."),
        m("Which sentence is best for a formal essay?", ["A large number of students prefer online learning.", "Loads of kids like online learning.", "Lots of guys wanna learn online.", "Tons of students are into online stuff."], "Formal vocabulary."),
        m("Which word is too informal for an academic report?", ["stuff", "factors", "issues", "items"], "Stuff is informal."),
        f("Type a formal word to replace 'kids': 'Many ___ in the village walk to school.'", "children", "Children."),
        tf("'According to me' is the best way to give your own opinion.", false, "Use In my view / I believe."),
        c("In the essay, I'm gonna explain three reasons.", "In the essay, I am going to explain three reasons.|In this essay, I will explain three reasons.|In the essay, I will explain three reasons.", "Avoid gonna in formal writing.")
      ]),
      T("Word Choice: Mixed Challenge", "Each sentence has one or two word-choice mistakes. Correct them.", [
        c("The principle advised us to make our homework every day.", "The principal advised us to do our homework every day.", "Principal; do homework."),
        c("Can you borrow me some money? I lost my wallet.", "Can you lend me some money? I lost my wallet.", "Lend."),
        c("The storm effected many families and did big damage.", "The storm affected many families and did a lot of damage.|The storm affected many families and caused a lot of damage.|The storm affected many families and caused great damage.", "Affect; a lot of / great damage."),
        c("I was very boring during the long lecture.", "I was very bored during the long lecture.", "Bored = feeling."),
        c("We discussed about the plan and took a lot of photos.", "We discussed the plan and took a lot of photos.", "No about after discuss."),
        c("She gave me a good advice about my career.", "She gave me some good advice about my career.|She gave me good advice about my career.", "Advice is uncountable."),
        c("On my opinion, the new rule is very success.", "In my opinion, the new rule is very successful.", "In my opinion; successful."),
        f("Type the correct word: 'There was ___ traffic, so we were late.' (strong or heavy)", "heavy", "Heavy traffic."),
        ms("Choose the sentence with no mistakes.", ["In my view, the plan will affect everyone.", "On my view, the plan will effect everyone.", "In my view, the plan will effect everyone.", "According to me, the plan will affect everyone."], "In my view + affect."),
        tf("'He told me a lie' is a correct collocation.", true, "Tell a lie.")
      ])
    ]
  };
})(window.EPZ_HARD);
