/* Medium Level / Build Sentences / Part 3: Relative Clauses (building sentences: joining with who, which, that, where, whose) */
(function (E) {
  var h = E.h, m = h.m, tf = h.tf, f = h.f, c = h.c, cs = h.cs, ms = h.ms, b = h.b, mt = h.mt, T = h.T;
  E.parts["building-3"] = {
    learn: [
      { k: "intro", kick: "Building skill", e: "🧱", h: "Building sentences with relative clauses", p: ["A **relative clause** adds information about a noun, so you can join two short sentences into one smooth sentence.", "In this Part you practise **building** these sentences: choosing the right relative pronoun, putting the clause in the right place, and using commas correctly."], ex: [["I met a boy. **He** speaks Japanese. → I met a boy **who** speaks Japanese.", "two sentences → one"], ["Nizwa is a city. **It** has a famous fort. → Nizwa is a city **which** has a famous fort.", "which for things and places as things"]] },
      { k: "table", kick: "Choosing the pronoun", h: "Which word replaces what?", head: ["In the second sentence", "Replace with", "Example"], rows: [["he / she / they (people)", "**who / that**", "the man **who** helped us"], ["it / they (things, animals)", "**which / that**", "the phone **which** I bought"], ["there / in it (places)", "**where**", "the town **where** I live"], ["his / her / its / their", "**whose**", "the girl **whose** bag was lost"]] },
      { k: "steps", kick: "Strategy", h: "Four steps to join two sentences", q: "Join: 'The teacher is very kind.' + 'She teaches us science.'", items: [["Find the shared noun", "**The teacher** = **she**."], ["Choose the pronoun", "A person → **who**."], ["Put the clause right after the noun", "The teacher **who teaches us science**..."], ["Finish the sentence", "The teacher who teaches us science **is very kind**."]] },
      { k: "table", kick: "Position", h: "The clause goes right after the noun", head: ["Correct", "Incorrect"], rows: [["The man **who called you** is my uncle.", "~~The man is my uncle who called you.~~"], ["The book **that I borrowed** was great.", "~~The book was great that I borrowed.~~"]], note: "Keep the relative clause **next to** the noun it describes, even if it splits the main clause." },
      { k: "table", kick: "Punctuation", h: "Defining vs non-defining", head: ["Type", "Commas?", "Example"], rows: [["**defining** (tells us which one)", "no commas; that is OK", "The boys **who won** got medals."], ["**non-defining** (extra information)", "**two commas**; never that", "My father**, who is a pilot,** travels a lot."], ["non-defining at the end", "**one comma** before the clause", "We visited Salalah**, which is green in summer.**"]] },
      { k: "examples", kick: "Guided examples", h: "Joining sentences step by step", items: [["The shop sells dates. The shop is near my house. → The shop **which is near my house** sells dates.", "the clause after 'The shop'"], ["This is the stadium. Oman won the cup there. → This is the stadium **where Oman won the cup**.", "there → where"], ["I have a friend. His father is a doctor. → I have a friend **whose father is a doctor**.", "his → whose"], ["Muscat is the capital. It is by the sea. → Muscat**, which is the capital,** is by the sea.", "extra information → commas"]] },
      { k: "mistakes", h: "Common mistakes", items: [["The phone which I bought it is broken.", "The phone which I bought is broken.", "Don't repeat it: which already replaces it."], ["This is the town which I was born.", "This is the town **where** I was born.", "A place + something happened there → where."], ["My brother, that lives in Sur, is a teacher.", "My brother**, who** lives in Sur, is a teacher.", "Never use that after a comma."], ["I know a boy who his brother is a pilot.", "I know a boy **whose** brother is a pilot.", "Possession → whose."]] },
      { k: "tip", h: "Practical tips", items: ["Find the **shared noun** in both sentences first.", "Delete the repeated pronoun (he, it, there, his) and use who / which / where / whose instead.", "Put the clause **immediately after** the noun.", "Ask: is it extra information? If yes, use **commas** and never **that**."] },
      { k: "examples", kick: "Shortening", h: "Leaving out the pronoun", items: [["The book **(that)** I read was long.", "object pronoun: you can leave it out"], ["The man **who** called me was polite.", "subject pronoun: you must keep it"], ["The film **(which)** we watched last night was scary.", "a new subject (we) follows → it can go"]] },
      { k: "practice", h: "Sentence-building practice", p: "Build or choose the sentence, then check.", qs: [b("Join: 'I met a man.' + 'He speaks five languages.'", "I met a man who speaks five languages.", "He → who."), b("Join: 'This is the café.' + 'We meet there every Friday.'", "This is the café where we meet every Friday.", "There → where."), m("I have a cousin ___ house is next to the sea.", ["whose", "who", "which"], "His house → whose."), ms("Choose the correctly punctuated sentence.", ["Salalah, which is in Dhofar, is green in summer.", "Salalah which is in Dhofar, is green in summer.", "Salalah, that is in Dhofar, is green in summer."], "Extra information: two commas, no that.")] }
    ],
    tests: [
      T("Joining with Who and Which", "Join the two sentences into one.", [
        b("Join: 'The boy won the prize.' + 'He is in my class.'", "The boy who won the prize is in my class.", "He → who, placed after 'The boy'."),
        b("Join: 'I bought a laptop.' + 'It was on sale.'", "I bought a laptop which was on sale.", "It → which."),
        b("Join: 'The woman is a pilot.' + 'She lives next door.'", "The woman who lives next door is a pilot.", "Who-clause right after 'The woman'."),
        b("Join: 'We watched a film.' + 'It was about the desert.'", "We watched a film which was about the desert.", "It → which."),
        b("Join: 'The players trained hard.' + 'They won the cup.'", "The players who trained hard won the cup.", "They → who."),
        m("Join: 'I spoke to a man.' + 'He works at the bank.' → I spoke to a man ___ works at the bank.", ["who", "which", "where", "whose"], "A person: who."),
        m("Join: 'The dog is friendly.' + 'It lives next door.' → The dog ___ lives next door is friendly.", ["which", "who", "where", "whose"], "An animal: which."),
        f("The students ___ finished early went to the library. Type who or which.", "who", "People: who."),
        c("The phone which I bought it last week is broken.", "The phone which I bought last week is broken.|The phone that I bought last week is broken.|The phone I bought last week is broken.", "Don't repeat it."),
        tf("In 'The man who called me is my uncle', the relative clause comes right after the noun it describes.", true, "Who called me describes the man.")
      ]),
      T("Joining with Where and Whose", "Join the sentences using where or whose.", [
        b("Join: 'This is the village.' + 'My grandfather was born there.'", "This is the village where my grandfather was born.", "There → where."),
        b("Join: 'I have a friend.' + 'His father is a pilot.'", "I have a friend whose father is a pilot.", "His → whose."),
        b("Join: 'That's the restaurant.' + 'We had dinner there.'", "That's the restaurant where we had dinner.", "There → where."),
        b("Join: 'She is the student.' + 'Her essay won the competition.'", "She is the student whose essay won the competition.", "Her → whose."),
        b("Join: 'Bahla is the town.' + 'The famous fort is there.'", "Bahla is the town where the famous fort is.", "There → where."),
        m("Join: 'I know a family.' + 'Their house is on the beach.' → I know a family ___ house is on the beach.", ["whose", "who", "where", "which"], "Their → whose."),
        m("Join: 'This is the park.' + 'We play football there.' → This is the park ___ we play football.", ["where", "which", "who", "whose"], "There → where."),
        f("He's the author ___ books are famous worldwide. Type the relative pronoun.", "whose", "His books → whose."),
        c("This is the hospital which I was born.", "This is the hospital where I was born.|This is the hospital in which I was born.", "Place + something happened → where."),
        c("I met a girl who her mother is a doctor.", "I met a girl whose mother is a doctor.", "Possession → whose.")
      ]),
      T("Adding Extra Information", "Build non-defining relative clauses with correct commas.", [
        b("Join: 'Muscat is the capital of Oman.' + 'It is by the sea.' (extra information)", "Muscat, which is by the sea, is the capital of Oman.", "Extra information between two commas."),
        b("Join: 'My uncle lives in Sur.' + 'He is a fisherman.' (extra information)", "My uncle, who is a fisherman, lives in Sur.", "Who-clause between commas."),
        b("Join: 'We visited Jebel Akhdar.' + 'It is famous for its roses.'", "We visited Jebel Akhdar, which is famous for its roses.", "Comma before the extra clause at the end."),
        b("Join: 'Our coach is very strict.' + 'He played for Oman.'", "Our coach, who played for Oman, is very strict.", "Extra information about our coach."),
        b("Join: 'The Grand Mosque welcomes visitors.' + 'It opened in 2001.'", "The Grand Mosque, which opened in 2001, welcomes visitors.", "Extra information between commas."),
        ms("Choose the correctly punctuated sentence.", ["My sister, who is a nurse, works at night.", "My sister who is a nurse, works at night.", "My sister, who is a nurse works at night.", "My sister, that is a nurse, works at night."], "Two commas; never that."),
        cs("Add the missing commas: Nizwa which has a famous souq is busy on Fridays.", "Nizwa, which has a famous souq, is busy on Fridays.", "Extra information between two commas."),
        cs("Add the missing comma: We met Ahmed who had just arrived from London.", "We met Ahmed, who had just arrived from London.", "Extra information at the end → comma before who."),
        c("Oman, that is in the Middle East, has many beaches.", "Oman, which is in the Middle East, has many beaches.", "Never use that after a comma."),
        tf("In a non-defining relative clause, we can use 'that' instead of 'which'.", false, "Non-defining clauses never use that.")
      ]),
      T("Defining Clauses and Leaving Out the Pronoun", "Build defining clauses and decide when the pronoun can be left out.", [
        b("Join (leave out the pronoun): 'The book was exciting.' + 'I read it last week.'", "The book I read last week was exciting.", "The object pronoun can be left out."),
        b("Join (leave out the pronoun): 'The cake was delicious.' + 'My mother made it.'", "The cake my mother made was delicious.", "Object pronoun omitted."),
        b("Join: 'The bus goes to Nizwa.' + 'It leaves at seven.'", "The bus that leaves at seven goes to Nizwa.", "Subject pronoun must stay: that."),
        b("Join: 'The man was very polite.' + 'He answered the phone.'", "The man who answered the phone was very polite.", "Subject pronoun must stay."),
        b("Join (leave out the pronoun): 'The photos are beautiful.' + 'You took them in Musandam.'", "The photos you took in Musandam are beautiful.", "Object pronoun omitted."),
        m("In which sentence can you leave out the relative pronoun?", ["The film that we watched was scary.", "The man who lives here is a doctor.", "The car that hit the wall was red.", "The girl who won is my cousin."], "That is the object of watched."),
        m("In 'The students who passed got a certificate', can you leave out 'who'?", ["No, because who is the subject of passed.", "Yes, always.", "Yes, because it is a person.", "No, because there are commas."], "Subject pronouns must stay."),
        f("The match ___ we watched yesterday was exciting. Type a relative pronoun for a thing.", "that|which", "That or which (it could also be left out, because it is the object)."),
        c("The film who we watched was boring.", "The film that we watched was boring.|The film which we watched was boring.|The film we watched was boring.", "A thing: that / which, or no pronoun."),
        tf("In 'The pen I lost was new', a relative pronoun has been left out.", true, "The pen (that) I lost.")
      ]),
      T("Relative Clauses: Mixed Challenge", "Build, choose or correct the sentences.", [
        b("Join: 'The teacher explained the lesson again.' + 'She noticed we were confused.'", "The teacher, who noticed we were confused, explained the lesson again.", "Extra information between commas."),
        b("Join: 'This is the beach.' + 'Turtles lay their eggs there.'", "This is the beach where turtles lay their eggs.", "There → where."),
        b("Join: 'I spoke to the boy.' + 'His bike was stolen.'", "I spoke to the boy whose bike was stolen.", "His → whose."),
        b("Join: 'The app helps students.' + 'It was designed in Oman.'", "The app which was designed in Oman helps students.", "It → which, after the noun."),
        b("Join (leave out the pronoun): 'The present was a watch.' + 'My father gave me it.'", "The present my father gave me was a watch.", "Object pronoun left out."),
        c("The player which scored the goal is only seventeen.", "The player who scored the goal is only seventeen.|The player that scored the goal is only seventeen.", "A person: who / that."),
        c("Sohar, where is a port city, is in the north.", "Sohar, which is a port city, is in the north.", "Where needs its own subject; use which here."),
        cs("Add the missing commas: My grandmother who is 90 still cooks every day.", "My grandmother, who is 90, still cooks every day.", "One grandmother → extra information → commas."),
        mt("Match each sentence half.", [["That's the shop", "where I bought my bike."], ["She's the girl", "whose brother is famous."], ["He's the man", "who fixed our car."], ["It's the film", "which won the award."]], "Where, whose, who, which."),
        m("Which sentence is correct?", ["The house where we stayed was near the beach.", "The house which we stayed was near the beach.", "The house where we stayed it was near the beach.", "The house who we stayed was near the beach."], "A place where something happened.")
      ])
    ]
  };
})(window.EPZ_MEDIUM);
