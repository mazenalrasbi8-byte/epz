/* Grade 10B Classbook, Unit 4 Entrepreneurship, Lesson 1: Overview (Classbook pages 38-39).
   Source: English for Me Grade 10 Semester B Classbook, pages 38-39:
     Activity 1 Read and match (illustrations a-h with the words partners, plan, risk, funding, idea, target, marketing, launch;
       the pictures show: a a brain with gears and a light bulb, b a target with an arrow, c a rocket taking off, d a handshake,
       e documents with charts, f a hand holding a money bag marked OMR, g a megaphone with media icons, h a warning sign),
     Activity 2 Listen and answer (three people talk about their experiences in business; match each speaker with the aspects of Activity 1),
     Activity 3 Read and discuss (the text "Entrepreneurship" with words in bold; questions: 1 What does 'entrepreneurship' mean?
       2 What should entrepreneurs have in order to succeed? 3 What do some entrepreneurs need to start their own business?;
       then discuss the meanings of the words in bold),
     Activity 4 Discuss (imagine you have a great idea to start your own business: what type of business would it be and why?).
   The Activity 1 answers are not printed in the Classbook; the lesson matches each word with the picture that clearly shows it.
   The speakers in Activity 2 are only on the class audio, so their answers are not given; listening is practised with
   short talks written for EPZ that the app reads aloud.
   The text in Activity 3 is retold in our own words; its facts are kept.
   Question shapes (book10/book.js): the first option of a multiple choice is the right one (the player shuffles).
   ex = the rule shown after the answer, why = what is wrong with a chosen option, retry = another question on the same idea, shown after a mistake. */
(function () {
  var TXT = "Entrepreneurship means starting any kind of business with creative ideas and taking risks. The people who run these businesses are entrepreneurs. To succeed, they need some qualities: they should be ambitious and confident, and ready to face challenges. They should know how to persuade customers, and have soft skills such as leadership, self-motivation and flexibility. Some new (startup) entrepreneurs might need financial funding to launch their products or services.";
  var READ = { title: "Entrepreneurship (retold for EPZ from Classbook page 39)", body: [TXT, "*Retold in different words for EPZ. Read the real text in your Classbook, page 39.*"] };
  // written for EPZ (not the class audio)
  var T1 = "Salma: When I started my bakery, my biggest problem was money. I didn't have enough, so I asked the bank for a loan. Without that funding, I couldn't have opened the shop.";
  var T2 = "Yousuf: My friend and I started a phone repair business together. We work as partners: he does the repairs and I talk to the customers. We share everything, the work and the profit.";
  var T3 = "Rashid: Before we opened our café, we wrote down everything: the costs, the menu, the prices and our goals for the first year. A good plan helped us a lot.";

  EPZ_B10.add({
    id: "u4-1",
    title: "Overview",
    skill: "vocabulary",
    intro: "Welcome to **Unit 4: Entrepreneurship**! Learn the key words of starting a business: **idea, plan, partners, funding, risk, target, marketing, launch**. Read about what makes a good **entrepreneur**, and think about the business **you** would start.",
    goals: [
      "**Activity 1:** match eight business words with pictures.",
      "**Activity 2:** listen for business words when people talk about their experiences.",
      "**Activity 3:** read about entrepreneurship and understand the words in bold.",
      "**Activity 4:** talk about a business you would start, and say why."
    ],
    ready: "In class you can now match the eight words with the pictures, listen for them in the speakers' stories, answer the questions about the text and describe your own business idea.",

    words: {
      idea: { w: "idea", ipa: "aɪˈdɪə", pos: "noun", def: "a new thought or plan that you have", ar: "فِكرة", ex: "She had a great *idea* for an app.", pic: "💡", src: "book" },
      plan: { w: "plan", ipa: "plæn", pos: "noun / verb", def: "a set of things you decide to do to reach a goal", ar: "خُطّة", ex: "Every business needs a clear *plan*.", pic: "📋", src: "book" },
      partners: { w: "partner", ipa: "ˈpɑːtnə", pos: "noun", def: "one of two or more people who own a business together", ar: "شَريك", ex: "Ali and Omar are business *partners*.", pic: "🤝", src: "book" },
      funding: { w: "funding", ipa: "ˈfʌndɪŋ", pos: "noun", def: "money that is given or lent for a purpose", ar: "تَمويل", ex: "They got *funding* from a bank.", pic: "💰", src: "book" },
      risk: { w: "risk", ipa: "rɪsk", pos: "noun / verb", def: "the possibility that something bad might happen, like losing money", ar: "مُخاطَرة", ex: "Starting a business is always a *risk*.", pic: "⚠️", src: "book" },
      target: { w: "target", ipa: "ˈtɑːɡɪt", pos: "noun", def: "a goal you want to reach; also the group of people you want to sell to", ar: "هَدَف / فِئة مُستَهدَفة", ex: "Our *target* is to sell 100 cakes a week.", pic: "🎯", src: "book" },
      marketing: { w: "marketing", ipa: "ˈmɑːkɪtɪŋ", pos: "noun", def: "telling people about a product so they buy it: ads, social media, etc.", ar: "تَسويق", ex: "Good *marketing* brings more customers.", pic: "📣", src: "book" },
      launch: { w: "launch", ipa: "lɔːntʃ", pos: "verb / noun", def: "to start something new, like a product or business, and make it public", ar: "يُطلِق / إطلاق", ex: "The company will *launch* its new phone in May.", pic: "🚀", src: "book" },
      entrepreneurship: { w: "entrepreneurship", ipa: "ˌɒntrəprəˈnɜːʃɪp", pos: "noun", def: "starting and running a business with new ideas and risks", ar: "رِيادة الأعمال", ex: "Oman supports youth *entrepreneurship*.", pic: "🏢", src: "book" },
      ambitious: { w: "ambitious", ipa: "æmˈbɪʃəs", pos: "adjective", def: "wanting very much to be successful", ar: "طَموح", ex: "She is *ambitious*: she wants her own company.", pic: "🏔️", src: "book" },
      confident: { w: "confident", ipa: "ˈkɒnfɪdənt", pos: "adjective", def: "sure of yourself and your abilities", ar: "واثِق", ex: "Be *confident* when you talk to customers.", pic: "😎", src: "book" },
      persuade: { w: "persuade", ipa: "pəˈsweɪd", pos: "verb", def: "to make someone agree or do something by giving good reasons", ar: "يُقنِع", ex: "He *persuaded* me to buy the phone.", pic: "🗣️", src: "book" },
      softskills: { w: "soft skills", ipa: "sɒft skɪlz", pos: "noun (plural)", def: "personal skills for working with people, like leadership and communication", ar: "المَهارات الشَّخصيّة", ex: "Leadership and flexibility are *soft skills*.", pic: "🧩", src: "book" },
      leadership: { w: "leadership", ipa: "ˈliːdəʃɪp", pos: "noun", def: "the ability to guide and manage a group of people", ar: "قِيادة", ex: "A manager needs good *leadership*.", pic: "🧭", src: "book" },
      flexibility: { w: "flexibility", ipa: "ˌfleksəˈbɪləti", pos: "noun", def: "being able to change easily when things change", ar: "مُرونة", ex: "*Flexibility* helps when plans go wrong.", pic: "🤸", src: "book" },
      selfmotivation: { w: "self-motivation", ipa: "ˌself məʊtɪˈveɪʃn", pos: "noun", def: "working hard without anyone telling you to", ar: "التَّحفيز الذّاتي", ex: "With *self-motivation*, you keep going alone.", pic: "🔋", src: "book" }
    },

    stages: [
      /* ---------------------------------------------------------------- Stage 1 */
      { id: "s1", title: "Lesson introduction", skill: "vocabulary", about: "What Unit 4 is about, and what an entrepreneur is.", steps: [
        { k: "learn", tag: "Unit 4: Entrepreneurship", h: "Starting a business", body: [
          "In this unit you learn how people **start their own businesses**: from the first **idea** to the **launch**. You will read about young entrepreneurs, learn new grammar, listen to business stories and write about a business idea.",
          { cards: [["💡", "idea", "what will you sell?"], ["📋", "plan", "how will you do it?"], ["💰", "funding", "where will the money come from?"], ["🚀", "launch", "open for customers!"]] }
        ] },
        { k: "words", ids: ["entrepreneurship"] },
        { k: "q", q: { type: "mcq", sk: "vocabulary", topic: "text", prompt: "A person who starts their own business is an ___ .",
          options: ["entrepreneur", "engineer", "employee"],
          why: { engineer: "An engineer designs and builds things.", employee: "An employee **works for** someone else's business." },
          ex: "**entrepreneur** → **entrepreneurship** (the activity)." } }
      ] },

      /* ---------------------------------------------------------------- Stage 2 */
      { id: "s2", title: "Vocabulary: the business words", skill: "vocabulary", about: "The eight words of Activity 1 and the bold words of Activity 3.", steps: [
        { k: "words", ids: ["idea", "plan", "partners", "funding", "risk", "target", "marketing", "launch"] },
        { k: "q", q: { type: "fill", sk: "vocabulary", topic: "words", prompt: "We need money to open the shop. Let's ask the bank for ___ .", answer: "funding",
          ex: "**funding** = money for a purpose.",
          retry: { type: "fill", sk: "vocabulary", prompt: "We'll ___ our new juice on 1st March. (start selling it)", answer: "launch", ex: "**launch**." } } },
        { k: "words", ids: ["ambitious", "confident", "persuade", "softskills", "leadership", "selfmotivation", "flexibility"] },
        { k: "q", q: { type: "match", sk: "vocabulary", topic: "text", prompt: "Match the words in bold with their meanings.",
          pairs: [["ambitious", "wants to be very successful"], ["confident", "sure of yourself"], ["persuade", "make someone agree"], ["leadership", "guiding a team"], ["flexibility", "changing easily when needed"]] } },
        { k: "q", q: { type: "mcq", sk: "listening", topic: "words", prompt: "Press **Listen**. Which word do you hear?", listen: "marketing",
          whyAll: "Press **Listen** again: MAR-ki-ting.", options: ["marketing", "market", "making"], ex: "**marketing** /ˈmɑːkɪtɪŋ/." } }
      ] },

      /* ---------------------------------------------------------------- Stage 3 */
      { id: "s3", title: "Matching words and pictures", skill: "vocabulary", about: "Activity 1: what each picture shows.", steps: [
        { k: "learn", tag: "Activity 1", h: "Read and match", body: [
          "Look at the eight pictures **a–h** on page 38. Each one is a symbol. Think about what it **means** in business:",
          { table: [["Picture", "What it shows", "Word"], ["a", "a brain with gears and a light bulb", "idea"], ["b", "an arrow in the middle of a target", "target"], ["c", "a rocket taking off", "launch"], ["d", "two people shaking hands", "partners"], ["e", "papers with charts", "plan"], ["f", "a hand holding a bag of money (OMR)", "funding"], ["g", "a megaphone with social media icons", "marketing"], ["h", "a warning sign", "risk"]] },
          { note: "The Classbook doesn't print the answers: check them with your teacher in class." }
        ] },
        { k: "q", q: { type: "match", sk: "vocabulary", topic: "words", prompt: "Match each picture with its word.",
          pairs: [["a light bulb in a brain", "idea"], ["a rocket taking off", "launch"], ["a handshake", "partners"], ["a bag of money", "funding"], ["a warning sign", "risk"], ["a megaphone", "marketing"]] } },
        { k: "q", q: { type: "mcq", sk: "vocabulary", topic: "words", prompt: "Why does a **rocket taking off** show *launch*?",
          options: ["We also say a rocket is launched: it starts its journey.", "Rockets are expensive.", "Rockets are dangerous."],
          whyAll: "Think about the verb we use for rockets.",
          ex: "Rockets are **launched**; businesses and products are **launched** too." } },
        { k: "q", q: { type: "mcq", sk: "vocabulary", topic: "words", prompt: "Why does a **warning sign** show *risk*?",
          options: ["It shows that something bad might happen.", "It shows a road.", "It shows money."],
          whyAll: "What does a warning sign tell you?", ex: "**risk** = something bad might happen." } }
      ] },

      /* ---------------------------------------------------------------- Stage 4 */
      { id: "s4", title: "Guided practice: listening and reading", skill: "listening", about: "Listen for business words (Activity 2) and understand the text (Activity 3), with hints.", steps: [
        { k: "learn", tag: "Activity 2", h: "Listen for the aspects", body: [
          "In Activity 2 three people talk about their experiences in business. You match each speaker with an aspect from Activity 1 (idea, plan, funding…). Speakers don't always say the word: listen for **clues**, like *money, bank, loan* → **funding**.",
          { note: "Practise with these talks written for EPZ. The real speakers are on the class audio." }
        ] },
        { k: "q", q: { type: "mcq", sk: "listening", topic: "listen", listen: T1, prompt: "Press **Listen**. Which aspect is Salma talking about? *(Hint: money, bank, loan.)*",
          options: ["funding", "marketing", "partners"], whyAll: "What did she ask the bank for?",
          ex: "*money… a loan… without that **funding***." } },
        { k: "q", q: { type: "mcq", sk: "listening", topic: "listen", listen: T2, prompt: "Press **Listen**. Which aspect is Yousuf talking about? *(Hint: together, share.)*",
          options: ["partners", "risk", "launch"], whyAll: "Who did he start the business with?",
          ex: "*We work as **partners***." } },
        { k: "q", q: { type: "mcq", sk: "listening", topic: "listen", listen: T3, prompt: "Press **Listen**. Which aspect is Rashid talking about? *(Hint: they wrote everything down.)*",
          options: ["plan", "idea", "target"], whyAll: "Costs, menu, prices and goals written down = …",
          ex: "*A good **plan** helped us a lot.*" } },
        { k: "read", tag: "Activity 3, page 39", h: "Entrepreneurship", body: [TXT], src: "Retold in different words for EPZ. Read the real text on page 39." },
        { k: "q", q: { type: "mcq", sk: "reading", topic: "text", read: READ, prompt: "Question 1: What does *entrepreneurship* mean? *(Hint: the first sentence.)*",
          options: ["launching a business with creative ideas and risk-taking", "working for a big company", "studying business at university"],
          whyAll: "Read the first sentence.", ex: "Launching any kind of business that involves **creative ideas** and **risk-taking**." } }
      ] },

      /* ---------------------------------------------------------------- Stage 5 */
      { id: "s5", title: "Independent practice: the text", skill: "reading", about: "Activity 3 questions 2 and 3, and the words in bold.", steps: [
        { k: "q", q: { type: "sort", sk: "reading", topic: "text", read: READ, prompt: "Question 2: What should entrepreneurs have to succeed? Sort the words.",
          groups: [{ name: "Characteristics", items: ["ambitious", "confident", "ready to face challenges"] }, { name: "Soft skills", items: ["leadership", "self-motivation", "flexibility"] }],
          ex: "Characteristics: ambitious, confident, ready to face challenges. Soft skills: leadership, self-motivation, flexibility. Also: knowing how to **persuade** customers." } },
        { k: "q", q: { type: "mcq", sk: "reading", topic: "text", read: READ, prompt: "Question 3: What do some entrepreneurs need to start their own business?",
          options: ["financial funding", "a university degree", "a big office"],
          whyAll: "Read the last sentence.", ex: "Some startup entrepreneurs **might need financial funding** to launch their products or services." } },
        { k: "q", q: { type: "truefalse", sk: "reading", topic: "text", read: READ, prompt: "According to the text, all entrepreneurs need funding.", answer: false,
          ex: "**Some** startup entrepreneurs **might** need funding: not all." } },
        { k: "q", q: { type: "fill", sk: "vocabulary", topic: "text", prompt: "A good salesperson can ___ customers to buy. (make them agree)", answer: "persuade",
          ex: "**persuade**.",
          retry: { type: "fill", sk: "vocabulary", prompt: "She wants to be the best in her field: she's very ___ .", answer: "ambitious", ex: "**ambitious**." } } },
        { k: "q", q: { type: "spot", sk: "correction", topic: "text", sentence: "Entrepreneurs should be confidence and ambitious.", wrong: 3, fix: "confident",
          ex: "After **be**, use an adjective: **confident** (noun: confidence)." } },
        { k: "q", q: { type: "mcq", sk: "vocabulary", topic: "text", prompt: "Your plan changes suddenly and you adapt quickly. Which soft skill is this?",
          options: ["flexibility", "leadership", "funding"],
          why: { leadership: "Leadership = guiding a team.", funding: "Funding is money, not a skill." },
          ex: "**flexibility** = changing easily." } }
      ] },

      /* ---------------------------------------------------------------- Stage 6 */
      { id: "s6", title: "Lesson readiness challenge", skill: "speaking", about: "Mixed check, then describe your own business idea (Activity 4).", steps: [
        { k: "q", q: { type: "mcq", sk: "listening", topic: "listen", listen: "Huda: We put ads on Instagram and gave free samples at the mall. After that, lots of new customers came.", prompt: "Press **Listen**. Which aspect is Huda talking about?",
          options: ["marketing", "funding", "risk"], whyAll: "Ads and free samples tell people about a product.", ex: "Ads + samples = **marketing**." } },
        { k: "q", q: { type: "order", sk: "vocabulary", topic: "words", prompt: "Put the steps of starting a business in a sensible order.",
          items: ["have an idea", "make a plan", "get funding", "launch the business"],
          ex: "Idea → plan → funding → launch. (Marketing can start before or after the launch.)" } },
        { k: "learn", tag: "Activity 4", h: "Your business idea", body: [
          "Imagine you have a great idea to start your own business. What type of business would it be and why?",
          { ex: ["I **would** start a … business **because** …", "My **target** customers **would be** …", "I **would** need **funding** for …", "The biggest **risk** **would be** …"] },
          { note: "**would** = imagining (not real now)." }
        ] },
        { k: "write", h: "Activity 4: my business", body: [
          "Write 50–80 words about the business you would start. Say what it is, why, who your target customers are, and what you would need. Use at least three words from this lesson."
        ], checks: [{ t: "At least 50 words", min: 50 }, { t: "You use would", re: "\\bwould\\b|'d\\b" }, { t: "You give a reason (because)", re: "because" }, { t: "You use business words (plan, funding, risk, target, marketing, launch, partner, idea)", re: "\\b(plan|funding|risk|target|marketing|launch|partner|idea)" }],
          model: "I would start a small business making healthy fruit juices, because many teenagers in my town drink too many fizzy drinks. My target customers would be students and families. I would need funding to buy machines and fruit, so I would ask my father to be my partner. The biggest risk would be the fruit going bad. I would use Instagram for marketing." }
      ] }
    ],

    /* ---------------------------------------------------------------- final assessment: no hints, no second tries */
    assess: {
      topics: {
        words: { name: "The eight business words (Activity 1)", stage: "s3" },
        listen: { name: "Listening for business aspects (Activity 2)", stage: "s4" },
        text: { name: "The text and its bold words (Activity 3)", stage: "s5" }
      },
      qs: [
        { type: "match", sk: "vocabulary", topic: "words", prompt: "Match each word with its meaning.", pairs: [["funding", "money for a business"], ["partner", "someone who owns a business with you"], ["risk", "something bad might happen"], ["launch", "start something new"], ["marketing", "telling people about a product"]] },
        { type: "mcq", sk: "vocabulary", topic: "words", prompt: "Which picture shows **idea**?", whyAll: "Ideas are thoughts.", options: ["a light bulb in a brain", "a warning sign", "a handshake"], ex: "Light bulb = idea." },
        { type: "mcq", sk: "vocabulary", topic: "words", prompt: "Which word goes with a **handshake**?", why: { target: "A target is a goal." }, options: ["partners", "target"], ex: "partners." },
        { type: "fill", sk: "vocabulary", topic: "words", prompt: "Our ___ is to have 500 customers by the end of the year. (goal)", answer: "target", ex: "**target**." },
        { type: "mcq", sk: "vocabulary", topic: "words", prompt: "*The company will ___ its new app next week.*", why: { risk: "risk = danger, not start." }, options: ["launch", "risk"], ex: "**launch**." },
        { type: "mcq", sk: "listening", topic: "listen", prompt: "Press **Listen**. Which aspect is the speaker talking about?", listen: "I knew it might fail and I could lose all my savings, but I decided to try anyway.", whyAll: "Losing savings = something bad might happen.", options: ["risk", "launch", "marketing"], ex: "**risk**." },
        { type: "mcq", sk: "listening", topic: "listen", prompt: "Press **Listen**. Which aspect is it?", listen: "We made posters and videos and shared them online so everyone would know about our shop.", whyAll: "Posters and videos online…", options: ["marketing", "partners", "funding"], ex: "**marketing**." },
        { type: "mcq", sk: "listening", topic: "listen", prompt: "Press **Listen**. Which aspect is it?", listen: "My uncle lent me two thousand rials to open my shop.", whyAll: "Money…", options: ["funding", "plan", "idea"], ex: "**funding**." },
        { type: "mcq", sk: "reading", topic: "text", prompt: "*Entrepreneurship* refers to…", why: { "working in a bank": "It's about starting your own business." }, options: ["launching a business with creative ideas and risk-taking", "working in a bank"], ex: "Creative ideas + risk-taking." },
        { type: "truefalse", sk: "reading", topic: "text", prompt: "According to the text, entrepreneurs should know how to persuade customers.", answer: true, ex: "*They should also know how to persuade customers.*" },
        { type: "sort", sk: "reading", topic: "text", prompt: "Characteristics or soft skills (as in the text)?", groups: [{ name: "Characteristics", items: ["ambitious", "confident"] }, { name: "Soft skills", items: ["leadership", "flexibility"] }], ex: "As grouped in the text." },
        { type: "mcq", sk: "reading", topic: "text", prompt: "What might some startup entrepreneurs need?", whyAll: "Read the last sentence.", options: ["financial funding", "a new car", "a lot of employees"], ex: "Financial funding." },
        { type: "match", sk: "vocabulary", topic: "text", prompt: "Match the words in bold.", pairs: [["ambitious", "wants great success"], ["self-motivation", "works hard without being told"], ["persuade", "make someone agree"], ["leadership", "guides a team"]] },
        { type: "spot", sk: "correction", topic: "text", sentence: "She is a very ambition entrepreneur.", wrong: 4, fix: "ambitious", ex: "Adjective: **ambitious**." },
        { type: "fill", sk: "vocabulary", topic: "text", prompt: "Leadership and flexibility are ___ skills.", answer: "soft", ex: "**soft skills**." },
        { type: "build", sk: "building", topic: "words", prompt: "Build the sentence.", answer: "I would start a business because I have a great idea.", ex: "**would** + base verb; **because** + reason." }
      ]
    }
  });
})();
