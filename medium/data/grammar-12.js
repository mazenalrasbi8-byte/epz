/* Medium Level / Grammar / Part 12: Question Tags */
(function (E) {
  var h = E.h, m = h.m, tf = h.tf, f = h.f, c = h.c, cs = h.cs, b = h.b, mt = h.mt, T = h.T;
  E.parts["grammar-12"] = {
    learn: [
      { k: "intro", kick: "What are they?", e: "❓", h: "Question tags", p: ["A **question tag** is a short question at the **end** of a sentence: ..., **isn't it?** / ..., **don't you?**", "We use tags to **check** something we think is true, or to ask someone to **agree** with us."], ex: [["It's hot today, **isn't it**?", "I think it's hot. Do you agree?"], ["You speak Arabic, **don't you**?", "I think you do. I'm checking."], ["She can't swim, **can she**?", "I think she can't."]] },
      { k: "table", kick: "The basic rule", h: "Positive sentence → negative tag, negative sentence → positive tag", head: ["Sentence", "Tag"], rows: [["You **are** tired,", "**aren't** you?"], ["You **aren't** tired,", "**are** you?"], ["He **has** finished,", "**hasn't** he?"], ["He **hasn't** finished,", "**has** he?"]], note: "The tag uses a **pronoun** (he, she, it, they...), never a noun: Ali is late, isn't **he**? (not ~~isn't Ali?~~). Negative tags use the **short form**: isn't, don't, can't." },
      { k: "table", kick: "Which helping verb?", h: "Repeat the helping verb (auxiliary)", head: ["Sentence", "Tag"], rows: [["She **is** working,", "isn't she?"], ["They **were** at home,", "weren't they?"], ["You**'ve** seen it,", "haven't you?"], ["He **can** drive,", "can't he?"], ["We **should** go,", "shouldn't we?"], ["It **will** rain,", "won't it?"]] },
      { k: "table", kick: "No helping verb?", h: "Use do, does or did", head: ["Sentence", "Tag"], rows: [["You **like** pizza,", "**don't** you?"], ["She **lives** in Sur,", "**doesn't** she?"], ["They **went** home,", "**didn't** they?"], ["He **didn't call**,", "**did** he?"]], note: "Present simple: **do / does**. Past simple: **did**. Look at the subject and the tense." },
      { k: "examples", kick: "Which pronoun?", h: "Choosing the pronoun in the tag", items: [["**Ali** is your cousin, isn't **he**?", "a man → he"], ["**The film** was long, wasn't **it**?", "a thing → it"], ["**This / That** is your bag, isn't **it**?", "this / that → it"], ["**Your parents** are kind, aren't **they**?", "plural → they"], ["**Everyone** is here, aren't **they**?", "everyone / someone / nobody → they"], ["**There is** a test today, isn't **there**?", "there → there"]] },
      { k: "table", kick: "Special cases", h: "Learn these by heart", head: ["Sentence", "Tag", "Note"], rows: [["**I am** right,", "**aren't I**?", "not ~~amn't I~~"], ["**Let's** go,", "**shall we**?", "a suggestion"], ["**Open** the door,", "**will you**?", "an imperative (a request)"], ["She **never** eats meat,", "**does** she?", "never is negative → positive tag"], ["**Nobody** called,", "**did they**?", "nobody / nothing are negative"]] },
      { k: "examples", kick: "Saying it", h: "Two ways to say a tag", items: [["It's a nice day, isn't it? ↘", "Voice goes **down**: I'm sure. I just want you to agree."], ["You've got your keys, haven't you? ↗", "Voice goes **up**: I'm not sure. It's a real question."]] },
      { k: "table", kick: "Answering", h: "Answer about the facts", head: ["Question", "If it's true", "If it's not true"], rows: [["You're from Nizwa, aren't you?", "**Yes, I am.**", "**No, I'm not.**"], ["You don't eat fish, do you?", "**No, I don't.** (I don't eat fish.)", "**Yes, I do.** (I eat fish.)"]], note: "Answer about the **real fact**, not about the tag." },
      { k: "passage", kick: "In context", h: "The first day back", text: "Huda: You're in my class this year, **aren't you**?\nLaila: Yes, I am! It's a big classroom, **isn't it**?\nHuda: It is. Mr Saleh teaches us English, **doesn't he**?\nLaila: I think so. You didn't do the summer project, **did you**?\nHuda: Of course I did! Let's sit together, **shall we**?\nLaila: Good idea. Nobody has taken that desk, **have they**?", p: "Positive → negative tag (aren't you, isn't it, doesn't he). Negative → positive tag (did you, have they). Let's → shall we." },
      { k: "mistakes", h: "Watch out for these", items: [["She is your sister, is she?", "She is your sister, **isn't she**?", "Positive sentence → negative tag."], ["You like tea, aren't you?", "You like tea, **don't you**?", "No helping verb → use do."], ["Omar went home, didn't Omar?", "Omar went home, didn't **he**?", "Use a pronoun in the tag."], ["I'm late, amn't I?", "I'm late, **aren't I**?", "I am → aren't I."], ["He never helps, doesn't he?", "He never helps, **does he**?", "never is negative → positive tag."], ["They've finished, didn't they?", "They've finished, **haven't they**?", "Repeat the helping verb have."]] },
      { k: "tip", h: "Quick tips", items: ["Two steps: 1. find the **helping verb** (or use do / does / did); 2. **switch** positive ↔ negative.", "Always use a **pronoun** in the tag.", "Remember: **I am → aren't I**, **Let's → shall we**, **imperative → will you**.", "**never, nobody, nothing** make the sentence negative → **positive** tag."] },
      { k: "practice", h: "Short practice", p: "Choose or type the tag, then check.", qs: [m("It's cold today, ___?", ["isn't it", "is it", "doesn't it"], "Positive be → isn't it."), m("You don't like coffee, ___?", ["do you", "don't you", "are you"], "Negative → positive tag."), f("She lives near the school, ___ she?", "doesn't", "Present simple, she → doesn't."), c("Ali can swim, can't Ali?", "Ali can swim, can't he?", "Use a pronoun."), m("Let's start, ___?", ["shall we", "don't we", "will you"], "Let's → shall we.")] }
    ],
    tests: [
      T("Positive or negative tag?", "Choose the correct question tag.", [
        m("You are a student, ___?", ["aren't you", "are you", "don't you"], "Positive → negative tag."),
        m("He isn't hungry, ___?", ["is he", "isn't he", "does he"], "Negative → positive tag."),
        m("They have finished, ___?", ["haven't they", "have they", "didn't they"], "Repeat have."),
        m("She can speak French, ___?", ["can't she", "can she", "doesn't she"], "Repeat can."),
        m("We weren't late, ___?", ["were we", "weren't we", "did we"], "Negative → positive."),
        m("It will be sunny, ___?", ["won't it", "will it", "isn't it"], "will → won't."),
        m("You shouldn't eat that, ___?", ["should you", "shouldn't you", "do you"], "Negative → positive."),
        tf("A positive sentence usually takes a negative tag.", true, "Positive → negative."),
        tf("'He's tired, is he?' follows the basic rule.", false, "Positive → negative tag: isn't he?"),
        f("Complete: You're coming, ___ you?", "aren't", "Positive are → aren't.")
      ]),
      T("do, does, did and pronouns", "Type the tag or choose the pronoun.", [
        f("You like pizza, ___ you?", "don't", "Present simple, you → don't."),
        f("She lives in Sur, ___ she?", "doesn't", "Present simple, she → doesn't."),
        f("They went to the beach, ___ they?", "didn't", "Past simple → didn't."),
        f("He didn't call you, ___ he?", "did", "Negative → positive: did."),
        f("Your father works in a hospital, ___ he?", "doesn't", "Present simple, he → doesn't."),
        m("Ali is your cousin, isn't ___?", ["he", "Ali", "it"], "A man → he."),
        m("The film was boring, wasn't ___?", ["it", "he", "they"], "A thing → it."),
        m("That is your phone, isn't ___?", ["it", "that", "this"], "that → it."),
        m("Your friends play football, don't ___?", ["they", "you", "friends"], "Plural → they."),
        b("Put the words in order to make a sentence with a tag.", "You saw the match, didn't you?", "Past simple → didn't you?")
      ]),
      T("Special cases and meaning", "Choose the tag for the special cases.", [
        m("I'm in your team, ___?", ["aren't I", "amn't I", "am not I"], "I am → aren't I."),
        m("Let's go to the beach, ___?", ["shall we", "don't we", "won't we"], "Let's → shall we."),
        m("Close the window, ___?", ["will you", "do you", "don't you"], "Imperative → will you."),
        m("She never eats meat, ___?", ["does she", "doesn't she", "is she"], "never is negative → positive tag."),
        m("Nobody called me, ___?", ["did they", "didn't they", "did he"], "nobody → did they."),
        m("Everyone is ready, ___?", ["aren't they", "isn't he", "isn't everyone"], "everyone → they."),
        m("There is a test tomorrow, ___?", ["isn't there", "isn't it", "is there"], "there → isn't there."),
        m("You don't eat fish, do you? — (You eat fish.) You answer:", ["Yes, I do.", "No, I don't.", "Yes, I don't."], "Answer about the fact: you eat fish → Yes, I do."),
        m("'It's a lovely day, isn't it? ↘' (voice goes down) means:", ["I'm sure. Please agree.", "I really don't know.", "It's not a lovely day."], "Falling voice: asking for agreement."),
        f("Let's have lunch, ___ we?", "shall", "Let's → shall we.")
      ]),
      T("Find and fix the mistakes", "Correct the question tags.", [
        c("She is your sister, is she?", "She is your sister, isn't she?", "Positive → negative tag."),
        c("You like tea, aren't you?", "You like tea, don't you?", "No helping verb → do."),
        c("Omar went home, didn't Omar?", "Omar went home, didn't he?", "Use a pronoun."),
        c("I'm late, amn't I?", "I'm late, aren't I?", "I am → aren't I."),
        c("He never helps, doesn't he?", "He never helps, does he?", "never → positive tag."),
        c("They've finished, didn't they?", "They've finished, haven't they?", "Repeat have."),
        c("Your mother works here, don't she?", "Your mother works here, doesn't she?", "she → doesn't."),
        m("Which sentence is correct?", ["You can't swim, can you?", "You can't swim, can't you?", "You can't swim, do you?"], "Negative → positive, repeat can."),
        m("Which sentence is correct?", ["Pass me the salt, will you?", "Pass me the salt, do you?", "Pass me the salt, are you?"], "Imperative → will you."),
        tf("'There aren't any eggs, are there?' is correct.", true, "Negative → positive, there → there.")
      ]),
      T("Question tags in conversation", "Read the conversation, then complete or correct it.", [
        f("Huda: You're in my class this year, ___ you?", "aren't", "Positive are → aren't."),
        f("Laila: It's a big classroom, ___ it?", "isn't", "Positive is → isn't."),
        f("Huda: Mr Saleh teaches us English, ___ he?", "doesn't", "Present simple, he → doesn't."),
        f("Laila: You didn't do the summer project, ___ you?", "did", "Negative → did."),
        f("Huda: Let's sit together, ___ we?", "shall", "Let's → shall we."),
        f("Laila: Nobody has taken that desk, ___ they?", "have", "nobody is negative → have they."),
        c("Huda: You've met our new teacher, didn't you?", "Huda: You've met our new teacher, haven't you?", "Repeat have."),
        c("Laila: Mr Saleh is very kind, isn't Mr Saleh?", "Laila: Mr Saleh is very kind, isn't he?", "Use a pronoun."),
        b("Put the words in order.", "The lesson starts at eight, doesn't it?", "Present simple, it → doesn't it?"),
        m("Huda asks, 'You did the project, didn't you?' Laila did the project. She says:", ["Yes, I did.", "No, I didn't.", "Yes, I didn't."], "Answer about the fact: Yes, I did.")
      ])
    ]
  };
})(window.EPZ_MEDIUM);
