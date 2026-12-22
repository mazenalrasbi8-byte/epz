/* Grade 10B Classbook, Unit 4 Entrepreneurship, Lesson 3: Grammar and Vocabulary (Classbook pages 42-43).
   Source: English for Me Grade 10 Semester B Classbook, pages 42-43:
     Activity 1 Read and complete (dialogue between Bader and Jamal about a lost exercise book; gaps with the indefinite pronouns
       everywhere, someone, anywhere, nothing, anyone, somewhere: 1 nothing, 2 anywhere, 3 somewhere, 4 everywhere, 5 someone, 6 anyone;
       the Math teacher took the exercise books yesterday to check them),
     Grammar Focus Indefinite Pronouns (some = affirmative, any = interrogative (and negative verbs), no = negative;
       people: someone/somebody, anyone/anybody, no one/nobody; things: something, anything, nothing; places: somewhere, anywhere, nowhere),
     Activity 2 Think and discuss ("A man eating fish" and "A man-eating fish"),
     Activity 3 Read and answer (find the compound adjectives in the article on page 40),
     Grammar Focus Compound Adjectives (an adjective made of two or more words: 1 adverb + past participle: a well-developed product;
       2 noun + verb-ing: decision-making skills; 3 adjective + noun: a short-term plan),
     Activity 4 Read and complete (record-breaking, six-month, risk-taking, low-paid, open-minded, home-based, high-quality, old-fashioned;
       three extra; 1 open-minded, 2 high-quality, 3 low-paid, 4 risk-taking, 5 record-breaking).
   The dialogue is retold here as single gap-fill lines; the gaps and answers are the Classbook's.
   Question shapes (book10/book.js): the first option of a multiple choice is the right one (the player shuffles).
   ex = the rule shown after the answer, why = what is wrong with a chosen option, retry = another question on the same idea, shown after a mistake. */
(function () {
  EPZ_B10.add({
    id: "u4-3",
    title: "Grammar and Vocabulary",
    skill: "grammar",
    intro: "Learn two grammar points: **indefinite pronouns** (*someone, anything, nowhere…*) and **compound adjectives** (*home-based, well-developed, short-term…*). Complete Bader and Jamal's dialogue and describe businesses with compound adjectives.",
    goals: [
      "**Activity 1:** complete the dialogue with indefinite pronouns.",
      "**Grammar Focus:** know when to use **some-**, **any-**, **no-** and **every-**.",
      "**Activity 2:** see how a hyphen changes meaning: *a man eating fish* / *a man-eating fish*.",
      "**Activity 3:** find compound adjectives in the article on page 40.",
      "**Activity 4:** complete sentences with the right compound adjective."
    ],
    ready: "In class you can now complete the dialogue, explain the indefinite pronouns table, discuss the two fish pictures and complete the compound adjective sentences.",

    words: {
      indefinite: { w: "indefinite pronoun", ipa: "ɪnˈdefɪnət ˈprəʊnaʊn", pos: "grammar term", def: "a word like someone, anything or nowhere that doesn't name a particular person, thing or place", ar: "ضَمير غَير مُحَدَّد", ex: "*Someone* and *nothing* are *indefinite pronouns*.", pic: "❓", src: "book" },
      compound: { w: "compound adjective", ipa: "ˈkɒmpaʊnd ˈædʒɪktɪv", pos: "grammar term", def: "an adjective made of two or more words, usually joined with a hyphen", ar: "صِفة مُرَكَّبة", ex: "*Home-based* is a *compound adjective*.", pic: "🔗", src: "book" },
      openminded: { w: "open-minded", ipa: "ˌəʊpən ˈmaɪndɪd", pos: "adjective", def: "willing to consider new ideas and opinions", ar: "مُنفَتِح الذِّهن", ex: "An *open-minded* boss listens to everyone.", pic: "🧠", src: "book" },
      highquality: { w: "high-quality", ipa: "ˌhaɪ ˈkwɒləti", pos: "adjective", def: "very good; excellent", ar: "عالي الجَودة", ex: "We only sell *high-quality* dates.", pic: "💎", src: "book" },
      lowpaid: { w: "low-paid", ipa: "ˌləʊ ˈpeɪd", pos: "adjective", def: "not getting much money for your work", ar: "مُنخَفِض الأجر", ex: "He left his *low-paid* job.", pic: "🪙", src: "book" },
      risktaking: { w: "risk-taking", ipa: "ˈrɪsk ˌteɪkɪŋ", pos: "adjective", def: "involving taking chances", ar: "يَنطَوي على مُخاطَرة", ex: "Starting a company is a *risk-taking* experience.", pic: "🎲", src: "book" },
      recordbreaking: { w: "record-breaking", ipa: "ˈrekɔːd ˌbreɪkɪŋ", pos: "adjective", def: "better or bigger than anything before", ar: "قِياسي", ex: "We had *record-breaking* sales in May.", pic: "🥇", src: "book" },
      homebased: { w: "home-based", ipa: "ˌhəʊm ˈbeɪst", pos: "adjective", def: "run from your home", ar: "من المَنزِل", ex: "She has a *home-based* sewing business.", pic: "🏠", src: "book" },
      oldfashioned: { w: "old-fashioned", ipa: "ˌəʊld ˈfæʃnd", pos: "adjective", def: "not modern any more", ar: "قَديم الطِّراز", ex: "That phone looks *old-fashioned*.", pic: "📻", src: "book" },
      sixmonth: { w: "six-month", ipa: "ˌsɪks ˈmʌnθ", pos: "adjective", def: "lasting six months", ar: "لِمُدّة سِتّة أشهُر", ex: "I did a *six-month* course.", pic: "📅", src: "book", note: "Number + noun: the noun stays **singular** (*six-month*, not *six-months*)." }
    },

    stages: [
      /* ---------------------------------------------------------------- Stage 1 */
      { id: "s1", title: "Lesson introduction", skill: "grammar", about: "What indefinite pronouns and compound adjectives are.", steps: [
        { k: "learn", tag: "Pages 42-43", h: "Two grammar points", body: [
          { ul: ["**Indefinite pronouns** talk about people, things or places **without saying exactly which**: *Someone took my book. I can't find it anywhere.*", "**Compound adjectives** join two or more words to describe a noun: *a **home-based** business, a **short-term** plan*."] }
        ] },
        { k: "words", ids: ["indefinite", "compound"] },
        { k: "q", q: { type: "mcq", sk: "grammar", topic: "pronouns", prompt: "*Someone has taken my pen.* Do we know who took it?",
          options: ["No: someone = a person, but we don't know who.", "Yes: it was the teacher.", "Yes: it was me."],
          whyAll: "Indefinite = not exact.", ex: "**someone** = an unknown person." } }
      ] },

      /* ---------------------------------------------------------------- Stage 2 */
      { id: "s2", title: "Vocabulary: compound adjectives", skill: "vocabulary", about: "The eight compound adjectives of Activity 4.", steps: [
        { k: "words", ids: ["openminded", "highquality", "lowpaid", "risktaking"] },
        { k: "q", q: { type: "match", sk: "vocabulary", topic: "compound", prompt: "Match each compound adjective with its meaning.",
          pairs: [["open-minded", "willing to consider new ideas"], ["high-quality", "excellent"], ["low-paid", "not getting enough money"], ["risk-taking", "involves taking chances"]] } },
        { k: "words", ids: ["recordbreaking", "homebased", "oldfashioned", "sixmonth"] },
        { k: "q", q: { type: "mcq", sk: "vocabulary", topic: "compound", prompt: "Our sales this month were the best ever. They were ___ .",
          options: ["record-breaking", "old-fashioned", "low-paid"],
          why: { "old-fashioned": "That means not modern.", "low-paid": "That's about a job's money." },
          ex: "Better than before = **record-breaking**." } },
        { k: "q", q: { type: "fill", sk: "vocabulary", topic: "compound", prompt: "My mother sells perfumes from our house. It's a ___ business.", answer: "home-based",
          ex: "Run from home = **home-based**.",
          retry: { type: "fill", sk: "vocabulary", prompt: "My grandfather's radio isn't modern. It's ___ .", answer: "old-fashioned", ex: "**old-fashioned**." } } }
      ] },

      /* ---------------------------------------------------------------- Stage 3 */
      { id: "s3", title: "Grammar: indefinite pronouns", skill: "grammar", about: "The Grammar Focus table, and some- / any- / no- / every-.", steps: [
        { k: "learn", tag: "Grammar Focus", h: "Indefinite pronouns", body: [
          "**some** = affirmative · **any** = questions · **no** = negative",
          { table: [["some", "any", "no"], ["someone", "anyone", "no one"], ["somebody", "anybody", "nobody"], ["something", "anything", "nothing"], ["somewhere", "anywhere", "nowhere"]] },
          "Rows: **people** (-one, -body), **things** (-thing), **places** (-where).",
          { ul: ["**some-** in positive sentences: *I think **someone** has hidden it.*", "**any-** in questions and after a negative verb: *Is there **anything**? I can't find it **anywhere**.*", "**no-** with a positive verb (it is already negative): *There is **nothing** more annoying.*", "**every-** = all: ***everywhere** = in all places.*"] },
          { note: "Never use two negatives: *I can't find it **nowhere*** ✗ → *I can't find it **anywhere*** ✓ / *I can find it **nowhere***." }
        ] },
        { k: "q", q: { type: "sort", sk: "grammar", topic: "pronouns", prompt: "People, things or places?",
          groups: [{ name: "People", items: ["someone", "anybody", "no one"] }, { name: "Things", items: ["something", "nothing"] }, { name: "Places", items: ["anywhere", "nowhere"] }],
          ex: "-one/-body = people, -thing = things, -where = places." } },
        { k: "q", q: { type: "mcq", sk: "grammar", topic: "pronouns", prompt: "*I can't see ___ .*",
          options: ["anything", "nothing", "something"],
          why: { nothing: "*can't* is already negative: no double negative.", something: "After a negative verb, use **any-**." },
          ex: "Negative verb + **any-**." } },
        { k: "q", q: { type: "mcq", sk: "grammar", topic: "pronouns", prompt: "*Is there ___ in the classroom?*",
          options: ["anyone", "no one"], why: { "no one": "In questions, use **any-**." },
          ex: "Questions → **any-**." } },
        { k: "q", q: { type: "spot", sk: "correction", topic: "pronouns", sentence: "I didn't tell nobody about my business idea.", wrong: 3, fix: "anybody",
          ex: "*didn't* is negative, so use **anybody** (or *I told **nobody***)." } }
      ] },

      /* ---------------------------------------------------------------- Stage 4 */
      { id: "s4", title: "Guided practice: Bader's lost book", skill: "grammar", about: "Activity 1, gap by gap, with hints.", steps: [
        { k: "learn", tag: "Activity 1", h: "Read and complete", body: [
          "Bader has lost his exercise book. Use: **everywhere, someone, anywhere, nothing, anyone, somewhere**. Look at each sentence: is it **positive**, a **question** or **negative**? Is it about a **person**, a **thing** or a **place**?"
        ] },
        { k: "q", q: { type: "fill", sk: "grammar", topic: "dialogue", prompt: "Bader: There is (1) ___ more annoying than losing something. *(Hint: a thing; the verb is positive, but the meaning is negative.)*", answer: "nothing",
          ex: "**nothing** = no thing: there is no worse thing." } },
        { k: "q", q: { type: "fill", sk: "grammar", topic: "dialogue", prompt: "Bader: I've got no idea where I left it. I can't find it (2) ___ . *(Hint: a place, after a negative verb.)*", answer: "anywhere",
          ex: "*can't* + **anywhere**." } },
        { k: "q", q: { type: "fill", sk: "grammar", topic: "dialogue", prompt: "Jamal: Are you sure you haven't left it (3) ___ else by mistake? *(Hint: a place; Jamal expects \"yes\".)*", answer: "somewhere",
          ex: "**somewhere else** = in another place. (In offers and questions where we expect *yes*, we can use **some-**.)" } },
        { k: "q", q: { type: "fill", sk: "grammar", topic: "dialogue", prompt: "Bader: I've searched for it (4) ___ but it's no use. *(Hint: in all places.)*", answer: "everywhere",
          ex: "**everywhere** = in every place." } },
        { k: "q", q: { type: "fill", sk: "grammar", topic: "dialogue", prompt: "Bader: I think (5) ___ must have hidden it. *(Hint: a person, positive sentence.)*", answer: "someone",
          ex: "Positive + person = **someone**." } },
        { k: "q", q: { type: "fill", sk: "grammar", topic: "dialogue", prompt: "Jamal: Why would (6) ___ hide your book? No one would do that! *(Hint: a person, in a question.)*", answer: "anyone",
          ex: "Question + person = **anyone**." } },
        { k: "q", q: { type: "mcq", sk: "reading", topic: "dialogue", prompt: "Where was Bader's Math exercise book?",
          options: ["The Math teacher took it to check it.", "Someone hid it.", "He left it at home."],
          whyAll: "Read the end of the dialogue.", ex: "*The Math teacher took our exercise books yesterday to check them.*" } }
      ] },

      /* ---------------------------------------------------------------- Stage 5 */
      { id: "s5", title: "Independent practice: compound adjectives", skill: "grammar", about: "Activities 2, 3 and 4 and the Grammar Focus.", steps: [
        { k: "learn", tag: "Activity 2", h: "A man eating fish / A man-eating fish", body: [
          { table: [["", "Meaning"], ["A man eating fish", "a **man** who is eating some fish (for dinner)"], ["A man-eating fish", "a **fish** that eats people! (*man-eating* is one adjective)"]] },
          "The **hyphen** joins words into **one adjective**. It can completely change the meaning!"
        ] },
        { k: "learn", tag: "Grammar Focus", h: "Compound adjectives", body: [
          "A compound adjective is an adjective made of **two or more words**.",
          { table: [["Pattern", "Example"], ["adverb + past participle", "This is a **well-developed** product."], ["noun + verb-ing", "Entrepreneurs need to improve their **decision-making** skills."], ["adjective + noun", "My business is based on a **short-term** plan."]] },
          { note: "Activity 3: the article on page 40 has compound adjectives such as **home-based** and **self-motivated**. Find them in your Classbook!" }
        ] },
        { k: "q", q: { type: "sort", sk: "grammar", topic: "patterns", prompt: "Sort the compound adjectives by pattern.",
          groups: [{ name: "adverb + past participle", items: ["well-developed", "well-known"] }, { name: "noun + verb-ing", items: ["decision-making", "record-breaking", "risk-taking"] }, { name: "adjective + noun", items: ["short-term", "high-quality"] }],
          ex: "well + developed; record + breaking; high + quality." } },
        { k: "q", q: { type: "mcq", sk: "grammar", topic: "patterns", prompt: "A **man-eating** fish is…",
          options: ["a fish that eats people", "a man who eats fish"],
          why: { "a man who eats fish": "That's *a man eating fish* (no hyphen)." },
          ex: "The compound adjective describes the **fish**." } },
        { k: "learn", tag: "Activity 4", h: "Choose the compound adjective", body: ["Use the hint in brackets. Three adjectives are extra."] },
        { k: "q", q: { type: "fill", sk: "vocabulary", topic: "compound", prompt: "1 The ___ entrepreneur accepts different opinions. (willing to consider new ideas)", answer: "open-minded", ex: "**open-minded**." } },
        { k: "q", q: { type: "fill", sk: "vocabulary", topic: "compound", prompt: "2 Our business is to sell ___ goods. (excellent)", answer: "high-quality", ex: "**high-quality**." } },
        { k: "q", q: { type: "fill", sk: "vocabulary", topic: "compound", prompt: "3 I decided to launch my own business because of the ___ job I was in. (not getting enough money)", answer: "low-paid", ex: "**low-paid**." } },
        { k: "q", q: { type: "fill", sk: "vocabulary", topic: "compound", prompt: "4 Entrepreneurship is a ___ experience. (involves taking chances)", answer: "risk-taking", ex: "**risk-taking**." } },
        { k: "q", q: { type: "fill", sk: "vocabulary", topic: "compound", prompt: "5 I will try to achieve ___ sales this month. (better than previous sales)", answer: "record-breaking", ex: "**record-breaking**." } }
      ] },

      /* ---------------------------------------------------------------- Stage 6 */
      { id: "s6", title: "Lesson readiness challenge", skill: "grammar", about: "Mixed check, then write using both grammar points.", steps: [
        { k: "q", q: { type: "mcq", sk: "grammar", topic: "patterns", prompt: "*I did a ___ course in marketing.*",
          options: ["six-month", "six-months", "six month's"],
          why: { "six-months": "In a compound adjective the noun stays **singular**.", "six month's": "No apostrophe here." },
          ex: "Number + singular noun: **six-month**." } },
        { k: "q", q: { type: "build", sk: "building", topic: "pronouns", prompt: "Build the sentence.", answer: "Nobody knew anything about the new shop.",
          ex: "**Nobody** (negative subject) + positive verb + **anything**." } },
        { k: "write", h: "Your business", body: [
          "Write 50–80 words about a business you know or would like to start. Use at least **three compound adjectives** (e.g. home-based, high-quality, open-minded, short-term, well-known) and at least **two indefinite pronouns** (e.g. someone, anything, everywhere, nobody)."
        ], checks: [{ t: "At least 50 words", min: 50 }, { t: "You use compound adjectives (with a hyphen)", re: "[a-z]+-[a-z]+[\\s\\S]*[a-z]+-[a-z]+" }, { t: "You use indefinite pronouns", re: "\\b(some|any|no|every)(one|body|thing|where)\\b|no one" }],
          model: "My aunt has a home-based business making high-quality abayas. She is very open-minded and listens to everyone's ideas. At first, nobody knew about her shop, so she put adverts everywhere online. Now she has a well-known brand. Her short-term plan is to hire someone to help her, because she can't do everything alone." }
      ] }
    ],

    /* ---------------------------------------------------------------- final assessment: no hints, no second tries */
    assess: {
      topics: {
        pronouns: { name: "Indefinite pronouns (some- / any- / no- / every-)", stage: "s3" },
        dialogue: { name: "Bader and Jamal's dialogue (Activity 1)", stage: "s4" },
        patterns: { name: "Compound adjective patterns (Grammar Focus)", stage: "s5" },
        compound: { name: "Using compound adjectives (Activity 4)", stage: "s5" }
      },
      qs: [
        { type: "mcq", sk: "grammar", topic: "pronouns", prompt: "*Is there ___ I can do to help?*", why: { nothing: "In questions, use **any-**." }, options: ["anything", "nothing"], ex: "**anything**." },
        { type: "mcq", sk: "grammar", topic: "pronouns", prompt: "*I looked for my keys, but they were ___ .* (in no place)", whyAll: "a place + negative meaning, positive verb", options: ["nowhere", "anywhere", "somewhere"], ex: "**nowhere**." },
        { type: "mcq", sk: "grammar", topic: "pronouns", prompt: "*There's ___ at the door. Can you open it?*", why: { anyone: "Positive sentence → **some-**." }, options: ["someone", "anyone"], ex: "**someone**." },
        { type: "spot", sk: "correction", topic: "pronouns", sentence: "She doesn't know nothing about marketing.", wrong: 3, fix: "anything", ex: "No double negatives: *doesn't know **anything***." },
        { type: "sort", sk: "grammar", topic: "pronouns", prompt: "Sort into people, things and places.", groups: [{ name: "People", items: ["nobody", "anyone"] }, { name: "Things", items: ["anything", "something"] }, { name: "Places", items: ["everywhere", "somewhere"] }], ex: "-one/-body, -thing, -where." },
        { type: "fill", sk: "grammar", topic: "dialogue", prompt: "I can't find it ___ . (a place)", answer: "anywhere", ex: "**anywhere**." },
        { type: "fill", sk: "grammar", topic: "dialogue", prompt: "I think ___ must have hidden it. (a person)", answer: "someone|somebody", ex: "**someone**." },
        { type: "fill", sk: "grammar", topic: "dialogue", prompt: "I've searched for it ___ but it's no use. (in all places)", answer: "everywhere", ex: "**everywhere**." },
        { type: "mcq", sk: "grammar", topic: "patterns", prompt: "What is a compound adjective?", whyAll: "Read the Grammar Focus.", options: ["an adjective made of two or more words", "two adjectives in a sentence", "an adjective with -ly"], ex: "Two or more words." },
        { type: "mcq", sk: "grammar", topic: "patterns", prompt: "*decision-making* is…", why: { "adverb + past participle": "That's like *well-developed*." }, options: ["noun + verb-ing", "adverb + past participle"], ex: "decision (noun) + making (verb-ing)." },
        { type: "mcq", sk: "grammar", topic: "patterns", prompt: "Which is **adjective + noun**?", whyAll: "short (adjective) + term (noun)", options: ["short-term", "well-developed", "record-breaking"], ex: "**short-term**." },
        { type: "truefalse", sk: "grammar", topic: "patterns", prompt: "*A man eating fish* and *a man-eating fish* mean the same thing.", answer: false, ex: "A man-eating fish **eats people**!" },
        { type: "fill", sk: "vocabulary", topic: "compound", prompt: "The ___ entrepreneur accepts different opinions.", answer: "open-minded", ex: "**open-minded**." },
        { type: "fill", sk: "vocabulary", topic: "compound", prompt: "Our business is to sell ___ goods. (excellent)", answer: "high-quality", ex: "**high-quality**." },
        { type: "mcq", sk: "vocabulary", topic: "compound", prompt: "*Entrepreneurship is a ___ experience.* (involves taking chances)", why: { "low-paid": "Low-paid is about money for work." }, options: ["risk-taking", "low-paid"], ex: "**risk-taking**." },
        { type: "mcq", sk: "vocabulary", topic: "compound", prompt: "Which one was **extra** in Activity 4 (not used)?", whyAll: "The five answers were open-minded, high-quality, low-paid, risk-taking, record-breaking.", options: ["old-fashioned", "open-minded", "record-breaking"], ex: "The extras: six-month, home-based, old-fashioned." }
      ]
    }
  });
})();
