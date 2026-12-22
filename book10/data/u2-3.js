/* Grade 10B Classbook, Unit 2 Healthy Lifestyle, Lesson 3: Grammar and Vocabulary (Classbook pages 18-19).
   Source: English for Me Grade 10 Semester B Classbook, pages 18-19:
     Activity 1 Do a quiz (8 quiz questions; 2: what do you notice about the answers to questions 3, 6 and 7?),
     Grammar Focus: Forming Questions (Yes/No questions: auxiliary verb + subject + main verb; Wh- questions: Wh- word + auxiliary
       verb + subject + main verb; auxiliaries be, do, have and the modals can, could, should, shall, will, would; questions with be alone),
     Activity 2 Discuss (when were you last sick, what did you do to get better),
     Activity 3 Read and match (label 8 pictures: a sore throat, a cough, dizzy, a headache, a runny nose, a stomach ache,
       a fever/high temperature, sick),
     Activity 4 Play a game (What's Wrong?: mime symptoms, the partner asks Yes/No questions).
   Pictures on page 19 (checked on the page): 1 a woman coughing, 2 a woman holding her stomach, 3 a woman with stars around her head
     (dizzy), 4 a man blowing his nose, 5 a girl with a thermometer (fever), 6 a pale boy (sick), 7 a man holding his throat (sore throat),
     8 a woman with her hand on her head (headache).
   IMPORTANT: the quiz answers are given on the class audio ("Listen to the answers"). This lesson only gives the answers that
     are on page 17 of the Classbook (questions 2, 7 and 8) and does not invent the others.
   Question shapes (book10/book.js): the first option of a multiple choice is the right one (the player shuffles).
   ex = the rule shown after the answer, why = what is wrong with a chosen option, retry = another question on the same idea, shown after a mistake. */
(function () {
  var QUIZ = [["#", "Quiz question", "Type"],
    ["1", "What is the heaviest part of the human body?", "Wh-"],
    ["2", "What causes dehydration?", "Wh-"],
    ["3", "**Can** humans breathe and swallow at the same time?", "**Yes / No**"],
    ["4", "What is the average speed of a sneeze? (km/hour)", "Wh-"],
    ["5", "Which part of the human body contains 25% of our bones?", "Wh-"],
    ["6", "**Do** right-handed people live longer than left-handed people?", "**Yes / No**"],
    ["7", "**Is** lack of exercise as dangerous as smoking?", "**Yes / No**"],
    ["8", "How many hours of sleep per night do Grade 10 students need?", "Wh-"]];

  // written for EPZ: a visit to the school nurse, for the readiness challenge
  var NURSE = { title: "Challenge text: At the school nurse (not from the Classbook)", body: [
    "**Nurse:** Hello, Huda. What's wrong?",
    "**Huda:** I don't feel well. I've got a headache and a sore throat.",
    "**Nurse:** When did it start?",
    "**Huda:** This morning, before the first lesson.",
    "**Nurse:** Have you got a temperature? Let me check… Yes, 38.5°C: you have a fever.",
    "**Huda:** I feel dizzy too.",
    "**Nurse:** Did you drink any water today?",
    "**Huda:** No, I didn't.",
    "**Nurse:** OK. Drink some water and rest here. I'll call your mother to take you home."
  ] };

  EPZ_B10.add({
    id: "u2-3",
    title: "Grammar and Vocabulary",
    skill: "grammar",
    intro: "Learn how to **form questions** in English (**Yes/No** questions and **Wh-** questions) and the words for **common illnesses and symptoms**: a cough, a fever, a sore throat… This gets you ready for the quiz, the Grammar Focus and the game *What's Wrong?* on pages 18 and 19.",
    goals: [
      "**Activity 1:** answer quiz questions and notice the difference between **Yes/No** questions (3, 6, 7) and **Wh-** questions.",
      "**Grammar Focus:** form questions: *auxiliary + subject + main verb* and *Wh- word + auxiliary + subject + main verb*.",
      "**Activity 2:** talk about the last time you were sick.",
      "**Activity 3:** label the eight pictures: **a sore throat, a cough, dizzy, a headache, a runny nose, a stomach ache, a fever, sick**.",
      "**Activity 4:** play *What's Wrong?*: ask Yes/No questions to find out a partner's problem."
    ],
    ready: "In class you can now do the quiz, explain the two kinds of questions, label the pictures and play What's Wrong?: *Do you have a headache? Have you got a fever?*",

    words: {
      sore: { w: "a sore throat", ipa: "ə sɔː θrəʊt", pos: "noun phrase", def: "a pain in your throat, often when you swallow", ar: "التِهاب / ألم الحَلق", ex: "I can't eat because I have *a sore throat*.", pic: "🗣️", src: "book" },
      cough: { w: "a cough", ipa: "ə kɒf", pos: "noun / verb (to cough)", def: "pushing air out of your throat with a sudden loud noise", ar: "سُعال / كُحّة", ex: "He has had *a cough* for three days.", pic: "😷", src: "book", note: "Say /kɒf/: the *-ough* sounds like *off*." },
      dizzy: { w: "dizzy", ipa: "ˈdɪzi", pos: "adjective", def: "feeling that everything is turning around you and you might fall", ar: "دائِخ / مُصاب بالدُّوار", ex: "I felt *dizzy* when I stood up quickly.", pic: "😵‍💫", src: "book" },
      headache: { w: "a headache", ipa: "ə ˈhedeɪk", pos: "noun", def: "a pain in your head", ar: "صُداع", ex: "Loud music gives me *a headache*.", pic: "🤕", src: "book" },
      runny: { w: "a runny nose", ipa: "ə ˈrʌni nəʊz", pos: "noun phrase", def: "when liquid keeps coming out of your nose, for example with a cold", ar: "سَيَلان الأنف", ex: "She has a cold and *a runny nose*.", pic: "🤧", src: "book" },
      stomach: { w: "a stomach ache", ipa: "ə ˈstʌmək eɪk", pos: "noun", def: "a pain in your stomach", ar: "ألم في المَعِدة", ex: "I ate too much and now I have *a stomach ache*.", pic: "🤢", src: "book", note: "Say /ˈstʌmək/: *ch* sounds like *k*." },
      fever: { w: "a fever / a high temperature", ipa: "ə ˈfiːvə", pos: "noun", def: "when your body is hotter than normal because you are ill", ar: "حُمّى / ارتِفاع الحرارة", ex: "The thermometer says 39°C: you have *a fever*.", pic: "🤒", src: "book" },
      sick: { w: "sick", ipa: "sɪk", pos: "adjective", def: "ill; also, feeling that you are going to vomit", ar: "مريض / يَشعُر بالغَثَيان", ex: "I feel *sick*: I think I ate something bad.", pic: "🥴", src: "book" },
      symptom: { w: "symptom", ipa: "ˈsɪmptəm", pos: "noun (plural: symptoms)", def: "a sign of an illness, for example a fever or a cough", ar: "عَرَض (من أعراض المرض)", ex: "A sore throat is a *symptom* of a cold.", pic: "🩺", src: "text", note: "In your Classbook: Activity 4 (*Mime your symptoms*)." },
      auxiliary: { w: "auxiliary verb", ipa: "ɔːɡˈzɪliəri vɜːb", pos: "noun (grammar)", def: "a helping verb (be, do, have, can, will…) used with a main verb to make questions, negatives and tenses", ar: "فِعل مُساعِد", ex: "In *Do you like pizza?*, *do* is the *auxiliary verb*.", pic: "🧩", src: "text", note: "In your Classbook: Grammar Focus." },
      swallow: { w: "swallow", ipa: "ˈswɒləʊ", pos: "verb", def: "to make food or drink go down your throat", ar: "يَبلَع", ex: "It hurts when I *swallow*.", pic: "😮", src: "text", note: "In your Classbook: quiz question 3." },
      sneeze: { w: "sneeze", ipa: "sniːz", pos: "noun / verb", def: "a sudden loud burst of air out of your nose", ar: "عُطاس / يَعطِس", ex: "Cover your mouth when you *sneeze*.", pic: "🤧", src: "text", note: "In your Classbook: quiz question 4." }
    },

    stages: [
      /* ---------------------------------------------------------------- Stage 1 */
      { id: "s1", title: "Lesson introduction", skill: "grammar", about: "The quiz of Activity 1 and the two kinds of questions.", steps: [
        { k: "learn", tag: "Activity 1", h: "A health quiz", body: [
          "Activity 1 is a quiz about the human body. Look at the questions. Some can be answered with **Yes** or **No**; the others need **information**.",
          { table: QUIZ },
          { note: "In class you **listen to the answers** and calculate another group's score. You already know three answers from page 17! (Stage 3 shows them.)" }
        ] },
        { k: "words", ids: ["swallow", "sneeze"] },
        { k: "q", q: { type: "mcq", sk: "grammar", topic: "types", prompt: "Activity 1, question 2: What do you notice about the answers to questions 3, 6 and 7?",
          options: ["They are Yes or No.", "They are all numbers.", "They are names of body parts."],
          why: { "They are all numbers.": "Numbers answer questions like 4 and 8 (*What is the speed…? How many hours…?*).", "They are names of body parts.": "Body parts answer questions like 1 and 5 (*What / Which part…?*)." },
          ex: "Questions 3, 6 and 7 start with **Can, Do, Is**: they are **Yes/No questions**. The others start with **What, Which, How many**: their answers give **information**." } },
        { k: "q", q: { type: "sort", sk: "grammar", topic: "types", prompt: "Sort the quiz questions.",
          groups: [{ name: "Yes / No question", items: ["Can humans breathe and swallow at the same time?", "Do right-handed people live longer?", "Is lack of exercise as dangerous as smoking?"] }, { name: "Wh- question", items: ["What causes dehydration?", "Which part of the body contains 25% of our bones?", "How many hours of sleep do Grade 10 students need?"] }],
          ex: "Yes/No questions start with an **auxiliary** (can, do, is). Wh- questions start with a **question word**." } }
      ] },

      /* ---------------------------------------------------------------- Stage 2 */
      { id: "s2", title: "Vocabulary: illnesses and symptoms", skill: "vocabulary", about: "The eight words of Activity 3 and the word symptom.", steps: [
        { k: "learn", tag: "Activity 3", h: "What's the matter?", body: [
          "In Activity 3 you label eight pictures of people who feel ill. Learn the words first. Notice: we say **a** headache, **a** cough, **a** sore throat… but ***I feel* dizzy / sick** (adjectives)."
        ] },
        { k: "words", ids: ["headache", "stomach", "sore", "cough"] },
        { k: "q", q: { type: "mcq", sk: "vocabulary", topic: "vocab", img: "🤕", prompt: "Picture 8 shows a woman with her hand on her head. What's wrong?",
          options: ["She has a headache.", "She has a cough.", "She has a runny nose."],
          why: { "She has a cough.": "A cough is in your throat and chest (picture 1).", "She has a runny nose.": "A runny nose needs a tissue (picture 4)." },
          ex: "Pain in your head = **a headache**." } },
        { k: "words", ids: ["runny", "fever", "dizzy", "sick", "symptom"] },
        { k: "q", q: { type: "match", sk: "vocabulary", topic: "vocab", prompt: "Activity 3: match each picture on page 19 with its label.",
          pairs: [["1 a woman coughing", "a cough"], ["2 a woman holding her stomach", "a stomach ache"], ["4 a man with a tissue at his nose", "a runny nose"], ["5 a girl with a thermometer", "a fever / high temperature"], ["7 a man holding his throat", "a sore throat"]] } },
        { k: "q", q: { type: "mcq", sk: "vocabulary", topic: "vocab", prompt: "Picture 3 shows a woman with stars turning around her head. She feels ___ .",
          options: ["dizzy", "a fever", "a cough"],
          why: { "a fever": "After *feel* use an adjective. A fever is a noun; and a fever needs a thermometer (picture 5).", "a cough": "After *feel* use an adjective." },
          ex: "Stars turning around your head = you feel **dizzy**." } },
        { k: "q", q: { type: "fill", sk: "vocabulary", topic: "vocab", prompt: "My temperature is 39°C. I have a ___ .", answer: "fever|high temperature",
          ex: "**a fever** = **a high temperature**.",
          retry: { type: "fill", sk: "vocabulary", prompt: "Coughing, sneezing and a fever are ___ of the flu. (signs of an illness)", answer: "symptoms", ex: "**symptoms**." } } },
        { k: "tip", h: "have a … / feel …", wrong: "I have dizzy. I feel a headache.", right: "I feel dizzy. I have (got) a headache.", body: [
          "**have / have got + a + noun:** a headache, a cough, a sore throat, a runny nose, a stomach ache, a fever.",
          "**feel / be + adjective:** dizzy, sick, ill, tired."
        ] },
        { k: "q", q: { type: "sort", sk: "vocabulary", topic: "vocab", prompt: "Which verb goes with each word?",
          groups: [{ name: "I have (got)…", items: ["a sore throat", "a cough", "a stomach ache", "a fever"] }, { name: "I feel…", items: ["dizzy", "sick"] }],
          ex: "**have + a + noun**, **feel + adjective**." } },
        { k: "q", q: { type: "mcq", sk: "listening", topic: "vocab", prompt: "Press **Listen**. Which word do you hear?", listen: "cough",
          whyAll: "Press **Listen** again: it rhymes with *off*.", options: ["cough", "cow", "cup"], ex: "**cough** /kɒf/." } }
      ] },

      /* ---------------------------------------------------------------- Stage 3 */
      { id: "s3", title: "Grammar Focus: forming questions", skill: "grammar", about: "Yes/No questions and Wh- questions: auxiliary verbs, word order and questions with be.", steps: [
        { k: "learn", tag: "Grammar Focus", h: "Two main types of questions", body: [
          { table: [["", "Yes / No questions", "Wh- questions"], ["Answer", "**Yes** or **No**", "information: **not** Yes or No"], ["Form", "**auxiliary verb + subject + main verb**", "**Wh- word + auxiliary verb + subject + main verb**"], ["Example", "**Are** you going to school?", "**What are** you doing?"], ["Example", "**Can** I help you?", "**When are** we going home?"], ["Example", "**Have** you got a pen?", "**Who is** he?"], ["Example", "**Do** you like pizza?", "**Why didn't** you do your homework?"]] },
          "**Auxiliary verbs** are **be, do** and **have**, and the modal auxiliaries **can, could, should, shall, will, would**.",
          { note: "With the verb **be** alone, there's no other verb: *Is it hot? Are you okay?*" }
        ] },
        { k: "words", ids: ["auxiliary"] },
        { k: "q", q: { type: "mcq", sk: "grammar", topic: "form", prompt: "In *Do you like pizza?*, which word is the **auxiliary verb**?",
          options: ["Do", "you", "like"], why: { you: "*you* is the **subject**.", like: "*like* is the **main verb**." },
          ex: "**Do** (auxiliary) + **you** (subject) + **like** (main verb)." } },
        { k: "q", q: { type: "order", sk: "grammar", topic: "form", prompt: "Put the parts of a Wh- question in the right order.",
          items: ["Wh- word", "auxiliary verb", "subject", "main verb"],
          ex: "*What* (Wh-) *are* (aux) *you* (subject) *doing* (main verb)?" } },
        { k: "q", q: { type: "build", sk: "building", topic: "form", prompt: "Build the Yes/No question.", answer: "Are you going to school?",
          ex: "auxiliary (**Are**) + subject (**you**) + main verb (**going**)." } },
        { k: "q", q: { type: "build", sk: "building", topic: "form", prompt: "Build the Wh- question.", answer: "Why didn't you do your homework?",
          ex: "**Why** + **didn't** + **you** + **do**…: the auxiliary can be negative." } },
        { k: "q", q: { type: "mcq", sk: "grammar", topic: "form", prompt: "Which question uses the verb **be** without another verb?",
          options: ["Are you okay?", "Are you going home?", "Do you feel okay?"],
          why: { "Are you going home?": "Here *are* is an auxiliary with the main verb *going*.", "Do you feel okay?": "This has the auxiliary *do* and the main verb *feel*." },
          ex: "*Are you okay? Is it hot?*: **be** is the only verb." } },
        { k: "learn", tag: "Activity 1", h: "Quiz answers you already know", body: [
          "Three quiz answers are in the text on page 17 (Lesson 2):",
          { ul: ["**2 What causes dehydration?** Not drinking enough water.", "**7 Is lack of exercise as dangerous as smoking?** Yes: it causes as many deaths as smoking.", "**8 How many hours of sleep do Grade 10 students need?** Teenagers need 8 to 10 hours."] },
          { note: "The other answers are on the class audio: listen in class!" }
        ] },
        { k: "q", q: { type: "mcq", sk: "reading", topic: "types", prompt: "Quiz question 7: *Is lack of exercise as dangerous as smoking?* What is the best short answer?",
          options: ["Yes, it is.", "Yes, it does.", "Yes, lack of exercise."],
          why: { "Yes, it does.": "The question uses **is**, so the short answer uses **is**.", "Yes, lack of exercise.": "A short answer repeats the **auxiliary**: *Yes, it is.*" },
          ex: "Short answers use the same auxiliary: **Is** it…? → *Yes, it **is**.* / *No, it **isn't**.*" } }
      ] },

      /* ---------------------------------------------------------------- Stage 4 */
      { id: "s4", title: "Guided practice: asking about health", skill: "grammar", about: "Choose auxiliaries and question words and fix word order, with hints.", steps: [
        { k: "q", q: { type: "mcq", sk: "grammar", topic: "form", prompt: "___ you have a headache? *(Hint: the main verb is have.)*",
          options: ["Do", "Are", "Have"],
          why: { Are: "*Are* goes with **-ing** or adjectives: *Are you okay?*", Have: "With *have* as the main verb we use **do**: *Do you have…?* (Or: *Have you **got** a headache?*)" },
          ex: "**Do** you **have** a headache? / **Have** you **got** a headache?",
          retry: { type: "mcq", sk: "grammar", prompt: "___ you got a fever?", why: { Do: "With **got** we use **have**: *Have you got…?*", Are: "*Are you got* is not English." }, options: ["Have", "Do", "Are"], ex: "**Have** you **got** a fever?" } } },
        { k: "q", q: { type: "mcq", sk: "grammar", topic: "form", prompt: "___ you feel dizzy yesterday? *(Hint: past simple.)*",
          options: ["Did", "Do", "Were"], why: { Do: "*yesterday* = past: **Did**.", Were: "*Were you dizzy?* is possible, but with the main verb *feel* we need **did**." },
          ex: "Past simple question: **Did** + subject + base verb." } },
        { k: "q", q: { type: "fill", sk: "grammar", topic: "wh", prompt: "___ did you go to the doctor? – Yesterday afternoon. *(Hint: a time question.)*", answer: "When",
          ex: "Time → **When**.",
          retry: { type: "fill", sk: "grammar", prompt: "___ did you do to get better? – I rested and drank lots of water. *(Hint: asking about an action.)*", answer: "What", ex: "**What** did you do…? (Activity 2)" } } },
        { k: "q", q: { type: "match", sk: "grammar", topic: "wh", prompt: "Match each question word with what it asks about.",
          pairs: [["When", "a time"], ["Where", "a place"], ["Who", "a person"], ["Why", "a reason"], ["How many", "a number"]] } },
        { k: "q", q: { type: "spot", sk: "correction", topic: "form", sentence: "Where do you going?", wrong: 1, fix: "are",
          ex: "With **-ing**, the auxiliary is **be**: *Where **are** you going?*",
          retry: { type: "spot", sk: "correction", sentence: "What did you ate yesterday?", wrong: 3, fix: "eat", ex: "After **did**, use the base verb: *What did you **eat** yesterday?*" } } },
        { k: "q", q: { type: "build", sk: "building", topic: "form", prompt: "Activity 2: build the question. *(Hint: start with When.)*", answer: "When was the last time you were sick?",
          ex: "**When** + **was** (be) + subject *the last time*…" } }
      ] },

      /* ---------------------------------------------------------------- Stage 5 */
      { id: "s5", title: "Independent practice: What's Wrong?", skill: "grammar", about: "Play What's Wrong? (Activity 4): ask Yes/No questions to find the problem.", steps: [
        { k: "learn", tag: "Activity 4", h: "The game What's Wrong?", body: [
          { ul: ["Work in pairs. Student A asks: ***What's wrong?***", "Student B **can't talk**: he or she **mimes** the symptoms.", "Student A asks **Yes/No questions**: *Do you have a headache?*", "Student B answers only **Yes** or **No**.", "When you find the problem, change roles."] },
          { ex: ["A: What's wrong? (B touches his throat)", "A: **Have you got** a sore throat? – B: Yes.", "A: **Do you have** a cough too? – B: No."] }
        ] },
        { k: "q", q: { type: "mcq", sk: "grammar", topic: "form", prompt: "Your partner holds their stomach. Which question do you ask?",
          options: ["Do you have a stomach ache?", "Do you have a stomach ache yesterday?", "You have a stomach ache?"],
          why: { "Do you have a stomach ache yesterday?": "*yesterday* needs **Did**, and the game is about **now**.", "You have a stomach ache?": "In the game, use a real question: auxiliary + subject + verb." },
          ex: "**Do you have** a stomach ache?" } },
        { k: "q", q: { type: "build", sk: "building", topic: "form", prompt: "Your partner touches their forehead and looks hot. Build the question.", answer: "Have you got a high temperature?",
          ex: "**Have** + **you** + **got** + a high temperature?",
          retry: { type: "build", sk: "building", prompt: "Your partner holds their head and shuts their eyes. Build the question.", answer: "Do you feel dizzy?", ex: "**Do** you **feel** dizzy?" } } },
        { k: "q", q: { type: "mcq", sk: "grammar", topic: "types", prompt: "In What's Wrong?, Student B can only answer Yes or No. Which question **can't** Student B answer?",
          options: ["What's the matter with you?", "Do you have a cough?", "Is your throat sore?"],
          whyAll: "Which one is a **Wh-** question?",
          ex: "*What's the matter?* needs information, so B can't answer it with Yes/No." } },
        { k: "q", q: { type: "fill", sk: "grammar", topic: "form", prompt: "A: ___ you okay? B: No, I feel sick. (be)", answer: "Are",
          ex: "**be** without another verb: ***Are** you okay?*" } },
        { k: "q", q: { type: "spot", sk: "correction", topic: "form", sentence: "Does your brother has a cough?", wrong: 3, fix: "have",
          ex: "After **does**, use the **base verb**: *Does your brother **have** a cough?*" } },
        { k: "q", q: { type: "mcq", sk: "grammar", topic: "wh", prompt: "Activity 2: *What did you do to get better?* Which is a good answer?",
          options: ["I stayed in bed and drank lots of water.", "Yes, I did.", "Last week."],
          why: { "Yes, I did.": "A **Wh-** question can't be answered with Yes/No.", "Last week.": "That answers **When**…?" },
          ex: "*What did you do…?* → an **action**." } }
      ] },

      /* ---------------------------------------------------------------- Stage 6 */
      { id: "s6", title: "Lesson readiness challenge", skill: "grammar", about: "Read a conversation at the school nurse, find the questions and symptoms, then write your own questions.", steps: [
        { k: "read", tag: "Challenge text", h: "At the school nurse", body: NURSE.body.concat(["*Written for EPZ. This conversation is not in your Classbook.*"]) },
        { k: "q", q: { type: "sort", sk: "vocabulary", topic: "vocab", read: NURSE, prompt: "Which symptoms does Huda have?",
          groups: [{ name: "Huda has it", items: ["a headache", "a sore throat", "a fever", "dizzy"] }, { name: "Not in the conversation", items: ["a runny nose", "a stomach ache"] }],
          ex: "Headache, sore throat, fever (38.5°C) and she feels dizzy." } },
        { k: "q", q: { type: "sort", sk: "grammar", topic: "types", read: NURSE, prompt: "Sort the nurse's questions.",
          groups: [{ name: "Yes / No", items: ["Have you got a temperature?", "Did you drink any water today?"] }, { name: "Wh-", items: ["What's wrong?", "When did it start?"] }],
          ex: "Yes/No questions start with an auxiliary; Wh- questions start with a question word." } },
        { k: "q", q: { type: "mcq", sk: "reading", topic: "vocab", read: NURSE, prompt: "Why does Huda probably feel dizzy?",
          options: ["She didn't drink any water.", "She ate too much.", "She ran to school."],
          whyAll: "Remember Lesson 2: what can dehydration cause?",
          ex: "No water → **dehydration** → headaches and dizziness." } },
        { k: "q", q: { type: "mcq", sk: "grammar", topic: "form", read: NURSE, prompt: "*Did you drink any water today?* – *No, ___ .*",
          options: ["I didn't", "I don't", "I wasn't"], why: { "I don't": "The question uses **did**, so the answer uses **didn't**.", "I wasn't": "The question doesn't use **be**." },
          ex: "**Did** you…? → No, I **didn't**." } },
        { k: "write", h: "Write questions for a doctor", body: [
          "You are a doctor. Write **five questions** for a patient: at least **two Yes/No questions** and **two Wh- questions**. Use the illness words of this lesson."
        ], checks: [{ t: "At least 25 words", min: 25 }, { t: "You use question marks", re: "\\?[\\s\\S]*\\?[\\s\\S]*\\?" }, { t: "You use a Yes/No question (Do / Did / Have / Are / Is / Can…)", re: "\\b(do|did|have|are|is|can)\\s+you\\b" }, { t: "You use a Wh- question (What / When / Where / Why / How)", re: "\\b(what|when|where|why|how)\\b" }, { t: "You use an illness word", re: "headache|cough|throat|fever|temperature|dizzy|sick|stomach|runny" }],
          model: "What's wrong? When did it start? Do you have a fever? Have you got a cough or a sore throat? Did you eat anything bad yesterday? How many hours did you sleep last night? Why do you think you feel dizzy?" }
      ] }
    ],

    /* ---------------------------------------------------------------- final assessment: no hints, no second tries */
    assess: {
      topics: {
        vocab: { name: "Illnesses and symptoms (Activity 3)", stage: "s2" },
        types: { name: "Yes/No questions and Wh- questions (Activity 1)", stage: "s1" },
        form: { name: "Forming questions: auxiliary + subject + main verb", stage: "s3" },
        wh: { name: "Question words (what, when, where, who, why…)", stage: "s4" }
      },
      qs: [
        { type: "match", sk: "vocabulary", topic: "vocab", prompt: "Match each problem with what it means.", pairs: [["a headache", "a pain in your head"], ["a sore throat", "it hurts when you swallow"], ["a runny nose", "you need lots of tissues"], ["a fever", "a high temperature"], ["dizzy", "everything seems to turn around"]] },
        { type: "mcq", sk: "vocabulary", topic: "vocab", prompt: "I ate too much and now I have a ___ .", why: { cough: "Eating too much hurts your stomach, not your throat.", "runny nose": "That's a cold symptom." }, options: ["stomach ache", "cough", "runny nose"], ex: "**a stomach ache**." },
        { type: "mcq", sk: "vocabulary", topic: "vocab", prompt: "Which is correct?", why: { "I have dizzy.": "**dizzy** is an adjective: *I feel dizzy*.", "I feel a headache.": "Say *I have a headache*." }, options: ["I feel dizzy.", "I have dizzy.", "I feel a headache."], ex: "**feel + adjective**, **have + a + noun**." },
        { type: "fill", sk: "vocabulary", topic: "vocab", prompt: "A sign of an illness, like a cough, is called a ___ .", answer: "symptom", ex: "**symptom**." },
        { type: "mcq", sk: "grammar", topic: "types", prompt: "Which is a **Yes/No** question?", whyAll: "Yes/No questions start with an auxiliary verb.", options: ["Can humans breathe and swallow at the same time?", "What causes dehydration?", "Which part of the body contains 25% of our bones?"], ex: "It starts with **Can**." },
        { type: "mcq", sk: "grammar", topic: "types", prompt: "Which question **cannot** be answered with Yes or No?", whyAll: "Look for the question word.", options: ["How many hours of sleep do you need?", "Do you sleep enough?", "Is sleep important?"], ex: "*How many…?* needs a number." },
        { type: "order", sk: "grammar", topic: "form", prompt: "Put the parts of a Yes/No question in order.", items: ["auxiliary verb", "subject", "main verb"], ex: "auxiliary + subject + main verb." },
        { type: "build", sk: "building", topic: "form", prompt: "Build the question.", answer: "What are you doing?", ex: "Wh- + auxiliary + subject + main verb." },
        { type: "mcq", sk: "grammar", topic: "form", prompt: "___ you like pizza?", why: { Are: "With the main verb *like*, use **do**.", Have: "*Have you like* is not English." }, options: ["Do", "Are", "Have"], ex: "**Do** you like pizza?" },
        { type: "mcq", sk: "grammar", topic: "form", prompt: "___ you see the doctor last week?", why: { Do: "*last week* = past: **Did**.", Have: "With *last week*, use the past simple." }, options: ["Did", "Do", "Have"], ex: "**Did** you see…?" },
        { type: "spot", sk: "correction", topic: "form", sentence: "Why didn't you did your homework?", wrong: 3, fix: "do", ex: "After **didn't**, use the base verb: *Why didn't you **do** your homework?*" },
        { type: "spot", sk: "correction", topic: "form", sentence: "Does she has a fever?", wrong: 2, fix: "have", ex: "*Does she **have**…?*" },
        { type: "mcq", sk: "grammar", topic: "form", prompt: "Which question uses **be** without another verb?", whyAll: "Look for a question with only one verb.", options: ["Is it hot?", "Is it raining?", "Does it hurt?"], ex: "*Is it hot?*" },
        { type: "mcq", sk: "grammar", topic: "wh", prompt: "___ is he? – He's my doctor.", why: { Where: "*Where* asks about a place.", When: "*When* asks about a time." }, options: ["Who", "Where", "When"], ex: "A person → **Who**." },
        { type: "fill", sk: "grammar", topic: "wh", prompt: "___ are we going home? – At 2 o'clock.", answer: "When", ex: "A time → **When**." },
        { type: "mcq", sk: "grammar", topic: "types", prompt: "*Is lack of exercise as dangerous as smoking?* – Yes, ___ .", why: { "it does": "The question uses **is**." }, options: ["it is", "it does"], ex: "Yes, it **is**." }
      ]
    }
  });
})();
