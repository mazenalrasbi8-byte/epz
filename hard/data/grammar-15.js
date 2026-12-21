/* Hard Level / Grammar / Part 15: Wish and If Only */
(function (E) {
  var h = E.h, m = h.m, tf = h.tf, f = h.f, c = h.c, cs = h.cs, b = h.b, mt = h.mt, T = h.T;
  E.parts["grammar-15"] = {
    learn: [
      { k: "intro", kick: "What is it?", e: "🌠", h: "Wish and If only", p: ["We use **wish** and **if only** to say that we want a situation to be **different** from the real one: now, in the past, or in someone's behaviour.", "Like the Second and Third Conditionals, the verb goes **one step back in time** to show it is **not real**."], ex: [["I **wish** I **had** a bigger room.", "Real: my room is small (now)."], ["I **wish** I **had studied** harder.", "Real: I didn't study hard (past)."], ["**If only** it **would stop** raining!", "I want the rain to stop (annoyed)."]] },
      { k: "table", kick: "The big picture", h: "Three kinds of wishes", head: ["Wish about", "Structure", "Example"], rows: [["the **present**", "wish + **past simple**", "I wish I **knew** the answer."], ["the **past** (regret)", "wish + **past perfect**", "I wish I **hadn't eaten** so much."], ["someone's **behaviour** (complaint)", "wish + **would** + verb", "I wish you **would listen**."]] },
      { k: "table", kick: "Present wishes", h: "wish + past simple (were for be)", head: ["Real situation (now)", "Wish"], rows: [["I don't have a car.", "I wish I **had** a car."], ["She lives far away.", "I wish she **didn't live** so far away."], ["I'm not tall.", "I wish I **were** taller."], ["It's so hot today.", "I wish it **weren't** so hot."]], note: "Use **were** for all subjects, especially in formal English: I wish I **were**, I wish he **were**. (In speech you may hear was.)" },
      { k: "table", kick: "Past regrets", h: "wish + past perfect", head: ["Real situation (past)", "Wish"], rows: [["I didn't study for the test.", "I wish I **had studied** for the test."], ["I said something rude.", "I wish I **hadn't said** that."], ["We missed the bus.", "I wish we **hadn't missed** the bus."]], note: "The past perfect (**had + past participle**) shows a regret about the past. The past cannot change." },
      { k: "table", kick: "Complaints and wanting change", h: "wish + would + verb", head: ["Situation", "Wish"], rows: [["My brother always takes my phone.", "I wish he **would stop** taking my phone."], ["You never help at home.", "I wish you **would help** more."], ["The neighbours are noisy.", "I wish they **wouldn't make** so much noise."], ["It keeps raining.", "I wish it **would stop** raining."]], note: "Use **would** for other people or things we want to **change**. Don't use it about yourself: ~~I wish I would~~ → I wish I **could** / I wish I **were**." },
      { k: "table", kick: "Ability", h: "wish + could / could have", head: ["Real situation", "Wish"], rows: [["I can't swim.", "I wish I **could swim**."], ["I couldn't go to the wedding.", "I wish I **could have gone** to the wedding."], ["We can't stay longer.", "I wish we **could stay** longer."]] },
      { k: "examples", kick: "If only", h: "A stronger wish", items: [["**If only** I **had** more time!", "= I wish I had more time (stronger feeling)."], ["**If only** I **hadn't lost** my wallet!", "a strong regret about the past"], ["**If only** you **would** tell me the truth!", "a strong complaint"]], p: "**If only** uses the **same tenses** as wish. It is more emotional and often ends with **!**" },
      { k: "table", kick: "Compare", h: "wish or hope?", head: ["hope (possible, real future)", "wish (unreal or impossible now)"], rows: [["I **hope** you **pass** the exam.", "I **wish** I **were** better at maths."], ["I **hope** it **doesn't rain** tomorrow.", "I **wish** it **weren't** raining now."], ["We **hope** they **will come**.", "We **wish** they **had come**."]], note: "**hope** + present or will: a real possibility. **wish** + past tenses: something we can't change now." },
      { k: "steps", kick: "Guided example", h: "From a fact to a wish", q: "Fact: I didn't bring my umbrella.", items: [["Is it about now, the past, or someone's behaviour?", "the past → regret"], ["Change it to the opposite.", "bring → had brought"], ["Go one step back: past simple → past perfect.", "I wish I **had brought** my umbrella."], ["For a stronger feeling, use If only.", "**If only** I **had brought** my umbrella!"]] },
      { k: "passage", kick: "In context", h: "Exam day", text: "Yousef sat outside the exam hall. 'I **wish** I **had revised** more last week,' he said. 'And I **wish** I **weren't** so nervous now.'\nHis friend Hamad was annoyed. 'I **wish** you **would stop** worrying! You always say this. **If only** I **could** help you.'\nYousef smiled. 'I **hope** the questions **are** easy.' After the exam, he laughed: 'I **wish** I **had believed** you, Hamad. It was fine!'", p: "Past regret (had revised, had believed), present wish (weren't), complaint (would stop), ability (could), a real hope (hope ... are)." },
      { k: "mistakes", h: "Watch out for these", items: [["I wish I have a car.", "I wish I **had** a car.", "A present wish: past simple."], ["I wish I didn't eat so much yesterday.", "I wish I **hadn't eaten** so much yesterday.", "A past regret: past perfect."], ["I wish I would be taller.", "I wish I **were** taller.", "Don't use would about yourself."], ["I wish you pass the exam.", "I **hope** you pass the exam.", "A real possibility: hope."], ["If only I didn't miss the bus this morning!", "If only I **hadn't missed** the bus this morning!", "A past regret: past perfect."], ["I wish I can speak Japanese.", "I wish I **could** speak Japanese.", "can → could."]] },
      { k: "tip", h: "Quick tips", items: ["**Now** → past simple (were). **Past** → past perfect. **Someone's behaviour** → would.", "Go **one step back** in time from the real situation.", "**If only** = a stronger wish with the same tenses.", "Possible future? Use **hope**, not wish."] },
      { k: "practice", h: "Short practice", p: "Choose or type the answer, then check.", qs: [m("I wish I ___ the answer. (I don't know it.)", ["knew", "know", "had known"], "A present wish: past simple."), f("I wish I ___ (not / say) that yesterday. Type the short form.", "hadn't said|had not said", "A past regret: past perfect."), m("I wish you ___ talking during the film!", ["would stop", "stop", "had stopped"], "A complaint: would + verb."), c("I wish I can swim.", "I wish I could swim.", "can → could."), m("I ___ you have a great holiday.", ["hope", "wish", "would"], "A real possibility: hope.")] }
    ],
    tests: [
      T("Recognising wishes", "Choose the correct form after wish or if only.", [
        m("I wish I ___ a bigger room. (My room is small.)", ["had", "have", "will have", "had had"], "A present wish: past simple."),
        m("I wish I ___ harder for the test last week.", ["had studied", "studied", "study", "would study"], "A past regret: past perfect."),
        m("I wish my brother ___ taking my things!", ["would stop", "stops", "had stopped", "stop"], "A complaint: would + verb."),
        m("I wish I ___ taller.", ["were", "am", "would be", "have been"], "A present wish with be: were."),
        m("If only I ___ my keys this morning!", ["hadn't lost", "didn't lose", "don't lose", "wouldn't lose"], "A past regret: past perfect."),
        m("I wish I ___ play the guitar. (I can't.)", ["could", "can", "would", "will"], "Ability: could."),
        mt("Match each wish with what it is about.", [["I wish I knew her name.", "the present"], ["I wish I had called her.", "the past"], ["I wish she would call me.", "someone's behaviour"], ["I wish I could call her.", "ability"]], "past simple / past perfect / would / could."),
        tf("'If only' uses the same tenses as 'wish'.", true, "If only = a stronger wish."),
        tf("'I wish I have more time.' is correct.", false, "A present wish: I wish I had more time."),
        f("Complete: I wish it ___ so cold today. Type the formal negative of be.", "weren't|were not", "A present wish with be: weren't.")
      ]),
      T("Building wishes", "Type the verbs and build the sentences.", [
        f("I don't speak Chinese. → I wish I ___ (speak) Chinese.", "spoke", "A present wish: past simple."),
        f("I didn't go to the party. → I wish I ___ (go) to the party.", "had gone|'d gone", "A past regret: past perfect."),
        f("You never listen to me. → I wish you ___ (listen) to me.", "would listen|'d listen", "A complaint: would + verb."),
        f("She lives so far away. → I wish she ___ (not / live) so far away. Type the short form.", "didn't live|did not live", "A present wish: past simple negative."),
        f("I couldn't see the match. → I wish I ___ (see) the match.", "could have seen", "A past ability: could have + past participle."),
        b("Put the words in order.", "I wish I had brought my umbrella.", "wish + past perfect."),
        b("Put the words in order.", "If only you would tell me the truth!", "If only + would + verb."),
        m("Choose the correct sentence.", ["I wish we could stay longer.", "I wish we can stay longer.", "I wish we would can stay longer."], "Ability: could."),
        m("Choose the correct sentence.", ["I wish I hadn't eaten so much.", "I wish I didn't ate so much.", "I wish I haven't eaten so much."], "A past regret: hadn't + past participle."),
        tf("'I wish I would be rich.' is a good sentence.", false, "Don't use would about yourself: I wish I were rich.")
      ]),
      T("wish, if only or hope?", "Choose the best word or form for the meaning.", [
        m("I ___ you pass your driving test tomorrow.", ["hope", "wish", "wished"], "A real possibility: hope."),
        m("I ___ I were better at maths.", ["wish", "hope", "will hope"], "Unreal now: wish."),
        m("___ I hadn't said that! I feel terrible.", ["If only", "I hope", "Unless"], "A strong regret: If only."),
        m("I hope it ___ tomorrow. We want to play football.", ["doesn't rain", "didn't rain", "hadn't rained", "wouldn't rained"], "hope + present: a real possibility."),
        m("I wish it ___ raining now. We want to go out.", ["weren't", "isn't", "won't be", "hadn't"], "Unreal now: wish + past (weren't)."),
        m("Fact: I failed because I didn't revise. Which wish fits?", ["I wish I had revised.", "I wish I revised now.", "I hope I revised."], "A past regret: past perfect."),
        m("Fact: My neighbour plays loud music every night. Which wish fits?", ["I wish he would turn it down.", "I wish he turned it down yesterday.", "I hope he had turned it down."], "Someone's behaviour: would."),
        f("We ___ they will come to our wedding. Type hope or wish.", "hope", "A real possibility with will: hope."),
        f("I ___ I had more free time. Type hope or wish.", "wish", "Unreal now: wish + past simple."),
        tf("'I wish you will have a nice holiday.' is correct.", false, "A real future possibility: I hope you have a nice holiday.")
      ]),
      T("Find and fix the mistakes", "Correct the mistakes with wish, if only and hope.", [
        c("I wish I have a car.", "I wish I had a car.", "A present wish: past simple."),
        c("I wish I didn't eat so much yesterday.", "I wish I hadn't eaten so much yesterday.", "A past regret: past perfect."),
        c("I wish I would be taller.", "I wish I were taller.|I wish I was taller.", "Don't use would about yourself: I wish I were taller."),
        c("I wish you pass the exam.", "I hope you pass the exam.", "A real possibility: hope."),
        c("If only I didn't miss the bus this morning!", "If only I hadn't missed the bus this morning!", "A past regret: past perfect."),
        c("I wish I can speak Japanese.", "I wish I could speak Japanese.", "can → could."),
        c("I wish you would told me earlier.", "I wish you had told me earlier.", "A past regret: past perfect."),
        m("Which sentence is correct?", ["I wish my sister wouldn't borrow my clothes.", "I wish my sister doesn't borrow my clothes.", "I wish my sister won't borrow my clothes."], "A complaint: wouldn't + verb."),
        m("Which sentence is correct?", ["If only I could have helped you.", "If only I can have helped you.", "If only I could helped you."], "Past ability: could have + past participle."),
        tf("'I wish I were on the beach right now.' is correct.", true, "A present wish with be: were.")
      ]),
      T("Wishes in context", "Read the story and complete or correct it.", [
        f("Yousef: 'I wish I ___ (revise) more last week.'", "had revised|'d revised", "A past regret: past perfect."),
        f("Yousef: 'I wish I ___ (not / be) so nervous now.' Type the formal short form.", "weren't|were not", "A present wish: weren't."),
        f("Hamad: 'I wish you ___ (stop) worrying!'", "would stop|'d stop", "A complaint: would + verb."),
        f("Hamad: 'If only I ___ (can) help you.'", "could", "Ability: could."),
        f("Yousef: 'I ___ the questions are easy.' Type hope or wish.", "hope", "A real possibility: hope."),
        f("After the exam: 'I wish I ___ (believe) you, Hamad.'", "had believed|'d believed", "A past regret: past perfect."),
        c("Yousef: I wish I didn't stay up so late last night.", "Yousef: I wish I hadn't stayed up so late last night.", "A past regret: past perfect."),
        c("Hamad: I wish I would be calm like you.", "Hamad: I wish I were calm like you.|Hamad: I wish I was calm like you.", "Don't use would about yourself."),
        b("Put the words in order.", "If only I had slept more last night!", "If only + past perfect."),
        m("What does Yousef regret after the exam?", ["He didn't believe Hamad.", "He believed Hamad.", "He wants Hamad to stop talking."], "I wish I had believed you = he didn't believe him.")
      ])
    ]
  };
})(window.EPZ_HARD);
