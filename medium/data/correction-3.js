/* Medium Level / Fix the Mistake / Part 3: Preposition Errors */
(function (E) {
  var h = E.h, m = h.m, tf = h.tf, f = h.f, c = h.c, cs = h.cs, ms = h.ms, b = h.b, mt = h.mt, T = h.T;
  E.parts["correction-3"] = {
    learn: [
      { k: "intro", kick: "Editing skill", e: "📍", h: "Prepositions", p: ["**Prepositions** are small words like **in, on, at, for, with, about, to** that show time, place and relationships. They are small, but using the wrong one makes your English sound unnatural.", "Many preposition errors happen because Arabic uses a different preposition, or no preposition at all. The best way to learn them is in **patterns** and **phrases**."], ex: [["~~I was born at 2008.~~ → I was born **in** 2008.", "years take in"], ["~~She is good in maths.~~ → She is good **at** maths.", "good at"]] },
      { k: "table", kick: "Time", h: "At, on, in for time", head: ["Preposition", "Use", "Examples"], rows: [["**at**", "clock times, night, the weekend (UK)", "**at** 7 o'clock, **at** night, **at** the weekend"], ["**on**", "days and dates", "**on** Friday, **on** 18 November, **on** my birthday"], ["**in**", "months, years, seasons, parts of the day", "**in** May, **in** 2025, **in** summer, **in** the morning"], ["no preposition", "next, last, this, every, tomorrow, yesterday", "~~on~~ next Friday → **next Friday**"]] },
      { k: "table", kick: "Place", h: "At, on, in for place", head: ["Preposition", "Use", "Examples"], rows: [["**at**", "a point or a building where an activity happens", "**at** school, **at** the airport, **at** the bus stop"], ["**on**", "a surface, a floor, a street (UK)", "**on** the table, **on** the second floor, **on** the wall"], ["**in**", "inside a space, a city, a country", "**in** the box, **in** Muscat, **in** Oman"], ["**arrive in / at**", "in + city/country, at + building", "arrive **in** Salalah, arrive **at** the hotel"]] },
      { k: "table", kick: "Verbs and adjectives", h: "Words that need a fixed preposition", head: ["Verb + preposition", "Adjective + preposition"], rows: [["listen **to**, wait **for**, look **for**", "good **at**, bad **at**"], ["depend **on**, agree **with**, belong **to**", "interested **in**, afraid **of**"], ["think **about / of**, talk **about**", "proud **of**, tired **of**"], ["arrive **in / at**, pay **for**", "different **from**, similar **to**"], ["no preposition: discuss, enter, marry, reach", "famous **for**, responsible **for**"]] },
      { k: "steps", kick: "How to identify the error", h: "Check the preposition", q: "I am interested on science.", items: [["Find the preposition", "**on**."], ["Find the word before it", "**interested** (an adjective)."], ["Remember the fixed pattern", "interested **in**."], ["Correct it", "I am interested **in** science."]] },
      { k: "examples", kick: "Confusing pairs", h: "Prepositions students often mix up", items: [["**for** two hours (a period) / **since** 2 o'clock (a starting point)", "for vs since"], ["**by** bus, **by** car / **on** foot", "transport"], ["**between** two things / **among** many things", "between vs among"], ["**in** time (not late) / **on** time (at the right time)", "in time vs on time"], ["**discuss** the plan (no about) / **talk about** the plan", "discuss has no preposition"]] },
      { k: "mistakes", h: "Common mistakes", items: [["We discussed about the problem.", "We **discussed** the problem.", "Discuss takes no preposition."], ["I'm waiting the bus.", "I'm waiting **for** the bus.", "Wait for."], ["She arrived to Muscat at night.", "She arrived **in** Muscat at night.", "Arrive in a city."], ["See you in Friday.", "See you **on** Friday.", "Days take on."], ["He is married with a doctor.", "He is married **to** a doctor.", "Married to."]] },
      { k: "tip", h: "Practical editing tips", items: ["Learn prepositions as **phrases**: good at, afraid of, interested in.", "Time: **at** + clock, **on** + day, **in** + month/year.", "No preposition before **next, last, this, every, tomorrow**.", "When you check your writing, circle every preposition and test it."] },
      { k: "examples", kick: "Why it happens", h: "Reasons for preposition mistakes", items: [["Translating directly from Arabic.", "Learn the English pattern, not the Arabic one."], ["Some verbs need a preposition, some don't.", "listen **to** music, but **enter** the room."], ["Similar meanings use different prepositions.", "interested **in**, but keen **on**."]] },
      { k: "practice", h: "Correction practice", p: "Correct the mistakes, then check.", qs: [c("I was born at 2009.", "I was born in 2009.", "Years → in."), c("He is good in football.", "He is good at football.", "Good at."), m("We arrived ___ the airport at six.", ["at", "in", "to"], "A building → at."), tf("'We discussed about the plan' is correct.", false, "Discuss takes no preposition.")] }
    ],
    tests: [
      T("Prepositions of Time", "Correct the time prepositions.", [
        c("The exam starts on 8 o'clock.", "The exam starts at 8 o'clock.", "Clock times → at."),
        c("My birthday is in 5 March.", "My birthday is on 5 March.", "Dates → on."),
        c("We usually go to Salalah on summer.", "We usually go to Salalah in summer.", "Seasons → in."),
        c("I'll see you on next Friday.", "I'll see you next Friday.", "No preposition before next."),
        m("The shops close ___ midnight.", ["at", "in", "on", "by the"], "A time → at."),
        m("We usually study ___ the evening.", ["in", "on", "at", "by"], "Parts of the day → in."),
        f("My grandfather was born ___ 1955. Type the preposition.", "in", "Years → in."),
        f("The match is ___ Thursday. Type the preposition.", "on", "Days → on."),
        tf("'At night' is correct, but 'in night' is not.", true, "We say at night."),
        mt("Match each time with the correct preposition.", [["7 a.m.", "at"], ["Saturday", "on"], ["July", "in"], ["next week", "no preposition"]], "Time prepositions.")
      ]),
      T("Prepositions of Place", "Correct the place prepositions.", [
        c("My uncle lives at Sohar.", "My uncle lives in Sohar.", "A city → in."),
        c("The keys are in the table.", "The keys are on the table.", "A surface → on."),
        c("We arrived to the hotel late at night.", "We arrived at the hotel late at night.", "Arrive at a building."),
        c("Our classroom is in the third floor.", "Our classroom is on the third floor.", "Floors → on."),
        m("I'll meet you ___ the bus stop.", ["at", "in", "on", "to"], "A point → at."),
        m("There is a famous fort ___ Nizwa.", ["in", "at", "on", "to"], "A city → in."),
        f("My sister works ___ the airport. Type the preposition.", "at", "A place where an activity happens → at."),
        f("They arrived ___ Muscat on Monday. Type the preposition.", "in", "Arrive in + city."),
        tf("We say 'arrive to the airport'.", false, "Arrive at the airport."),
        m("Which sentence is correct?", ["The picture is on the wall.", "The picture is in the wall.", "The picture is at the wall.", "The picture is to the wall."], "A surface → on.")
      ]),
      T("Verbs and Prepositions", "Correct the prepositions that follow verbs.", [
        c("I'm listening the radio.", "I'm listening to the radio.", "Listen to."),
        c("We discussed about the trip in class.", "We discussed the trip in class.", "Discuss + no preposition."),
        c("He is waiting his friend outside.", "He is waiting for his friend outside.", "Wait for."),
        c("It depends of the weather.", "It depends on the weather.", "Depend on."),
        c("She entered into the room quietly.", "She entered the room quietly.", "Enter + no preposition."),
        m("I agree ___ you.", ["with", "to", "on", "at"], "Agree with a person."),
        m("This bag belongs ___ my brother.", ["to", "for", "with", "at"], "Belong to."),
        f("What are you looking ___? Your keys? Type the preposition.", "for", "Look for = try to find."),
        tf("'We reached to the top' is correct.", false, "We reached the top."),
        mt("Match each verb with its preposition.", [["listen", "to"], ["depend", "on"], ["wait", "for"], ["agree", "with"]], "Verb + preposition.")
      ]),
      T("Adjectives and Prepositions", "Correct the prepositions that follow adjectives.", [
        c("I'm interested on photography.", "I'm interested in photography.", "Interested in."),
        c("My little brother is afraid from the dark.", "My little brother is afraid of the dark.", "Afraid of."),
        c("Her parents are very proud for her.", "Her parents are very proud of her.", "Proud of."),
        c("My phone is different than yours.", "My phone is different from yours.|My phone is different to yours.", "Different from (or to in British English)."),
        c("Nizwa is famous with its fort.", "Nizwa is famous for its fort.", "Famous for."),
        m("He is good ___ drawing.", ["at", "in", "on", "with"], "Good at."),
        m("I'm tired ___ waiting.", ["of", "from", "at", "with"], "Tired of."),
        f("Her bag is similar ___ mine. Type the preposition.", "to", "Similar to."),
        tf("'Responsible for' is the correct phrase.", true, "He is responsible for the project."),
        m("Which sentence is correct?", ["She is married to an engineer.", "She is married with an engineer.", "She is married from an engineer.", "She is married at an engineer."], "Married to.")
      ]),
      T("Prepositions: Mixed Challenge", "Correct the preposition mistakes in these sentences from student writing.", [
        c("I have lived in Muscat since five years.", "I have lived in Muscat for five years.", "A period → for."),
        c("We went to the souq by foot.", "We went to the souq on foot.", "On foot."),
        c("The teacher divided the sweets between all the students.", "The teacher divided the sweets among all the students.", "Among for many."),
        c("Please arrive in time for the exam, at 7:30 exactly.", "Please arrive on time for the exam, at 7:30 exactly.", "On time = at the exact time."),
        c("He is responsible of the school website.", "He is responsible for the school website.", "Responsible for."),
        cs("Correct the preposition and add the missing capital letter: we will meet in friday at the mall.", "We will meet on Friday at the mall.", "Capital W and F; on Friday."),
        f("I've been waiting here ___ 4 o'clock. Type the preposition.", "since", "A starting point → since."),
        f("He travels to work ___ bus. Type the preposition.", "by", "By bus."),
        m("Which sentence is correct?", ["We talked about the problem for an hour.", "We talked the problem for an hour.", "We discussed about the problem for an hour.", "We talked on the problem since an hour."], "Talk about; for an hour."),
        ms("Choose the correctly written sentence.", ["The museum opens at 9 a.m. on Saturdays.", "The museum opens in 9 a.m. on Saturdays.", "the museum opens at 9 a.m. on Saturdays.", "The museum opens at 9 a.m. in Saturdays."], "At + time, on + days, capital letter.")
      ])
    ]
  };
})(window.EPZ_MEDIUM);
