/* Grade 10B Classbook, Unit 4 Entrepreneurship, Lesson 2: Reading and Understanding (Classbook pages 40-41).
   Source: English for Me Grade 10 Semester B Classbook, pages 40-41:
     Activity 1 Discuss (an illustration with the words knowledge, team, passion, target, innovation, business, leadership, risk taking;
       1 What does the illustration show? 2 What does an entrepreneur need to be successful?),
     Activity 2 Read and match (the article "Entrepreneurship", paragraphs 1-4 with subheadings
       a Importance, b Definition, c Types, d Characteristics: 1 b, 2 a, 3 d, 4 c),
       facts: about 582 million entrepreneurs in the world, one in every thirteen people owns a business;
       definition: planning and launching a new business (products or services); importance: improves living standards, a sustainable
       future, boosts the economy with new or improved products; characteristics: take risks, self-motivated (even without an immediate
       profit), know that what they offer fits the market; types: lifestyle (interests and passion), home-based, online, inventors;
       words in bold: launching, succeed, essential, risks, profit, passion,
     Activity 3 Read and answer (1 Why is entrepreneurship important? 2 How is entrepreneurship different to entrepreneurs?
       3 What skills does an entrepreneur need? 4 What type do you like best? Why?),
     Learning Strategy: guessing the meaning of new words from context (examples, definitions or synonyms),
     Activity 4 Read and complete with the bold words (1 launching, 2 passion, 3 risks, 4 profit, 5 essential, 6 succeed),
     Activity 5 Discuss the quotation "Entrepreneurship is not only about ideas. It's about making ideas happen!" (Scott Belsky).
   The article is retold in our own words; its facts are kept. The Activity 4 sentences are the Classbook's, as gap-fills.
   Question shapes (book10/book.js): the first option of a multiple choice is the right one (the player shuffles).
   ex = the rule shown after the answer, why = what is wrong with a chosen option, retry = another question on the same idea, shown after a mistake. */
(function () {
  var P1 = "Did you know there are about 582 million entrepreneurs in the world? That means one person in every thirteen owns a business! People talk about entrepreneurship a lot, but not everyone knows exactly what it is. Simply, entrepreneurship is the process of planning and **launching** a new business, selling products or services. The people who run these businesses are entrepreneurs. To **succeed**, an entrepreneur needs an idea or funding, and must be able to take financial risks.";
  var P2 = "Today, entrepreneurship is **essential**. It makes people's living standards better and helps build a sustainable future. It also makes the economy stronger, because entrepreneurs' creative ideas bring new or better products.";
  var P3 = "Successful entrepreneurs share some characteristics. First, and most important, they must be ready to take **risks**: without risks there is no real success. Second, they are self-motivated: they keep pushing forward even when they don't make a **profit** immediately. Third, they make sure their products or services fit the market: they know what customers need and act on it.";
  var P4 = "There are several types of entrepreneurship. The first is lifestyle entrepreneurship, which grew with technology, the internet and the global economy: the business is built on the owner's interests and **passion**. The second is the home-based business: a small business run from home, not an office. The third is the online business, which can be small, home-based or even large, but works mostly online. The fourth type is 'inventors': people who go beyond the idea and build the product and take it to the market.";
  var ART = { title: "Entrepreneurship (retold for EPZ from Classbook page 40)", body: [P1, P2, P3, P4, "*Retold in different words for EPZ. Read the real article in your Classbook, page 40.*"] };
  function para(n, t) { return { title: "Paragraph " + n + " (retold for EPZ)", body: [t] }; }

  EPZ_B10.add({
    id: "u4-2",
    title: "Reading and Understanding",
    skill: "reading",
    intro: "Read an article about **entrepreneurship**: what it is, why it is important, what entrepreneurs need and the **four types** of entrepreneurship. Learn to match paragraphs with **subheadings** and to **guess new words from context**.",
    goals: [
      "**Activity 1:** talk about what an entrepreneur needs to be successful.",
      "**Activity 2:** match paragraphs 1–4 with their subheadings.",
      "**Activity 3:** answer questions about the article.",
      "**Activity 4:** use the bold words: launching, succeed, essential, risks, profit, passion.",
      "**Activity 5:** discuss *Entrepreneurship is not only about ideas. It's about making ideas happen!*"
    ],
    ready: "In class you can now match the paragraphs and subheadings, answer the questions, complete the sentences with the bold words and discuss the quotation.",

    words: {
      launching: { w: "launching (launch)", ipa: "ˈlɔːntʃɪŋ", pos: "verb (-ing)", def: "starting something new and making it public", ar: "إطلاق", ex: "The company is *launching* a new app.", pic: "🚀", src: "book" },
      succeed: { w: "succeed", ipa: "səkˈsiːd", pos: "verb (noun: success, adj: successful)", def: "to do what you planned or wanted to do", ar: "يَنجَح", ex: "Work hard and you will *succeed*.", pic: "🏆", src: "book" },
      essential: { w: "essential", ipa: "ɪˈsenʃl", pos: "adjective", def: "very important and necessary", ar: "ضَروري / أساسي", ex: "Water is *essential* for life.", pic: "❗", src: "book" },
      risks: { w: "risk", ipa: "rɪsk", pos: "noun", def: "the chance that something bad might happen", ar: "مُخاطَرة", ex: "Entrepreneurs take *risks*.", pic: "⚠️", src: "book" },
      profit: { w: "profit", ipa: "ˈprɒfɪt", pos: "noun", def: "the money you make after paying all your costs", ar: "رِبح", ex: "The shop made a *profit* of OMR 200.", pic: "📈", src: "book" },
      passion: { w: "passion", ipa: "ˈpæʃn", pos: "noun", def: "a very strong feeling of liking something", ar: "شَغَف", ex: "She has a *passion* for cooking.", pic: "❤️", src: "book" },
      innovation: { w: "innovation", ipa: "ˌɪnəˈveɪʃn", pos: "noun (adj: innovative)", def: "a new idea or a new way of doing something", ar: "ابتِكار", ex: "*Innovation* helps businesses grow.", pic: "✨", src: "book", note: "In your Classbook: the Activity 1 illustration; *innovative* is in the article." },
      knowledge: { w: "knowledge", ipa: "ˈnɒlɪdʒ", pos: "noun", def: "information and understanding that you have", ar: "مَعرِفة", ex: "You need *knowledge* of your market.", pic: "📚", src: "book" },
      economy: { w: "economy", ipa: "ɪˈkɒnəmi", pos: "noun", def: "the money, business and work of a country", ar: "الاقتِصاد", ex: "New businesses boost the *economy*.", pic: "🏦", src: "book" },
      sustainable: { w: "sustainable", ipa: "səˈsteɪnəbl", pos: "adjective", def: "able to continue for a long time without harming the environment", ar: "مُستَدام", ex: "We want a *sustainable* future.", pic: "🌱", src: "book" },
      subheading: { w: "subheading", ipa: "ˈsʌbhedɪŋ", pos: "noun", def: "a small title for one part of a text", ar: "عُنوان فَرعي", ex: "Match each paragraph with a *subheading*.", pic: "🔖", src: "text" }
    },

    stages: [
      /* ---------------------------------------------------------------- Stage 1 */
      { id: "s1", title: "Lesson introduction", skill: "speaking", about: "Activity 1: what does an entrepreneur need?", steps: [
        { k: "learn", tag: "Activity 1", h: "What does an entrepreneur need?", body: [
          "The illustration on page 40 shows an entrepreneur and the things they need to be successful:",
          { cards: [["📚", "knowledge", ""], ["👥", "team", ""], ["❤️", "passion", ""], ["🎯", "target", ""], ["✨", "innovation", ""], ["💼", "business", ""], ["🧭", "leadership", ""], ["⚠️", "risk taking", ""]] }
        ] },
        { k: "words", ids: ["knowledge", "innovation", "passion"] },
        { k: "q", q: { type: "mcq", sk: "vocabulary", topic: "vocab", prompt: "You love making videos and you could do it all day. You have a ___ for it.",
          options: ["passion", "profit", "risk"], why: { profit: "Profit is money you make.", risk: "A risk is a danger." },
          ex: "**passion** = a very strong love for something." } }
      ] },

      /* ---------------------------------------------------------------- Stage 2 */
      { id: "s2", title: "Vocabulary: the words in bold", skill: "vocabulary", about: "The six bold words of the article, and guessing from context (Learning Strategy).", steps: [
        { k: "words", ids: ["launching", "succeed", "essential", "risks", "profit"] },
        { k: "learn", tag: "Learning Strategy", h: "Guess the meaning from context", body: [
          "When you meet a new word, look around it for help:",
          { ul: ["a **definition**: *Entrepreneurship is simply defined as the process of…*", "an **example**: *…types: lifestyle, home-based, online…*", "a **synonym** or explanation: *self-motivated individuals **who know how to push themselves forward***"] }
        ] },
        { k: "q", q: { type: "mcq", sk: "reading", topic: "vocab", prompt: "*They keep going even when they don't make a **profit** immediately.* From the context, profit is probably…",
          options: ["money you earn from a business", "a kind of product", "a business partner"],
          whyAll: "What do businesses hope to make?", ex: "**profit** = the money you make after costs." } },
        { k: "q", q: { type: "match", sk: "vocabulary", topic: "vocab", prompt: "Match the bold words with their meanings.",
          pairs: [["launching", "starting something new"], ["succeed", "do what you wanted to do"], ["essential", "very necessary"], ["risks", "chances of something bad"], ["profit", "money you make"], ["passion", "a strong love for something"]] } },
        { k: "words", ids: ["economy", "sustainable", "subheading"] },
        { k: "q", q: { type: "fill", sk: "vocabulary", topic: "vocab", prompt: "New businesses make the country's ___ stronger.", answer: "economy",
          ex: "**economy**.",
          retry: { type: "fill", sk: "vocabulary", prompt: "Solar energy is good for a ___ future. (it can continue without harm)", answer: "sustainable", ex: "**sustainable**." } } }
      ] },

      /* ---------------------------------------------------------------- Stage 3 */
      { id: "s3", title: "Reading the article", skill: "reading", about: "Read the article and match the paragraphs with their subheadings (Activity 2).", steps: [
        { k: "read", tag: "Page 40", h: "Entrepreneurship", body: [P1, P2, P3, P4], src: "Retold in different words for EPZ. Read the real article on page 40." },
        { k: "learn", tag: "Activity 2", h: "Matching subheadings", body: [
          "Read the **first sentence** of each paragraph: it usually tells you the topic.",
          { ul: ["**a** Importance of entrepreneurship", "**b** Definition of entrepreneurship", "**c** Types of entrepreneurship", "**d** Characteristics of entrepreneurs"] }
        ] },
        { k: "q", q: { type: "match", sk: "reading", topic: "subheads", read: ART, prompt: "Match each paragraph with its subheading.",
          pairs: [["Paragraph 1", "b Definition"], ["Paragraph 2", "a Importance"], ["Paragraph 3", "d Characteristics"], ["Paragraph 4", "c Types"]] } },
        { k: "q", q: { type: "mcq", sk: "reading", topic: "subheads", read: para(2, P2), prompt: "Which words tell you paragraph 2 is about **importance**?",
          options: ["essential, improves, boosts the economy", "planning and launching", "lifestyle, home-based, online"],
          why: { "planning and launching": "That's the definition (paragraph 1).", "lifestyle, home-based, online": "Those are types (paragraph 4)." },
          ex: "*essential… improves living standards… boosts the economy* = why it's important." } },
        { k: "q", q: { type: "mcq", sk: "reading", topic: "facts", read: para(1, P1), prompt: "How many people in the world own a business?",
          options: ["one in every thirteen", "one in every three", "582 people"],
          whyAll: "Read the second sentence.", ex: "About **582 million** entrepreneurs = **one in every thirteen** people." } }
      ] },

      /* ---------------------------------------------------------------- Stage 4 */
      { id: "s4", title: "Guided practice: answering questions", skill: "reading", about: "Activity 3 questions, with hints.", steps: [
        { k: "q", q: { type: "mcq", sk: "reading", topic: "facts", read: para(2, P2), prompt: "Question 1: Why is entrepreneurship important? *(Hint: paragraph 2.)*",
          options: ["It improves living standards, helps a sustainable future and boosts the economy.", "It makes everyone rich.", "It gives people more free time."],
          whyAll: "Read paragraph 2.", ex: "Living standards + sustainable future + stronger economy." } },
        { k: "q", q: { type: "mcq", sk: "reading", topic: "facts", read: para(1, P1), prompt: "Question 2: How is *entrepreneurship* different to *entrepreneurs*? *(Hint: process vs people.)*",
          options: ["Entrepreneurship is the process; entrepreneurs are the people who run the businesses.", "They mean the same thing.", "Entrepreneurs are companies; entrepreneurship is money."],
          why: { "They mean the same thing.": "One is an activity, the other is people." },
          ex: "-**ship** = the activity; -**eur(s)** = the person/people." } },
        { k: "q", q: { type: "sort", sk: "reading", topic: "facts", read: para(3, P3), prompt: "Question 3: What does an entrepreneur need? Sort the ideas. *(Hint: paragraph 3.)*",
          groups: [{ name: "In the article", items: ["be ready to take risks", "be self-motivated", "know what customers need"] }, { name: "Not in the article", items: ["have a university degree", "be very rich"] }],
          ex: "Paragraph 3: take risks, self-motivated, products that fit the market." } },
        { k: "q", q: { type: "truefalse", sk: "reading", topic: "facts", read: para(3, P3), prompt: "According to the article, the **most important** characteristic is being able to take risks. *(Hint: First and most importantly…)*", answer: true,
          ex: "*First and most importantly, they should be able to take risks.*" } }
      ] },

      /* ---------------------------------------------------------------- Stage 5 */
      { id: "s5", title: "Independent practice: types and bold words", skill: "vocabulary", about: "The four types (Activity 3, question 4) and the Activity 4 sentences.", steps: [
        { k: "q", q: { type: "match", sk: "reading", topic: "types", read: para(4, P4), prompt: "Match each type of entrepreneurship with its description.",
          pairs: [["lifestyle", "built on interests and passion"], ["home-based", "run from home, not an office"], ["online", "works mostly online"], ["inventors", "build a product and take it to market"]] } },
        { k: "q", q: { type: "mcq", sk: "reading", topic: "types", read: para(4, P4), prompt: "Maryam bakes cakes in her kitchen and sells them to neighbours. Which type is it?",
          options: ["home-based business", "inventors", "online business"],
          why: { inventors: "She doesn't invent a new product.", "online business": "She sells to neighbours, not online." },
          ex: "From home = **home-based**." } },
        { k: "learn", tag: "Activity 4", h: "Complete the sentences", body: ["Use the bold words: **launching, succeed, essential, risks, profit, passion**. Look at the words around each gap to guess the word class (verb, noun, adjective)."] },
        { k: "q", q: { type: "fill", sk: "vocabulary", topic: "bold", prompt: "1 The company is ___ a new model next month.", answer: "launching", ex: "*is* + **launching** (verb -ing)." } },
        { k: "q", q: { type: "fill", sk: "vocabulary", topic: "bold", prompt: "2 He has a strong ___ and interest in starting his own company.", answer: "passion", ex: "*a strong* + **passion** (noun)." } },
        { k: "q", q: { type: "fill", sk: "vocabulary", topic: "bold", prompt: "3 I encourage people to take ___ by experiencing new things in their lives.", answer: "risks", ex: "**take risks**." } },
        { k: "q", q: { type: "fill", sk: "vocabulary", topic: "bold", prompt: "4 Our daily ___ is usually around OMR 500.", answer: "profit", ex: "Money each day = **profit**." } },
        { k: "q", q: { type: "fill", sk: "vocabulary", topic: "bold", prompt: "5 Even in small companies, computers are an ___ tool.", answer: "essential", ex: "*an* + adjective: **essential**." } },
        { k: "q", q: { type: "fill", sk: "vocabulary", topic: "bold", prompt: "6 You will have to work hard if you want to ___ in your business.", answer: "succeed", ex: "*want to* + **succeed** (verb)." } }
      ] },

      /* ---------------------------------------------------------------- Stage 6 */
      { id: "s6", title: "Lesson readiness challenge", skill: "speaking", about: "Mixed check, then your opinion on the quotation (Activity 5) and your favourite type (Activity 3, question 4).", steps: [
        { k: "q", q: { type: "spot", sk: "correction", topic: "bold", sentence: "Hard work is the key to success in your business if you want to success.", wrong: 14, fix: "succeed",
          ex: "*want to* + verb: **succeed** (success is the noun)." } },
        { k: "q", q: { type: "mcq", sk: "speaking", topic: "types", prompt: "*Entrepreneurship is not only about ideas. It's about making ideas happen!* What does it mean?",
          options: ["Having an idea is not enough: you must act and build it.", "Ideas are not important.", "Only rich people can start businesses."],
          why: { "Ideas are not important.": "It says *not **only*** about ideas: ideas matter, but action matters too." },
          ex: "Idea + **action** = entrepreneurship." } },
        { k: "write", h: "Activities 3 and 5: your opinion", body: [
          "Write 60–90 words. Which type of entrepreneurship do you like best, and why? Do you agree that *entrepreneurship is about making ideas happen*? Use at least two bold words (launching, succeed, essential, risks, profit, passion)."
        ], checks: [{ t: "At least 60 words", min: 60 }, { t: "You name a type (lifestyle, home-based, online, inventors)", re: "lifestyle|home-based|home based|online|inventor" }, { t: "You give a reason (because)", re: "because" }, { t: "You use bold words", re: "launch|succeed|essential|risk|profit|passion" }],
          model: "I like online business best, because you can reach customers all over the world and you don't need an expensive shop. I think I could sell my drawings online. I agree with Scott Belsky. Many people have good ideas, but only a few of them start launching a real business. To succeed, you need passion and you must be ready to take risks, even if there is no profit at first." }
      ] }
    ],

    /* ---------------------------------------------------------------- final assessment: no hints, no second tries */
    assess: {
      topics: {
        vocab: { name: "New words and guessing from context", stage: "s2" },
        subheads: { name: "Matching paragraphs and subheadings (Activity 2)", stage: "s3" },
        facts: { name: "Understanding the article (Activity 3)", stage: "s4" },
        types: { name: "Types of entrepreneurship", stage: "s5" },
        bold: { name: "Using the bold words (Activity 4)", stage: "s5" }
      },
      qs: [
        { type: "match", sk: "vocabulary", topic: "vocab", prompt: "Match each word with its meaning.", pairs: [["profit", "money you make"], ["passion", "strong love for something"], ["essential", "very necessary"], ["economy", "a country's money and business"], ["innovation", "a new idea or way"]] },
        { type: "mcq", sk: "reading", topic: "vocab", prompt: "Which one is **not** a way to guess a new word from context?", whyAll: "The Learning Strategy names three ways.", options: ["asking a friend", "a definition", "an example", "a synonym"], ex: "Examples, definitions or synonyms." },
        { type: "match", sk: "reading", topic: "subheads", prompt: "Which subheading goes with each paragraph of the article?", pairs: [["Paragraph 1", "Definition"], ["Paragraph 2", "Importance"], ["Paragraph 3", "Characteristics"], ["Paragraph 4", "Types"]] },
        { type: "mcq", sk: "reading", topic: "subheads", prompt: "A paragraph that starts *There are different kinds of…* is about…", why: { importance: "*different kinds* = types." }, options: ["types", "importance"], ex: "Types." },
        { type: "mcq", sk: "reading", topic: "facts", prompt: "About how many entrepreneurs are there in the world?", whyAll: "Paragraph 1.", options: ["582 million", "13 million", "58 thousand"], ex: "About 582 million." },
        { type: "truefalse", sk: "reading", topic: "facts", prompt: "Entrepreneurship is planning and launching a new business with products or services.", answer: true, ex: "The definition in paragraph 1." },
        { type: "mcq", sk: "reading", topic: "facts", prompt: "How does entrepreneurship boost the economy?", whyAll: "Paragraph 2.", options: ["by giving new or improved products", "by closing old shops", "by lowering prices"], ex: "New or improved products." },
        { type: "truefalse", sk: "reading", topic: "facts", prompt: "Self-motivated entrepreneurs stop when they don't make a profit immediately.", answer: false, ex: "They **keep pushing forward** even without an immediate profit." },
        { type: "mcq", sk: "reading", topic: "types", prompt: "A business built on your interests and passion is…", why: { "an online business": "Online = mostly on the internet." }, options: ["lifestyle entrepreneurship", "an online business"], ex: "Lifestyle." },
        { type: "mcq", sk: "reading", topic: "types", prompt: "People who build a product and get it to the market are called…", whyAll: "The fourth type.", options: ["inventors", "partners", "customers"], ex: "Inventors." },
        { type: "fill", sk: "vocabulary", topic: "bold", prompt: "The company is ___ a new model next month.", answer: "launching", ex: "**launching**." },
        { type: "fill", sk: "vocabulary", topic: "bold", prompt: "Our daily ___ is usually around OMR 500.", answer: "profit", ex: "**profit**." },
        { type: "fill", sk: "vocabulary", topic: "bold", prompt: "Even in small companies, computers are an ___ tool.", answer: "essential", ex: "**essential**." },
        { type: "mcq", sk: "vocabulary", topic: "bold", prompt: "*You will have to work hard if you want to ___ in your business.*", why: { success: "After *want to* use a **verb**: succeed. *Success* is a noun." }, options: ["succeed", "success"], ex: "**succeed**." },
        { type: "fill", sk: "vocabulary", topic: "bold", prompt: "I encourage people to take ___ by experiencing new things.", answer: "risks", ex: "**take risks**." },
        { type: "mcq", sk: "speaking", topic: "facts", prompt: "*It's about making ideas happen!* Which word best describes this?", whyAll: "Making ideas happen = doing.", options: ["action", "dreaming", "money"], ex: "Action." }
      ]
    }
  });
})();
