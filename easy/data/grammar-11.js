/* Easy Level / Grammar / Part 11: Prepositions of Time and Movement */
(function (E) {
  var h = E.h, m = h.m, tf = h.tf, f = h.f, c = h.c, b = h.b, mt = h.mt, T = h.T;
  E.parts["grammar-11"] = {
    learn: [
      { k: "intro", kick: "What are they?", e: "🕘", h: "Prepositions of time and movement", p: ["**Prepositions of time** tell us **when**: at 7 o'clock, on Monday, in July.", "**Prepositions of movement** tell us **where something goes**: to school, into the room, across the road."], ex: [["The lesson starts **at** 8 o'clock."], ["We have Art **on** Tuesday."], ["The cat ran **into** the house."]] },
      { k: "table", kick: "Time: at, on, in", h: "From small to big", head: ["at", "on", "in"], rows: [["clock times: **at** 7:30", "days: **on** Monday", "months: **in** May"], ["**at** noon, **at** midnight", "dates: **on** 5 June", "years: **in** 2025"], ["**at** night", "special days: **on** my birthday", "seasons: **in** summer"], ["**at** the weekend", "**on** Friday morning", "parts of the day: **in** the morning / afternoon / evening"]], note: "Think small → big: **at** a point in time, **on** a day, **in** a longer time." },
      { k: "examples", kick: "Careful!", h: "Special cases", items: [["**in** the morning, **in** the evening — but **at** night", "night uses at"], ["**in** the afternoon — but **on** Friday afternoon", "a day + part of the day uses on"], ["**on** my birthday, **on** Eid", "special days use on"], ["I'll see you **next week**. I went **last Monday**.", "no preposition before next, last, this, every"]] },
      { k: "table", kick: "Time: from ... to, before, after", h: "Showing start, end and order", head: ["Preposition", "Example"], rows: [["**from** ... **to**", "School is **from** 7 **to** 1."], ["**before**", "Wash your hands **before** lunch."], ["**after**", "We play football **after** school."]] },
      { k: "table", kick: "Movement prepositions", h: "Where does it go?", head: ["Preposition", "Meaning", "Example"], rows: [["**to**", "towards a place", "I walk **to** school."], ["**from**", "the starting place", "She came **from** Nizwa."], ["**into**", "from outside to inside", "He went **into** the shop."], ["**out of**", "from inside to outside", "The bird flew **out of** the cage."], ["**up** / **down**", "to a higher / lower place", "We climbed **up** the hill and walked **down** the stairs."], ["**across**", "from one side to the other", "Walk **across** the road carefully."], ["**through**", "in one side and out the other", "The train went **through** the tunnel."], ["**along**", "following a line", "We walked **along** the beach."], ["**past**", "going by something", "The bus drove **past** my house."]] },
      { k: "examples", kick: "Compare", h: "in or into? to or at?", items: [["The cat is **in** the box.", "a place (no movement)"], ["The cat jumped **into** the box.", "movement inside"], ["I go **to** school every day.", "movement to a place"], ["I am **at** school now.", "a place (no movement)"], ["Go **home**! / I went **home**.", "no to before home"]] },
      { k: "passage", kick: "In context", h: "Saturday morning", text: "**On** Saturday I woke up **at** 7 o'clock. **In** the morning I walked **to** the park with my brother. We went **through** the gate, walked **along** the river and ran **up** a small hill.\nWe came **down** the hill and walked **past** the café. We went **into** the café and had juice. We came home **at** noon.", p: "Time: on Saturday, at 7, in the morning, at noon. Movement: to, through, along, up, down, past, into." },
      { k: "mistakes", h: "Be careful with these", items: [["I wake up on 6 o'clock.", "I wake up **at** 6 o'clock.", "Clock times: at."], ["My birthday is in Monday.", "My birthday is **on** Monday.", "Days: on."], ["She was born at 2010.", "She was born **in** 2010.", "Years: in."], ["I sleep in night.", "I sleep **at** night.", "Night: at."], ["He went in the room.", "He went **into** the room.", "Moving inside: into."], ["I go to home at 2.", "I go **home** at 2.", "No to before home."], ["See you on next Monday.", "See you **next** Monday.", "No preposition before next."]] },
      { k: "tip", h: "Quick tips", items: ["**at** = time on the clock, **on** = a day or date, **in** = month, year, season, part of the day.", "Remember the special ones: **at night**, **at the weekend**, **on my birthday**.", "Movement: **into** = go inside, **out of** = go outside, **across** = to the other side, **through** = in and out.", "No preposition before **next, last, this, every** or **home**."] },
      { k: "practice", h: "Short practice", p: "Choose or type the answer.", qs: [m("The film starts ___ 8 o'clock.", ["at", "on", "in"], "Clock times: at."), m("We go to the beach ___ summer.", ["in", "on", "at"], "Seasons: in."), f("The dog ran ___ the house. (from outside to inside)", "into", "Movement inside: into."), c("I was born on 2009.", "I was born in 2009.", "Years: in.")] }
    ],
    tests: [
      T("at, on, in for time", "Choose the correct preposition of time.", [
        m("I get up ___ 6:30.", ["at", "on", "in"], "Clock times: at."),
        m("We have English ___ Sunday.", ["on", "in", "at"], "Days: on."),
        m("My brother was born ___ 2012.", ["in", "on", "at"], "Years: in."),
        m("It is very hot ___ July.", ["in", "on", "at"], "Months: in."),
        m("I do my homework ___ the evening.", ["in", "at", "on"], "Parts of the day: in the evening."),
        m("The stars come out ___ night.", ["at", "in", "on"], "Night is special: at night."),
        m("We visit my grandmother ___ the weekend.", ["at", "in", "to"], "at the weekend."),
        m("The party is ___ 12 May.", ["on", "in", "at"], "Dates: on."),
        tf("We say 'in the morning' and 'in night'.", false, "in the morning, but at night."),
        tf("We say 'on my birthday'.", true, "Special days use on.")
      ]),
      T("Time words in sentences", "Type the preposition or build the sentence.", [
        f("The shop opens ___ 9 o'clock.", "at", "Clock times: at."),
        f("We don't go to school ___ Friday.", "on", "Days: on."),
        f("My family travels to Salalah ___ summer. (season)", "in", "Seasons: in."),
        f("School is ___ 7 to 1. (start)", "from", "from ... to."),
        f("Wash your hands ___ you eat. (earlier than)", "before", "before = earlier than."),
        f("We play football ___ school. (later than)", "after", "after = later than."),
        b("Put the words in order.", "I have lunch at noon.", "Clock time: at noon."),
        b("Put the words in order.", "We travel in the summer.", "Seasons: in."),
        m("See you ___ Monday.", ["next", "on next", "in next"], "No preposition before next."),
        m("I was born ___ a Friday morning.", ["on", "in", "at"], "A day + part of the day uses on.")
      ]),
      T("Prepositions of movement", "Choose where the person or thing goes.", [
        m("The children walked ___ the classroom. (from outside to inside)", ["into", "out of", "along"], "Outside → inside: into."),
        m("A bird flew ___ the window. (from inside to outside)", ["out of", "into", "up"], "Inside → outside: out of."),
        m("Look both ways before you walk ___ the road.", ["across", "through", "into"], "From one side to the other: across."),
        m("The train went ___ the long tunnel.", ["through", "across", "up"], "In one side and out the other: through."),
        m("We walked ___ the beach for an hour.", ["along", "into", "out of"], "Following a line: along."),
        m("He climbed ___ the mountain to the top.", ["up", "down", "out of"], "To a higher place: up."),
        m("The ball rolled ___ the hill to the bottom.", ["down", "up", "into"], "To a lower place: down."),
        m("The bus drove ___ my school without stopping.", ["past", "into", "through"], "Going by something: past."),
        mt("Match each preposition with its meaning.", [["into", "outside → inside"], ["out of", "inside → outside"], ["across", "one side → the other side"], ["up", "to a higher place"]], "These are movement prepositions."),
        tf("'She came from Sohar to Muscat' shows movement.", true, "from = the start, to = the place she goes.")
      ]),
      T("Find and fix the mistakes", "Correct the preposition mistakes.", [
        c("I wake up on 6 o'clock.", "I wake up at 6 o'clock.", "Clock times: at."),
        c("My birthday is in Monday.", "My birthday is on Monday.", "Days: on."),
        c("She was born at 2010.", "She was born in 2010.", "Years: in."),
        c("I sleep in night.", "I sleep at night.", "at night."),
        c("He went in the room and sat down.", "He went into the room and sat down.", "Moving inside: into."),
        c("I go to home at 2 o'clock.", "I go home at 2 o'clock.", "No to before home."),
        c("See you on next week.", "See you next week.", "No preposition before next."),
        m("Which sentence is correct?", ["The cat jumped out of the box.", "The cat jumped out the of box.", "The cat jumped out from of the box."], "out of + place."),
        m("Which sentence is correct?", ["We walked across the bridge.", "We walked across of the bridge.", "We walked through of the bridge."], "across + place."),
        tf("'I am at school now' shows movement.", false, "at school is a place, not movement. I go to school shows movement.")
      ]),
      T("Time and movement in a story", "Read the story, then complete or fix the sentences.", [
        f("___ Friday morning, my family drove to the mountains. (day)", "On", "A day + part of the day uses on."),
        f("We left ___ 6 o'clock. (clock time)", "at", "Clock times: at."),
        f("The car went ___ a long tunnel. (in one side and out the other)", "through", "through."),
        f("We walked ___ the river for an hour. (following the line)", "along", "along."),
        f("Then we climbed ___ a small hill. (to a higher place)", "up", "up."),
        f("We came back ___ the evening. (part of the day)", "in", "in the evening."),
        c("We went in a small café for lunch.", "We went into a small café for lunch.", "Moving inside: into."),
        c("We arrived home in night.", "We arrived home at night.", "at night."),
        b("Put the words in order.", "We walked across the bridge.", "Subject + verb + across + place."),
        m("Read: 'The car drove past the castle and stopped at a village.' Did the car stop at the castle?", ["No, it went by the castle.", "Yes, it went into the castle.", "Yes, it stopped there."], "past = going by something, not stopping.")
      ])
    ]
  };
})(window.EPZ_EASY);
