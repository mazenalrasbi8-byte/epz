/* Hard Level / Grammar / Part 8: Used to, Would, and Be/Get Used to */
(function (E) {
  var h = E.h, m = h.m, tf = h.tf, f = h.f, c = h.c, cs = h.cs, b = h.b, mt = h.mt, T = h.T;
  E.parts["grammar-8"] = {
    learn: [
      { k: "intro", kick: "What is it?", e: "🔁", h: "Four similar structures", p: ["These four structures look similar, but they have **different meanings**.", "**Used to** and **would** talk about the **past**. **Be used to** and **get used to** talk about something being **familiar** (or becoming familiar), and can be used in any tense."], ex: [["I **used to play** football every day.", "a past habit that has stopped"], ["My grandfather **would tell** us stories.", "a repeated action in the past"], ["I **am used to waking** up early.", "it is normal for me now"], ["She **is getting used to** her new school.", "it is becoming normal for her"]] },
      { k: "table", kick: "Used to + base verb", h: "Past habits and past states", head: ["Form", "Structure", "Example"], rows: [["Positive", "**used to** + base verb", "We **used to live** in Sur."], ["Negative", "**didn't use to** + base verb", "I **didn't use to like** fish."], ["Question", "**Did** + subject + **use to** + base verb?", "**Did** you **use to walk** to school?"]], note: "After did / didn't, write **use to** (no d): didn't **use** to, did you **use** to? It describes things that were true in the past but are **not true now**." },
      { k: "table", kick: "Would + base verb", h: "Repeated past actions (memories)", head: ["Can we use would?", "Example"], rows: [["Yes: repeated **actions**", "Every Friday, my grandmother **would cook** harees."], ["Yes: storytelling, memories", "In summer, we **would swim** in the wadi every afternoon."], ["No: **states** (be, have, live, like, know)", "I **used to have** a cat. (not ~~I would have a cat~~)"], ["No: a single action", "I **visited** Paris in 2019. (not ~~would visit~~)"]], note: "**Would** works only for **repeated actions**, not for states. **Used to** works for both." },
      { k: "table", kick: "Be used to + noun / verb-ing", h: "Something familiar and normal", head: ["Form", "Example"], rows: [["be used to + **noun**", "I'm **used to the heat**. I grew up in Muscat."], ["be used to + **verb-ing**", "She **is used to getting** up at 5 a.m."], ["Negative", "He **isn't used to driving** on the left."], ["Question", "**Are** you **used to** the new timetable?"], ["Past", "We **were used to** long journeys."]], note: "After **be used to**, the verb takes **-ing**, because **to** here is a preposition: used to **eating** (not ~~used to eat~~)." },
      { k: "table", kick: "Get used to + noun / verb-ing", h: "Becoming familiar (a process)", head: ["Tense", "Example"], rows: [["Present Continuous", "She **is getting used to** her new school."], ["Past Simple", "It took me a month to **get used to** the food."], ["Future", "Don't worry. You'**ll get used to** it."], ["Present Perfect", "I'**ve** finally **got used to** wearing glasses."], ["can't / couldn't", "I **couldn't get used to** the cold weather."]], note: "**Be used to** = a state (it's normal now). **Get used to** = the change (it is becoming normal)." },
      { k: "table", kick: "Compare", h: "Four structures side by side", head: ["Structure", "Meaning", "Example"], rows: [["**used to** + verb", "past habit or state, not now", "I **used to live** in Nizwa."], ["**would** + verb", "repeated past action", "We **would play** in the street every evening."], ["**be used to** + -ing / noun", "it is familiar, not strange", "I'**m used to living** in a big city."], ["**get used to** + -ing / noun", "becoming familiar", "I'**m getting used to living** alone."]] },
      { k: "examples", kick: "In context", h: "One person, four structures", items: [["Khalid **used to live** in a small village.", "a past state"], ["Every morning, he **would walk** to the farm with his father.", "a repeated past action"], ["Now he lives in Muscat. At first, he **had to get used to** the traffic.", "becoming familiar"], ["Now he **is used to** the noise and the crowds.", "it is normal for him now"]] },
      { k: "steps", kick: "Guided example", h: "Choosing the structure step by step", q: "I moved to Canada last year. At first it was hard, but now I ___ the cold.", items: [["Is it a past habit that stopped?", "No."], ["Is it about something being familiar?", "Yes: the cold is now normal for me."], ["Is it a state now, or the process of changing?", "a state now (it's already normal)"], ["Choose be used to + noun.", "I'm used to the cold."]], p: "Answer: Now I **am used to** the cold." },
      { k: "mistakes", h: "Watch out for these", items: [["I didn't used to like vegetables.", "I didn't **use** to like vegetables.", "After didn't, write use to (no d)."], ["I am used to wake up early.", "I am used to **waking** up early.", "Be used to + verb-ing."], ["When I was a child, I would have long hair.", "When I was a child, I **used to have** long hair.", "Would cannot be used for states."], ["I use to play tennis when I was young.", "I **used** to play tennis when I was young.", "Positive past habit: used to (with d)."], ["She is getting used to live here.", "She is getting used to **living** here.", "Get used to + verb-ing."]] },
      { k: "tip", h: "Quick tips", items: ["Can you say 'in the past but not now'? → **used to + verb**.", "Is it a happy memory of a repeated action? → **would** is natural.", "Can you replace it with 'accustomed to'? → **be / get used to + -ing**.", "Test the verb after the structure: base verb → used to / would. **-ing** → be / get used to."] },
      { k: "practice", h: "Short practice", p: "Choose or type the answer, then check.", qs: [m("I ___ play football every day when I was young.", ["used to", "am used to", "was used to"], "A past habit: used to + verb."), f("She is used to ___ (drive) in heavy traffic. Type the verb.", "driving", "Be used to + verb-ing."), m("Every summer, my grandfather ___ take us fishing.", ["would", "was used to", "is used to"], "A repeated past action: would."), tf("'When I was young, I would have a dog' is correct.", false, "Have (own) is a state: I used to have a dog."), c("Did you used to live here?", "Did you use to live here?", "After did, write use to.")] }
    ],
    tests: [
      T("Used to for Past Habits", "Choose or type the correct form of used to.", [
        m("I ___ walk to school, but now I take the bus.", ["used to", "use to", "am used to", "was used"], "A past habit that stopped: used to."),
        m("She ___ like coffee, but now she drinks it every day.", ["didn't use to", "didn't used to", "used not like", "wasn't used to"], "Negative: didn't use to."),
        m("___ you use to watch cartoons when you were little?", ["Did", "Were", "Used", "Do"], "Question: Did + subject + use to."),
        m("There ___ be a cinema here, but they knocked it down.", ["used to", "would", "is used to", "use to"], "A past state: used to (not would)."),
        m("My father ___ smoke, but he stopped ten years ago.", ["used to", "is used to", "was used to", "uses to"], "A past habit."),
        f("We ___ (live) in Sohar before we moved to Muscat. Type the answer with used to.", "used to live", "Used to + base verb."),
        f("I ___ (not / like) spicy food, but now I love it. Type the answer.", "didn't use to like|did not use to like", "Didn't use to + base verb."),
        tf("'Used to' describes something that was true in the past but is not true now.", true, "That is its main meaning."),
        m("Choose the correct question.", ["Did they use to play together?", "Did they used to play together?", "Used they to playing together?", "Were they use to play together?"], "Did + use to (no d)."),
        m("He ___ have long hair when he was at university.", ["used to", "would", "was used to", "use to"], "A past state: used to.")
      ]),
      T("Used to or Would?", "Decide if you can use would.", [
        m("When I was a child, my mother ___ read me a story every night.", ["would", "was used to", "is used to", "get used to"], "A repeated past action: would (or used to)."),
        m("I ___ have a bicycle when I was ten.", ["used to", "would", "was used to", "am used to"], "Have (own) is a state: used to only."),
        m("Every Eid, the whole family ___ meet at my grandparents' house.", ["would", "was used to", "is getting used to", "used"], "A repeated past action: would."),
        m("We ___ live near the beach.", ["used to", "would", "were used to living", "would to"], "Live is a state: used to."),
        m("Which sentence is NOT correct?", ["I would know all my neighbours' names.", "I used to know all my neighbours' names.", "We would play outside after school.", "We used to play outside after school."], "Know is a state: would is not possible."),
        f("In winter, we ___ (go) camping in the desert every weekend. Type the answer with would.", "would go|'d go", "A repeated past action: would + verb."),
        f("My grandfather ___ (be) a fisherman. Type the answer with used to.", "used to be", "Be is a state: used to be."),
        tf("You can use 'would' for past states such as be, have and like.", false, "Would is only for repeated actions."),
        c("When I was young, I would be very shy.", "When I was young, I used to be very shy.", "Be is a state: used to."),
        mt("Match each sentence with the reason for the form.", [["I used to own a camera.", "a past state: only used to"], ["We would sing songs in the car.", "a repeated past action"], ["I visited Jordan in 2018.", "one single past action"], ["I didn't use to enjoy reading.", "negative past habit or state"]], "Would = repeated actions; used to = habits and states.")
      ]),
      T("Be Used to + -ing", "Use be used to with a noun or verb-ing.", [
        m("I'm ___ up early. I've done it for years.", ["used to getting", "used to get", "use to getting", "used getting"], "Be used to + verb-ing."),
        m("She grew up in Salalah, so she ___ the rain.", ["is used to", "used to", "uses to", "would"], "Be used to + noun."),
        m("He ___ to driving on the right, so it was difficult in the UK.", ["was used", "used", "would", "was use"], "Past: was used to."),
        m("___ you used to the new school yet?", ["Are", "Do", "Did", "Have"], "Question: Are + subject + used to."),
        m("I'm not used ___ so much homework.", ["to having", "to have", "having", "for having"], "Not used to + verb-ing."),
        f("Nurses are used to ___ (work) at night. Type the verb.", "working", "Be used to + -ing."),
        f("I ___ (not / be) used to the noise yet. Type the two words.", "am not|'m not", "Negative: I am not used to."),
        tf("In 'I am used to eating late', the word 'to' is a preposition, so it is followed by -ing.", true, "That's why we use eating."),
        c("I'm used to speak English at work.", "I'm used to speaking English at work.", "Be used to + verb-ing."),
        b("Put the words in order.", "She is used to living in a big city.", "Subject + is used to + -ing.")
      ]),
      T("Get Used to: Becoming Familiar", "Use get used to in the right tense.", [
        m("It's a new job, but he ___ it.", ["is getting used to", "used to", "would", "is used"], "The process of becoming familiar: is getting used to."),
        m("Don't worry about the time difference. You ___ it soon.", ["will get used to", "used to", "would get used", "will use to"], "Future: will get used to."),
        m("It took me months to ___ the food in Japan.", ["get used to", "used to", "be use to", "getting used"], "To + get used to (infinitive)."),
        m("I've finally ___ wearing my new glasses.", ["got used to", "used to", "get used to", "getting use to"], "Present Perfect: have got used to."),
        m("She couldn't ___ living so far from her family.", ["get used to", "used to", "got used to", "be used"], "Couldn't + base form: get used to."),
        f("I'm slowly getting used to ___ (cook) for myself. Type the verb.", "cooking", "Get used to + -ing."),
        f("You will ___ used to the uniform quickly. Type one word.", "get", "Will get used to."),
        tf("'Be used to' describes a process of change, and 'get used to' describes a state.", false, "It's the opposite: get used to = process; be used to = state."),
        c("He is getting used to wake up at six.", "He is getting used to waking up at six.", "Get used to + -ing."),
        c("At first it was hard, but I got use to it.", "At first it was hard, but I got used to it.", "Got used to (with d).")
      ]),
      T("All Four Structures: Mixed Challenge", "Read each sentence carefully. Choose, type or correct the answer.", [
        f("When I was small, I ___ (be) afraid of the dark. Type the answer with used to.", "used to be", "A past state."),
        f("My new school starts at 7 a.m. I'm still getting used to ___ (wake) up so early. Type the verb.", "waking", "Get used to + -ing."),
        f("Every evening, my grandmother ___ (sit) outside and tell us old stories. Type the answer with would.", "would sit|'d sit", "A repeated past action."),
        c("Did your father used to work in a bank?", "Did your father use to work in a bank?", "After did: use to."),
        c("I'm used to eat dinner at nine.", "I'm used to eating dinner at nine.", "Be used to + -ing."),
        c("When we were children, we would have a big garden.", "When we were children, we used to have a big garden.", "Have (own) is a state: used to."),
        b("Put the words in order to make a question.", "Are you used to the hot weather?", "Are + subject + used to + noun."),
        b("Put the words in order.", "It took her a year to get used to the climate.", "It took + time + to get used to + noun."),
        cs("Correct the capital letter and the comma: when I lived in Ibra I used to go to the market every Wednesday.", "When I lived in Ibra, I used to go to the market every Wednesday.", "Capital W, and a comma after the time clause."),
        m("Choose the sentence that means 'Driving on busy roads is normal for me now.'", ["I'm used to driving on busy roads.", "I used to drive on busy roads.", "I would drive on busy roads.", "I'm used to drive on busy roads."], "Be used to + -ing = it's normal now.")
      ])
    ]
  };
})(window.EPZ_HARD);
