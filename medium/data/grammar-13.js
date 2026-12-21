/* Medium Level / Grammar / Part 13: Direct and Indirect Questions */
(function (E) {
  var h = E.h, m = h.m, tf = h.tf, f = h.f, c = h.c, cs = h.cs, b = h.b, mt = h.mt, T = h.T;
  E.parts["grammar-13"] = {
    learn: [
      { k: "intro", kick: "What are they?", e: "💬", h: "Direct and indirect questions", p: ["A **direct question** asks something in the normal way: **Where is the library?**", "An **indirect question** starts with a polite phrase: **Could you tell me where the library is?** It sounds more **polite** and **formal**, so we use it with strangers, teachers, in shops and in emails."], ex: [["Direct: What time **does the bus leave**?", "normal question"], ["Indirect: Do you know what time **the bus leaves**?", "polite question"]] },
      { k: "table", kick: "Direct questions", h: "Helping verb + subject + main verb", head: ["Question word", "Helping verb", "Subject", "Main verb"], rows: [["Where", "**is**", "the station", "—"], ["What", "**are**", "you", "doing?"], ["When", "**does**", "the film", "start?"], ["Why", "**did**", "she", "leave?"], ["—", "**Can**", "you", "help me?"]], note: "In a direct question, the helping verb comes **before** the subject. No helping verb? Use **do / does / did**." },
      { k: "table", kick: "Polite openers", h: "Phrases that start an indirect question", head: ["Ends with ?", "Ends with ."], rows: [["Could you tell me ...?", "I'd like to know ...."], ["Do you know ...?", "I wonder ...."], ["Can you tell me ...?", "I'm not sure ...."], ["Have you any idea ...?", "Please tell me ...."]], note: "If the opener is a **question**, end with **?**. If it is a **statement**, end with a **full stop**." },
      { k: "table", kick: "Rule 1", h: "Indirect questions use statement word order", head: ["Direct", "Indirect"], rows: [["Where **is the station**?", "Could you tell me where **the station is**?"], ["What **are you** doing?", "Can I ask what **you are** doing?"], ["How old **is she**?", "Do you know how old **she is**?"], ["When **will they** arrive?", "I wonder when **they will** arrive."]], note: "After the question word, put the **subject first**, then the verb, like a normal sentence." },
      { k: "table", kick: "Rule 2", h: "No do, does or did", head: ["Direct", "Indirect"], rows: [["What time **does the bank open**?", "Do you know what time **the bank opens**?"], ["Where **do they live**?", "Could you tell me where **they live**?"], ["Why **did he leave**?", "I'd like to know why **he left**."]], note: "Remove do / does / did and put the main verb in the right form: does open → **opens**, did leave → **left**." },
      { k: "table", kick: "Rule 3", h: "Yes/no questions use if or whether", head: ["Direct", "Indirect"], rows: [["**Is** the museum open?", "Do you know **if** the museum is open?"], ["**Does** this bus go to Ruwi?", "Could you tell me **if** this bus goes to Ruwi?"], ["**Can** I park here?", "I wonder **whether** I can park here."]], note: "When there is no question word, add **if** or **whether**." },
      { k: "steps", kick: "Guided example", h: "Making an indirect question", q: "Direct: Where does Mr Salim work?", items: [["Choose a polite opener.", "Could you tell me ..."], ["Keep the question word.", "Could you tell me **where** ..."], ["Remove does and use statement order.", "... where **Mr Salim works**"], ["Check the end: the opener is a question, so use ?", "Could you tell me where Mr Salim works?"]] },
      { k: "examples", kick: "Compare", h: "Same question, two styles", items: [["Direct: How much **is this jacket**?", "Indirect: Could you tell me how much **this jacket is**?"], ["Direct: **Did you** finish the report?", "Indirect: I'd like to know **if you finished** the report."], ["Direct: Which bus **should I** take?", "Indirect: Do you know which bus **I should** take?"]] },
      { k: "passage", kick: "In context", h: "At the information desk", text: "Tourist: Excuse me. Could you tell me **where the museum is**?\nGuide: Of course. It's next to the old fort.\nTourist: Do you know **what time it opens**?\nGuide: At nine o'clock.\nTourist: And I wonder **if there is a café inside**.\nGuide: Yes, there is. Can I ask **where you are from**?\nTourist: I'm from Japan.", p: "Every indirect question uses statement order (subject + verb), no do / does, and if for a yes/no question." },
      { k: "mistakes", h: "Watch out for these", items: [["Could you tell me where is the bank?", "Could you tell me where **the bank is**?", "Statement order: subject + verb."], ["Do you know what time does the film start?", "Do you know what time **the film starts**?", "No does; add -s to the verb."], ["I wonder why did she leave.", "I wonder why **she left**.", "No did; use the past form."], ["Can you tell me is the shop open?", "Can you tell me **if the shop is** open?", "Yes/no question: add if."], ["I'd like to know where you live?", "I'd like to know where you live**.**", "Statement opener → full stop."], ["Where you are going?", "Where **are you** going?", "A direct question needs question order."]] },
      { k: "tip", h: "Quick tips", items: ["Direct question: **helping verb before the subject**. Indirect question: **subject before the verb**.", "In indirect questions, **do / does / did disappear**.", "No question word? Add **if** or **whether**.", "Look at the opener to choose **?** or **.** at the end."] },
      { k: "practice", h: "Short practice", p: "Choose or type the answer, then check.", qs: [m("Could you tell me where ___?", ["the station is", "is the station", "does the station"], "Statement order."), m("Do you know ___ the shop is open?", ["if", "does", "is"], "Yes/no question: if."), f("Direct question: Where ___ you live? Type one word.", "do", "A direct question with no helping verb: do."), c("I wonder why did he leave.", "I wonder why he left.", "No did; use left."), m("Which ends with a full stop?", ["I'd like to know what time it is", "Do you know what time it is", "Could you tell me what time it is"], "I'd like to know... is a statement.")] }
    ],
    tests: [
      T("Direct questions", "Choose the correct direct question.", [
        m("Where ___ the library?", ["is", "the library is", "does"], "Helping verb before the subject: Where is...?"),
        m("What time ___ the bus leave?", ["does", "is", "do"], "Present simple, the bus → does."),
        m("Why ___ she late yesterday?", ["was", "did", "were"], "Past of be with she: was."),
        m("Choose the correct question.", ["Where are you going?", "Where you are going?", "Where going are you?"], "are before you."),
        m("Choose the correct question.", ["What did you buy?", "What you bought?", "What did you bought?"], "did + subject + base verb."),
        m("Choose the correct question.", ["Can you help me?", "You can help me?", "Do you can help me?"], "can before the subject."),
        m("___ they live near the school?", ["Do", "Does", "Are"], "they → do."),
        tf("In a direct question, the helping verb usually comes before the subject.", true, "Where is the station? Can you help?"),
        f("When ___ the film start? Type does or do.", "does", "the film → does."),
        f("Where ___ you go last weekend? Type one word.", "did", "Past simple question: did.")
      ]),
      T("Making indirect questions: word order", "Change the direct question into an indirect question.", [
        f("Where is the bank? → Could you tell me where ___?", "the bank is", "Subject + verb: the bank is."),
        f("How old is your brother? → Do you know how old ___?", "your brother is", "Subject + verb."),
        f("What are they doing? → I wonder what ___.", "they are doing", "Subject + verb."),
        f("When will the results come out? → Do you know when the results ___ out?", "will come", "Subject + will + verb."),
        f("Where can I buy a ticket? → Could you tell me where ___ buy a ticket?", "I can", "Subject + can."),
        b("Put the words in order.", "Could you tell me where the toilets are?", "Opener + where + subject + verb."),
        b("Put the words in order.", "Do you know who that man is?", "Opener + who + subject + verb."),
        m("Choose the indirect question.", ["Can you tell me what your name is?", "Can you tell me what is your name?", "Can you tell me what is name your?"], "Subject + verb: your name is."),
        m("Which is more polite to a stranger?", ["Could you tell me where the station is?", "Where is the station?", "Station where?"], "Indirect questions are more polite."),
        tf("'Do you know where is the post office?' is correct.", false, "Statement order: where the post office is.")
      ]),
      T("No do/does/did, and if/whether", "Choose the correct indirect question.", [
        m("Do you know what time the bank ___?", ["opens", "does open", "do opens"], "No does; add -s: opens."),
        m("Could you tell me where they ___?", ["live", "do live", "does live"], "No do: they live."),
        m("I'd like to know why he ___ early.", ["left", "did leave", "did left"], "No did; past form: left."),
        m("Do you know ___ the museum is open today?", ["if", "what", "does"], "Yes/no question: if."),
        m("I wonder ___ this bus goes to Ruwi.", ["whether", "where does", "is"], "Yes/no question: whether."),
        m("Can you tell me ___ I can park here?", ["if", "can", "do"], "Yes/no question: if."),
        f("Where does Salim work? → Could you tell me where Salim ___?", "works", "No does; add -s."),
        f("Did you finish the report? → I'd like to know ___ you finished the report.", "if|whether", "Yes/no question: if or whether."),
        mt("Match the direct question with the indirect one.", [["Is it far?", "Do you know if it is far?"], ["Where is it?", "Do you know where it is?"], ["When does it close?", "Do you know when it closes?"]], "Statement order; if for yes/no; no does."),
        tf("'I wonder what time does the shop close.' is correct.", false, "No does: I wonder what time the shop closes.")
      ]),
      T("Find and fix the mistakes", "Correct the direct and indirect questions.", [
        c("Could you tell me where is the bank?", "Could you tell me where the bank is?", "Statement order."),
        c("Do you know what time does the film start?", "Do you know what time the film starts?", "No does; add -s."),
        c("I wonder why did she leave.", "I wonder why she left.", "No did; use the past form."),
        c("Can you tell me is the shop open?", "Can you tell me if the shop is open?", "Yes/no question: if + statement order."),
        c("Where you are going?", "Where are you going?", "A direct question needs question order."),
        c("Do you know how much does this cost?", "Do you know how much this costs?", "No does; add -s."),
        cs("I'd like to know where you live?", "I'd like to know where you live.", "A statement opener ends with a full stop."),
        m("Which sentence is correct?", ["Have you any idea what the answer is?", "Have you any idea what is the answer?", "Have you any idea what does the answer?"], "Statement order."),
        m("Which sentence is correct?", ["I'm not sure if she is coming.", "I'm not sure is she coming.", "I'm not sure if is she coming."], "if + subject + verb."),
        tf("'Could you tell me when the next train leaves?' is correct.", true, "Statement order, no does, ends with ?.")
      ]),
      T("Questions at the information desk", "Read and complete or correct the conversation.", [
        f("Tourist: Could you tell me where the museum ___? Type one word.", "is", "Statement order: the museum is."),
        f("Tourist: Do you know what time it ___ (open)? Present simple.", "opens", "No does; add -s."),
        f("Tourist: I wonder ___ there is a café inside.", "if|whether", "Yes/no question: if or whether."),
        f("Guide: Can I ask where you ___ from? Type one word.", "are", "Statement order: you are."),
        f("Direct: How long does the tour take? → Do you know how long the tour ___?", "takes", "No does; add -s."),
        f("Direct: Did the guide speak English? → I'd like to know if the guide ___ English.", "spoke", "No did; past form: spoke."),
        c("Tourist: Could you tell me how much does a ticket cost?", "Tourist: Could you tell me how much a ticket costs?", "No does; statement order."),
        c("Tourist: Do you know where are the toilets?", "Tourist: Do you know where the toilets are?", "Statement order."),
        b("Put the words in order.", "Could you tell me when the museum closes?", "Opener + when + subject + verb."),
        m("Why does the tourist use indirect questions?", ["to be polite to a stranger", "because she is angry", "because direct questions are wrong"], "Indirect questions sound more polite.")
      ])
    ]
  };
})(window.EPZ_MEDIUM);
