/* Easy Level / Grammar / Part 12: Too and Enough */
(function (E) {
  var h = E.h, m = h.m, tf = h.tf, f = h.f, c = h.c, b = h.b, mt = h.mt, T = h.T;
  E.parts["grammar-12"] = {
    learn: [
      { k: "intro", kick: "What are they?", e: "⚖️", h: "too and enough", p: ["**too** means **more than we want or need**. It is a problem.", "**enough** means **the right amount**: as much as we need.", "**not ... enough** means **less than we need**."], ex: [["This tea is **too hot**. I can't drink it.", "more than I want"], ["The water is **warm enough** to swim.", "the right amount"], ["He is **not tall enough** to play.", "less than he needs"]] },
      { k: "table", kick: "Structure 1", h: "too + adjective", head: ["too + adjective", "Meaning"], rows: [["The bag is **too heavy**.", "I can't carry it."], ["It's **too cold** today.", "We can't go to the beach."], ["These shoes are **too small**.", "I can't wear them."]], note: "**too** comes **before** the adjective: too hot, too big, too late." },
      { k: "table", kick: "Structure 2", h: "adjective + enough", head: ["adjective + enough", "Meaning"], rows: [["She is **old enough** to drive.", "She is the right age."], ["The room is **big enough** for ten people.", "It has the right size."], ["He isn't **fast enough** to win.", "He needs more speed."]], note: "**enough** comes **after** the adjective: big enough, old enough (not ~~enough big~~)." },
      { k: "table", kick: "Structure 3", h: "enough + noun", head: ["enough + noun", "Meaning"], rows: [["We have **enough chairs**.", "The right number."], ["I don't have **enough money**.", "I need more money."], ["Is there **enough food** for everyone?", "Do we have the right amount?"]], note: "With a **noun**, enough comes **before** it: enough time, enough water." },
      { k: "table", kick: "Adding more information", h: "for + person, to + verb", head: ["Pattern", "Example"], rows: [["too + adjective + **for** someone", "This test is too difficult **for** me."], ["too + adjective + **to** + verb", "The box is too heavy **to lift**."], ["adjective + enough + **to** + verb", "He is tall enough **to reach** the shelf."], ["enough + noun + **to** + verb", "We have enough time **to finish**."]] },
      { k: "examples", kick: "Compare", h: "too, very and enough", items: [["The tea is **very hot**, but I can drink it.", "very = a lot, but no problem"], ["The tea is **too hot**. I can't drink it.", "too = a problem"], ["The tea is **cool enough** now. I can drink it.", "enough = the right amount"], ["**too hot** = **not cool enough**", "two ways to say the same thing"]] },
      { k: "passage", kick: "In context", h: "Buying a bike", text: "Yesterday I went to buy a bike with my father. The first bike was **too big** for me. The second bike was small, but it was **too expensive**. Then I saw a blue bike. It was **small enough** for me and **cheap enough** for my father.\n'Do we have **enough money**?' I asked. 'Yes,' said my father. 'And you're **old enough to ride** it to school now.'", p: "too big, too expensive = problems. small enough, cheap enough, enough money = the right amount." },
      { k: "mistakes", h: "Be careful with these", items: [["He is enough tall to play.", "He is **tall enough** to play.", "enough goes after the adjective."], ["We don't have money enough.", "We don't have **enough money**.", "enough goes before the noun."], ["This bag is too much heavy.", "This bag is **too heavy**.", "too + adjective. No much."], ["It's too hot that I can't drink it.", "It's **too hot to drink**.", "Use too + adjective + to + verb."], ["The film was too good. I loved it!", "The film was **very good**. I loved it!", "too means a problem. For a good thing, use very."]] },
      { k: "tip", h: "Quick tips", items: ["**too** → a problem, and it goes **before** the adjective: too small.", "**enough** → after an adjective (**old enough**) but before a noun (**enough time**).", "Something good? Use **very**, not too.", "too hot = not cool enough; too short = not tall enough."] },
      { k: "practice", h: "Short practice", p: "Choose or type the answer.", qs: [m("I can't wear these shoes. They are ___.", ["too small", "small enough", "enough small"], "A problem: too small."), m("We have ___ to finish the work.", ["enough time", "time enough", "too time"], "enough + noun."), f("She is old ___ to drive. Type one word.", "enough", "adjective + enough."), c("He is enough strong to lift it.", "He is strong enough to lift it.", "enough goes after the adjective.")] }
    ],
    tests: [
      T("too or enough?", "Choose too or enough.", [
        m("The tea is ___ hot. I can't drink it.", ["too", "enough", "very enough"], "A problem: too."),
        m("Is the water warm ___ to swim?", ["enough", "too", "very"], "adjective + enough."),
        m("This box is ___ heavy. I can't carry it.", ["too", "enough", "much"], "A problem: too heavy."),
        m("He's tall ___ to play basketball.", ["enough", "too", "much"], "tall enough = the right height."),
        m("We don't have ___ chairs for everyone.", ["enough", "too", "too much"], "enough + noun."),
        m("It's ___ late to call him now.", ["too", "enough", "very enough"], "A problem: too late."),
        m("I can't buy it. It's ___ expensive.", ["too", "enough", "a lot"], "A problem: too expensive."),
        tf("'too' means more than we want or need.", true, "too = a problem."),
        tf("'enough' means the right amount.", true, "enough = as much as we need."),
        tf("'The film was too good. I loved it.' is a good sentence.", false, "For a good thing use very: very good.")
      ]),
      T("Word order with too and enough", "Type or build the sentence in the correct order.", [
        f("She is ___ to drive. (old / enough)", "old enough", "adjective + enough."),
        f("These jeans are ___. (big / too)", "too big", "too + adjective."),
        f("We have ___ for everyone. (food / enough)", "enough food", "enough + noun."),
        f("He isn't ___ to win the race. (fast / enough)", "fast enough", "adjective + enough."),
        f("I don't have ___ to finish. (time / enough)", "enough time", "enough + noun."),
        b("Put the words in order.", "The room is big enough.", "adjective + enough."),
        b("Put the words in order.", "This bag is too heavy.", "too + adjective."),
        b("Put the words in order.", "We have enough money.", "enough + noun."),
        m("Choose the correct sentence.", ["Is there enough water?", "Is there water too?", "Is there water enough?"], "enough + noun."),
        m("Choose the correct sentence.", ["My brother is too young to drive.", "My brother is young too to drive.", "My brother is too much young to drive."], "too + adjective.")
      ]),
      T("Adding for and to + verb", "Choose or type the missing words.", [
        m("This test is too difficult ___ me.", ["for", "to", "of"], "too + adjective + for + person."),
        m("The box is too heavy ___.", ["to lift", "for lift", "lifting to"], "too + adjective + to + verb."),
        m("He is tall enough ___ the shelf.", ["to reach", "reach", "for reach"], "enough + to + verb."),
        m("We have enough time ___ the game.", ["to finish", "finish", "for finishing to"], "enough + noun + to + verb."),
        f("The river is too dangerous ___ swim in. (one word)", "to", "too + adjective + to + verb."),
        f("This T-shirt is too small ___ my brother. (one word)", "for", "too + adjective + for + person."),
        b("Put the words in order.", "She is old enough to vote.", "adjective + enough + to + verb."),
        m("'The soup is too hot.' means the same as:", ["The soup isn't cool enough.", "The soup is cool enough.", "The soup is very cool."], "too hot = not cool enough."),
        m("'He isn't tall enough.' means the same as:", ["He is too short.", "He is too tall.", "He is very tall."], "not tall enough = too short."),
        mt("Match the halves.", [["The music is too loud", "for the baby to sleep."], ["She is strong enough", "to carry the box."], ["We don't have enough eggs", "to make a cake."]], "too / enough + for or to.")
      ]),
      T("Find and fix the mistakes", "Correct the mistakes with too and enough.", [
        c("He is enough tall to play.", "He is tall enough to play.", "enough goes after the adjective."),
        c("We don't have money enough.", "We don't have enough money.", "enough goes before the noun."),
        c("This bag is too much heavy.", "This bag is too heavy.", "too + adjective. No much."),
        c("The coffee is hot too.", "The coffee is too hot.", "too goes before the adjective."),
        c("She isn't enough old to drive.", "She isn't old enough to drive.", "adjective + enough."),
        c("The box is too heavy for lift.", "The box is too heavy to lift.", "too + adjective + to + verb."),
        m("Which sentence is wrong?", ["Is there food enough?", "Is there enough food?", "Is the food hot enough?"], "enough + noun: enough food."),
        m("You loved the cake. What do you say?", ["The cake was very good.", "The cake was too good.", "The cake was good too much."], "For a good thing, use very."),
        tf("'There aren't enough seats.' is correct.", true, "enough + noun."),
        tf("'It's too cold for go out.' is correct.", false, "too + adjective + to + verb: too cold to go out.")
      ]),
      T("too and enough in context", "Read the situations, then complete or fix the sentences.", [
        f("I can't reach the top shelf. I'm not tall ___.", "enough", "not + adjective + enough."),
        f("We can't go to the beach. It's ___ windy. (one word)", "too", "A problem: too."),
        f("Hurry! We don't have ___ time. (one word)", "enough", "enough + noun."),
        f("The bus was ___ late, so we missed the start. (one word)", "too", "A problem: too late."),
        f("The water is warm enough ___ swim in. (one word)", "to", "enough + to + verb."),
        c("My little sister is too much young for this game.", "My little sister is too young for this game.", "too + adjective."),
        c("Do we have bread enough for the picnic?", "Do we have enough bread for the picnic?", "enough + noun."),
        b("Put the words in order.", "The phone is too expensive for me.", "too + adjective + for + person."),
        m("Read: 'The first bike was too big. The second was small enough and cheap enough.' Which bike did he buy?", ["the second bike", "the first bike", "no bike"], "The second one was the right size and price."),
        m("Read: 'Ali is 12. You must be 16 to drive.' Choose the true sentence.", ["Ali isn't old enough to drive.", "Ali is old enough to drive.", "Ali is too old to drive."], "12 is less than 16: not old enough.")
      ])
    ]
  };
})(window.EPZ_EASY);
