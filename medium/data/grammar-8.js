/* Medium Level / Grammar / Part 8: Reported Speech */
(function (E) {
  var h = E.h, m = h.m, tf = h.tf, f = h.f, c = h.c, cs = h.cs, ms = h.ms, b = h.b, mt = h.mt, T = h.T;
  E.parts["grammar-8"] = {
    learn: [
      { k: "intro", kick: "What is it?", e: "💬", h: "Reported speech", p: ["**Direct speech** gives a person's exact words inside quotation marks. **Reported speech** (indirect speech) tells someone what another person said, **without** quotation marks.", "When the reporting verb is in the past (**said, told, asked**), we usually move the tense **one step back** and change pronouns and time words."], ex: [["Direct: \"I am tired.\" → Reported: He said **that he was** tired.", "am → was, I → he"], ["Direct: \"Where do you live?\" → Reported: She asked me **where I lived**.", "a question becomes a normal sentence"], ["Direct: \"Close the door.\" → Reported: He told me **to close** the door.", "a command becomes to + verb"]] },
      { k: "table", kick: "Tense changes", h: "One step back", head: ["Direct speech", "Reported speech"], rows: [["present simple: \"I **like** tea.\"", "past simple: He said he **liked** tea."], ["present continuous: \"I **am working**.\"", "past continuous: She said she **was working**."], ["present perfect: \"I **have finished**.\"", "past perfect: He said he **had finished**."], ["past simple: \"I **saw** it.\"", "past perfect: She said she **had seen** it."], ["will: \"I **will** call.\"", "would: He said he **would** call."], ["can: \"I **can** swim.\"", "could: She said she **could** swim."], ["must: \"I **must** go.\"", "had to: He said he **had to** go."]] },
      { k: "table", kick: "Pronouns, time and place", h: "Other words that change", head: ["Direct", "Reported"], rows: [["I / me / my", "he, she / him, her / his, her"], ["now", "**then**"], ["today / tonight", "**that day / that night**"], ["tomorrow", "**the next day / the following day**"], ["yesterday", "**the day before / the previous day**"], ["next week", "**the following week**"], ["here / this", "**there / that**"]], note: "Ask yourself: who is speaking now, and when? Change the words so they make sense from the reporter's point of view." },
      { k: "table", kick: "Say or tell?", h: "Two reporting verbs", head: ["Verb", "Pattern", "Example"], rows: [["**say**", "say (that) + clause", "Majid **said** that he was hungry."], ["**say**", "say **to** someone", "Majid **said to me** that he was hungry."], ["**tell**", "tell + **person** + (that)", "Majid **told me** that he was hungry."], ["**tell**", "tell + person + **to** + verb", "The coach **told us to run** faster."]], note: "**Tell** always needs a person: ~~He told that he was hungry~~ → He **told me** that he was hungry." },
      { k: "table", kick: "Reporting questions", h: "Asked + question word / if", head: ["Direct question", "Reported question"], rows: [["\"Where **do you live**?\"", "She asked me where **I lived**."], ["\"What **is** your name?\"", "He asked me what my name **was**."], ["\"**Are** you ready?\"", "The teacher asked us **if / whether** we **were** ready."], ["\"**Did** you **see** the match?\"", "Ali asked me **if** I **had seen** the match."]], note: "Reported questions use **normal word order** (subject + verb) and **no question mark**. Yes/no questions use **if** or **whether**." },
      { k: "table", kick: "Commands and requests", h: "Told / asked + person + (not) to + verb", head: ["Direct", "Reported"], rows: [["\"**Sit** down.\"", "The teacher told us **to sit** down."], ["\"**Don't** be late.\"", "My father told me **not to be** late."], ["\"**Please help** me.\"", "She asked me **to help** her."], ["\"**Could you open** the window?\"", "He asked me **to open** the window."]] },
      { k: "examples", kick: "Examples", h: "From direct to reported, step by step", items: [["\"I **am** hungry,\" said Hamad. → Hamad said that he **was** hungry.", "statement: tense back one step, I → he"], ["\"We **have won**!\" the boys shouted. → The boys shouted that they **had won**.", "present perfect → past perfect"], ["\"**Do** you **like** dates?\" my aunt asked. → My aunt asked me **if I liked** dates.", "yes/no question → if + normal word order"], ["\"**Don't run** in the corridor,\" said the teacher. → The teacher told us **not to run** in the corridor.", "negative command → not to + verb"]] },
      { k: "passage", kick: "In context", h: "What the coach said", text: "After training, our coach spoke to the team. He **told us that we had played** well. He **said that the final was** on Saturday and that he **would announce** the team **the next day**. Hilal **asked whether he could** play in midfield. The coach **told him to wait** for the list. Finally, he **told us not to stay** up late.", p: "Statements (told us that ...), a question (asked whether ...) and commands (told him to ..., told us not to ...)." },
      { k: "mistakes", h: "Watch out for these", items: [["He told that he was tired.", "He **told me** that he was tired. / He **said** that he was tired.", "Tell needs a person; say does not."], ["She asked me where did I live.", "She asked me where **I lived**.", "Reported questions use normal word order, no did."], ["He said me to sit down.", "He **told** me to sit down.", "Use tell + person + to for commands."], ["She asked if I am ready.", "She asked if I **was** ready.", "Move the tense back after asked."], ["He told me don't touch it.", "He told me **not to touch** it.", "Negative commands: not to + verb."]] },
      { k: "tip", h: "Quick tips", items: ["Three changes: **tense** one step back, **pronouns**, and **time/place** words.", "**Say** something; **tell** someone something.", "Reported questions are statements: **asked where he lived** (no question mark, no do/did).", "Commands become **told / asked + person + (not) to + verb**."] },
      { k: "practice", h: "Short practice", p: "Choose or type the answer, then check.", qs: [m("\"I am hungry.\" → He said that he ___ hungry.", ["was", "is", "has been"], "Am → was."), m("Majid ___ me that he had lost his keys.", ["told", "said", "asked"], "Tell + person."), f("\"Close the window.\" → She told me ___ close the window. Type one word.", "to", "Command: told me to + verb."), m("\"Where do you live?\" → He asked me where ___.", ["I lived", "did I live", "do I live"], "Normal word order and past tense."), c("She asked me what was my name.", "She asked me what my name was.", "Normal word order: subject + verb.")] }
    ],
    tests: [
      T("Reporting Statements", "Change the direct speech into reported speech.", [
        m("\"I like football.\" → Ahmed said that he ___ football.", ["liked", "likes", "has liked", "was liking"], "Present simple → past simple."),
        m("\"I am studying.\" → She said that she ___ studying.", ["was", "is", "were", "had"], "Present continuous → past continuous."),
        m("\"I have finished my homework.\" → He said that he ___ his homework.", ["had finished", "has finished", "finished", "have finished"], "Present perfect → past perfect."),
        m("\"I will help you.\" → My friend said that he ___ help me.", ["would", "will", "can", "is going"], "Will → would."),
        m("\"I can swim very well.\" → Hamad said that he ___ swim very well.", ["could", "can", "would", "might"], "Can → could."),
        f("\"I am tired.\" → Sultan said that he ___ tired. Type one word.", "was", "Am → was."),
        f("\"We live in Sohar.\" → They said that they ___ in Sohar. Type one word.", "lived", "Live → lived."),
        tf("In reported speech after 'said', 'I will come' usually becomes 'he would come'.", true, "Will moves back to would."),
        c("She said that she is very busy.", "She said that she was very busy.", "Move the tense back after said."),
        m("\"I saw the accident.\" → The man said that he ___ the accident.", ["had seen", "has seen", "sees", "was see"], "Past simple → past perfect.")
      ]),
      T("Pronouns, Time and Place", "Change the pronouns and time words correctly.", [
        m("\"I will see you tomorrow.\" → He said he would see me ___.", ["the next day", "tomorrow day", "yesterday", "today"], "Tomorrow → the next day."),
        m("\"I visited my uncle yesterday.\" → She said she had visited her uncle ___.", ["the day before", "the next day", "tomorrow", "that day after"], "Yesterday → the day before."),
        m("\"I am busy now.\" → He said he was busy ___.", ["then", "now", "today", "here"], "Now → then."),
        m("\"This is my bag.\" → She said that ___ was her bag.", ["that", "this", "these", "it's"], "This → that."),
        m("\"My brother is ill.\" → Talal said that ___ brother was ill.", ["his", "my", "your", "their"], "My → his (Talal is a boy)."),
        f("\"We are meeting here.\" → They said they were meeting ___. Type one word.", "there", "Here → there."),
        f("\"I have a test today.\" → Rashid said he had a test ___ day. Type one word.", "that", "Today → that day."),
        mt("Match each direct expression with its reported form.", [["tomorrow", "the next day"], ["yesterday", "the day before"], ["next week", "the following week"], ["tonight", "that night"]], "Time words change in reported speech."),
        tf("'I' in direct speech always stays 'I' in reported speech.", false, "I usually becomes he or she."),
        c("He said that he will call me tomorrow.", "He said that he would call me the next day.", "Will → would, tomorrow → the next day.")
      ]),
      T("Say or Tell?", "Choose say, said, tell or told.", [
        m("Fahad ___ me that the bus was late.", ["told", "said", "say", "asked"], "Tell + person."),
        m("Fahad ___ that the bus was late.", ["said", "told", "tell", "asked me"], "Say without a person."),
        m("The teacher ___ us to open our books.", ["told", "said", "say", "spoke"], "Tell + person + to + verb."),
        m("She ___ to me that she was sorry.", ["said", "told", "tell", "talked"], "Say to + person."),
        f("My father ___ me not to stay out late. Type the past of tell.", "told", "Tell + person + not to."),
        f("Hamid ___ that he was ready. Type the past of say.", "said", "No person after the verb: said."),
        tf("'He told that he was hungry' is correct.", false, "Tell needs a person: He told me that ..."),
        b("Put the words in order.", "The doctor told me to rest for a week.", "Told + person + to + verb."),
        c("He said me that he was busy.", "He told me that he was busy.|He said to me that he was busy.|He said that he was busy.", "Use told me, said to me or said."),
        m("Which sentence is correct?", ["She told us a funny story.", "She said us a funny story.", "She told to us a funny story.", "She said a funny story us."], "Tell + person + something.")
      ]),
      T("Reporting Questions", "Report the questions using asked + question word or if/whether.", [
        m("\"Where do you live?\" → She asked me where ___.", ["I lived", "did I live", "do I live", "I live?"], "Normal word order, past tense."),
        m("\"Are you ready?\" → The coach asked us ___ we were ready.", ["if", "that", "what", "do"], "Yes/no questions: if or whether."),
        m("\"What time is it?\" → He asked me what time ___.", ["it was", "was it", "is it", "it is?"], "Normal word order: it was."),
        m("\"Did you finish the project?\" → My teacher asked if I ___ the project.", ["had finished", "did finish", "finish", "have finished?"], "Past simple → past perfect."),
        m("\"Can you help me?\" → She asked me ___ I could help her.", ["whether", "that", "what", "do"], "Yes/no question: whether / if."),
        f("\"Why are you late?\" → The teacher asked me why I ___ late. Type one word.", "was", "Are → was."),
        f("\"Where is the station?\" → The tourist asked where the station ___. Type one word.", "was", "Is → was, after the subject."),
        tf("Reported questions end with a question mark.", false, "They are statements, so they end with a full stop."),
        c("He asked me where did I go.", "He asked me where I had gone.|He asked me where I went.", "No did; normal word order."),
        m("Which is the correct reported question?", ["She asked how old I was.", "She asked how old was I.", "She asked how old am I?", "She asked me how old was I?"], "Question word + subject + verb.")
      ]),
      T("Reported Speech: Mixed Challenge", "Report statements, questions and commands. Choose, type or correct.", [
        f("\"Please be quiet.\" → The librarian asked us ___ be quiet. Type one word.", "to", "Requests: asked + person + to."),
        f("\"Don't touch the wires.\" → The engineer told us ___ to touch the wires. Type one word.", "not", "Negative command: not to."),
        f("\"I must leave early.\" → He said he ___ to leave early. Type one word.", "had", "Must → had to."),
        c("The coach told us don't be late.", "The coach told us not to be late.", "Negative command: told us not to + verb."),
        c("She asked me if I am coming to the party.", "She asked me if I was coming to the party.", "Am → was after asked."),
        b("Put the words in order.", "My mother asked me where I had put the keys.", "Asked + person + question word + subject + verb."),
        b("Put the words in order.", "The teacher told us not to use our phones.", "Told + person + not to + verb."),
        cs("Rewrite in reported speech with correct punctuation: \"I am happy,\" said Salim.", "Salim said that he was happy.|Salim said he was happy.", "No quotation marks; I → he; am → was; full stop."),
        mt("Match the direct speech with the reported speech.", [["\"Sit down.\"", "He told me to sit down."], ["\"Are you OK?\"", "He asked me if I was OK."], ["\"I'm hungry.\"", "He said he was hungry."], ["\"Don't run.\"", "He told me not to run."]], "Commands, questions and statements are reported differently."),
        m("\"I have never been to Japan.\" → Nasser said that he ___ to Japan.", ["had never been", "has never been", "never was", "would never be"], "Present perfect → past perfect.")
      ])
    ]
  };
})(window.EPZ_MEDIUM);
