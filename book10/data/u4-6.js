/* Grade 10B Classbook, Unit 4 Entrepreneurship, Lesson 6: Project (Classbook pages 48-49).
   Source: English for Me Grade 10 Semester B Classbook, pages 48-49:
     Activity 1 Read and match (Salima's team present their business pitch to investors; slides a-e with sections
       1 entrepreneur's identity, 2 product benefits, 3 risks and solutions, 4 product information, 5 funding;
       slide a: suitable for everyone, healthy for the skin, no chemicals, no side effects (Beauty Products);
       slide b: GO organic beauty products, available in Oman, Paris, London, Berlin, Kuwait;
       slide c: a business card: Salima Al Maskari, Director, email, Beauty Products, Made in Oman;
       slide d: funding from Al Raffd Fund, amount OMR 20,000, payment method 5 years in monthly installments;
       slide e: risks: expensive to buy machines, not all ingredients available, ingredients expire quickly;
       solutions: get funding, make own products to avoid possible risks;
       then listen to Salima's presentation and check),
     Activity 2 Plan (questions: name, aim, business card, benefits, risks and solutions, funding and amount, marketing),
     Activity 3 Do a project (design a business pitch on slides or a poster; every member presents; a model poster:
       "Our Product: Beauty Products, Aim: selling organic products locally and internationally", advantages, risks, solution),
     Learning Strategy (a business pitch: slides that cover the background of the product or service; short and focused),
     Tips for Giving Presentations (speak clearly, pause regularly, keep it simple, make eye contact, use your own words to give more
       details, practise before, use notes, open body language, do not read from slides, relax and smile, only main points on slides),
     Activity 4 Present (present to classmates, listen and ask questions).
   The Activity 1 matches are not printed in the Classbook (they are checked with the audio); each slide's content clearly shows its
   section, so the lesson explains the match from the slide content. The slides' facts are from the Classbook picture.
   Question shapes (book10/book.js): the first option of a multiple choice is the right one (the player shuffles).
   ex = the rule shown after the answer, why = what is wrong with a chosen option, retry = another question on the same idea, shown after a mistake. */
(function () {
  var SLIDES = { title: "Salima's pitch slides (from Classbook page 48)", body: [
    "**Slide a:** suitable for everyone · healthy for the skin · no chemicals · no side effects",
    "**Slide b:** GO organic Beauty Products · available in Oman, Paris, London, Berlin, Kuwait",
    "**Slide c:** Salima Al Maskari, Director · email · Beauty Products · Made in Oman",
    "**Slide d:** Funding from: Al Raffd Fund · Amount: OMR 20,000 · Payment method: 5 years in monthly instalments",
    "**Slide e:** ✗ expensive to buy machines ✗ not all ingredients available ✗ ingredients expire quickly ✓ get funding ✓ make own products to avoid possible risks"
  ] };
  // written for EPZ: a model pitch for the readiness challenge
  var PITCH = { title: "Model pitch: Fit Bites (written for EPZ, not from the Classbook)", body: [
    "Good morning, everyone. We are **Fit Bites**, and our aim is to sell healthy school snacks.",
    "**Benefits:** our snacks are made from dates, nuts and oats. They have no added sugar and give students energy for the whole day.",
    "**Risks and solutions:** dates are expensive in some months, so we will buy them in the harvest season and store them. Some students don't like healthy food, so we will offer free samples.",
    "**Funding:** we need OMR 3,000 for a kitchen machine. We will ask the school's parents' council for a loan and pay it back in one year.",
    "**Marketing:** we will use Instagram and posters in the school canteen. Thank you! Are there any questions?"
  ] };

  EPZ_B10.add({
    id: "u4-6",
    title: "Project",
    skill: "speaking",
    intro: "The final project of the book! Study **Salima's business pitch** (five slides for investors), then plan and present **your own business pitch** with your group: name, aim, benefits, risks and solutions, funding and marketing.",
    goals: [
      "**Activity 1:** match Salima's five slides with the sections of a pitch.",
      "**Activity 2:** plan your pitch with seven questions.",
      "**Activity 3:** design slides or a poster; keep it short and focused (Learning Strategy).",
      "**Tips:** give a clear, confident presentation.",
      "**Activity 4:** present, listen and ask questions."
    ],
    ready: "In class you can now match Salima's slides, check them as you listen, plan your group's pitch with the seven questions and give a clear presentation using the tips.",

    words: {
      pitch: { w: "business pitch", ipa: "ˈbɪznəs pɪtʃ", pos: "noun", def: "a short presentation to persuade people to support or invest in your business", ar: "عَرض تَقديمي لِمَشروع", ex: "Salima's team gave a *business pitch* to investors.", pic: "📊", src: "book" },
      investor: { w: "investor", ipa: "ɪnˈvestə", pos: "noun", def: "a person who gives money to a business, hoping to get more back later", ar: "مُستَثمِر", ex: "The *investors* liked her idea.", pic: "💼", src: "book" },
      slide: { w: "slide", ipa: "slaɪd", pos: "noun", def: "one page of a computer presentation", ar: "شَريحة", ex: "Put only the main points on your *slides*.", pic: "🖥️", src: "book" },
      benefit: { w: "benefit", ipa: "ˈbenɪfɪt", pos: "noun", def: "a good effect or advantage", ar: "فائِدة", ex: "A *benefit* of the cream: it's healthy for the skin.", pic: "➕", src: "book" },
      solution: { w: "solution", ipa: "səˈluːʃn", pos: "noun", def: "a way to solve a problem", ar: "حَلّ", ex: "The *solution* is to get funding.", pic: "🔑", src: "book" },
      expire: { w: "expire", ipa: "ɪkˈspaɪə", pos: "verb", def: "to stop being good to use after a certain date", ar: "تَنتَهي صَلاحيَّتُه", ex: "Natural ingredients *expire* quickly.", pic: "⏳", src: "book" },
      identity: { w: "identity", ipa: "aɪˈdentəti", pos: "noun", def: "who someone is: name, job, contact details", ar: "هُويّة", ex: "The business card shows the entrepreneur's *identity*.", pic: "🪪", src: "book" },
      eyecontact: { w: "eye contact", ipa: "aɪ ˈkɒntækt", pos: "noun", def: "looking directly at the people you are talking to", ar: "التَّواصُل البَصَري", ex: "Make *eye contact* with the audience.", pic: "👁️", src: "book" },
      bodylanguage: { w: "body language", ipa: "ˈbɒdi ˌlæŋɡwɪdʒ", pos: "noun", def: "how your body, face and hands show your feelings", ar: "لُغة الجَسَد", ex: "Have open *body language*: don't cross your arms.", pic: "🧍", src: "book" }
    },

    stages: [
      /* ---------------------------------------------------------------- Stage 1 */
      { id: "s1", title: "Lesson introduction", skill: "speaking", about: "What a business pitch is.", steps: [
        { k: "learn", tag: "Unit 4: Entrepreneurship", h: "Your final project", body: [
          "Remember Salima from Lesson 5? Her team now presents a **business pitch** to **investors**: a short set of slides to persuade them to support the business. Then **your** group designs and presents a pitch for your own product or service.",
          { cards: [["🪪", "Who you are", "identity"], ["📦", "Product", "information"], ["➕", "Benefits", "why it's good"], ["⚠️", "Risks", "and solutions"], ["💰", "Funding", "how much, from where"]] }
        ] },
        { k: "words", ids: ["pitch", "investor", "slide"] },
        { k: "q", q: { type: "mcq", sk: "vocabulary", topic: "vocab", prompt: "Who are Salima's team presenting to?",
          options: ["investors", "customers in a shop", "their teachers"],
          whyAll: "Read the Activity 1 instruction.", ex: "*Salima's team are presenting their project to some **investors**.*" } }
      ] },

      /* ---------------------------------------------------------------- Stage 2 */
      { id: "s2", title: "Vocabulary", skill: "vocabulary", about: "The words of the pitch and the presentation tips.", steps: [
        { k: "words", ids: ["benefit", "solution", "expire", "identity"] },
        { k: "q", q: { type: "match", sk: "vocabulary", topic: "vocab", prompt: "Match each pitch word with its meaning.",
          pairs: [["benefit", "a good effect"], ["solution", "a way to solve a problem"], ["expire", "stop being good to use"], ["identity", "who someone is"], ["investor", "gives money to a business"]] } },
        { k: "words", ids: ["eyecontact", "bodylanguage"] },
        { k: "q", q: { type: "fill", sk: "vocabulary", topic: "vocab", prompt: "Look at your audience when you speak: make eye ___ .", answer: "contact",
          ex: "**eye contact**.",
          retry: { type: "fill", sk: "vocabulary", prompt: "Milk ___ quickly, so check the date. (stops being good)", answer: "expires", ex: "**expires**." } } }
      ] },

      /* ---------------------------------------------------------------- Stage 3 */
      { id: "s3", title: "Salima's pitch", skill: "reading", about: "Activity 1: match the slides with the sections.", steps: [
        { k: "read", tag: "Activity 1, page 48", h: "Salima's five slides", body: SLIDES.body, src: "From the slides on page 48 of your Classbook." },
        { k: "learn", tag: "Activity 1", h: "How to match", body: [
          "Ask: what **kind of information** is on the slide?",
          { ul: ["a name, a job and an email → **entrepreneur's identity** (a business card)", "good things about the product → **product benefits**", "what it is and where you can buy it → **product information**", "problems ✗ and answers ✓ → **risks and solutions**", "money, a fund and payment → **funding**"] },
          { note: "In class you listen to Salima's presentation to **check** your answers." }
        ] },
        { k: "q", q: { type: "match", sk: "reading", topic: "slides", read: SLIDES, prompt: "Match each slide with its section.",
          pairs: [["slide a", "product benefits"], ["slide b", "product information"], ["slide c", "entrepreneur's identity"], ["slide d", "funding"], ["slide e", "risks and solutions"]] } },
        { k: "q", q: { type: "mcq", sk: "reading", topic: "slides", read: SLIDES, prompt: "Where can you buy Salima's products, according to slide b?",
          options: ["Oman, Paris, London, Berlin and Kuwait", "only in Oman", "only online"],
          whyAll: "Read slide b.", ex: "Oman, Paris, London, Berlin, Kuwait." } },
        { k: "q", q: { type: "sort", sk: "reading", topic: "slides", read: SLIDES, prompt: "Slide e: risks or solutions?",
          groups: [{ name: "Risks", items: ["expensive to buy machines", "not all ingredients available", "ingredients expire quickly"] }, { name: "Solutions", items: ["get funding", "make own products"] }],
          ex: "✗ = risks, ✓ = solutions." } }
      ] },

      /* ---------------------------------------------------------------- Stage 4 */
      { id: "s4", title: "Guided practice: plan your pitch", skill: "speaking", about: "Activity 2: the seven planning questions, with hints.", steps: [
        { k: "learn", tag: "Activity 2", h: "Plan", body: [
          { ul: ["**1** What is the name of your product/service?", "**2** What is its aim?", "**3** What will you include in your business card?", "**4** What are the benefits?", "**5** Does it have any risks? Suggest solutions.", "**6** Where will you get funding from? How much do you need?", "**7** How would you market it?"] }
        ] },
        { k: "q", q: { type: "match", sk: "speaking", topic: "plan", prompt: "Match each planning question with a good answer. *(Hint: think about the type of information.)*",
          pairs: [["What is the aim?", "to sell healthy snacks to students"], ["What are the benefits?", "no added sugar and lots of energy"], ["Any risks?", "dates are expensive in some months"], ["Where will you get funding?", "a loan from the parents' council"], ["How would you market it?", "Instagram and posters"]] } },
        { k: "q", q: { type: "mcq", sk: "speaking", topic: "plan", prompt: "What should a **business card** include? *(Hint: look at slide c.)*",
          options: ["your name, job title, contact details and the business name", "the risks of the product", "the amount of the loan"],
          why: { "the risks of the product": "Risks go on their own slide.", "the amount of the loan": "That's the funding slide." },
          ex: "Slide c: name, **Director**, email, Beauty Products." } },
        { k: "q", q: { type: "mcq", sk: "speaking", topic: "plan", prompt: "A risk: *our ingredients expire quickly*. Which is a good **solution**? *(Hint: it must fix the problem.)*",
          options: ["Buy small amounts often and make products to order.", "Buy lots of ingredients at once.", "Don't tell customers."],
          why: { "Buy lots of ingredients at once.": "That makes the problem worse!", "Don't tell customers.": "That's not honest, and doesn't solve it." },
          ex: "A solution must **reduce** the risk." } }
      ] },

      /* ---------------------------------------------------------------- Stage 5 */
      { id: "s5", title: "Independent practice: presenting", skill: "speaking", about: "The Learning Strategy and the Tips for Giving Presentations.", steps: [
        { k: "learn", tag: "Learning Strategy and Tips", h: "Giving a good presentation", body: [
          "**Learning Strategy:** a business pitch has slides that cover the **background** of your product or service. Keep it **short and focused**.",
          { table: [["Do ✓", "Don't ✗"], ["speak clearly and pause regularly", "read from your slides"], ["make eye contact", "fill slides with long text"], ["use your own words to give more details", "cross your arms or look at the floor"], ["practise first and use notes", "rush"], ["relax and smile", "make it complicated"]] }
        ] },
        { k: "q", q: { type: "sort", sk: "speaking", topic: "tips", prompt: "Good or bad presentation habits?",
          groups: [{ name: "Good", items: ["Make eye contact.", "Pause regularly.", "Put only the main points on slides.", "Practise before the presentation."] }, { name: "Bad", items: ["Read every word from the slides.", "Speak very fast.", "Look at the floor."] }],
          ex: "The tips on page 49." } },
        { k: "q", q: { type: "mcq", sk: "speaking", topic: "tips", prompt: "Your slide says *no side effects*. What should you **say**?",
          options: ["Use your own words to give more details: \"Our creams are natural, so they won't hurt your skin.\"", "Read \"no side effects\" and stop.", "Say nothing and show the next slide."],
          whyAll: "The tips say: use your own words to give more details.", ex: "Slides = main points; **you** add the details." } },
        { k: "q", q: { type: "truefalse", sk: "speaking", topic: "tips", prompt: "In Activity 3, only the group leader should present.", answer: false,
          ex: "*Each member of your group has to participate in the presentation.*" } },
        { k: "q", q: { type: "spot", sk: "correction", topic: "plan", sentence: "Our product are suitable for everyone.", wrong: 2, fix: "is",
          ex: "*Our product **is**…* (singular)." } }
      ] },

      /* ---------------------------------------------------------------- Stage 6 */
      { id: "s6", title: "Lesson readiness challenge", skill: "speaking", about: "Study a model pitch, then write your own pitch script.", steps: [
        { k: "read", tag: "Model", h: "Fit Bites", body: PITCH.body },
        { k: "q", q: { type: "order", sk: "speaking", topic: "plan", read: PITCH, prompt: "Put the parts of the Fit Bites pitch in order.",
          items: ["name and aim", "benefits", "risks and solutions", "funding", "marketing and questions"],
          ex: "This follows the Activity 2 questions." } },
        { k: "q", q: { type: "mcq", sk: "speaking", topic: "presenting", prompt: "Activity 4: after a classmate's presentation, what should you do?",
          options: ["Ask a question about their product or service.", "Leave the room.", "Talk to your friend."],
          whyAll: "Read Activity 4.", ex: "*Listen to your classmates' presentations and ask questions.*" } },
        { k: "write", h: "Your pitch script", body: [
          "Write the script for your group's business pitch (100–150 words). Answer the Activity 2 questions: name and aim, benefits, risks and solutions, funding (where from and how much) and marketing. End by inviting questions."
        ], checks: [{ t: "At least 100 words", min: 100 }, { t: "Benefits", re: "benefit|healthy|cheap|help|useful|good for" }, { t: "Risks and a solution", re: "risk[\\s\\S]*solution|risk[\\s\\S]*(so we|we will)|problem[\\s\\S]*(so we|we will)" }, { t: "Funding (OMR / loan / fund)", re: "OMR|loan|fund" }, { t: "Marketing", re: "market|Instagram|social media|poster|advert" }],
          model: "Good morning, everyone. We are Smart Bags, and our aim is to sell school bags with a solar charger for phones.\n\nThe benefits are clear: students can charge their phones on the way home, and the bags are light and waterproof.\n\nThere are two risks. First, solar panels are expensive, so we will buy them in large numbers to get a better price. Second, some parents may think the bags are too heavy, so we will use light materials.\n\nFor funding, we need OMR 5,000. We will ask a youth fund for a loan and pay it back in monthly instalments over two years.\n\nFor marketing, we will use Instagram and give a free bag to the best student in each school. Thank you for listening. Are there any questions?" }
      ] }
    ],

    /* ---------------------------------------------------------------- final assessment: no hints, no second tries */
    assess: {
      topics: {
        vocab: { name: "Pitch words (investor, benefit, solution, expire…)", stage: "words" },
        slides: { name: "Salima's slides (Activity 1)", stage: "s3" },
        plan: { name: "Planning a pitch (Activity 2)", stage: "s4" },
        tips: { name: "Tips for giving presentations", stage: "s5" },
        presenting: { name: "Presenting and asking questions (Activities 3 and 4)", stage: "s6" }
      },
      qs: [
        { type: "match", sk: "vocabulary", topic: "vocab", prompt: "Match each word with its meaning.", pairs: [["investor", "gives money to a business"], ["benefit", "a good effect"], ["solution", "a way to solve a problem"], ["expire", "stop being good to use"], ["slide", "one page of a presentation"]] },
        { type: "fill", sk: "vocabulary", topic: "vocab", prompt: "A short presentation to persuade investors is a business ___ .", answer: "pitch", ex: "**pitch**." },
        { type: "mcq", sk: "reading", topic: "slides", prompt: "A slide with a name, a job title and an email shows the…", why: { "product benefits": "Benefits describe the product." }, options: ["entrepreneur's identity", "product benefits"], ex: "Identity (a business card)." },
        { type: "mcq", sk: "reading", topic: "slides", prompt: "*Suitable for everyone, healthy for the skin, no chemicals.* Which section is this?", whyAll: "Good things about the product.", options: ["product benefits", "funding", "risks and solutions"], ex: "Product benefits (slide a)." },
        { type: "mcq", sk: "reading", topic: "slides", prompt: "How much funding does Salima's team need?", whyAll: "Slide d.", options: ["OMR 20,000", "OMR 2,000", "OMR 200,000"], ex: "OMR 20,000 from Al Raffd Fund." },
        { type: "truefalse", sk: "reading", topic: "slides", prompt: "One risk on slide e is that ingredients expire quickly.", answer: true, ex: "✗ ingredients expire quickly." },
        { type: "mcq", sk: "reading", topic: "slides", prompt: "Which is a **solution** on slide e?", why: { "expensive to buy machines": "That's a risk (✗)." }, options: ["make own products to avoid possible risks", "expensive to buy machines"], ex: "✓ solutions: get funding, make own products." },
        { type: "mcq", sk: "speaking", topic: "plan", prompt: "Which is **not** one of the Activity 2 planning questions?", whyAll: "The seven questions: name, aim, business card, benefits, risks, funding, marketing.", options: ["How old are the group members?", "Where will you get funding from?", "How would you market your product?"], ex: "Age isn't part of a pitch." },
        { type: "mcq", sk: "speaking", topic: "plan", prompt: "*We will use Instagram and posters.* This answers…", why: { "What is the aim?": "The aim is what the business wants to do." }, options: ["How would you market your product?", "What is the aim?"], ex: "Marketing." },
        { type: "fill", sk: "speaking", topic: "plan", prompt: "Risk: machines are expensive. ___ : get funding.", answer: "Solution", ex: "**Solution**." },
        { type: "mcq", sk: "speaking", topic: "tips", prompt: "What should you put on your slides?", why: { "every word you will say": "Then you'll just read from them!" }, options: ["only the main points", "every word you will say"], ex: "Only the main points." },
        { type: "sort", sk: "speaking", topic: "tips", prompt: "Which are tips from page 49?", groups: [{ name: "Tip", items: ["Relax and smile.", "Use notes to help you.", "Keep it simple."] }, { name: "Not a tip", items: ["Read from the slides.", "Turn your back to the audience."] }], ex: "Page 49 tips." },
        { type: "mcq", sk: "speaking", topic: "tips", prompt: "*Open body language* means…", whyAll: "Think about arms and face.", options: ["standing in a relaxed, friendly way, facing the audience", "opening the window", "talking very loudly"], ex: "Relaxed and friendly." },
        { type: "mcq", sk: "speaking", topic: "presenting", prompt: "Who presents in Activity 3?", why: { "only the best speaker": "Every member must participate." }, options: ["every member of the group", "only the best speaker"], ex: "Every member." },
        { type: "spot", sk: "correction", topic: "presenting", sentence: "Are there any question from the audience?", wrong: 3, fix: "questions", ex: "*any* + plural in questions: *any **questions***." },
        { type: "mcq", sk: "speaking", topic: "presenting", prompt: "According to the Learning Strategy, a business pitch should be…", whyAll: "Read the Learning Strategy.", options: ["short and focused", "long and detailed", "without slides"], ex: "Short and focused." }
      ]
    }
  });
})();
