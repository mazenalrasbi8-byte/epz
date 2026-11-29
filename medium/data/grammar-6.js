/* Medium Level / Grammar / Part 6: Relative Clauses */
(function (E) {
  var h = E.h, m = h.m, tf = h.tf, f = h.f, c = h.c, cs = h.cs, ms = h.ms, b = h.b, mt = h.mt, T = h.T;
  E.parts["grammar-6"] = {
    learn: [
      { k: "intro", kick: "What are they?", e: "🔍", h: "Relative clauses", p: ["A **relative clause** gives more information about a noun. It begins with a **relative pronoun**: **who, which, that, where** or **whose**.", "Relative clauses help us join two short sentences into one longer, smoother sentence."], ex: [["The man **who lives next door** is a doctor.", "who → a person"], ["This is the book **that I bought**.", "that → a thing"], ["Muscat, **which is the capital of Oman**, is a beautiful city.", "extra information, with commas"]] },
      { k: "table", kick: "Relative pronouns", h: "Which word do I use?", head: ["Pronoun", "Refers to", "Example"], rows: [["**who**", "people", "The girl **who** won the prize is my cousin."], ["**which**", "things, animals", "The phone **which** I bought is fast."], ["**that**", "people or things (defining clauses only)", "The car **that** he drives is old."], ["**where**", "places", "That's the café **where** we met."], ["**whose**", "possession (his, her, its, their)", "He's the boy **whose** father is a pilot."], ["**when**", "times (day, year, moment)", "I remember the day **when** we moved house."]] },
      { k: "examples", kick: "Joining sentences", h: "Two sentences → one sentence", items: [["I met a man. **He** speaks five languages. → I met a man **who** speaks five languages.", "who replaces he"], ["She bought a laptop. **It** was on sale. → She bought a laptop **which / that** was on sale.", "which / that replaces it"], ["This is the town. I was born **there**. → This is the town **where** I was born.", "where replaces there"], ["I have a friend. **His** brother is a footballer. → I have a friend **whose** brother is a footballer.", "whose replaces his"]] },
      { k: "table", kick: "Defining relative clauses", h: "Necessary information (no commas)", head: ["Sentence", "Why it is defining"], rows: [["The students **who passed** will get a certificate.", "It tells us **which** students. Without it, the meaning changes."], ["I lost the pen **that you gave me**.", "It tells us **which** pen."], ["The hotel **where we stayed** was near the beach.", "It identifies the hotel."]], note: "In defining clauses you can use **that** instead of who or which. Do **not** use commas." },
      { k: "table", kick: "Non-defining relative clauses", h: "Extra information (with commas)", head: ["Sentence", "Why it is non-defining"], rows: [["Muscat, **which is the capital of Oman**, has many parks.", "We already know which city. The clause adds extra facts."], ["My father, **who is an engineer**, works in Sohar.", "I have only one father, so the clause is extra."], ["Nizwa, **where my grandparents live**, is famous for its fort.", "Extra information about a known place."]], note: "Non-defining clauses **always use commas** and **never use that**: ~~Muscat, that is the capital, ...~~" },
      { k: "table", kick: "Leaving out the pronoun", h: "When can we omit who / which / that?", head: ["Can omit", "Cannot omit"], rows: [["when the pronoun is the **object**: The book **(that)** I read was long.", "when the pronoun is the **subject**: The man **who** called me was polite."], ["The film **(which)** we watched was scary.", "The train **that** leaves at 6 is full."]], note: "Test it: if a new subject (I, we, she...) comes after the pronoun, you can leave it out." },
      { k: "passage", kick: "In context", h: "A visit to the museum", text: "Last week we visited the National Museum, **which** is in the centre of Muscat. Our guide, **who** had worked there for twenty years, showed us a boat **that** was used by Omani traders hundreds of years ago. Then we went to the room **where** the old coins are kept.\nThe student **whose** questions were the most interesting won a small prize: a book about the history of Oman.", p: "Which, who (with commas) add extra information. That, where and whose (no commas) identify the noun." },
      { k: "mistakes", h: "Watch out for these", items: [["The man which lives next door is a doctor.", "The man **who** lives next door is a doctor.", "Use who for people."], ["This is the place which I was born.", "This is the place **where** I was born.", "Use where for places when it means 'in that place'."], ["Muscat, that is the capital, is beautiful.", "Muscat, **which** is the capital, is beautiful.", "Never use that in a non-defining clause."], ["The girl who she won the race is my sister.", "The girl who won the race is my sister.", "Do not repeat the subject after the relative pronoun."], ["I know a boy who his father is a pilot.", "I know a boy **whose** father is a pilot.", "Use whose for possession."]] },
      { k: "tip", h: "Quick tips", items: ["Person → **who**; thing → **which**; place → **where**; possession → **whose**; **that** for people or things in defining clauses.", "Ask: if I remove the clause, do I still know **which** one? If yes, it is non-defining: add **commas**.", "Never put **that** after a comma.", "Do not repeat the pronoun: ~~the book which I read **it**~~."] },
      { k: "practice", h: "Short practice", p: "Choose or type the answer, then check.", qs: [m("The teacher ___ helped me is very kind.", ["who", "which", "where"], "A person: who."), m("This is the shop ___ I bought my shoes.", ["where", "which", "who"], "A place: where."), m("I have a friend ___ mother is a doctor.", ["whose", "who", "which"], "Possession: whose."), f("The laptop ___ I bought last year is still fast. Type which or who.", "which", "A thing: which."), ms("Choose the correctly punctuated sentence.", ["My brother, who lives in Sur, is a teacher.", "My brother who lives in Sur, is a teacher.", "My brother, that lives in Sur, is a teacher."], "Extra information: two commas, and never that.")] }
    ],
    tests: [
      T("Who, Which and Where", "Choose the correct relative pronoun.", [
        m("The boy ___ scored the goal is in Grade 10.", ["who", "which", "where", "whose"], "A person: who."),
        m("I like films ___ have happy endings.", ["which", "who", "where", "whose"], "Things: which."),
        m("This is the hospital ___ my mother works.", ["where", "which", "who", "whose"], "A place: where."),
        m("The cake ___ my sister made was delicious.", ["that", "who", "where", "whose"], "A thing in a defining clause: that."),
        m("Do you know the man ___ is talking to the principal?", ["who", "which", "where", "whose"], "A person: who."),
        m("Sohar is the city ___ my father was born.", ["where", "which", "who", "what"], "A place: where."),
        f("The dog ___ lives next door barks all night. Type which or who.", "which", "An animal: which."),
        f("The doctor ___ treated me was very patient. Type which or who.", "who", "A person: who."),
        tf("We use 'who' for things and 'which' for people.", false, "It is the opposite: who for people, which for things."),
        m("What's the name of the restaurant ___ we had dinner last Eid?", ["where", "which", "who", "whose"], "A place where something happened: where.")
      ]),
      T("Whose and That", "Use whose for possession and that in defining clauses.", [
        m("I know a girl ___ brother plays for the national team.", ["whose", "who", "which", "that"], "Possession: whose."),
        m("He's the author ___ books are famous all over the world.", ["whose", "who's", "which", "where"], "Possession: whose (not who's = who is)."),
        m("The bus ___ goes to Nizwa leaves at 7.", ["that", "who", "whose", "where"], "A thing in a defining clause: that."),
        m("Is this the student ___ phone was stolen?", ["whose", "who", "which", "that"], "The phone belongs to the student: whose."),
        f("We visited a family ___ house is next to the beach. Type the relative pronoun.", "whose", "Their house: whose."),
        tf("'That' can be used for both people and things in defining clauses.", true, "The man that called, the book that I read."),
        m("Which sentence is correct?", ["The players that trained hard won the cup.", "The players whose trained hard won the cup.", "The players where trained hard won the cup.", "The players which they trained hard won the cup."], "That for people in a defining clause."),
        mt("Match each sentence half.", [["She's the teacher", "whose class won the quiz."], ["That's the stadium", "where the final was played."], ["I need a charger", "that works with my phone."], ["He's the friend", "who helped me move."]], "Whose (possession), where (place), that (thing), who (person)."),
        c("I met a man who his son is a pilot.", "I met a man whose son is a pilot.", "Possession: whose son."),
        m("Choose the correct word: 'That's the boy ___ bike I borrowed.'", ["whose", "who's", "who", "which"], "The bike belongs to the boy: whose.")
      ]),
      T("Defining or Non-defining?", "Decide whether the clause is necessary or extra, and use commas correctly.", [
        ms("Choose the correctly punctuated sentence.", ["Muscat, which is the capital of Oman, is by the sea.", "Muscat which is the capital of Oman, is by the sea.", "Muscat, which is the capital of Oman is by the sea.", "Muscat, that is the capital of Oman, is by the sea."], "Non-defining: two commas, and never that."),
        ms("Choose the correctly punctuated sentence.", ["The students who finished early went home.", "The students, who finished early went home.", "The students who finished early, went home.", "The students, that finished early, went home."], "Defining: it tells us which students, so no commas."),
        m("My grandfather, ___ is 85, still walks every morning.", ["who", "that", "which", "whose"], "Non-defining clause about a person: who (never that)."),
        m("Jebel Akhdar, ___ is famous for its roses, is cool in summer.", ["which", "that", "who", "where"], "Non-defining clause about a place as a thing: which."),
        tf("In non-defining clauses, we can use 'that' instead of 'which'.", false, "Never use that after a comma in a non-defining clause."),
        m("In which sentence is the relative clause extra information?", ["My mother, who is a nurse, works at night.", "The nurse who helped me was kind.", "The nurses that work at night are tired.", "I know a nurse who speaks Urdu."], "I have one mother, so the clause is extra: commas."),
        f("Salalah, ___ we spent our holiday, is green in summer. Type the relative pronoun.", "where", "A place where something happened: where."),
        cs("Add the missing commas: My uncle who lives in Dubai is visiting us.", "My uncle, who lives in Dubai, is visiting us.", "Extra information about one uncle needs two commas."),
        c("Ahmed, that is my best friend, is very funny.", "Ahmed, who is my best friend, is very funny.", "Never use that in a non-defining clause; use who for a person."),
        m("Which sentence means that only some of the students got a prize?", ["The students who passed got a prize.", "The students, who passed, got a prize.", "The students, which passed, got a prize.", "The students that, passed, got a prize."], "No commas: a defining clause that tells us which students.")
      ]),
      T("Joining Sentences", "Join the two sentences using a relative pronoun.", [
        m("I have a cousin. He lives in Germany. → I have a cousin ___ lives in Germany.", ["who", "which", "where", "whose"], "Who replaces he."),
        m("This is the park. We play football there. → This is the park ___ we play football.", ["where", "which", "who", "whose"], "Where replaces there."),
        m("She has a cat. Its eyes are blue. → She has a cat ___ eyes are blue.", ["whose", "which", "that", "who"], "Whose replaces its."),
        b("Join the sentences: 'I read a book. It was about space.'", "I read a book which was about space.", "Which or that replaces it."),
        b("Join the sentences: 'That's the man. He fixed our car.'", "That's the man who fixed our car.", "Who replaces he."),
        m("In 'The pen that I borrowed from you is broken', can you leave out 'that'?", ["Yes, because it is the object of borrowed.", "No, because it is the subject of the clause.", "No, because the pen is a thing.", "Yes, because it refers to a person."], "A new subject (I) follows that, so it is the object and can be left out."),
        tf("In 'The man who called me was polite', you can leave out 'who'.", false, "Who is the subject of called, so it must stay."),
        c("This is the restaurant which we had lunch.", "This is the restaurant where we had lunch.|This is the restaurant in which we had lunch.|This is the restaurant which we had lunch in.", "A place where something happened: where."),
        c("The film that we watched it was boring.", "The film that we watched was boring.", "Do not repeat it after the relative pronoun."),
        m("Which sentence is correct?", ["The phone I bought last week has stopped working.", "The phone I bought it last week has stopped working.", "The phone who I bought last week has stopped working.", "The phone where I bought last week has stopped working."], "The object pronoun can be left out.")
      ]),
      T("Relative Clauses: Mixed Challenge", "Choose, type or correct the relative clause.", [
        f("The teacher ___ class won the competition got a prize. Type the relative pronoun.", "whose", "The class belongs to the teacher: whose."),
        f("Wadi Shab, ___ is near Tiwi, is popular with tourists. Type which or that.", "which", "Non-defining (comma): which."),
        f("I'll never forget the day ___ I won my first medal. Type the relative word for time.", "when", "For a time: when (the day when)."),
        c("The woman which teaches us maths is from Egypt.", "The woman who teaches us maths is from Egypt.|The woman that teaches us maths is from Egypt.", "A person: who or that."),
        c("Oman, that is in the Middle East, has a long coastline.", "Oman, which is in the Middle East, has a long coastline.", "Never use that in a non-defining clause."),
        b("Join the sentences: 'I visited a village. My grandfather grew up there.'", "I visited a village where my grandfather grew up.", "Where replaces there."),
        b("Join the sentences: 'He is the singer. His song won the award.'", "He is the singer whose song won the award.", "Whose replaces his."),
        cs("Add the missing commas: The Grand Mosque which opened in 2001 attracts many visitors.", "The Grand Mosque, which opened in 2001, attracts many visitors.", "Extra information about a unique building: two commas."),
        m("Which sentence is correct?", ["The people who live upstairs are very quiet.", "The people which live upstairs are very quiet.", "The people who they live upstairs are very quiet.", "The people whose live upstairs are very quiet."], "People: who, with no extra pronoun."),
        mt("Match each pronoun with what it refers to.", [["who", "a person"], ["which", "a thing or animal"], ["where", "a place"], ["whose", "possession"]], "These are the main relative pronouns.")
      ])
    ]
  };
})(window.EPZ_MEDIUM);
