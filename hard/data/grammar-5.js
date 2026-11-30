/* Hard Level / Grammar / Part 5: Passive Voice in Different Tenses */
(function (E) {
  var h = E.h, m = h.m, tf = h.tf, f = h.f, c = h.c, cs = h.cs, b = h.b, mt = h.mt, T = h.T;
  E.parts["grammar-5"] = {
    learn: [
      { k: "intro", kick: "What is it?", e: "🔄", h: "Active and passive voice", p: ["In an **active** sentence, the subject **does** the action: The workers **built** the bridge.", "In a **passive** sentence, the subject **receives** the action: The bridge **was built** (by the workers). We use the passive when the **action or the thing affected** is more important than the person who did it."], ex: [["Active: Someone **cleans** the room every day.", "Passive: The room **is cleaned** every day."], ["Active: They **constructed** the building in 2010.", "Passive: The building **was constructed** in 2010."]] },
      { k: "steps", kick: "Guided example", h: "From active to passive", q: "Active: The teacher marked the tests.", items: [["Find the object of the active sentence.", "the tests"], ["Make it the new subject.", "The tests ..."], ["Use be (in the same tense as the active verb) + past participle.", "marked is Past Simple → **were marked**"], ["Add by + the agent only if it is important.", "The tests were marked **by the teacher**."]], p: "Answer: The tests **were marked** by the teacher." },
      { k: "table", kick: "The rule", h: "be + past participle in every tense", head: ["Tense", "Active", "Passive"], rows: [["Present Simple", "They **clean** the room.", "The room **is cleaned**."], ["Past Simple", "They **built** it in 2010.", "It **was built** in 2010."], ["Present Perfect", "They **have announced** the results.", "The results **have been announced**."], ["Future (will)", "They **will complete** the project.", "The project **will be completed**."], ["Modal", "You **must follow** the rules.", "The rules **must be followed**."]], note: "Only the form of **be** changes with the tense. The main verb is always the **past participle**." },
      { k: "table", kick: "Negatives and questions", h: "Passive forms", head: ["Tense", "Negative", "Question"], rows: [["Present Simple", "English **isn't spoken** here.", "**Is** English **spoken** here?"], ["Past Simple", "The letters **weren't sent**.", "**Were** the letters **sent**?"], ["Present Perfect", "It **hasn't been fixed** yet.", "**Has** it **been fixed** yet?"], ["Future", "You **won't be charged**.", "**Will** we **be charged**?"], ["Modal", "Phones **can't be used** in exams.", "**Can** phones **be used**?"]] },
      { k: "examples", kick: "When do we use it?", h: "Why choose the passive?", items: [["1. The agent is unknown: My bike **was stolen** last night.", "we don't know who stole it"], ["2. The agent is obvious: The thief **was arrested**.", "obviously by the police"], ["3. The action is more important: Frankincense **has been traded** in Oman for thousands of years.", "the focus is on frankincense"], ["4. Formal writing, rules and news: Visitors **are asked** not to touch the exhibits.", "notices, reports, science"]] },
      { k: "table", kick: "By + agent", h: "When to keep it, when to leave it out", head: ["Leave it out", "Keep it"], rows: [["when the agent is unknown: My wallet was stolen.", "when it is new or important: The song was written **by a 15-year-old girl**."], ["when it is obvious: The patient was treated.", "when it is a famous person: The Mona Lisa was painted **by Leonardo da Vinci**."], ["when it is 'people' or 'someone': Arabic is spoken here.", "when the sentence needs it to make sense"]] },
      { k: "table", kick: "Compare", h: "Same event, four tenses", head: ["Time", "Passive sentence"], rows: [["every year (Present Simple)", "The festival **is held** in January."], ["last year (Past Simple)", "The festival **was held** in Salalah."], ["up to now (Present Perfect)", "The festival **has been held** for 25 years."], ["next year (Future)", "The festival **will be held** online."], ["a rule (Modal)", "Tickets **should be booked** early."]] },
      { k: "passage", kick: "In context", h: "A news report", text: "A new bridge **has been opened** in Muscat. The bridge **was designed** by a team of Omani engineers and **was built** in just eighteen months.\nAbout 40,000 cars **are expected** to use it every day. More bridges **will be constructed** next year, and the old road **might be closed** for repairs.", p: "News reports use many passives because the focus is on the bridge, not on the workers." },
      { k: "mistakes", h: "Watch out for these", items: [["The room is clean every day.", "The room is **cleaned** every day.", "The passive needs the past participle."], ["The house was build in 1990.", "The house was **built** in 1990.", "Build - built - built."], ["The results have announced.", "The results have **been** announced.", "Present Perfect passive: have been + past participle."], ["The project will completed tomorrow.", "The project will **be** completed tomorrow.", "Future passive: will be + past participle."], ["The rules must follow.", "The rules must **be followed**.", "Modal passive: modal + be + past participle."], ["The accident was happened at night.", "The accident **happened** at night.", "Happen has no object, so it cannot be passive."]] },
      { k: "tip", h: "Quick tips", items: ["Find the tense of the active verb first, then put **be** in that tense.", "Plural subject → **are / were / have been**. Singular → **is / was / has been**.", "Verbs without an object (happen, arrive, die, sleep) **cannot** be passive.", "Leave out **by + agent** unless it adds important information."] },
      { k: "practice", h: "Short practice", p: "Choose or type the answer, then check.", qs: [m("The building ___ in 2010.", ["was constructed", "constructed", "has constructed"], "Past Simple passive: was + past participle."), f("The results have ___ (announce). Type the two words.", "been announced", "Present Perfect passive: have been + participle."), m("The project ___ tomorrow.", ["will be completed", "will complete", "will completed"], "Future passive: will be + participle."), tf("'The accident was happened yesterday' is correct.", false, "Happen cannot be passive."), c("The rules must followed.", "The rules must be followed.", "Modal passive: must be + participle.")] }
    ],
    tests: [
      T("Present and Past Passive", "Choose or type the correct passive form.", [
        m("The classroom ___ every afternoon.", ["is cleaned", "cleans", "is clean", "cleaned"], "Present Simple passive: is + past participle."),
        m("These phones ___ in China.", ["are made", "is made", "make", "are make"], "Plural subject: are + past participle."),
        m("The fort ___ in the 17th century.", ["was built", "is built", "built", "was build"], "Past Simple passive: was + built."),
        m("The windows ___ during the storm.", ["were broken", "was broken", "broke", "were broke"], "Plural: were + broken."),
        m("Arabic ___ in many countries.", ["is spoken", "speaks", "is speaking", "spoken"], "Present Simple passive: is spoken."),
        f("The letters ___ (deliver) yesterday morning. Type the passive verb.", "were delivered", "Past passive, plural: were delivered."),
        f("Rice ___ (grow) in many parts of Asia. Type the passive verb.", "is grown", "Present passive: is grown."),
        tf("In 'The cake was eaten by the children', the children did the action.", true, "The agent after by did the action."),
        m("Choose the passive form of: 'Someone stole my bag.'", ["My bag was stolen.", "My bag stole.", "My bag is stolen by someone yesterday.", "My bag was steal."], "Past Simple passive; the agent is unknown."),
        m("___ English taught at your school?", ["Is", "Does", "Are", "Has"], "Question: Is + subject + past participle.")
      ]),
      T("Present Perfect and Future Passive", "Use has been, have been and will be correctly.", [
        m("The results ___ on the website.", ["have been published", "have published", "has been published", "are been published"], "Plural: have been + past participle."),
        m("My phone ___ yet.", ["hasn't been repaired", "hasn't repaired", "haven't been repaired", "isn't been repaired"], "Singular negative: hasn't been + participle."),
        m("The new hospital ___ next year.", ["will be opened", "will open by", "will opened", "is be opened"], "Future passive: will be + participle."),
        m("___ the winners been chosen yet?", ["Have", "Has", "Are", "Did"], "Plural question: Have + subject + been + participle."),
        m("The match ___ because of the rain.", ["has been cancelled", "has cancelled", "have been cancelled", "is been cancelled"], "Singular: has been cancelled."),
        f("All the tickets ___ (sell). There are none left. Type the passive verb in the Present Perfect.", "have been sold", "Plural Present Perfect passive."),
        f("The exam results ___ (send) to students next week. Type the passive verb with will.", "will be sent", "Future passive."),
        tf("'The road will be repaired next month' is a future passive.", true, "Will be + past participle."),
        c("The project has completed by the team.", "The project has been completed by the team.", "Present Perfect passive needs been."),
        mt("Match each active sentence with its passive.", [["They have fixed the lift.", "The lift has been fixed."], ["They will fix the lift.", "The lift will be fixed."], ["They fixed the lift.", "The lift was fixed."], ["They fix the lift every month.", "The lift is fixed every month."]], "Keep the same tense; change only the form of be.")
      ]),
      T("Modal Passive and Rules", "Use modal + be + past participle.", [
        m("Mobile phones ___ during the exam.", ["must be switched off", "must switch off", "must be switch off", "must switched off"], "Modal passive: must be + participle."),
        m("This medicine ___ after meals.", ["should be taken", "should take", "should be take", "should taken"], "Should be + taken."),
        m("The problem ___ easily.", ["can be solved", "can solved", "can be solve", "can solving"], "Can be + solved."),
        m("Food ___ inside the library.", ["can't be eaten", "can't eat", "can't be eat", "isn't be eaten"], "Negative modal passive: can't be + participle."),
        m("Which notice is correct?", ["Bags must be left at the entrance.", "Bags must left at the entrance.", "Bags must be leave at the entrance.", "Bags must to be left at the entrance."], "Must be + left."),
        f("The form ___ (must / complete) in black ink. Type the passive.", "must be completed", "Modal + be + participle."),
        f("Homework ___ (should / hand) in on Sunday. Type the passive.", "should be handed", "Should be + handed."),
        tf("'The report might be finished tomorrow' is a modal passive.", true, "Might be + past participle."),
        c("The rules must be follow by all students.", "The rules must be followed by all students.", "Use the past participle: followed."),
        c("Seats can booked online.", "Seats can be booked online.", "Modal passive: can be + participle.")
      ]),
      T("Active to Passive", "Change the sentence and decide about the agent.", [
        m("Active: 'The police arrested the thief.' Passive:", ["The thief was arrested.", "The police were arrested by the thief.", "The thief arrested.", "The thief was arrest by police."], "The agent (the police) is obvious, so we can leave it out."),
        m("Active: 'Shakespeare wrote Hamlet.' Passive:", ["Hamlet was written by Shakespeare.", "Hamlet was written.", "Hamlet wrote by Shakespeare.", "Shakespeare was written by Hamlet."], "A famous agent is important, so keep by Shakespeare."),
        m("Active: 'People speak English all over the world.' Passive:", ["English is spoken all over the world.", "English is spoken by people all over the world by people.", "English speaks all over the world.", "English was spoken all over the world."], "Leave out 'by people'."),
        m("Active: 'They will announce the winner tonight.' Passive:", ["The winner will be announced tonight.", "The winner will announce tonight.", "The winner will been announced tonight.", "The winner is announced tonight."], "Future passive."),
        m("Which sentence cannot be made passive?", ["The guests arrived late.", "The chef cooked the meal.", "They opened the shop.", "Someone took my pen."], "Arrive has no object."),
        f("Active: 'They have cancelled the flight.' Passive: The flight ___. Type the verb.", "has been cancelled|has been canceled", "Present Perfect passive."),
        f("Active: 'You should water these plants daily.' Passive: These plants ___ daily. Type the verb.", "should be watered", "Modal passive."),
        tf("In the passive, the object of the active sentence becomes the subject.", true, "The thing that receives the action becomes the subject."),
        c("The accident was happened near the school.", "The accident happened near the school.", "Happen cannot be passive."),
        b("Put the words in order.", "The new library was opened by the minister.", "Subject + was + participle + by + agent.")
      ]),
      T("Passive in News and Reports: Mixed Challenge", "Read each sentence carefully. Choose, type or correct the answer.", [
        f("A new school ___ (build) in our town last year. Type the passive verb.", "was built", "Last year: Past Simple passive."),
        f("Since 2015, more than 500 trees ___ (plant) in the park. Type the passive verb.", "have been planted", "Since + plural: Present Perfect passive."),
        f("The results ___ (announce) tomorrow at 10 a.m. Type the passive verb with will.", "will be announced", "Future passive."),
        c("The museum is visit by thousands of tourists every year.", "The museum is visited by thousands of tourists every year.", "Present passive: is + past participle."),
        c("The bridge have been closed for repairs.", "The bridge has been closed for repairs.", "Singular subject: has been."),
        c("These documents must sign by your parents.", "These documents must be signed by your parents.", "Modal passive: must be + signed."),
        b("Put the words in order to make a question.", "When was the Great Wall of China built?", "Question word + was + subject + past participle."),
        b("Put the words in order.", "The winners will be given their prizes tomorrow.", "Future passive: will be + given."),
        cs("Correct the capital letter and the full stop: the stadium has been renovated for the final", "The stadium has been renovated for the final.", "Start with a capital letter and end with a full stop."),
        m("Choose the best passive for a news headline sentence.", ["Two people were rescued from the sea yesterday.", "Two people rescued from the sea yesterday by someone.", "Two people were rescue from the sea yesterday.", "Two people have rescued from the sea yesterday."], "Past passive; the rescuers are obvious.")
      ])
    ]
  };
})(window.EPZ_HARD);
