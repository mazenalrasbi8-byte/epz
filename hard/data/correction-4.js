/* Hard Level / Fix the Mistake / Part 4: Complex Punctuation (cs / ms questions must match exactly) */
(function (E) {
  var h = E.h, m = h.m, tf = h.tf, f = h.f, c = h.c, cs = h.cs, ms = h.ms, b = h.b, mt = h.mt, T = h.T;
  E.parts["correction-4"] = {
    learn: [
      { k: "intro", kick: "Editing skill", e: "✒️", h: "Complex punctuation", p: ["Punctuation shows readers **where ideas begin and end** and **how they connect**. In longer sentences, small marks make a big difference: a missing comma can change the meaning, and a wrong apostrophe can make a careful writer look careless.", "In this lesson you will use **commas** in complex sentences, **semicolons**, **colons**, **apostrophes**, **quotation marks**, and **dashes and hyphens**."], ex: [["Let's eat, Grandma!", "with a comma: we are talking to Grandma"], ["Let's eat Grandma!", "without it: a very different meaning"]] },
      { k: "table", kick: "Commas", h: "Commas in complex sentences", head: ["Use", "Example"], rows: [["after an opening clause or phrase", "**When the bell rang,** everyone left."], ["around extra (non-defining) information", "My brother**,** who lives in Sur**,** is a pilot."], ["before and / but / so joining two main clauses", "It was late**,** so we went home."], ["in a list (3+ items)", "We bought dates**,** bread**,** milk and honey."], ["after linking words at the start", "**However,** the plan failed."], ["NOT between two main clauses alone (comma splice)", "~~I was tired, I went to bed.~~ → I was tired**,** so I went to bed."]] },
      { k: "table", kick: "Semicolons and colons", h: "; and :", head: ["Mark", "Use", "Example"], rows: [["**semicolon ;**", "joins two closely related main clauses", "The shop was closed**;** we went home."], ["**semicolon ;**", "before however, therefore (+ comma)", "It was expensive**;** however, it was worth it."], ["**colon :**", "introduces a list after a full clause", "Bring three things**:** a hat, water and sunscreen."], ["**colon :**", "introduces an explanation", "There was one problem**:** nobody had a key."], ["**not** a colon", "never directly after a verb or preposition", "~~We need: eggs and flour.~~ → We need eggs and flour."]] },
      { k: "table", kick: "Apostrophes", h: "Possession and short forms", head: ["Use", "Example", "Note"], rows: [["singular owner: **'s**", "the **teacher's** desk", "one teacher"], ["plural owner ending in s: **s'**", "the **teachers'** room", "many teachers"], ["irregular plural: **'s**", "the **children's** toys", "children, women, men"], ["short forms", "it**'s** (it is), they**'re**, don**'t**", "the apostrophe replaces missing letters"], ["NO apostrophe in possessive pronouns", "**its** colour, **yours**, **theirs**", "~~it's colour~~"], ["NO apostrophe in normal plurals", "two **cars**, the **1990s**", "~~two car's~~"]] },
      { k: "table", kick: "Quotation marks", h: "Direct speech", head: ["Rule", "Example"], rows: [["punctuation goes **inside** the quotation marks", "\"I'm ready**,**\" said Ali. / Ali said, \"I'm ready**.**\""], ["a comma before the quote after 'said'", "She said**,** \"Let's go.\""], ["questions keep their question mark", "\"Where are you going**?**\" asked Mum."], ["a capital letter starts the quoted sentence", "He said, \"**T**he match starts at six.\""]] },
      { k: "table", kick: "Dashes and hyphens", h: "- and –", head: ["Mark", "Use", "Example"], rows: [["**hyphen -**", "joins words into one description before a noun", "a **well-known** writer, a **ten-year-old** boy"], ["**hyphen -**", "some compound words and numbers", "**twenty-one**, **mother-in-law**"], ["**dash –**", "adds extra information or a pause (more informal)", "The answer was simple **–** we should ask for help."], ["no hyphen after the noun", "The writer is **well known**.", "(after the noun, usually no hyphen)"]] },
      { k: "steps", kick: "Strategy", h: "Punctuating a long sentence", q: "Punctuate: 'when we arrived at the hotel which was next to the beach we found three problems the room was dirty the air conditioner was broken and the wifi didnt work'", items: [["Find the opening clause.", "When we arrived at the hotel → comma after it"], ["Find extra information.", "which was next to the beach → commas around it"], ["Find the list introduction.", "we found three problems → colon"], ["Punctuate the list.", "commas between items, 'and' before the last"], ["Check apostrophes and capitals.", "didn't, capital W"]], p: "**When we arrived at the hotel, which was next to the beach, we found three problems: the room was dirty, the air conditioner was broken and the wifi didn't work.**" },
      { k: "mistakes", h: "Common mistakes", items: [["The dog wagged it's tail.", "The dog wagged **its** tail.", "Its = belonging to it."], ["I bought two pizza's.", "I bought two **pizzas**.", "No apostrophe in plurals."], ["The students books are on the desk.", "The **students'** books are on the desk.", "Plural owner: s'."], ["We need: water, food and a map.", "We need water, food and a map.", "No colon after a verb."], ["I'm hungry, I'm going to eat.", "I'm hungry**;** I'm going to eat. / I'm hungry, **so** I'm going to eat.", "Comma splice."]] },
      { k: "tip", h: "Practical tips", items: ["**Its** vs **it's**: try 'it is'. If it works, use **it's**.", "Before a **colon**, you need a complete sentence.", "A **semicolon** must have a full sentence on both sides.", "In direct speech, put the comma or full stop **inside** the quotation marks."] },
      { k: "examples", kick: "Meaning changes", h: "When punctuation changes the meaning", items: [["My sister, who lives in Dubai, is a doctor.", "I have one sister; she lives in Dubai (extra information)."], ["My sister who lives in Dubai is a doctor.", "I have more than one sister; this one lives in Dubai."], ["The student's books", "one student"], ["The students' books", "many students"], ["A man-eating shark / a man eating shark", "a shark that eats people / a man who is eating shark"]] },
      { k: "practice", h: "Correction practice", p: "Correct the punctuation exactly.", qs: [cs("Correct the apostrophe: The cat licked it's paw.", "The cat licked its paw.", "Its = belonging to it."), cs("Add a semicolon: The museum was closed we visited the park instead.", "The museum was closed; we visited the park instead.", "Two related main clauses."), cs("Correct the colon: You will need: a pen, a ruler and a calculator.", "You will need a pen, a ruler and a calculator.", "No colon after a verb."), ms("Which is correct?", ["the children's toys", "the childrens' toys", "the childrens toys"], "Irregular plural + 's.")] }
    ],
    tests: [
      T("Commas in Complex Sentences", "Correct the commas exactly. Capital letters and punctuation must be right.", [
        cs("Add the missing comma: When the rain stopped we went outside.", "When the rain stopped, we went outside.", "Comma after an opening clause."),
        cs("Add the missing commas: My uncle who is a pilot lives in Dubai.", "My uncle, who is a pilot, lives in Dubai.", "Commas around extra information."),
        cs("Correct the comma splice with 'so': I was tired, I went to bed early.", "I was tired, so I went to bed early.", "Comma + so."),
        cs("Add the missing comma: However the results were disappointing.", "However, the results were disappointing.", "Comma after However."),
        cs("Add the missing commas: We bought dates bread milk and honey.", "We bought dates, bread, milk and honey.", "Commas in a list."),
        ms("Which sentence is punctuated correctly?", ["Although it was late, the shop was still open.", "Although, it was late the shop was still open.", "Although it was late the shop, was still open.", "Although it was late; the shop was still open."], "Comma after the opening clause."),
        ms("Which sentence is punctuated correctly?", ["Students who finish early may leave.", "Students, who finish early, may leave.", "Students who finish early, may leave.", "Students, who finish early may leave."], "Defining clause: no commas."),
        tf("A comma alone can join two complete sentences.", false, "That is a comma splice."),
        f("Type the joining word that can follow a comma to fix this comma splice: 'It rained, ___ the match was cancelled.' (result)", "so", "Comma + so."),
        m("Why is there no comma in 'Students who study hard usually pass'?", ["The clause tells us WHICH students; it is necessary.", "Commas are never used with who.", "The sentence is too short.", "It is a question."], "Defining relative clause.")
      ]),
      T("Semicolons and Colons", "Correct the semicolons and colons exactly.", [
        cs("Add a semicolon: The bus was late we missed the start of the film.", "The bus was late; we missed the start of the film.", "Two related main clauses."),
        cs("Add a semicolon and a comma: The hotel was expensive however it was worth it.", "The hotel was expensive; however, it was worth it.", "; however,"),
        cs("Add a colon: Bring three things a hat, water and sunscreen.", "Bring three things: a hat, water and sunscreen.", "Colon before a list after a full clause."),
        cs("Remove the wrong colon: The recipe needs: eggs, flour and sugar.", "The recipe needs eggs, flour and sugar.", "No colon after a verb."),
        cs("Add a colon: There was only one problem nobody had the key.", "There was only one problem: nobody had the key.", "Colon before an explanation."),
        ms("Which sentence is punctuated correctly?", ["I love Salalah; the weather is cool in summer.", "I love Salalah; because the weather is cool in summer.", "I love; Salalah the weather is cool in summer.", "I love Salalah: and the weather is cool in summer."], "Full clause on both sides."),
        ms("Which sentence is punctuated correctly?", ["You need two documents: your passport and your ticket.", "You need: two documents your passport and your ticket.", "You need two documents; your passport and your ticket.", "You: need two documents, your passport and your ticket."], "Colon introduces the list."),
        tf("A semicolon must have a complete sentence on both sides.", true, "Two main clauses."),
        f("Type the punctuation mark that introduces a list after a complete sentence. Type its name.", "colon", "A colon."),
        cs("Correct the punctuation: It was raining, therefore we stayed inside.", "It was raining; therefore, we stayed inside.", "; therefore,")
      ]),
      T("Apostrophes", "Correct the apostrophes exactly.", [
        cs("Correct the apostrophe: The company changed it's logo.", "The company changed its logo.", "Its = possessive."),
        cs("Correct the apostrophe: I bought three banana's at the market.", "I bought three bananas at the market.", "No apostrophe in plurals."),
        cs("Add the apostrophe: The teachers room is on the second floor. (many teachers)", "The teachers' room is on the second floor.", "Plural owner: s'."),
        cs("Add the apostrophe: My brothers car is new. (one brother)", "My brother's car is new.", "Singular owner: 's."),
        cs("Correct the apostrophe: The childrens' playground was closed.", "The children's playground was closed.", "Irregular plural + 's."),
        ms("Which sentence is correct?", ["It's going to rain, so take your umbrella.", "Its going to rain, so take your umbrella.", "It's going to rain, so take you're umbrella.", "Its' going to rain, so take your umbrella."], "It's = it is; your = possessive."),
        ms("Which phrase means 'the books of many students'?", ["the students' books", "the student's books", "the students books", "the students's books"], "Plural owner."),
        tf("'Your's' is the correct possessive pronoun.", false, "Yours has no apostrophe."),
        f("Type the correct short form of 'they are' with an apostrophe.", "they're", "They're."),
        cs("Correct the apostrophes: Its the boys turn to clean the class. (one boy)", "It's the boy's turn to clean the class.", "It's = it is; boy's = one boy.")
      ]),
      T("Quotation Marks, Dashes and Hyphens", "Correct the punctuation exactly.", [
        cs("Correct the direct speech: \"I'm ready\" said Ali.", "\"I'm ready,\" said Ali.", "Comma inside the quotation marks."),
        cs("Correct the direct speech: Mum asked \"where are you going?\"", "Mum asked, \"Where are you going?\"", "Comma before the quote; capital W."),
        cs("Add the hyphen: She is a well known writer.", "She is a well-known writer.", "Hyphen before the noun."),
        cs("Add the hyphen: My brother has a ten year old son.", "My brother has a ten-year-old son.", "Compound adjective before a noun."),
        cs("Correct the number: I am twenty one years old.", "I am twenty-one years old.", "Numbers 21–99 take a hyphen."),
        ms("Which sentence is punctuated correctly?", ["\"Where is the station?\" asked the tourist.", "\"Where is the station\"? asked the tourist.", "\"Where is the station,\" asked the tourist?", "Where is the station? \"asked the tourist.\""], "Question mark inside."),
        ms("Which sentence is punctuated correctly?", ["The writer is well known in Oman.", "The writer is well-known-in Oman.", "The writer is well, known in Oman.", "The writer is well – known in Oman."], "After the noun, no hyphen is needed."),
        tf("A dash can add extra information or a dramatic pause.", true, "The answer was simple – ask for help."),
        f("Type the name of the short mark used in 'mother-in-law'.", "hyphen", "A hyphen joins the words."),
        cs("Correct the punctuation: The teacher said \"the test is on Monday\".", "The teacher said, \"The test is on Monday.\"", "Comma before; capital T; full stop inside.")
      ]),
      T("Complex Punctuation: Mixed Challenge", "Correct all the punctuation exactly.", [
        cs("Correct the punctuation: When we reached the fort which was built in 1650 the guide was waiting.", "When we reached the fort, which was built in 1650, the guide was waiting.", "Commas around extra information and after the opening clause."),
        cs("Correct the punctuation: The museum has three sections art history and science.", "The museum has three sections: art, history and science.", "Colon + list commas."),
        cs("Correct the punctuation: The road was closed, therefore we took the bus.", "The road was closed; therefore, we took the bus.", "; therefore,"),
        cs("Correct the apostrophes: The students results and the schools rules were posted. (many students, one school)", "The students' results and the school's rules were posted.", "Plural owner s'; singular 's."),
        cs("Correct the punctuation: \"Can you help me\" asked the old man.", "\"Can you help me?\" asked the old man.", "Question mark inside the quotation marks."),
        cs("Correct the punctuation: Its a two hour drive to Sur.", "It's a two-hour drive to Sur.", "It's = it is; hyphen before the noun."),
        cs("Correct the punctuation: My cousin, that lives in Nizwa, is visiting us.", "My cousin, who lives in Nizwa, is visiting us.", "Who in non-defining clauses."),
        f("Type the correct possessive: 'The dog hurt ___ leg.' (it's or its)", "its", "Its = belonging to it."),
        ms("Which sentence is punctuated correctly?", ["We visited three cities: Muscat, Nizwa and Sur.", "We visited: three cities Muscat, Nizwa and Sur.", "We visited three cities; Muscat, Nizwa and Sur.", "We visited three cities, Muscat: Nizwa and Sur."], "Colon after a full clause."),
        tf("In 'Let's eat, Grandma!' the comma shows we are speaking to Grandma.", true, "Punctuation changes meaning.")
      ])
    ]
  };
})(window.EPZ_HARD);
