/* Grade 10B Classbook, Unit 4 Entrepreneurship, Lesson 5: Writing (Classbook pages 46-47).
   Source: English for Me Grade 10 Semester B Classbook, pages 46-47:
     Activity 1 Read and think (an email "Business Financial Assistance Needed!" from Salima, a start-up entrepreneur, to Al Raffd Fund;
       purpose: 1 to send a request (answer), 2 an invitation, 3 a complaint; parts labelled overview, business description, request,
       attachments; facts: selling organic beauty products online; Ta'zeez Programme; official approval; company in Al Duqm;
       brand-new products for men and women from herbal and organic ingredients, good-looking skin, no side effects; expensive machines
       to produce creams sold anywhere in Oman; a loan of OMR 20,000 paid back monthly over five years; attached CV, company file,
       bank statements, papers of approval),
     Activity 2 Read and answer (1 kind of business, 2 what is special about the products, 3 how much she needs, 4 formal or informal),
     Activity 3 Read and match (1 b overview, 2 c business description, 3 d request, 4 a attachments),
     Activity 4 Read and find (a greeting, a request, a polite closing),
     Learning Strategy (a formal request: strong subject line, identify yourself clearly, keep the message focused, use formal language),
     Activity 5 Sort and write (1 I would like to launch my own business selling handicrafts. 2 My company aims to sell Indonesian
       textiles. 3 I am writing to request a financial loan for 5 years. 4 Looking forward to receiving your reply at your earliest
       convenience.),
     Activity 6 Language review (two indefinite pronouns: anything, anywhere; two compound adjectives: e.g. brand-new, good-looking).
   The email is retold in our own words, keeping its structure, facts and the phrases Activities 4 and 6 ask students to find.
   The email address printed in the Classbook is not copied.
   Question shapes (book10/book.js): the first option of a multiple choice is the right one (the player shuffles).
   ex = the rule shown after the answer, why = what is wrong with a chosen option, retry = another question on the same idea, shown after a mistake. */
(function () {
  var E0 = "**Subject:** Business Financial Assistance Needed!";
  var E1 = "Dear Sir/Madam,";
  var E2 = "**[Overview]** My name is Salima and I am a start-up entrepreneur. I am planning to launch an online business selling organic beauty products. I have learnt that Al Raffd Fund supports entrepreneurs through the Ta'zeez Programme, and I would like to benefit from it. I already have official approval, and my company will be in Al Duqm.";
  var E3 = "**[Business description]** My company will offer brand-new beauty products for men and women, made from herbal and organic ingredients. They help keep good-looking skin, with no side effects. I also plan to buy machines so that we can make our own creams and sell them anywhere in Oman.";
  var E4 = "**[Request]** Therefore, I am writing to request financial support to establish my business. I have read your terms and conditions and I hope to get a loan of OMR 20,000, which I will pay back in monthly instalments over five years.";
  var E5 = "**[Attachments]** Please find attached copies of my CV, the company file, bank statements and the approval papers. If you need anything else, please contact me by email.";
  var E6 = "Thanking you in advance and looking forward to hearing from you at your earliest convenience.";
  var E7 = "Yours sincerely,  Salima";
  var MAIL = { title: "Salima's email (retold for EPZ from Classbook page 46)", body: [E0, E1, E2, E3, E4, E5, E6, E7, "*Retold for EPZ, keeping the structure and key phrases. Read the real email in your Classbook, page 46.*"] };

  EPZ_B10.add({
    id: "u4-5",
    title: "Writing",
    skill: "writing",
    intro: "Learn to write a **formal email of request**. Read Salima's email asking a fund for a **loan** to start her business, learn its four parts (**overview, business description, request, attachments**) and the formal phrases for **greetings, requests and polite closings**.",
    goals: [
      "**Activity 1:** say the purpose of the email.",
      "**Activity 2:** answer questions about Salima's business and the language of the email.",
      "**Activity 3:** match the four parts of the email with their descriptions.",
      "**Activities 4 and 5:** find and build formal phrases.",
      "**Activity 6:** find indefinite pronouns and compound adjectives in the email.",
      "Write your own formal request email."
    ],
    ready: "In class you can now explain the purpose and structure of Salima's email, answer the questions, find formal phrases, put the Activity 5 sentences in order and spot the grammar from Lesson 3.",

    words: {
      request: { w: "request", ipa: "rɪˈkwest", pos: "noun / verb", def: "asking for something politely and formally", ar: "طَلَب / يَطلُب", ex: "I am writing to *request* a loan.", pic: "🙏", src: "book" },
      loan: { w: "loan", ipa: "ləʊn", pos: "noun", def: "money that you borrow and must pay back", ar: "قَرض", ex: "She needs a *loan* of OMR 20,000.", pic: "🏦", src: "book" },
      instalments: { w: "instalments", ipa: "ɪnˈstɔːlmənts", pos: "noun (plural)", def: "small parts of a payment that you pay regularly", ar: "أقساط", ex: "I will pay it back in monthly *instalments*.", pic: "🗓️", src: "book", note: "The Classbook spells it *installments* (American spelling)." },
      attachments: { w: "attachments", ipa: "əˈtætʃmənts", pos: "noun (plural)", def: "files you send with an email", ar: "مُرفَقات", ex: "Please find my CV in the *attachments*.", pic: "📎", src: "book" },
      overview: { w: "overview", ipa: "ˈəʊvəvjuː", pos: "noun", def: "a short general description", ar: "نَظرة عامّة", ex: "The *overview* says who she is.", pic: "🔭", src: "book" },
      organic: { w: "organic", ipa: "ɔːˈɡænɪk", pos: "adjective", def: "grown or made without chemicals", ar: "عُضوي", ex: "She sells *organic* beauty products.", pic: "🌿", src: "book" },
      ingredients: { w: "ingredients", ipa: "ɪnˈɡriːdiənts", pos: "noun (plural)", def: "the things that something is made from", ar: "مُكَوِّنات", ex: "Herbal *ingredients* are natural.", pic: "🧴", src: "book" },
      sideeffects: { w: "side effects", ipa: "saɪd ɪˈfekts", pos: "noun (plural)", def: "bad effects that you don't want", ar: "آثار جانِبيّة", ex: "These creams have no *side effects*.", pic: "🚫", src: "book" },
      establish: { w: "establish", ipa: "ɪˈstæblɪʃ", pos: "verb", def: "to start a company or organisation", ar: "يُؤَسِّس", ex: "She wants to *establish* her business in Duqm.", pic: "🏗️", src: "book" },
      formal: { w: "formal", ipa: "ˈfɔːml", pos: "adjective (opposite: informal)", def: "polite and serious, used in official situations", ar: "رَسمي", ex: "Use *formal* language in a request email.", pic: "👔", src: "book" }
    },

    stages: [
      /* ---------------------------------------------------------------- Stage 1 */
      { id: "s1", title: "Lesson introduction", skill: "reading", about: "Activity 1: what kind of email is it?", steps: [
        { k: "learn", tag: "Activity 1", h: "Read and think", body: [
          "Salima wants to start a business, but she needs money. She writes a **formal email** to Al Raffd Fund. What is the purpose of the email?",
          { ul: ["1 To send a request", "2 To send an invitation", "3 To make a complaint"] }
        ] },
        { k: "words", ids: ["request", "loan", "formal"] },
        { k: "q", q: { type: "mcq", sk: "reading", topic: "purpose", prompt: "The subject line is *Business Financial Assistance Needed!* What is the purpose of the email?",
          options: ["to send a request", "to send an invitation", "to make a complaint"],
          why: { "to send an invitation": "She isn't inviting anyone to an event.", "to make a complaint": "She isn't unhappy about a service." },
          ex: "She is **asking for** a loan = a **request**." } }
      ] },

      /* ---------------------------------------------------------------- Stage 2 */
      { id: "s2", title: "Vocabulary", skill: "vocabulary", about: "The words of the email.", steps: [
        { k: "words", ids: ["overview", "attachments", "establish", "instalments"] },
        { k: "q", q: { type: "match", sk: "vocabulary", topic: "vocab", prompt: "Match the words with their meanings.",
          pairs: [["loan", "money you borrow"], ["instalments", "small regular payments"], ["attachments", "files sent with an email"], ["establish", "start a company"], ["overview", "a short general description"]] } },
        { k: "words", ids: ["organic", "ingredients", "sideeffects"] },
        { k: "q", q: { type: "fill", sk: "vocabulary", topic: "vocab", prompt: "These vegetables were grown without chemicals. They're ___ .", answer: "organic",
          ex: "**organic**.",
          retry: { type: "fill", sk: "vocabulary", prompt: "Flour, eggs and sugar are the ___ of a cake.", answer: "ingredients", ex: "**ingredients**." } } }
      ] },

      /* ---------------------------------------------------------------- Stage 3 */
      { id: "s3", title: "Reading Salima's email", skill: "reading", about: "Read the email and answer the Activity 2 questions.", steps: [
        { k: "read", tag: "Page 46", h: "Business Financial Assistance Needed!", body: [E0, E1, E2, E3, E4, E5, E6, E7], src: "Retold for EPZ, keeping the structure and key phrases. Read the real email on page 46." },
        { k: "q", q: { type: "mcq", sk: "reading", topic: "details", read: MAIL, prompt: "Question 1: What kind of business does Salima want to start?",
          options: ["selling organic beauty products online", "a beauty salon in Muscat", "a farm for herbs"],
          whyAll: "Read the overview.", ex: "An **online** business selling **organic beauty products**." } },
        { k: "q", q: { type: "sort", sk: "reading", topic: "details", read: MAIL, prompt: "Question 2: What is special about her products? Sort the ideas.",
          groups: [{ name: "In the email", items: ["brand-new", "for men and women", "herbal and organic ingredients", "no side effects"] }, { name: "Not in the email", items: ["very cheap", "made in Indonesia"] }],
          ex: "Brand-new, for men and women, herbal and organic, no side effects." } },
        { k: "q", q: { type: "mcq", sk: "reading", topic: "details", read: MAIL, prompt: "Question 3: How much does she need to launch her business?",
          options: ["OMR 20,000", "OMR 2,000", "OMR 5,000"], whyAll: "Read the request part.",
          ex: "A loan of **OMR 20,000**, paid back over **five years**." } },
        { k: "q", q: { type: "mcq", sk: "reading", topic: "formal", read: MAIL, prompt: "Question 4: Is the language formal or informal?",
          options: ["formal, e.g. Dear Sir/Madam, Yours sincerely", "informal, e.g. Hi, See you"],
          why: { "informal, e.g. Hi, See you": "The email doesn't use *Hi* or *See you*." },
          ex: "**Formal**: *Dear Sir/Madam, I would like to, Please find attached, Yours sincerely*." } }
      ] },

      /* ---------------------------------------------------------------- Stage 4 */
      { id: "s4", title: "Guided practice: the structure", skill: "writing", about: "Activities 3 and 4 and the Learning Strategy, with hints.", steps: [
        { k: "learn", tag: "Activity 3", h: "The four parts", body: [
          { table: [["Part", "What it does"], ["overview", "who you are, the purpose and the location of the company"], ["business description", "what the business is and how it helps customers"], ["request", "how much money and how long to pay it back"], ["attachments", "the documents sent with the email"]] }
        ] },
        { k: "q", q: { type: "match", sk: "writing", topic: "structure", prompt: "Activity 3: match the descriptions with the parts.",
          pairs: [["general information about the entrepreneur, purpose and location", "overview"], ["the nature of the business and how it helps customers", "business description"], ["the money required and the repayment period", "request"], ["the documents sent with the email", "attachments"]] } },
        { k: "q", q: { type: "mcq", sk: "writing", topic: "phrases", read: MAIL, prompt: "Activity 4: Find a **greeting**. *(Hint: the first line.)*",
          options: ["Dear Sir/Madam,", "Yours sincerely,", "Please find attached…"],
          why: { "Yours sincerely,": "That's the closing.", "Please find attached…": "That's the attachments part." },
          ex: "**Dear Sir/Madam** = formal greeting when you don't know the name." } },
        { k: "q", q: { type: "mcq", sk: "writing", topic: "phrases", read: MAIL, prompt: "Activity 4: Find a **request**. *(Hint: I am writing to…)*",
          options: ["I am writing to request financial support to establish my business.", "My name is Salima.", "These products can help keep good-looking skin."],
          whyAll: "Look for the verb *request*.", ex: "**I am writing to request…**" } },
        { k: "q", q: { type: "mcq", sk: "writing", topic: "phrases", read: MAIL, prompt: "Activity 4: Find a **polite closing**. *(Hint: near the end.)*",
          options: ["Thanking you in advance and looking forward to hearing from you…", "I have read your terms and conditions.", "My company will be in Al Duqm."],
          whyAll: "Read the last lines.", ex: "**Thanking you in advance… / Looking forward to hearing from you… / Yours sincerely**." } },
        { k: "learn", tag: "Learning Strategy", h: "Writing a formal request", body: [
          { ul: ["have a **strong subject line**", "**identify yourself** clearly", "keep the message **focused**", "use **formal language**"] },
          { table: [["Informal ✗", "Formal ✓"], ["Hi!", "Dear Sir/Madam,"], ["I want…", "I would like to… / I am writing to request…"], ["Here are my papers.", "Please find attached…"], ["Bye! Write soon!", "Looking forward to hearing from you. Yours sincerely,"]] }
        ] }
      ] },

      /* ---------------------------------------------------------------- Stage 5 */
      { id: "s5", title: "Independent practice: build formal sentences", skill: "writing", about: "Activities 5 and 6.", steps: [
        { k: "q", q: { type: "build", sk: "building", topic: "phrases", prompt: "Activity 5, sentence 1.", answer: "I would like to launch my own business selling handicrafts.", ex: "**I would like to** + verb." } },
        { k: "q", q: { type: "build", sk: "building", topic: "phrases", prompt: "Activity 5, sentence 2.", answer: "My company aims to sell Indonesian textiles.", ex: "**aims to** + verb." } },
        { k: "q", q: { type: "build", sk: "building", topic: "phrases", prompt: "Activity 5, sentence 3.", answer: "I am writing to request a financial loan for 5 years.", ex: "**I am writing to request…**" } },
        { k: "q", q: { type: "build", sk: "building", topic: "phrases", prompt: "Activity 5, sentence 4.", answer: "Looking forward to receiving your reply at your earliest convenience.", ex: "*Looking forward to* + verb-**ing**." } },
        { k: "q", q: { type: "find", sk: "grammar", topic: "review", text: E3 + " " + E5, prompt: "Activity 6: tap the two **indefinite pronouns**.", answer: ["anywhere", "anything"],
          ex: "**anywhere** in Oman, **anything** else (Lesson 3)." } },
        { k: "q", q: { type: "mcq", sk: "grammar", topic: "review", read: MAIL, prompt: "Activity 6: Which two are **compound adjectives** from the email?",
          options: ["brand-new, good-looking", "organic, herbal", "monthly, financial"],
          whyAll: "Compound adjectives are made of two words, joined with a hyphen.", ex: "**brand-new**, **good-looking** (also *start-up*)." } },
        { k: "q", q: { type: "spot", sk: "correction", topic: "formal", sentence: "Looking forward to hear from you.", wrong: 3, fix: "hearing",
          ex: "*Looking forward to* + verb-**ing**: *hearing*." } }
      ] },

      /* ---------------------------------------------------------------- Stage 6 */
      { id: "s6", title: "Lesson readiness challenge", skill: "writing", about: "Write your own formal request email.", steps: [
        { k: "q", q: { type: "order", sk: "writing", topic: "structure", prompt: "Put the parts of a formal request email in order.",
          items: ["subject line", "Dear Sir/Madam,", "overview", "business description", "request", "attachments", "polite closing and Yours sincerely"],
          ex: "Subject → greeting → overview → description → request → attachments → closing." } },
        { k: "q", q: { type: "mcq", sk: "writing", topic: "formal", prompt: "Which sentence is **formal**?",
          options: ["I would be grateful if you could send me more information.", "Send me the info, OK?", "Hey, what's up?"],
          whyAll: "Formal = polite and serious.", ex: "*I would be grateful if you could…*" } },
        { k: "write", h: "Your formal request", body: [
          "Write a formal email (100–150 words) to a fund asking for a loan for **your** business idea. Use the four parts: **overview, business description, request, attachments**, a formal greeting and a polite closing."
        ], checks: [{ t: "At least 100 words", min: 100 }, { t: "Formal greeting (Dear Sir/Madam)", re: "Dear (Sir|Madam|Mr|Ms)" }, { t: "A request (I am writing to request / I would like)", re: "writing to request|I would like" }, { t: "Attachments (Please find attached)", re: "attached|attachment" }, { t: "Polite closing (Yours sincerely / faithfully / Looking forward)", re: "Yours sincerely|Yours faithfully|Looking forward" }],
          model: "Subject: Request for a Start-up Loan\n\nDear Sir/Madam,\n\nMy name is Hamad and I am a young entrepreneur from Nizwa. I would like to launch a business making high-quality date sweets.\n\nMy company will sell healthy, home-made sweets with no added sugar. They will be sold in shops and online anywhere in Oman.\n\nI am writing to request a loan of OMR 8,000 to buy kitchen machines. I will pay it back in monthly instalments over four years.\n\nPlease find attached my CV, my business plan and my bank statements. If you need anything else, please contact me.\n\nThanking you in advance and looking forward to hearing from you.\n\nYours sincerely,\nHamad" }
      ] }
    ],

    /* ---------------------------------------------------------------- final assessment: no hints, no second tries */
    assess: {
      topics: {
        vocab: { name: "Email words (loan, instalments, attachments, organic…)", stage: "words" },
        purpose: { name: "The purpose of the email (Activity 1)", stage: "s1" },
        details: { name: "Understanding the email (Activity 2)", stage: "s3" },
        structure: { name: "The four parts of the email (Activity 3)", stage: "s4" },
        phrases: { name: "Formal phrases (Activities 4 and 5)", stage: "s5" },
        formal: { name: "Formal language (Learning Strategy)", stage: "s4" },
        review: { name: "Language review (Activity 6)", stage: "s5" }
      },
      qs: [
        { type: "match", sk: "vocabulary", topic: "vocab", prompt: "Match each email word with its meaning.", pairs: [["loan", "money you borrow"], ["instalments", "regular small payments"], ["organic", "made without chemicals"], ["side effects", "bad unwanted effects"], ["establish", "start a company"]] },
        { type: "mcq", sk: "reading", topic: "purpose", prompt: "Why did Salima write the email?", why: { "to complain about the fund": "She isn't complaining." }, options: ["to request a loan", "to complain about the fund"], ex: "A request." },
        { type: "mcq", sk: "reading", topic: "details", prompt: "Where will Salima's company be?", whyAll: "Read the overview.", options: ["Al Duqm", "Muscat", "Sohar"], ex: "Al Duqm." },
        { type: "truefalse", sk: "reading", topic: "details", prompt: "Salima will pay the loan back over five years.", answer: true, ex: "Monthly instalments over five years." },
        { type: "mcq", sk: "reading", topic: "details", prompt: "Why does she want to buy machines?", whyAll: "Read the business description.", options: ["to make her own creams", "to clean the shop", "to print T-shirts"], ex: "To produce their own creams." },
        { type: "match", sk: "writing", topic: "structure", prompt: "Match each part of the email with what it contains.", pairs: [["overview", "who you are and the purpose"], ["business description", "what the business offers"], ["request", "amount and repayment period"], ["attachments", "documents sent with it"]] },
        { type: "mcq", sk: "writing", topic: "structure", prompt: "Which part says *I hope to get a loan of OMR 20,000*?", why: { overview: "The overview introduces you." }, options: ["request", "overview"], ex: "The request." },
        { type: "mcq", sk: "writing", topic: "phrases", prompt: "Which is a **polite closing**?", whyAll: "It comes at the end.", options: ["Yours sincerely,", "Dear Sir/Madam,", "My name is Salima."], ex: "Yours sincerely." },
        { type: "fill", sk: "writing", topic: "phrases", prompt: "I am writing to ___ a financial loan for 5 years.", answer: "request", ex: "**request**." },
        { type: "build", sk: "building", topic: "phrases", prompt: "Build the sentence.", answer: "Please find attached a copy of my CV.", ex: "**Please find attached…**" },
        { type: "mcq", sk: "writing", topic: "formal", prompt: "Which is **not** advice from the Learning Strategy?", whyAll: "The four tips: subject line, identify yourself, focused, formal.", options: ["use lots of emojis", "have a strong subject line", "identify yourself clearly"], ex: "No emojis in formal emails!" },
        { type: "mcq", sk: "writing", topic: "formal", prompt: "Choose the formal sentence.", why: { "I want money, please.": "Too direct for a formal email." }, options: ["I would like to request financial support.", "I want money, please."], ex: "*I would like to request…*" },
        { type: "spot", sk: "correction", topic: "formal", sentence: "I look forward to hear from you.", wrong: 4, fix: "hearing", ex: "*look forward to* + **-ing**." },
        { type: "mcq", sk: "grammar", topic: "review", prompt: "Which word in *sold anywhere in Oman* is an indefinite pronoun?", whyAll: "some-/any-/no-/every- + where/one/thing", options: ["anywhere", "sold", "Oman"], ex: "**anywhere**." },
        { type: "mcq", sk: "grammar", topic: "review", prompt: "Which is a compound adjective?", whyAll: "Two words joined with a hyphen.", options: ["brand-new", "organic", "expensive"], ex: "**brand-new**." },
        { type: "fill", sk: "grammar", topic: "review", prompt: "If you require ___ else, please contact me. (a thing, in a conditional/question idea)", answer: "anything", ex: "**anything** else." }
      ]
    }
  });
})();
