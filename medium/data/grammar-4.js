/* Medium Level / Grammar / Part 4: Comparatives and Superlatives */
(function (E) {
  var h = E.h, m = h.m, tf = h.tf, f = h.f, c = h.c, cs = h.cs, b = h.b, mt = h.mt, T = h.T;
  E.parts["grammar-4"] = {
    learn: [
      { k: "intro", kick: "What is it?", e: "📏", h: "Comparing people, places and things", p: ["We use a **comparative** adjective to compare **two** people or things, usually with **than**.", "We use a **superlative** adjective to say that one thing is at the top or bottom of a **group of three or more**, usually with **the**."], ex: [["Ali is **taller than** Ahmed.", "comparative: two people"], ["This is **the most interesting** book in the library.", "superlative: one book in a group"], ["My bag is **as heavy as** yours.", "as ... as: the two are equal"]] },
      { k: "table", kick: "Short adjectives", h: "One syllable: -er and -est", head: ["Adjective", "Comparative", "Superlative"], rows: [["tall", "tall**er** than", "the tall**est**"], ["fast", "fast**er** than", "the fast**est**"], ["large (ends in -e)", "larg**er** than", "the larg**est**"], ["big (consonant-vowel-consonant)", "bi**gg**er than", "the bi**gg**est"]], note: "Double the last consonant after one short vowel: hot → hotter, thin → thinner, wet → wettest." },
      { k: "table", kick: "Two-syllable adjectives ending in -y", h: "Change y to i", head: ["Adjective", "Comparative", "Superlative"], rows: [["happy", "happ**ier** than", "the happ**iest**"], ["busy", "bus**ier** than", "the bus**iest**"], ["easy", "eas**ier** than", "the eas**iest**"], ["early", "earl**ier** than", "the earl**iest**"]] },
      { k: "table", kick: "Long adjectives", h: "Two or more syllables: more / most", head: ["Adjective", "Comparative", "Superlative"], rows: [["expensive", "**more** expensive than", "the **most** expensive"], ["interesting", "**more** interesting than", "the **most** interesting"], ["modern", "**more** modern than", "the **most** modern"], ["careful", "**more** careful than", "the **most** careful"]], note: "For the opposite idea use **less** and **the least**: This phone is **less expensive** than that one. It's **the least expensive** in the shop." },
      { k: "table", kick: "Irregular adjectives", h: "Learn these by heart", head: ["Adjective", "Comparative", "Superlative"], rows: [["good", "**better** than", "the **best**"], ["bad", "**worse** than", "the **worst**"], ["far", "**farther / further** than", "the **farthest / furthest**"], ["much / many", "**more** than", "the **most**"], ["little", "**less** than", "the **least**"]] },
      { k: "table", kick: "As ... as", h: "Saying things are equal or not equal", head: ["Pattern", "Example"], rows: [["as + adjective + as (equal)", "Sohar is **as busy as** Salalah in summer."], ["not as + adjective + as (less)", "This road is **not as long as** the old one."], ["not so + adjective + as", "The test was**n't so difficult as** I expected."]], note: "**Not as tall as** means **shorter than**: Ahmed is not as tall as Ali = Ahmed is shorter than Ali." },
      { k: "examples", kick: "Useful patterns", h: "Making comparisons stronger or weaker", items: [["Muscat is **much bigger** than Nizwa.", "much / far / a lot + comparative = a big difference"], ["This exercise is **a bit easier** than the last one.", "a bit / slightly + comparative = a small difference"], ["It's **one of the oldest** forts **in** Oman.", "one of the + superlative + plural noun"], ["It's getting **hotter and hotter**.", "comparative + and + comparative = continuous change"], ["**The more** you practise, **the better** you get.", "the + comparative, the + comparative"]] },
      { k: "passage", kick: "In context", h: "Choosing a laptop", text: "I compared three laptops before buying one. The Nova was **the cheapest**, but its screen was **smaller than** the others. The Orbit was **more powerful than** the Nova, and its battery lasted **longer**. The Zenith was **the most expensive**, but it was **not as fast as** the Orbit.\nIn the end I chose the Orbit. It wasn't **the cheapest**, but it was **the best** value for money.", p: "Comparatives compare two laptops at a time. Superlatives choose one from the group of three." },
      { k: "mistakes", h: "Watch out for these", items: [["Ali is more taller than Ahmed.", "Ali is **taller** than Ahmed.", "Do not use **more** with an -er adjective."], ["This is the most cheapest phone.", "This is **the cheapest** phone.", "Use either -est or most, never both."], ["She is gooder than me at maths.", "She is **better** than me at maths.", "Good is irregular: better, best."], ["Muscat is bigger then Sur.", "Muscat is bigger **than** Sur.", "Comparisons use **than**, not then."], ["It's the biggest mall of Oman.", "It's the biggest mall **in** Oman.", "Use **in** with places and groups: the best player **in** the team."]] },
      { k: "tip", h: "Quick tips", items: ["Count the things you compare: **two** → comparative + than; **three or more** → the + superlative.", "Count the syllables: one → -er/-est; two or more → more/most (except -y adjectives: happier).", "**Than** follows a comparative, **the** comes before a superlative.", "**As ... as** always uses the plain adjective: as fast as, not ~~as faster as~~."] },
      { k: "practice", h: "Short practice", p: "Choose or type the answer, then check.", qs: [m("Jebel Shams is ___ mountain in Oman.", ["the highest", "higher", "the most high"], "One mountain in a group: the highest."), f("My brother is ___ (old) than me. Type the comparative.", "older", "Old → older."), m("This test was ___ than the last one.", ["more difficult", "difficulter", "most difficult"], "Long adjective: more difficult."), m("My phone isn't as ___ as yours.", ["new", "newer", "newest"], "As ... as uses the plain adjective."), c("He is the most fastest runner in our class.", "He is the fastest runner in our class.", "Use -est or most, not both.")] }
    ],
    tests: [
      T("Comparatives", "Choose the correct comparative form.", [
        m("The Nile is ___ than the Thames.", ["longer", "more long", "longest", "the longer"], "Short adjective: long → longer."),
        m("Science is ___ than art for me.", ["more interesting", "interestinger", "most interesting", "more interestinger"], "Long adjective: more interesting."),
        m("Today is ___ than yesterday.", ["hotter", "hoter", "more hot", "hottest"], "Hot → hotter (double the t)."),
        m("My sister is ___ than me at drawing.", ["better", "gooder", "more good", "best"], "Good → better."),
        m("The weather is ___ today than it was last week.", ["worse", "badder", "more bad", "worst"], "Bad → worse."),
        m("This bag is ___ than the black one.", ["heavier", "heavyer", "more heavy", "heaviest"], "Heavy → heavier (y → i)."),
        f("Muscat is ___ (big) than Nizwa. Type the comparative.", "bigger", "Big → bigger (double the g)."),
        f("A train is ___ (comfortable) than a bus. Type the comparative with more.", "more comfortable", "Long adjective: more comfortable."),
        tf("'Ali is more taller than Saif' is correct.", false, "Use taller, not more taller."),
        m("Mountain roads are ___ than city roads.", ["more dangerous", "dangerouser", "most dangerous", "the more dangerous"], "Long adjective: more dangerous.")
      ]),
      T("Superlatives", "Choose the correct superlative form.", [
        m("Jebel Shams is ___ mountain in Oman.", ["the highest", "the higher", "highest than", "the most high"], "The + -est for a group."),
        m("This is ___ book I have ever read.", ["the most exciting", "the excitingest", "more exciting", "most exciting than"], "Long adjective: the most exciting."),
        m("Saturday is ___ day of the week for our shop.", ["the busiest", "the busyest", "the most busy", "busier"], "Busy → busiest."),
        m("Who is ___ student in your class?", ["the tallest", "the taller", "tallest than", "most tall"], "A group: the tallest."),
        m("That was ___ film of the year. Nobody liked it.", ["the worst", "the baddest", "the worse", "the most bad"], "Bad → the worst."),
        f("Mohammed is ___ (good) player in our team. Type the superlative with the.", "the best", "Good → the best."),
        f("July is usually ___ (hot) month in Muscat. Type the superlative with the.", "the hottest", "Hot → the hottest."),
        m("It's one of the ___ buildings in the city.", ["oldest", "older", "old", "most old"], "One of the + superlative + plural noun."),
        tf("We use 'in' with places after a superlative: 'the biggest city in Oman'.", true, "In + place or group."),
        c("This is the most cheapest restaurant in town.", "This is the cheapest restaurant in town.", "Use -est or most, never both.")
      ]),
      T("As ... As", "Use as ... as and not as ... as to compare.", [
        m("My bag is as ___ as yours.", ["heavy", "heavier", "heaviest", "more heavy"], "As + plain adjective + as."),
        m("Sur is not as ___ as Muscat.", ["big", "bigger", "biggest", "more big"], "Not as + plain adjective + as."),
        m("Which sentence means 'Fahad is shorter than Rashid'?", ["Fahad is not as tall as Rashid.", "Fahad is as tall as Rashid.", "Rashid is not as tall as Fahad.", "Fahad is taller than Rashid."], "Not as tall as = shorter than."),
        m("The second test was ___ the first one. Both were very hard.", ["as difficult as", "as difficult than", "more difficult as", "so difficult than"], "Equal difficulty: as difficult as."),
        f("This laptop is just as ___ (fast) as the expensive one. Type the adjective.", "fast", "As + plain adjective + as."),
        m("Choose the correct sentence.", ["Walking is not as quick as cycling.", "Walking is not as quicker as cycling.", "Walking is not as quick than cycling.", "Walking is not so quick that cycling."], "Not as + adjective + as."),
        tf("'She is as clever than her brother' is correct.", false, "As ... as, not as ... than."),
        m("Rewrite: 'The red car is cheaper than the blue car.' → 'The blue car is ___ the red car.'", ["not as cheap as", "as cheap as", "cheaper than", "not cheaper as"], "If the red car is cheaper, the blue one is not as cheap."),
        b("Put the words in order.", "Our garden is as big as a football pitch.", "As + adjective + as + noun."),
        c("The food here isn't as good than at home.", "The food here isn't as good as at home.", "As ... as, not as ... than.")
      ]),
      T("Making Comparisons Stronger", "Use much, far, a bit, one of the, and double comparatives.", [
        m("A plane is ___ faster than a car.", ["much", "very", "more", "most"], "Much + comparative shows a big difference."),
        m("The second question was ___ easier than the first. Only a little.", ["a bit", "much", "very", "most"], "A bit = a small difference."),
        m("Bahla Fort is one of the ___ forts in Oman.", ["oldest", "older", "old", "most old"], "One of the + superlative + plural noun."),
        m("It's getting ___. Let's go inside.", ["hotter and hotter", "more hot and hot", "hottest and hottest", "hot and hotter"], "Comparative + and + comparative = continuous change."),
        m("___ you read, the better your vocabulary becomes.", ["The more", "More", "The most", "Most"], "The + comparative, the + comparative."),
        f("This hotel costs three times as much as the last one. It is ___ more expensive. Type much or a bit.", "much", "A big difference: much + comparative."),
        tf("'Very bigger' is a correct way to make a comparative stronger.", false, "Use much / far / a lot bigger, not very bigger."),
        m("Choose the correct sentence.", ["The harder you work, the more you learn.", "The harder you work, more you learn.", "Harder you work, the more you learn.", "The hardest you work, the most you learn."], "The + comparative, the + comparative."),
        c("My new school is very bigger than my old one.", "My new school is much bigger than my old one.|My new school is far bigger than my old one.|My new school is a lot bigger than my old one.", "Use much / far / a lot before a comparative."),
        m("Messi is one of the best ___ in the world.", ["players", "player", "playing", "play"], "One of the + superlative + plural noun.")
      ]),
      T("Comparing Places: Mixed Challenge", "Choose, type or correct the comparative or superlative form.", [
        f("Salalah is ___ (cool) than Muscat in summer. Type the comparative.", "cooler", "Cool → cooler."),
        f("The Grand Mosque is one of ___ (beautiful) buildings in Oman. Type the superlative with the.", "the most beautiful", "Long adjective: the most beautiful."),
        f("Travelling by bus is ___ (cheap) than taking a taxi. Type the comparative.", "cheaper", "Cheap → cheaper."),
        c("Ibri is more quieter than Muscat.", "Ibri is quieter than Muscat.", "Use quieter, not more quieter."),
        c("This is the baddest traffic I have ever seen.", "This is the worst traffic I have ever seen.", "Bad → worst."),
        b("Put the words in order.", "Which is the longest river in the world?", "Which + is + the + superlative + noun + in + place?"),
        cs("Correct the spelling and punctuation: is mars biger than earth", "Is Mars bigger than Earth?", "Capital letters for planet names, bigger with gg, and a question mark."),
        mt("Match each adjective with its comparative.", [["good", "better"], ["bad", "worse"], ["far", "further"], ["little", "less"]], "These comparatives are irregular."),
        m("Which sentence is correct?", ["This year's exam was less difficult than last year's.", "This year's exam was less difficulter than last year's.", "This year's exam was least difficult than last year's.", "This year's exam was less difficult then last year's."], "Less + long adjective + than."),
        m("Choose the best ending: 'Of all the cities I have visited, Muscat is ...'", ["the cleanest.", "cleaner.", "the cleaner.", "more clean."], "Of all + a group: superlative.")
      ])
    ]
  };
})(window.EPZ_MEDIUM);
