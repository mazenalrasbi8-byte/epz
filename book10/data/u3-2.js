/* Grade 10B Classbook, Unit 3 The Future of Transport, Lesson 2: Reading and Understanding (Classbook pages 28-29).
   Source: English for Me Grade 10 Semester B Classbook, pages 28-29:
     Activity 1 Read and match (titles a Self-driving vehicle, b Jetpack, c Hyperloop, d Flying car with texts 1-4:
       1 Hyperloop, 2 Self-driving vehicle, 3 Jetpack, 4 Flying car),
     Activity 2 Read and match (special features 1-4: 1 d Hyperloop, 2 b Jetpack, 3 c Flying car, 4 a Self-driving vehicle;
       then find more features for each),
     Activity 3 Read and complete (words: autonomous, levitation, vehicles, licence, destinations, speed;
       1 speed, 2 Autonomous, 3 licence, 4 levitation, 5 vehicles, 6 destinations),
     Activity 4 Discuss (questions 1-3).
   Facts from the texts: hyperloop pods float inside giant low-pressure tubes above or below ground, use magnetic levitation to reduce
     friction, suggested speed 1080 km/h, about 4 to 5 times faster than a normal train; self-driving vehicle makes an internal map and
     uses lasers, radars and high-powered cameras, will reduce road accidents because the software is more reliable than human drivers;
     jetpack is worn over the shoulders, two fans powered by an engine, flies up to 30 minutes, max 74 km/h, needs a pilot's licence,
     heat-resistant suit, helmet and boots, radio in the helmet, could carry equipment to hard-to-reach places (firefighters, rescue teams),
     plastic parachute; flying car has an airscrew and car tyres, light but strong, fully automated, the driver enters the destination's
     phone number or address, needs less parking space than a plane, avoids traffic jams, uses less fuel.
   The four texts are described here in our own words.
   Question shapes (book10/book.js): the first option of a multiple choice is the right one (the player shuffles).
   ex = the rule shown after the answer, why = what is wrong with a chosen option, retry = another question on the same idea, shown after a mistake. */
(function () {
  var T1 = "Text 1: Several companies are developing this new kind of ground transport. Passengers will sit in a pod that floats inside huge low-pressure tubes, above or under the ground. The pods don't have wheels: they float using magnetic levitation, which reduces friction. The planned speed is 1080 km/h, about 4 to 5 times faster than a normal train. It could make travel between cities faster, safer and better for the environment.";
  var T2 = "Text 2: This car or truck can drive itself with little or no help from a driver. It will use technology we already have: it will make a map of the area around it, and lasers, radars and powerful cameras will guide it. It should be available in the next few years, and it will greatly reduce road accidents, because its software makes fewer mistakes than human drivers.";
  var T3 = "Text 3: You wear this device over your shoulders. It has two fans powered by an engine, and it can fly for up to 30 minutes at up to 74 km/h. It is a kind of aircraft, so you need a pilot's licence. Pilots wear a heat-resistant suit, a helmet and boots, and a radio in the helmet lets them talk to air traffic control. It could carry equipment to places that are hard to reach, so it might be useful for firefighters and rescue teams. For safety, it will have a plastic parachute.";
  var T4 = "Text 4: You can fly this in the sky or drive it on the road. Like a plane it has an airscrew (a propeller), and like a car it has tyres. It is light enough to fly but strong enough for the road: the best of both worlds. It is fully automated: you just enter the phone number or address of your destination and it does everything. It needs less parking space than a plane, it can avoid traffic jams and it uses less fuel.";
  var ALL = { title: "The four texts (described for EPZ from Classbook page 28)", body: [T1, T2, T3, T4, "*Described in different words for EPZ. Read the real texts in your Classbook, page 28.*"] };
  var rd = function (t) { return { title: "Described for EPZ from Classbook page 28", body: [t] }; };

  // written for EPZ: a new text for the readiness challenge
  var BOAT = { title: "Challenge text: The electric water taxi (not from the Classbook)", body: [
    "This new kind of water transport is being tested in several cities by the sea. It is a small boat for up to eight passengers, and it runs on electricity, so it is quiet and doesn't produce smoke.",
    "Its special wings lift the boat above the water when it goes fast. This reduces friction, so the boat uses less energy and reaches 45 km/h.",
    "Passengers book a ride with an app and choose their destination. In the future, the boats might be autonomous: they will use cameras and radar to avoid other boats."
  ] };

  EPZ_B10.add({
    id: "u3-2",
    title: "Reading and Understanding",
    skill: "reading",
    intro: "Read four short texts about transport of the future: the **hyperloop**, the **self-driving vehicle**, the **jetpack** and the **flying car**. Match titles and features, and learn the key words. This gets you ready for Activities 1 to 4 on pages 28 and 29.",
    goals: [
      "**Activity 1:** match the titles (self-driving vehicle, jetpack, hyperloop, flying car) to texts 1–4.",
      "**Activity 2:** match each means of transport with its **special feature**, and find more features.",
      "**Activity 3:** complete sentences with **autonomous, levitation, vehicles, licence, destinations, speed**.",
      "**Activity 4:** discuss which transport might come to Oman and what its **disadvantages** could be."
    ],
    ready: "In class you can now match the titles and features, complete the sentences in Activity 3 and discuss the advantages and disadvantages of future transport.",

    words: {
      autonomous: { w: "autonomous", ipa: "ɔːˈtɒnəməs", pos: "adjective", def: "able to work by itself without a person controlling it", ar: "ذاتي التَّشغيل / مُستَقِلّ", ex: "An *autonomous* car can drive without a driver.", pic: "🤖", src: "book" },
      levitation: { w: "levitation", ipa: "ˌlevɪˈteɪʃn", pos: "noun", def: "rising and floating in the air; *magnetic levitation* uses magnets to make something float", ar: "الطَّفو / الرَّفع (المغناطيسي)", ex: "The hyperloop pods float by magnetic *levitation*.", pic: "🧲", src: "book" },
      vehicle: { w: "vehicle", ipa: "ˈviːəkl", pos: "noun (plural: vehicles)", def: "a machine that carries people or things, like a car, bus or truck", ar: "مَركَبة", ex: "Self-driving *vehicles* use cameras and radars.", pic: "🚙", src: "book" },
      licence: { w: "licence", ipa: "ˈlaɪsns", pos: "noun", def: "an official document that shows you are allowed to do something", ar: "رُخصة", ex: "You need a pilot's *licence* to fly a jetpack.", pic: "🪪", src: "book", note: "British spelling *licence* (noun); American *license*." },
      destination: { w: "destination", ipa: "ˌdestɪˈneɪʃn", pos: "noun (plural: destinations)", def: "the place you are travelling to", ar: "وِجهة / المكان المَقصود", ex: "Enter your *destination* and the car takes you there.", pic: "📍", src: "book" },
      speed: { w: "speed", ipa: "spiːd", pos: "noun", def: "how fast something moves", ar: "سُرعة", ex: "The hyperloop will travel at a *speed* of 1080 km/h.", pic: "💨", src: "book" },
      friction: { w: "friction", ipa: "ˈfrɪkʃn", pos: "noun", def: "the force that slows things down when they rub against each other", ar: "الاحتِكاك", ex: "Wheels on a road create *friction*.", pic: "🔥", src: "text" },
      pod: { w: "pod", ipa: "pɒd", pos: "noun", def: "a small closed vehicle for a few passengers", ar: "كَبسولة (مَركَبة صغيرة)", ex: "Passengers will travel in a floating *pod*.", pic: "🫛", src: "text" },
      reliable: { w: "reliable", ipa: "rɪˈlaɪəbl", pos: "adjective", def: "that you can trust to work well every time", ar: "مَوثوق", ex: "The software is more *reliable* than human drivers.", pic: "✅", src: "text" },
      emergency: { w: "emergency", ipa: "ɪˈmɜːdʒənsi", pos: "noun", def: "a sudden dangerous situation where help is needed quickly", ar: "حالة طارِئة", ex: "Jetpacks could help rescue teams in an *emergency*.", pic: "🚨", src: "text" },
      convenient: { w: "convenient", ipa: "kənˈviːniənt", pos: "adjective", def: "easy and useful for you; saving time", ar: "مُريح / مُناسِب", ex: "A flying car is more *convenient* than a normal car.", pic: "👌", src: "text" },
      feature: { w: "feature", ipa: "ˈfiːtʃə", pos: "noun (plural: features)", def: "an important part or quality of something", ar: "مِيزة / خاصِيّة", ex: "A parachute is one safety *feature* of the jetpack.", pic: "⭐", src: "text", note: "In your Classbook: Activity 2." }
    },

    stages: [
      /* ---------------------------------------------------------------- Stage 1 */
      { id: "s1", title: "Lesson introduction", skill: "reading", about: "The four kinds of future transport and how to match titles to texts.", steps: [
        { k: "learn", tag: "Page 28", h: "Four ways to travel in the future", body: [
          { cards: [["🚄", "Hyperloop", "pods in a tube"], ["🚗", "Self-driving vehicle", "drives itself"], ["🎒", "Jetpack", "fly with a machine on your back"], ["🚁", "Flying car", "drive or fly"]] },
          "In Activity 1 you match the **titles** to the **texts**. Tip: you don't need to understand every word. Look for **key words** that show the topic: *tubes, drive itself, worn over the shoulder, flown in the sky or driven on roads*."
        ] },
        { k: "words", ids: ["feature", "vehicle"] },
        { k: "q", q: { type: "mcq", sk: "reading", topic: "match", prompt: "A text has the words *pilot's licence*, *helmet* and *worn over the shoulder*. Which title matches it?",
          options: ["Jetpack", "Hyperloop", "Self-driving vehicle"],
          why: { Hyperloop: "A hyperloop is in a tube, and you don't wear it.", "Self-driving vehicle": "A self-driving car doesn't need a pilot." },
          ex: "You **wear** a jetpack and **fly** it: you need a pilot's licence and a helmet." } }
      ] },

      /* ---------------------------------------------------------------- Stage 2 */
      { id: "s2", title: "Vocabulary: future transport words", skill: "vocabulary", about: "The six words of Activity 3 and other key words of the texts.", steps: [
        { k: "learn", tag: "Activity 3", h: "The words in the box", body: [
          "Activity 3 has six words in a box: **autonomous, levitation, vehicles, licence, destinations, speed**. Learn them first."
        ] },
        { k: "words", ids: ["autonomous", "levitation", "licence"] },
        { k: "q", q: { type: "mcq", sk: "vocabulary", topic: "vocab", prompt: "A train that floats above the track using magnets uses magnetic ___ .",
          options: ["levitation", "licence", "destination"],
          why: { licence: "A licence is a document.", destination: "A destination is where you go." },
          ex: "Floating with magnets = **magnetic levitation**." } },
        { k: "words", ids: ["destination", "speed", "friction", "pod"] },
        { k: "q", q: { type: "match", sk: "vocabulary", topic: "vocab", prompt: "Match each word with its meaning.",
          pairs: [["autonomous", "works by itself"], ["licence", "a document that allows you to do something"], ["destination", "where you are going"], ["speed", "how fast"], ["friction", "a force that slows things down"]] } },
        { k: "words", ids: ["reliable", "emergency", "convenient"] },
        { k: "q", q: { type: "fill", sk: "vocabulary", topic: "vocab", prompt: "My old phone never stops working. It's very ___ . (you can trust it)", answer: "reliable",
          ex: "**reliable** = you can trust it to work.",
          retry: { type: "fill", sk: "vocabulary", prompt: "Call 9999 in an ___ ! (a dangerous situation)", answer: "emergency", ex: "**emergency**." } } },
        { k: "tip", h: "licence or license?", wrong: "I have a driving license. (in British English)", right: "I have a driving licence.", body: [
          "In British English (your Classbook), the **noun** is **licence**. Americans write *license*."
        ] }
      ] },

      /* ---------------------------------------------------------------- Stage 3 */
      { id: "s3", title: "Reading the four texts", skill: "reading", about: "Read the texts and do Activity 1 and Activity 2, part 1.", steps: [
        { k: "read", tag: "Activity 1", h: "Four kinds of future transport", body: [T1, T2, T3, T4], src: "Described in different words for EPZ, based on the texts on page 28. Read the real texts in your Classbook too." },
        { k: "q", q: { type: "match", sk: "reading", topic: "match", read: ALL, prompt: "Activity 1: match the titles to the texts.",
          pairs: [["Text 1", "Hyperloop"], ["Text 2", "Self-driving vehicle"], ["Text 3", "Jetpack"], ["Text 4", "Flying car"]] } },
        { k: "q", q: { type: "mcq", sk: "reading", topic: "features", read: ALL, prompt: "Activity 2, feature 1: *This ground transport will travel very fast and carry a large number of passengers.*",
          options: ["Hyperloop", "Jetpack", "Flying car"],
          why: { Jetpack: "A jetpack flies (it's not ground transport) and carries one person.", "Flying car": "A flying car can fly, and it doesn't carry a large number of passengers." },
          ex: "**d Hyperloop**: ground transport at 1080 km/h." } },
        { k: "q", q: { type: "mcq", sk: "reading", topic: "features", read: ALL, prompt: "Activity 2, feature 2: *This can be used for emergency purposes.*",
          options: ["Jetpack", "Self-driving vehicle", "Hyperloop"],
          whyAll: "Which text talks about firefighters and rescue teams?",
          ex: "**b Jetpack**: it could carry equipment for firefighters and rescue teams." } },
        { k: "q", q: { type: "mcq", sk: "reading", topic: "features", read: ALL, prompt: "Activity 2, feature 3: *This strong and light vehicle combines the advantages of two modes of transportation.*",
          options: ["Flying car", "Hyperloop", "Jetpack"],
          whyAll: "Which one is like a plane **and** a car?",
          ex: "**c Flying car**: *the best of both worlds*." } },
        { k: "q", q: { type: "mcq", sk: "reading", topic: "features", read: ALL, prompt: "Activity 2, feature 4: *This might help reduce road traffic accidents.*",
          options: ["Self-driving vehicle", "Jetpack", "Flying car"],
          whyAll: "Which text talks about accidents and reliable software?",
          ex: "**a Self-driving vehicle**: its software makes fewer mistakes than humans." } }
      ] },

      /* ---------------------------------------------------------------- Stage 4 */
      { id: "s4", title: "Guided practice: more features", skill: "reading", about: "Activity 2, part 2: find more features of each kind of transport, with hints.", steps: [
        { k: "q", q: { type: "sort", sk: "reading", topic: "features", read: rd(T1), prompt: "Hyperloop or self-driving vehicle? Sort the features. *(Hint: tubes and pods → hyperloop.)*",
          groups: [{ name: "Hyperloop", items: ["pods float in low-pressure tubes", "uses magnetic levitation", "4 to 5 times faster than a train"] }, { name: "Self-driving vehicle", items: ["makes a map of the area", "uses lasers, radars and cameras", "software makes fewer mistakes"] }],
          ex: "Each text has its own key details." } },
        { k: "q", q: { type: "sort", sk: "reading", topic: "features", read: rd(T3 + " " + T4), prompt: "Jetpack or flying car? Sort the features. *(Hint: worn on the body → jetpack.)*",
          groups: [{ name: "Jetpack", items: ["two fans and an engine", "flies for up to 30 minutes", "has a plastic parachute"] }, { name: "Flying car", items: ["has tyres and an airscrew", "you enter the address of your destination", "uses less fuel"] }],
          ex: "Jetpack: fans, 30 minutes, 74 km/h, parachute. Flying car: tyres + airscrew, fully automated, less fuel." } },
        { k: "q", q: { type: "mcq", sk: "reading", topic: "features", read: rd(T1), prompt: "How fast will the hyperloop go? *(Hint: look for km/h.)*",
          options: ["1080 km/h", "74 km/h", "30 km/h"], why: { "74 km/h": "That's the jetpack's top speed.", "30 km/h": "30 is the number of **minutes** a jetpack can fly." },
          ex: "**1080 km/h**: about 4–5 times faster than a normal train." } },
        { k: "q", q: { type: "mcq", sk: "reading", topic: "features", read: rd(T3), prompt: "What will pilots wear to use a jetpack? *(Hint: three things.)*",
          options: ["a heat-resistant suit, a helmet and boots", "a seat belt and sunglasses", "a parachute only"],
          why: { "a seat belt and sunglasses": "Not in the text.", "a parachute only": "The parachute is a safety feature of the **device**: pilots also wear a suit, helmet and boots." },
          ex: "Heat-resistant flying **suit**, **helmet** and **boots** (with a radio in the helmet)." } },
        { k: "q", q: { type: "mcq", sk: "reading", topic: "features", read: rd(T2), prompt: "Why will self-driving vehicles reduce accidents? *(Hint: look for because.)*",
          options: ["Their software is more reliable and makes fewer mistakes than humans.", "They drive very slowly.", "They can fly over traffic."],
          why: { "They drive very slowly.": "The text doesn't say this.", "They can fly over traffic.": "That's the flying car." },
          ex: "*…because the software… is **more reliable** and is **less prone to error**.*" } },
        { k: "q", q: { type: "find", sk: "vocabulary", topic: "features", text: T1, prompt: "Tap the word that means **the force that slows things down when they rub**. *(Hint: f…)*", answer: ["friction"],
          ex: "Magnetic levitation reduces **friction**." } }
      ] },

      /* ---------------------------------------------------------------- Stage 5 */
      { id: "s5", title: "Independent practice: Activity 3", skill: "vocabulary", about: "Complete the sentences of Activity 3 and discuss disadvantages (Activity 4).", steps: [
        { k: "q", q: { type: "mcq", sk: "vocabulary", topic: "complete", prompt: "Activity 3, sentence 1: Giant tubes in the hyperloop will carry passengers at high ___ .",
          options: ["speed", "licence", "levitation"], why: { licence: "A licence is a document.", levitation: "*at high levitation* doesn't make sense." },
          ex: "**at high speed**." } },
        { k: "q", q: { type: "fill", sk: "vocabulary", topic: "complete", prompt: "Activity 3, sentence 2: ___ vehicles may reduce the number of road accidents. (works by itself)", answer: "Autonomous",
          ex: "**Autonomous** vehicles = self-driving vehicles." } },
        { k: "q", q: { type: "fill", sk: "vocabulary", topic: "complete", prompt: "Activity 3, sentence 3: To fly a jetpack, you need to have a ___ .", answer: "licence|pilot's licence",
          ex: "a (pilot's) **licence**." } },
        { k: "q", q: { type: "mcq", sk: "vocabulary", topic: "complete", prompt: "Activity 3, sentence 4: To reduce friction, a ___ system will be used in the hyperloop.",
          options: ["levitation", "destination", "licence"], whyAll: "What makes the pods float?",
          ex: "a (magnetic) **levitation** system." } },
        { k: "q", q: { type: "fill", sk: "vocabulary", topic: "complete", prompt: "Activity 3, sentence 5: In future, ___ will be directed by a navigation system. (cars, trucks, buses…)", answer: "vehicles",
          ex: "**vehicles**.",
          retry: { type: "fill", sk: "vocabulary", prompt: "Activity 3, sentence 6: In future, passengers will reach their ___ faster than they do nowadays.", answer: "destinations|destination", ex: "**destinations**." } } },
        { k: "learn", tag: "Activity 4", h: "Advantages and disadvantages", body: [
          "In Activity 4 you predict **disadvantages**. Useful language: *One problem might be… · It might be too expensive / dangerous / noisy. · People might not trust… · It could be difficult to…*",
          { ex: ["A jetpack **might be** dangerous if the engine stops.", "Flying cars **could** be too expensive for most families.", "A hyperloop **might** cost a lot of money to build."] }
        ] },
        { k: "q", q: { type: "mcq", sk: "speaking", topic: "discuss", prompt: "Which is a **disadvantage** of the jetpack, from the text?",
          options: ["It can only fly for about 30 minutes.", "It can carry equipment to hard-to-reach places.", "It has a parachute."],
          why: { "It can carry equipment to hard-to-reach places.": "That's an **advantage**.", "It has a parachute.": "That's a safety **advantage**." },
          ex: "A short flying time (30 minutes) is a **limit**." } },
        { k: "q", q: { type: "spot", sk: "correction", topic: "discuss", sentence: "Flying cars might being too expensive.", wrong: 3, fix: "be",
          ex: "**might + base verb**: *might **be***." } }
      ] },

      /* ---------------------------------------------------------------- Stage 6 */
      { id: "s6", title: "Lesson readiness challenge", skill: "reading", about: "Read a new text about future transport, find its features, then write about a disadvantage (Activity 4).", steps: [
        { k: "read", tag: "Challenge text", h: "The electric water taxi", body: BOAT.body.concat(["*Written for EPZ. This text is not in your Classbook.*"]) },
        { k: "q", q: { type: "mcq", sk: "reading", topic: "match", read: BOAT, prompt: "What is the best title for this text?",
          options: ["The Electric Water Taxi", "The Flying Car", "The Hyperloop"],
          whyAll: "Look for the key words: *boat, water, passengers*.", ex: "It's about a boat taxi." } },
        { k: "q", q: { type: "sort", sk: "reading", topic: "features", read: BOAT, prompt: "Find its features.",
          groups: [{ name: "In the text", items: ["runs on electricity", "wings lift it above the water", "book a ride with an app"] }, { name: "Not in the text", items: ["needs a pilot's licence", "travels in a tube"] }],
          ex: "Electric, quiet, wings that reduce friction, 45 km/h, booked with an app, might be autonomous." } },
        { k: "q", q: { type: "mcq", sk: "vocabulary", topic: "complete", read: BOAT, prompt: "*The wings lift the boat above the water. This reduces ___ .*",
          options: ["friction", "licence", "destinations"], whyAll: "Like the hyperloop: what slows things down?",
          ex: "Less contact with the water = less **friction**." } },
        { k: "q", q: { type: "mcq", sk: "vocabulary", topic: "complete", read: BOAT, prompt: "*In the future, the boats might be ___ : they will use cameras and radar.*",
          options: ["autonomous", "reliable", "convenient"],
          why: { reliable: "Reliable means you can trust it, but the text describes boats that drive **themselves**.", convenient: "Convenient means easy, not self-driving." },
          ex: "Self-driving = **autonomous**." } },
        { k: "write", h: "Activity 4: future transport in Oman", body: [
          "Write 4–6 sentences. Which means of transport from page 28 might be used in Oman in the future? Why? What **disadvantages** can you predict? Use *might*, *could* and *will*."
        ], checks: [{ t: "At least 45 words", min: 45 }, { t: "You name a means of transport from page 28", re: "hyperloop|self-driving|autonomous|jetpack|flying car" }, { t: "You use might or could", re: "\\bmight\\b|\\bcould\\b" }, { t: "You talk about a disadvantage", re: "disadvantage|problem|expensive|dangerous|difficult|noisy|but" }],
          model: "I think self-driving vehicles might be used in Oman in the future, because the roads are wide and modern. They will reduce accidents, so our roads will be safer. However, one disadvantage is that they could be very expensive. Also, some people might not trust a car without a driver. A hyperloop between Muscat and Salalah could be amazing, but it might cost too much to build." }
      ] }
    ],

    /* ---------------------------------------------------------------- final assessment: no hints, no second tries */
    assess: {
      topics: {
        vocab: { name: "The new words (autonomous, levitation, licence, friction…)", stage: "words" },
        match: { name: "Matching titles to texts (Activity 1)", stage: "s3" },
        features: { name: "Special features of each kind of transport (Activity 2)", stage: "s4" },
        complete: { name: "Completing sentences with the key words (Activity 3)", stage: "s5" },
        discuss: { name: "Predicting disadvantages (Activity 4)", stage: "s5" }
      },
      qs: [
        { type: "match", sk: "vocabulary", topic: "vocab", prompt: "Match each word with its meaning.", pairs: [["friction", "a force that slows things down"], ["reliable", "you can trust it"], ["emergency", "a sudden dangerous situation"], ["convenient", "easy and useful"], ["pod", "a small closed vehicle"]] },
        { type: "mcq", sk: "vocabulary", topic: "vocab", prompt: "A car that works by itself is ___ .", why: { convenient: "Convenient means easy and useful." }, options: ["autonomous", "convenient"], ex: "**autonomous**." },
        { type: "match", sk: "reading", topic: "match", prompt: "Match the key words with the titles.", pairs: [["low-pressure tubes", "Hyperloop"], ["lasers, radars and cameras", "Self-driving vehicle"], ["worn over the shoulder", "Jetpack"], ["flown in the sky or driven on roads", "Flying car"]] },
        { type: "mcq", sk: "reading", topic: "match", prompt: "Text 4 is about…", whyAll: "Text 4: an airscrew and tyres.", options: ["the flying car", "the jetpack", "the hyperloop"], ex: "The flying car." },
        { type: "mcq", sk: "reading", topic: "features", prompt: "Which can be used for emergency purposes?", why: { "Hyperloop": "The hyperloop carries passengers between cities." }, options: ["Jetpack", "Hyperloop"], ex: "Jetpack (firefighters, rescue teams)." },
        { type: "mcq", sk: "reading", topic: "features", prompt: "Which combines the advantages of two modes of transport?", whyAll: "Plane + car.", options: ["Flying car", "Self-driving vehicle", "Jetpack"], ex: "Flying car." },
        { type: "mcq", sk: "reading", topic: "features", prompt: "Which might help reduce road traffic accidents?", whyAll: "Reliable software.", options: ["Self-driving vehicle", "Jetpack", "Hyperloop"], ex: "Self-driving vehicle." },
        { type: "mcq", sk: "reading", topic: "features", prompt: "How much faster than a normal train is the hyperloop?", why: { "twice as fast": "The text says about 4 to 5 times." }, options: ["about 4 to 5 times", "twice as fast"], ex: "4 to 5 times." },
        { type: "truefalse", sk: "reading", topic: "features", prompt: "A jetpack can fly for several hours.", answer: false, ex: "Up to **30 minutes**." },
        { type: "truefalse", sk: "reading", topic: "features", prompt: "To use the flying car, you enter the phone number or address of your destination.", answer: true, ex: "It's fully automated." },
        { type: "mcq", sk: "vocabulary", topic: "complete", prompt: "To fly a jetpack, you need to have a ___ .", why: { speed: "Speed is how fast." }, options: ["licence", "speed"], ex: "**licence**." },
        { type: "fill", sk: "vocabulary", topic: "complete", prompt: "To reduce friction, a ___ system will be used in the hyperloop.", answer: "levitation|magnetic levitation", ex: "**levitation**." },
        { type: "mcq", sk: "vocabulary", topic: "complete", prompt: "Passengers will reach their ___ faster than they do nowadays.", whyAll: "The places they travel to.", options: ["destinations", "vehicles", "licences"], ex: "**destinations**." },
        { type: "fill", sk: "vocabulary", topic: "complete", prompt: "Giant tubes will carry passengers at high ___ .", answer: "speed", ex: "**speed**." },
        { type: "mcq", sk: "speaking", topic: "discuss", prompt: "Which is a **disadvantage**?", why: { "It uses less fuel.": "That's an advantage." }, options: ["Flying cars might be too expensive for most families.", "It uses less fuel."], ex: "Cost is a disadvantage." },
        { type: "spot", sk: "correction", topic: "discuss", sentence: "A jetpack could is dangerous if the engine stops.", wrong: 3, fix: "be", ex: "**could + base verb**: *could **be***." }
      ]
    }
  });
})();
