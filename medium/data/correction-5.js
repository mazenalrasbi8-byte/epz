/* Medium Level / Fix the Mistake / Part 5: Editing and Proofreading */
(function (E) {
  var h = E.h, m = h.m, tf = h.tf, f = h.f, c = h.c, cs = h.cs, ms = h.ms, b = h.b, mt = h.mt, T = h.T;
  E.parts["correction-5"] = {
    learn: [
      { k: "intro", kick: "Editing skill", e: "🔍", h: "Editing and proofreading", p: ["**Editing** means improving your writing: checking that ideas are clear and sentences are correct. **Proofreading** is the final check for small mistakes in **spelling, punctuation, capital letters and grammar**.", "Even good writers make mistakes in their first draft. A careful final check can turn a good piece of writing into an excellent one, and it can raise your exam marks."], ex: [["~~yesterday me and ali goed to nizwa souq~~", "✗ capitals, pronoun, verb form"], ["**Yesterday, Ali and I went to Nizwa Souq.**", "✓ proofread"]] },
      { k: "table", kick: "What to check", h: "The editing checklist", head: ["Check", "Look for", "Example"], rows: [["**grammar**", "tenses, agreement, word order", "He ~~go~~ **goes** to school."], ["**spelling**", "common misspellings", "~~recieve~~ **receive**, ~~becuase~~ **because**"], ["**punctuation**", "full stops, commas, question marks, apostrophes", "~~Its~~ **It's** late. Where are you**?**"], ["**capitalisation**", "sentence starts, names, places, I, days, months", "**I** visited **Muscat** on **Friday**."], ["**word choice**", "the right word, no repetition", "~~very very big~~ **huge**"]] },
      { k: "steps", kick: "Proofreading step by step", h: "Check one thing at a time", q: "How should you proofread a paragraph?", items: [["Read once for meaning", "Is every sentence clear? Is anything missing?"], ["Check grammar", "Underline every verb: tense and agreement."], ["Check spelling", "Read slowly, word by word. Watch for there/their/they're and its/it's."], ["Check punctuation and capitals", "Every sentence: capital at the start, punctuation at the end."], ["Read it aloud", "Your ear catches mistakes your eye misses."]] },
      { k: "table", kick: "Spelling", h: "Words often spelled wrongly", head: ["Wrong", "Correct", "Tip"], rows: [["recieve", "**receive**", "i before e, except after c"], ["beleive", "**believe**", "i before e"], ["untill", "**until**", "only one l"], ["tommorow", "**tomorrow**", "one m, two r's"], ["wich", "**which**", "w-h-i-c-h"], ["neccessary", "**necessary**", "one collar (c), two sleeves (s)"]] },
      { k: "table", kick: "Confusing words", h: "Homophones and similar words", head: ["Words", "Meaning", "Example"], rows: [["**their / there / they're**", "belonging to them / a place / they are", "**They're** in **their** car over **there**."], ["**its / it's**", "belonging to it / it is", "**It's** raining. The cat licked **its** paw."], ["**your / you're**", "belonging to you / you are", "**You're** late for **your** lesson."], ["**then / than**", "next / comparing", "It's bigger **than** mine. **Then** we left."], ["**affect / effect**", "verb (change) / noun (result)", "Noise **affects** sleep. It has a bad **effect**."]] },
      { k: "examples", kick: "Editing a paragraph", h: "Before and after", items: [["Before: last week my class visit the museum in muscat. we see many old thing. it were very intresting.", "mistakes in capitals, tense, plural, agreement, spelling"], ["After: **Last** week my class **visited** the museum in **Muscat**. **We saw** many old **things**. **It was** very **interesting**.", "corrected"], ["Repeated words: The trip was **good**. The guide was **good**. The food was **good**.", "→ The trip was **enjoyable**, the guide was **helpful** and the food was **delicious**."]] },
      { k: "table", kick: "Punctuation", h: "Punctuation marks to check", head: ["Mark", "Use", "Example"], rows: [["**full stop .**", "end of a statement", "I live in Sur**.**"], ["**question mark ?**", "end of a question", "Where do you live**?**"], ["**comma ,**", "lists, after a dependent clause, before and/but/so", "When it rained**,** we went inside."], ["**apostrophe '**", "short forms and possession", "**It's** Ali**'s** book."], ["**exclamation mark !**", "strong feeling", "What a great goal**!**"]] },
      { k: "mistakes", h: "Common mistakes", items: [["i went to the beach on friday.", "**I** went to the beach on **Friday**.", "Capital I and capital for days."], ["Its a beautiful day.", "**It's** a beautiful day.", "It's = it is."], ["Where are you going.", "Where are you going**?**", "Questions end with a question mark."], ["Me and my brother went home.", "**My brother and I** went home.", "Use I as the subject; put yourself last."], ["The film was very very good.", "The film was **excellent**.", "Avoid repeating words."]] },
      { k: "tip", h: "Practical editing tips", items: ["Leave some time at the end of every exam to proofread.", "Check **one type** of mistake at a time.", "Keep a list of **your own** common mistakes and check them every time.", "Read your work **aloud** or point to each word with your pen."] },
      { k: "practice", h: "Correction practice", p: "Correct the mistakes, then check.", qs: [cs("Correct the capital letters: i live in sohar.", "I live in Sohar.", "Capital I and capital S."), c("Their going to the park after school.", "They're going to the park after school.", "They're = they are."), cs("Add the correct punctuation: where is the library", "Where is the library?", "Capital W and a question mark."), m("Which word is spelled correctly?", ["receive", "recieve", "receeve"], "i before e, except after c.")] }
    ],
    tests: [
      T("Capital Letters and End Punctuation", "Correct the capital letters and punctuation exactly.", [
        cs("Correct the capitals and punctuation: my brother and i visited nizwa fort", "My brother and I visited Nizwa Fort.", "Capitals for my, I, Nizwa Fort; full stop."),
        cs("Correct the capitals and punctuation: what time does the match start", "What time does the match start?", "Capital W and a question mark."),
        cs("Correct the capitals and punctuation: we have a holiday in december", "We have a holiday in December.", "Months take a capital letter."),
        cs("Correct the capitals and punctuation: what a beautiful view", "What a beautiful view!", "An exclamation ends with !"),
        ms("Choose the correctly written sentence.", ["On Monday, Ahmed flew to London.", "on Monday, Ahmed flew to London.", "On monday, Ahmed flew to London.", "On Monday, ahmed flew to london."], "Capitals for days, names and cities."),
        ms("Choose the correctly written sentence.", ["Do you speak English?", "Do you speak english?", "do you speak English?", "Do you speak English."], "Languages take capitals; questions end with ?"),
        tf("The names of days, months and languages begin with capital letters in English.", true, "Monday, March, Arabic."),
        m("Which punctuation mark should end this sentence: 'Where did you put my keys'", ["a question mark (?)", "a full stop (.)", "a comma (,)", "an apostrophe (')"], "It is a question."),
        m("Which word needs a capital letter? 'my favourite subject is english.'", ["my and english", "favourite", "subject", "is"], "Sentence start and the name of a language."),
        cs("Correct the capital letters: i think the sultan qaboos grand mosque is beautiful.", "I think the Sultan Qaboos Grand Mosque is beautiful.", "Capital I and capitals for the name of the mosque.")
      ]),
      T("Spelling and Confusing Words", "Correct the spelling mistakes and confusing words.", [
        c("I will see you tommorow.", "I will see you tomorrow.", "Tomorrow: one m, two r's."),
        c("I recieved a letter from my cousin.", "I received a letter from my cousin.", "i before e, except after c."),
        c("Its very hot in Muscat in July.", "It's very hot in Muscat in July.", "It's = it is."),
        c("They left there bags in the classroom.", "They left their bags in the classroom.", "Their = belonging to them."),
        c("My brother is taller then me.", "My brother is taller than me.", "Than for comparisons."),
        c("Your going to love this film.", "You're going to love this film.", "You're = you are."),
        m("Which word is spelled correctly?", ["necessary", "neccessary", "necesary", "neccesary"], "One c, two s's."),
        m("Choose the correct word: 'The dog wagged ___ tail.'", ["its", "it's", "its'", "it is"], "Its = belonging to it."),
        f("Type the correct word: 'Put your bags over ___, next to the door.' (there, their or they're)", "there", "There = a place."),
        tf("'Wich' is the correct spelling of 'which'.", false, "Which: w-h-i-c-h.")
      ]),
      T("Grammar in Context", "Proofread the sentences for grammar mistakes.", [
        c("Me and my friends goes to the gym every week.", "My friends and I go to the gym every week.", "Subject pronoun I, and plural verb go."),
        c("Yesterday she buy a new phone.", "Yesterday she bought a new phone.", "Past: bought."),
        c("There is many interesting places in Oman.", "There are many interesting places in Oman.", "Many places → are."),
        c("He don't have any homework today.", "He doesn't have any homework today.|He does not have any homework today.", "He → doesn't."),
        c("We saw many old thing in the museum.", "We saw many old things in the museum.", "Many → plural things."),
        c("This is the more beautiful beach in Oman.", "This is the most beautiful beach in Oman.", "Superlative: the most."),
        m("Which sentence is correct?", ["She has lived here since 2015.", "She lives here since 2015.", "She has lived here for 2015.", "She is living here since 2015."], "Since → present perfect."),
        m("Which sentence is correct?", ["The information was very useful.", "The informations were very useful.", "The information were very useful.", "An information was very useful."], "Information is uncountable."),
        f("Correct the verb: 'Everyone ___ (be) ready for the trip.' Type the present form.", "is", "Everyone is singular."),
        tf("'He can swims very well' is correct.", false, "He can swim very well.")
      ]),
      T("Word Choice and Repetition", "Improve the sentences by choosing better words and removing repetition.", [
        c("The film was very very good.", "The film was excellent.|The film was really good.|The film was very good.", "Avoid repeating very; use a stronger word."),
        c("I did a mistake in the exam.", "I made a mistake in the exam.", "Collocation: make a mistake."),
        c("My father said me to come home early.", "My father told me to come home early.", "Tell + person + to."),
        c("I am agree with you.", "I agree with you.", "Agree is a verb; no am."),
        c("The lesson was so much interesting.", "The lesson was very interesting.|The lesson was so interesting.", "So / very + adjective (no much)."),
        m("Which sentence has the best word choice?", ["The trip was enjoyable, the guide was helpful and the food was delicious.", "The trip was good, the guide was good and the food was good.", "The trip was nice nice and good.", "The trip good, the guide good, the food good."], "Different, precise adjectives."),
        m("Which word is the best replacement for 'very big' in a formal essay?", ["enormous", "biggest big", "very large big", "big big"], "A precise, stronger adjective."),
        f("Choose the right word: 'Lack of sleep can ___ your concentration.' Type affect or effect.", "affect", "Affect = verb."),
        tf("Using the same word many times makes writing more interesting.", false, "Repetition makes writing boring."),
        mt("Match each repeated phrase with a better word.", [["very tired", "exhausted"], ["very hungry", "starving"], ["very cold", "freezing"], ["very happy", "delighted"]], "Stronger adjectives.")
      ]),
      T("Proofreading a Paragraph: Mixed Challenge", "Correct the mistakes in these sentences from a student's blog post.", [
        cs("Correct the capitals and punctuation: last week my family went to salalah", "Last week my family went to Salalah.", "Capital L and S; full stop."),
        c("We stayed in a hotel near the beach, it was very nice.", "We stayed in a hotel near the beach. It was very nice.|We stayed in a hotel near the beach, and it was very nice.", "Fix the comma splice."),
        c("Every morning we walks on the beach.", "Every morning we walk on the beach.", "We → walk."),
        c("The weather was more cooler then Muscat.", "The weather was cooler than in Muscat.|The weather was cooler than Muscat.", "Cooler (not more cooler), than (not then)."),
        c("My brother and me climbed the mountain on friday.", "My brother and I climbed the mountain on Friday.", "Subject I; capital F."),
        c("We seen many camels and goats.", "We saw many camels and goats.", "Past simple: saw."),
        cs("Correct the punctuation: Have you ever been to Salalah during the khareef", "Have you ever been to Salalah during the khareef?", "A question mark at the end."),
        f("Correct the spelling: 'It was the most beautifull place I have ever seen.' Type the correct spelling of the wrong word.", "beautiful", "Beautiful has one l."),
        ms("Which is the best final sentence for the blog post?", ["I can't wait to go back next year!", "i cant wait to go back next year", "I can't wait to go back next year!!!!!!", "I cannot wait. To go back next year."], "Correct capitals, apostrophe and punctuation."),
        ms("Choose the correctly proofread sentence.", ["It's the best trip we've ever had.", "Its the best trip weve ever had.", "It's the best trip we've ever had", "it's the best trip we've ever had."], "Apostrophes, capital letter and full stop.")
      ])
    ]
  };
})(window.EPZ_MEDIUM);
