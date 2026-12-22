/* Grade 10B Classbook, Unit 2 Healthy Lifestyle, Lesson 4: Listening and Speaking (Classbook pages 20-21).
   Source: English for Me Grade 10 Semester B Classbook, pages 20-21:
     Activity 1 Discuss (10 sentences: doctor (D) or patient (P)?),
     Activity 2 Listen and answer (three conversations: Yasir, Reem, Younis; choose each patient's problem a-c and the doctor's advice d-f:
       Yasir: fever / sore throat / runny nose, sleep / medicine for a cold / take a day off;
       Reem: back pain / headache / dizziness, rest / see a specialist / painkillers;
       Younis: stress / cough / stomach ache, sleep more / exercise / take medicine),
     Activity 3 Discuss (pie chart "Survey results: Average number of hours Grade 10 students sleep per night":
       less than 7 hours 73%, 7 to 9 hours 20%, more than 9 hours 7%; checked on the page picture),
     Activity 4 Listen and complete (Khalifa's sleep survey, Skills Book page 42; Ahmed's answers),
     Activity 5 Pronunciation (intonation of the survey questions: What time do you go to bed? / How many hours of sleep do you usually get? /
       Do you feel tired when you wake up? / What stops you from sleeping well? / Do you think you get enough sleep?).
   IMPORTANT: the conversations of Activity 2 and Activity 4 are only on the class audio. This lesson does NOT give their answers.
   Listening is practised with conversations written for EPZ (marked as such) that the app reads aloud.
   Activity 5: the lesson teaches the usual rule (Yes/No questions rise, Wh- questions fall); students check it with the audio.
   Question shapes (book10/book.js): the first option of a multiple choice is the right one (the player shuffles).
   ex = the rule shown after the answer, why = what is wrong with a chosen option, retry = another question on the same idea, shown after a mistake. */
(function () {
  // written for EPZ (not the class audio): read aloud by the app with the Listen button
  var C1 = "Doctor: Good morning, Salim. Take a seat. What's the problem? Salim: I hurt my ankle. I fell over when I was playing football. Doctor: Where does it hurt? Here? Salim: Yes, it really hurts. Doctor: OK. It isn't broken. You need to rest it for a week, and you can take painkillers if it hurts. Don't play football until next week.";
  var C2 = "Doctor: Hello, Maryam. What's wrong? Maryam: I've got a terrible cough and a runny nose. It started three days ago. Doctor: Do you have a fever? Maryam: No, I don't. Doctor: It's just a cold. Drink lots of water and get plenty of sleep. Take this medicine three times a day. Maryam: When should I come back? Doctor: Come back if you don't feel better in a week.";
  var C3 = "Doctor: Hi, Hamad. What seems to be the problem? Hamad: I feel dizzy and I've got headaches every afternoon. Doctor: How much water do you drink? Hamad: Not much. I usually drink fizzy drinks. Doctor: I think you're dehydrated. Drink eight glasses of water a day and stop the fizzy drinks. If the headaches don't stop, I'll send you to a specialist.";
  var C4 = "Doctor: Good afternoon, Nasra. How can I help you? Nasra: I can't sleep well, and I feel tired all day. Doctor: What time do you go to bed? Nasra: About midnight, but I look at my phone in bed. Doctor: That's the problem. Put your phone away an hour before bed, and try to go to bed at the same time every day. Some exercise in the afternoon will help too.";

  EPZ_B10.add({
    id: "u2-4",
    title: "Listening and Speaking",
    skill: "listening",
    intro: "Get ready to **listen to conversations at the doctor's** and to **ask survey questions about sleep**. Learn what doctors and patients say, how to listen for a **problem** and **advice**, how to talk about a **chart**, and how your voice goes **up or down** at the end of a question.",
    goals: [
      "**Activity 1:** decide if a doctor or a patient says each sentence.",
      "**Activity 2:** listen for each patient's **problem** and the doctor's **advice** (there may be more than one).",
      "**Activity 3:** describe the pie chart about Grade 10 students' sleep.",
      "**Activity 4:** understand the questions of Khalifa's sleep survey.",
      "**Activity 5:** hear and use **rising** and **falling intonation** in questions."
    ],
    ready: "In class you can now sort the doctor and patient sentences, listen for problems and advice, talk about the sleep chart and ask the survey questions with the right intonation.",

    words: {
      patient: { w: "patient", ipa: "ˈpeɪʃnt", pos: "noun", def: "a person who is ill and sees a doctor", ar: "مَريض (عند الطبيب)", ex: "The doctor has ten *patients* this morning.", pic: "🧑‍⚕️", src: "text", note: "In your Classbook: Activities 1 and 2." },
      advice: { w: "advice", ipa: "ədˈvaɪs", pos: "noun (uncountable; verb: advise)", def: "what someone tells you that you should do", ar: "نَصيحة", ex: "The doctor's *advice* was to rest.", pic: "💬", src: "text", note: "Say *a piece of advice*, not *an advice*." },
      backpain: { w: "back pain", ipa: "bæk peɪn", pos: "noun", def: "a pain in your back", ar: "ألم الظَّهر", ex: "Sitting badly can give you *back pain*.", pic: "🧍", src: "book" },
      dizziness: { w: "dizziness", ipa: "ˈdɪzinəs", pos: "noun (adjective: dizzy)", def: "the feeling of being dizzy", ar: "دُوار", ex: "Dehydration can cause *dizziness*.", pic: "😵‍💫", src: "book" },
      medicine: { w: "medicine", ipa: "ˈmedsn", pos: "noun", def: "something you take to get better when you are ill", ar: "دَواء", ex: "Take this *medicine* three times a day.", pic: "💊", src: "book" },
      painkiller: { w: "painkiller", ipa: "ˈpeɪnkɪlə", pos: "noun (plural: painkillers)", def: "a medicine that makes pain less", ar: "مُسكِّن للألم", ex: "Take *painkillers* if your back hurts.", pic: "💊", src: "book" },
      specialist: { w: "specialist", ipa: "ˈspeʃəlɪst", pos: "noun", def: "a doctor who knows a lot about one part of the body or one kind of illness", ar: "طَبيب مُختَصّ", ex: "The doctor sent her to an eye *specialist*.", pic: "👩‍⚕️", src: "book" },
      dayoff: { w: "take a day off", ipa: "teɪk ə deɪ ɒf", pos: "phrase", def: "to not go to school or work for one day", ar: "يأخذ يوم إجازة", ex: "You have a fever: *take a day off* school.", pic: "🏠", src: "book" },
      rest: { w: "rest", ipa: "rest", pos: "verb / noun", def: "to relax, sleep or not move, so you get better", ar: "يَرتاح / راحة", ex: "*Rest* your leg for a few days.", pic: "🛌", src: "book" },
      survey: { w: "survey", ipa: "ˈsɜːveɪ", pos: "noun", def: "a set of questions you ask many people to find out what they do or think", ar: "استِبيان / مَسح", ex: "Khalifa did a *survey* about sleep habits.", pic: "📋", src: "text" },
      intonation: { w: "intonation", ipa: "ˌɪntəˈneɪʃn", pos: "noun", def: "the way your voice goes up and down when you speak", ar: "التَّنغيم (ارتفاع الصوت وانخفاضه)", ex: "Listen to the *intonation* at the end of the question.", pic: "🎵", src: "text" },
      average: { w: "average", ipa: "ˈævərɪdʒ", pos: "adjective / noun", def: "normal or usual; the number you get when you share a total equally", ar: "مُتَوَسِّط", ex: "The *average* number of hours students sleep is 6.", pic: "📊", src: "text", note: "In your Classbook: Activity 3." }
    },

    stages: [
      /* ---------------------------------------------------------------- Stage 1 */
      { id: "s1", title: "Lesson introduction", skill: "speaking", about: "At the doctor's: what doctors and patients say (Activity 1).", steps: [
        { k: "learn", tag: "Activity 1", h: "At the doctor's", body: [
          "A doctor **asks questions** and **gives instructions and advice**. A patient **describes the problem** and **asks what to do**.",
          { table: [["The doctor says…", "The patient says…"], ["Take a seat.", "I feel sick."], ["What's the problem?", "It's my arm."], ["Where does it hurt?", "It started yesterday."], ["Breathe in.", "When should I come back?"]] }
        ] },
        { k: "words", ids: ["patient", "advice"] },
        { k: "q", q: { type: "sort", sk: "speaking", topic: "dp", prompt: "Activity 1: doctor (D) or patient (P)?",
          groups: [{ name: "Doctor (D)", items: ["Breathe in.", "Where does it hurt?", "Take a seat.", "What's the problem?"] }, { name: "Patient (P)", items: ["I fell over.", "How often do I take them?", "I feel sick.", "It started yesterday.", "When should I come back?", "It's my arm."] }],
          ex: "The doctor **asks about** the problem and **gives instructions**. The patient **describes** the problem and asks about the **medicine** (*How often do I take them?*) or the **next visit**." } },
        { k: "q", q: { type: "mcq", sk: "speaking", topic: "dp", prompt: "*How often do I take them?* Who says it, and what is *them*?",
          options: ["The patient: *them* = the tablets or medicine.", "The doctor: *them* = the patients.", "The patient: *them* = the doctors."],
          why: { "The doctor: *them* = the patients.": "The speaker says **I take**: it's the person who takes medicine.", "The patient: *them* = the doctors.": "You don't *take* doctors: you take **medicine**." },
          ex: "A patient asks how many times a day to take the **medicine**." } }
      ] },

      /* ---------------------------------------------------------------- Stage 2 */
      { id: "s2", title: "Vocabulary: problems and advice", skill: "vocabulary", about: "The problems and advice of Activity 2, and the words for the survey and chart.", steps: [
        { k: "learn", tag: "Activity 2", h: "Problems and advice", body: [
          "In Activity 2 you choose each patient's **problem** (a–c) and the doctor's **advice** (d–f). You know some problems from Lesson 3 (*fever, sore throat, runny nose, headache, cough, stomach ache*). Here are the new words."
        ] },
        { k: "words", ids: ["backpain", "dizziness"] },
        { k: "words", ids: ["medicine", "painkiller", "specialist", "dayoff", "rest"] },
        { k: "q", q: { type: "sort", sk: "vocabulary", topic: "vocab", prompt: "Problem or advice? Sort the words from Activity 2.",
          groups: [{ name: "Problem", items: ["a fever", "back pain", "dizziness", "stress", "a cough"] }, { name: "Advice", items: ["sleep more", "see a specialist", "take painkillers", "take a day off", "exercise"] }],
          ex: "Problems are what is **wrong**. Advice is what the doctor says you **should do**." } },
        { k: "q", q: { type: "mcq", sk: "vocabulary", topic: "vocab", prompt: "The doctor can't find the problem with your eyes, so she sends you to an eye ___ .",
          options: ["specialist", "patient", "painkiller"],
          why: { patient: "**You** are the patient.", painkiller: "A painkiller is a medicine." },
          ex: "A doctor for one part of the body = a **specialist**." } },
        { k: "q", q: { type: "match", sk: "vocabulary", topic: "vocab", prompt: "Match the problem with good advice.",
          pairs: [["back pain", "rest and take painkillers"], ["a cold", "take medicine for a cold"], ["a high fever", "take a day off school"], ["stress", "exercise and sleep more"]] } },
        { k: "tip", h: "advice is uncountable", wrong: "The doctor gave me an advice. She gave me many advices.", right: "The doctor gave me some advice / a piece of advice.", body: [
          "**advice** (noun) has no plural and no *a*. The verb is **advise** /ədˈvaɪz/: *She advised me to rest.*"
        ] },
        { k: "words", ids: ["survey", "average", "intonation"] },
        { k: "q", q: { type: "fill", sk: "vocabulary", topic: "vocab", prompt: "Khalifa asked 30 classmates the same questions about sleep. He did a ___ .", answer: "survey",
          ex: "**survey** = the same questions for many people.",
          retry: { type: "fill", sk: "vocabulary", prompt: "Your voice goes up and down when you speak: this is called ___ .", answer: "intonation", ex: "**intonation**." } } }
      ] },

      /* ---------------------------------------------------------------- Stage 3 */
      { id: "s3", title: "Listening for problems and advice", skill: "listening", about: "Practise the skill of Activity 2 with conversations written for EPZ (the app reads them aloud).", steps: [
        { k: "learn", tag: "Activity 2", h: "How to listen for problems and advice", body: [
          "Before you listen, **read the options** (a–f). While you listen:",
          { ul: ["The **problem** comes after the doctor's question: *What's the problem? What's wrong?* Listen for *I've got… / I feel… / It hurts…*", "The **advice** comes near the end. Listen for *You need to… / Take… / Try to… / Don't… / You should…*", "There may be **more than one** problem or piece of advice!"] },
          { note: "The three conversations of Activity 2 (Yasir, Reem and Younis) are on your **class audio**: this lesson does not give their answers. Practise here with conversations written for EPZ. Press **Listen**." }
        ] },
        { k: "q", q: { type: "mcq", sk: "listening", topic: "listen", listen: C1, prompt: "Press **Listen**. Conversation 1: What is Salim's problem?",
          options: ["He hurt his ankle when he fell over.", "He has a fever.", "He has back pain."],
          whyAll: "Listen again after *What's the problem?*",
          ex: "*I hurt my ankle. I fell over…*" } },
        { k: "q", q: { type: "sort", sk: "listening", topic: "listen", listen: C1, prompt: "Conversation 1: Which advice does the doctor give Salim?",
          groups: [{ name: "The doctor says it", items: ["rest it for a week", "take painkillers if it hurts", "don't play football until next week"] }, { name: "Not said", items: ["see a specialist", "take a day off"] }],
          ex: "Three pieces of advice: **rest**, **painkillers**, **no football** for a week." } },
        { k: "q", q: { type: "sort", sk: "listening", topic: "listen", listen: C2, prompt: "Press **Listen**. Conversation 2: What are Maryam's problems?",
          groups: [{ name: "Maryam has it", items: ["a cough", "a runny nose"] }, { name: "Maryam doesn't have it", items: ["a fever", "a headache"] }],
          ex: "*I've got a terrible cough and a runny nose.* Doctor: *Do you have a fever?* – *No, I don't.*" } },
        { k: "q", q: { type: "mcq", sk: "listening", topic: "listen", listen: C2, prompt: "Conversation 2: What advice does the doctor give?",
          options: ["Drink water, sleep a lot and take medicine three times a day.", "Take a day off and see a specialist.", "Take painkillers and exercise."],
          whyAll: "Listen for *Drink… get… Take…* near the end.",
          ex: "Water + plenty of sleep + **medicine three times a day**." } },
        { k: "q", q: { type: "mcq", sk: "listening", topic: "listen", listen: C3, prompt: "Press **Listen**. Conversation 3: Why does the doctor think Hamad is dizzy?",
          options: ["He doesn't drink enough water.", "He doesn't sleep enough.", "He eats too much."],
          whyAll: "Listen to the doctor's question: *How much…?*",
          ex: "*Not much. I usually drink fizzy drinks.* → **dehydrated**." } },
        { k: "q", q: { type: "mcq", sk: "listening", topic: "listen", listen: C3, prompt: "Conversation 3: When will the doctor send Hamad to a specialist?",
          options: ["if the headaches don't stop", "today", "never"],
          whyAll: "Listen to the last sentence: *If…*",
          ex: "*If the headaches don't stop, I'll send you to a specialist.*" } }
      ] },

      /* ---------------------------------------------------------------- Stage 4 */
      { id: "s4", title: "Guided practice: the sleep chart and the survey", skill: "speaking", about: "Talk about the pie chart (Activity 3) and understand the survey questions (Activity 4).", steps: [
        { k: "learn", tag: "Activity 3", h: "The sleep chart", body: [
          "The pie chart on page 21 shows the **average number of hours Grade 10 students sleep per night**:",
          { table: [["Hours of sleep", "Students"], ["less than 7 hours", "**73%**"], ["7 to 9 hours", "**20%**"], ["more than 9 hours", "**7%**"]] },
          "Useful language: *The chart shows… · Most students (73%)… · Only 7%… · About a fifth (20%)… · This means that…*",
          { note: "Remember page 17: teenagers need **8 to 10 hours**." }
        ] },
        { k: "q", q: { type: "mcq", sk: "reading", topic: "chart", prompt: "What does the chart show? *(Hint: look at the title.)*",
          options: ["how many hours Grade 10 students sleep per night", "how many hours Grade 10 students exercise", "what time Grade 10 students go to bed"],
          whyAll: "Read the title: *Average number of hours…*",
          ex: "*Average number of hours Grade 10 students sleep per night.*" } },
        { k: "q", q: { type: "mcq", sk: "reading", topic: "chart", prompt: "How many students sleep **less than 7 hours**? *(Hint: the biggest part.)*",
          options: ["73%", "20%", "7%"], why: { "20%": "20% sleep **7 to 9** hours.", "7%": "7% sleep **more than 9** hours." },
          ex: "**73%**: almost three quarters of the students." } },
        { k: "q", q: { type: "mcq", sk: "speaking", topic: "chart", prompt: "What does the chart tell us? *(Hint: teenagers need 8 to 10 hours.)*",
          options: ["Most Grade 10 students don't get enough sleep.", "Most Grade 10 students sleep too much.", "All Grade 10 students sleep enough."],
          why: { "Most Grade 10 students sleep too much.": "Only 7% sleep more than 9 hours.", "All Grade 10 students sleep enough.": "73% sleep less than 7 hours: not enough." },
          ex: "73% sleep less than 7 hours, but teenagers need 8–10: **most don't sleep enough**." } },
        { k: "learn", tag: "Activity 4", h: "Khalifa's sleep survey", body: [
          "Khalifa asks his classmates about their **sleep habits**. These are the survey questions (you also see them in Activity 5):",
          { ul: ["What time do you go to bed?", "How many hours of sleep do you usually get?", "Do you feel tired when you wake up?", "What stops you from sleeping well?", "Do you think you get enough sleep?"] },
          { note: "In class you listen and complete the questions in your **Skills Book (page 42)**, then Ahmed's answers. Ahmed's answers are on the audio." }
        ] },
        { k: "q", q: { type: "fill", sk: "grammar", topic: "survey", prompt: "Complete the survey question: What ___ do you go to bed? *(Hint: asking about the clock.)*", answer: "time",
          ex: "**What time** = at which hour.",
          retry: { type: "fill", sk: "grammar", prompt: "How ___ hours of sleep do you usually get? *(Hint: asking for a number.)*", answer: "many", ex: "**How many** + plural noun." } } },
        { k: "q", q: { type: "match", sk: "speaking", topic: "survey", prompt: "Match each survey question with a possible answer.",
          pairs: [["What time do you go to bed?", "At about 11 o'clock."], ["How many hours of sleep do you usually get?", "About six."], ["Do you feel tired when you wake up?", "Yes, I do."], ["What stops you from sleeping well?", "My phone, I think."]] } }
      ] },

      /* ---------------------------------------------------------------- Stage 5 */
      { id: "s5", title: "Independent practice: intonation", skill: "speaking", about: "Rising and falling intonation in Yes/No and Wh- questions (Activity 5).", steps: [
        { k: "learn", tag: "Activity 5", h: "Up or down?", body: [
          "In Activity 5 you draw an arrow to show if your voice goes **up ↗** or **down ↘** at the end of each question. The usual rule:",
          { table: [["Question", "Intonation at the end", "Example"], ["**Yes/No** questions", "usually **rises ↗**", "Do you feel tired when you wake **up**? ↗"], ["**Wh-** questions", "usually **falls ↘**", "What time do you go to **bed**? ↘"]] },
          { note: "Check with the audio in class, and copy the rule into your exercise book (Activity 5, part 2)." }
        ] },
        { k: "q", q: { type: "mcq", sk: "listening", topic: "intonation", listen: "Do you think you get enough sleep?", prompt: "Press **Listen**. *Do you think you get enough sleep?* Does the intonation usually rise or fall at the end?",
          options: ["It rises ↗: it's a Yes/No question.", "It falls ↘: it's a Wh- question."], why: { "It falls ↘: it's a Wh- question.": "It starts with **Do**: a Yes/No question." },
          ex: "Yes/No question → **rising** ↗." } },
        { k: "q", q: { type: "sort", sk: "speaking", topic: "intonation", prompt: "Sort the survey questions: rising or falling intonation?",
          groups: [{ name: "Rises ↗ (Yes/No)", items: ["Do you feel tired when you wake up?", "Do you think you get enough sleep?"] }, { name: "Falls ↘ (Wh-)", items: ["What time do you go to bed?", "How many hours of sleep do you usually get?", "What stops you from sleeping well?"] }],
          ex: "Start with **Do** → rises. Start with **What / How many** → falls." } },
        { k: "q", q: { type: "fill", sk: "speaking", topic: "intonation", prompt: "Activity 5, part 2: In Yes/No questions the intonation ___ at the end of the question.", answer: "rises|goes up|usually rises",
          ex: "Yes/No questions → **rises**.",
          retry: { type: "fill", sk: "speaking", prompt: "In Wh- questions, the intonation ___ at the end of the question.", answer: "falls|goes down|usually falls", ex: "Wh- questions → **falls**." } } },
        { k: "q", q: { type: "mcq", sk: "speaking", topic: "intonation", prompt: "A doctor asks: *Where does it hurt?* What is the intonation at the end?",
          options: ["falling ↘", "rising ↗"], why: { "rising ↗": "*Where* is a Wh- word: the voice usually falls." },
          ex: "Wh- question → **falling** ↘." } },
        { k: "q", q: { type: "mcq", sk: "speaking", topic: "dp", prompt: "Which is good **advice** for a student who sleeps only 5 hours?",
          options: ["You should go to bed earlier and put your phone away.", "You should drink more fizzy drinks.", "You should study until 2 a.m."],
          whyAll: "Think about the Sleep tips on page 17.",
          ex: "Advice: **You should** + base verb." } },
        { k: "q", q: { type: "spot", sk: "correction", topic: "vocab", sentence: "The doctor gave me some good advices.", wrong: 6, fix: "advice.",
          ex: "**advice** is uncountable: no **-s**." } }
      ] },

      /* ---------------------------------------------------------------- Stage 6 */
      { id: "s6", title: "Lesson readiness challenge", skill: "listening", about: "Listen to a new conversation, find the problem and advice, then write your own survey answers.", steps: [
        { k: "learn", tag: "Challenge", h: "A new conversation", body: [
          "Press **Listen** on the next questions and find Nasra's **problem** and the doctor's **advice**. Try first **without** reading the text.",
          { note: "Written for EPZ. This conversation is not on your class audio." }
        ] },
        { k: "q", q: { type: "mcq", sk: "listening", topic: "listen", listen: C4, prompt: "Press **Listen**. What is Nasra's problem?",
          options: ["She can't sleep well and feels tired all day.", "She has a stomach ache.", "She has back pain."],
          whyAll: "Listen after *How can I help you?*", ex: "*I can't sleep well, and I feel tired all day.*" } },
        { k: "q", q: { type: "sort", sk: "listening", topic: "listen", listen: C4, prompt: "Which advice does the doctor give?",
          groups: [{ name: "Advice given", items: ["put the phone away an hour before bed", "go to bed at the same time every day", "do some exercise in the afternoon"] }, { name: "Not given", items: ["take painkillers", "see a specialist"] }],
          ex: "Three pieces of advice: phone away, same bedtime, exercise." } },
        { k: "q", q: { type: "mcq", sk: "speaking", topic: "dp", listen: C4, prompt: "*What time do you go to bed?* Who asks this, and what is the intonation?",
          options: ["the doctor; falling ↘", "Nasra; rising ↗", "the doctor; rising ↗"],
          why: { "Nasra; rising ↗": "The **doctor** asks the questions here.", "the doctor; rising ↗": "*What time…?* is a Wh- question: usually **falling**." },
          ex: "Doctor's question, Wh- → **falling**." } },
        { k: "write", h: "Answer Khalifa's survey", body: [
          "Answer the five survey questions about **your** sleep in full sentences: What time do you go to bed? How many hours of sleep do you usually get? Do you feel tired when you wake up? What stops you from sleeping well? Do you think you get enough sleep?"
        ], checks: [{ t: "At least 40 words", min: 40 }, { t: "You give a time or a number of hours", re: "\\d|o'clock|hours?|midnight" }, { t: "You say if you feel tired", re: "tired" }, { t: "You say what stops you from sleeping well", re: "stops|phone|screen|noise|homework|worry|stress|nothing" }],
          model: "I usually go to bed at about 11 o'clock. I get about seven hours of sleep. Yes, I often feel tired when I wake up. My phone stops me from sleeping well because I check it in bed. No, I don't think I get enough sleep: teenagers need 8 to 10 hours." }
      ] }
    ],

    /* ---------------------------------------------------------------- final assessment: no hints, no second tries */
    assess: {
      topics: {
        dp: { name: "What doctors and patients say (Activity 1)", stage: "s1" },
        vocab: { name: "Problems and advice words (back pain, specialist, painkillers…)", stage: "s2" },
        listen: { name: "Listening for problems and advice (Activity 2)", stage: "s3" },
        chart: { name: "Talking about the sleep chart (Activity 3)", stage: "s4" },
        survey: { name: "The sleep survey questions (Activity 4)", stage: "s4" },
        intonation: { name: "Rising and falling intonation (Activity 5)", stage: "s5" }
      },
      qs: [
        { type: "sort", sk: "speaking", topic: "dp", prompt: "Doctor or patient?", groups: [{ name: "Doctor", items: ["Take a seat.", "Breathe in.", "Where does it hurt?"] }, { name: "Patient", items: ["I fell over.", "When should I come back?", "It's my arm."] }], ex: "Doctors ask and instruct; patients describe and ask what to do." },
        { type: "mcq", sk: "speaking", topic: "dp", prompt: "Who says *How often do I take them?*", why: { "the doctor": "The speaker takes the medicine: the **patient**." }, options: ["the patient", "the doctor"], ex: "The patient asks about the medicine." },
        { type: "match", sk: "vocabulary", topic: "vocab", prompt: "Match each word with its meaning.", pairs: [["specialist", "a doctor for one kind of illness"], ["painkiller", "a medicine that makes pain less"], ["take a day off", "not go to school for a day"], ["dizziness", "feeling that everything turns"], ["patient", "an ill person who sees a doctor"]] },
        { type: "mcq", sk: "vocabulary", topic: "vocab", prompt: "Which is **advice**, not a problem?", whyAll: "Advice = what you should do.", options: ["rest", "back pain", "a fever"], ex: "**rest** is advice." },
        { type: "spot", sk: "correction", topic: "vocab", sentence: "She gave me an advice about sleep.", wrong: 3, fix: "some", ex: "**advice** is uncountable: *some advice*." },
        { type: "mcq", sk: "listening", topic: "listen", prompt: "In a doctor's conversation, where do you usually hear the **advice**?", why: { "at the very start": "At the start the doctor asks about the problem." }, options: ["near the end, after the problem", "at the very start"], ex: "Problem first, advice near the end." },
        { type: "mcq", sk: "listening", topic: "listen", prompt: "Which words tell you the doctor is giving **advice**?", whyAll: "Advice = what you should do.", options: ["You need to… / Take… / Try to…", "I've got… / I feel…", "What's the problem?"], ex: "*You need to / Take / Try to / You should*." },
        { type: "mcq", sk: "listening", topic: "listen", prompt: "Listen. What is the problem?", listen: "Doctor: What's wrong? Patient: I've got a terrible headache, and I feel dizzy when I stand up.", whyAll: "Press Listen again: there are two problems.", options: ["a headache and dizziness", "a cough and a fever", "back pain"], ex: "*a terrible headache… I feel dizzy*." },
        { type: "mcq", sk: "listening", topic: "listen", prompt: "Listen. What is the advice?", listen: "Doctor: It's not serious. Stay at home tomorrow and rest. Take these painkillers twice a day.", whyAll: "Press Listen again: there are two pieces of advice.", options: ["take a day off and take painkillers", "see a specialist", "do more exercise"], ex: "Stay at home + painkillers." },
        { type: "mcq", sk: "reading", topic: "chart", prompt: "In the chart on page 21, what percentage of Grade 10 students sleep 7 to 9 hours?", why: { "73%": "73% sleep **less than 7** hours.", "7%": "7% sleep **more than 9** hours." }, options: ["20%", "73%", "7%"], ex: "**20%**." },
        { type: "truefalse", sk: "reading", topic: "chart", prompt: "The chart shows that most Grade 10 students sleep less than 7 hours.", answer: true, ex: "73% sleep less than 7 hours." },
        { type: "fill", sk: "grammar", topic: "survey", prompt: "Survey: How ___ hours of sleep do you usually get?", answer: "many", ex: "**How many**." },
        { type: "mcq", sk: "grammar", topic: "survey", prompt: "Which survey question asks about a **reason**?", whyAll: "Which question asks what causes bad sleep?", options: ["What stops you from sleeping well?", "What time do you go to bed?", "Do you feel tired when you wake up?"], ex: "*What stops you…?*" },
        { type: "mcq", sk: "speaking", topic: "intonation", prompt: "*Do you feel tired when you wake up?* The intonation at the end usually…", why: { "falls ↘": "It's a Yes/No question: it usually rises." }, options: ["rises ↗", "falls ↘"], ex: "Yes/No → rises." },
        { type: "mcq", sk: "speaking", topic: "intonation", prompt: "*What time do you go to bed?* The intonation at the end usually…", why: { "rises ↗": "It's a Wh- question: it usually falls." }, options: ["falls ↘", "rises ↗"], ex: "Wh- → falls." },
        { type: "sort", sk: "speaking", topic: "intonation", prompt: "Rising or falling?", groups: [{ name: "Rises ↗", items: ["Are you okay?", "Do you have a fever?"] }, { name: "Falls ↘", items: ["Where does it hurt?", "What's the problem?"] }], ex: "Yes/No rises, Wh- falls." }
      ]
    }
  });
})();
