/* Medium Level / Grammar / Part 11: Subject-Verb Agreement */
(function (E) {
  var h = E.h, m = h.m, tf = h.tf, f = h.f, c = h.c, cs = h.cs, b = h.b, mt = h.mt, T = h.T;
  E.parts["grammar-11"] = {
    learn: [
      { k: "intro", kick: "What is it?", e: "🤝", h: "Subject-verb agreement", p: ["The **verb** must **agree** with its **subject**: a **singular** subject takes a **singular** verb, and a **plural** subject takes a **plural** verb.", "It sounds easy, but long subjects and special words can trick us."], ex: [["My brother **plays** football.", "singular subject → singular verb"], ["My brothers **play** football.", "plural subject → plural verb"], ["The keys to the car **are** on the table.", "the real subject is keys (plural)"]] },
      { k: "table", kick: "The basic rule", h: "Present simple: -s for he, she, it", head: ["Subject", "Verb", "Example"], rows: [["he / she / it / one person or thing", "verb + **s**", "The teacher **explains** the rule."], ["I / you / we / they / two or more", "base verb", "The students **listen** carefully."]], note: "Careful: a plural noun often ends in -s, but a singular verb ends in -s: The **dog barks**. The **dogs bark**." },
      { k: "table", kick: "be, have and do", h: "Choose the form that matches", head: ["Verb", "Singular", "Plural"], rows: [["be (present)", "is", "are"], ["be (past)", "was", "were"], ["have", "has", "have"], ["do", "does / doesn't", "do / don't"]], note: "Present Perfect and Present Continuous also agree: She **has** finished. They **are** working." },
      { k: "examples", kick: "Trap 1", h: "Words between the subject and the verb", items: [["The **box** of chocolates **is** on the table.", "subject: box (not chocolates)"], ["The **students** in my class **are** friendly.", "subject: students (not class)"], ["One of my **friends lives** in Salalah.", "subject: one (not friends)"], ["The **price** of the shoes **was** too high.", "subject: price (not shoes)"]], p: "Find the **real subject**: ignore the phrase that starts with **of, in, with**." },
      { k: "table", kick: "Trap 2", h: "every-, some-, no-, any- and each: singular", head: ["Word", "Example"], rows: [["everyone / everybody / everything", "Everyone **is** here."], ["someone / somebody / something", "Somebody **has** taken my pen."], ["no one / nobody / nothing", "Nobody **knows** the answer."], ["each / every + noun", "Each student **has** a book. Every room **is** clean."]], note: "These words talk about a group, but the verb is **singular**." },
      { k: "table", kick: "Trap 3", h: "and, or, nor", head: ["Pattern", "Verb", "Example"], rows: [["A **and** B", "plural", "Ali **and** Omar **are** cousins."], ["**either** A **or** B", "agrees with B (the nearer one)", "Either my sister or my **parents are** at home."], ["**neither** A **nor** B", "agrees with B (the nearer one)", "Neither the teacher nor the **student was** late."]] },
      { k: "table", kick: "Trap 4", h: "Nouns that look wrong", head: ["Singular verb", "Plural verb"], rows: [["The **news is** good.", "The **people are** kind."], ["**Maths is** my favourite subject.", "The **police are** here."], ["The **information was** useful.", "My **clothes are** new."], ["My **homework is** finished.", "These **jeans are** too long."]], note: "**news, maths, physics** end in -s but are singular. **people, police, clothes, jeans** are plural. Uncountable nouns (information, water, homework) are singular." },
      { k: "examples", kick: "Trap 5", h: "there is / there are", items: [["**There is** a book on the desk.", "a book = singular"], ["**There are** three books on the desk.", "books = plural"], ["**There is** some milk in the fridge.", "milk = uncountable"], ["**There are** a lot of people here.", "people = plural"]], p: "After **there**, the verb agrees with the noun that **comes after** it." },
      { k: "passage", kick: "In context", h: "Our class trip", text: "Every year, our school **organises** a trip. This year, the students in Grade 10 **are** going to Jabal Akhdar. Each student **has** to bring a bottle of water.\nThe list of things to bring **is** on the noticeboard. Neither my friends nor my **brother has** read it yet! The news about the weather **is** good: there **are** no clouds in the forecast. Everyone **is** excited.", p: "organises (school), are (students), has (each), is (the list), has (brother, the nearer subject), is (news), are (no clouds), is (everyone)." },
      { k: "mistakes", h: "Watch out for these", items: [["The box of pens are on the desk.", "The box of pens **is** on the desk.", "The subject is box (singular)."], ["Everyone have a ticket.", "Everyone **has** a ticket.", "everyone + singular verb."], ["Ali and his brother is here.", "Ali and his brother **are** here.", "A and B = plural."], ["The news are bad.", "The news **is** bad.", "news is singular."], ["The people is friendly.", "The people **are** friendly.", "people is plural."], ["There is many cars outside.", "There **are** many cars outside.", "cars = plural."], ["One of my friends live in Sur.", "One of my friends **lives** in Sur.", "The subject is one."]] },
      { k: "tip", h: "Quick tips", items: ["Find the **real subject** first. Cover the words after **of, in, with**.", "**every-, some-, no-, any-, each** → singular verb.", "**A and B** → plural. **either/neither ... or/nor** → look at the **nearer** subject.", "Learn the tricky ones: **news, maths** (singular), **people, police** (plural)."] },
      { k: "practice", h: "Short practice", p: "Choose or type the answer, then check.", qs: [m("The keys to the car ___ in my bag.", ["are", "is", "was"], "The subject is keys (plural)."), m("Everybody ___ the answer.", ["knows", "know", "are knowing"], "everybody + singular verb."), f("Maths ___ (be) my favourite subject. Present tense.", "is", "maths is singular."), c("Sara and Huda was late.", "Sara and Huda were late.", "A and B = plural."), m("There ___ a lot of people at the match.", ["were", "was", "is"], "people = plural.")] }
    ],
    tests: [
      T("Singular or plural?", "Choose the verb that agrees with the subject.", [
        m("My sister ___ in a bank.", ["works", "work", "are working"], "She → works."),
        m("The children ___ in the park.", ["are", "is", "was"], "children = plural."),
        m("Our teacher ___ a new car.", ["has", "have", "are having"], "He/she → has."),
        m("The cats ___ milk.", ["drink", "drinks", "is drinking"], "cats = plural → drink."),
        m("___ your parents speak English?", ["Do", "Does", "Is"], "parents = plural → do."),
        m("My phone ___ working.", ["isn't", "aren't", "don't"], "phone = singular → isn't."),
        m("The students ___ tired yesterday.", ["were", "was", "is"], "Plural past: were."),
        tf("'The dog bark at night.' is correct.", false, "One dog → barks."),
        tf("'The boys play football every day.' is correct.", true, "boys = plural → play."),
        f("He ___ (have) two sisters.", "has", "He → has.")
      ]),
      T("Find the real subject", "Ignore the words between the subject and the verb.", [
        m("The box of chocolates ___ on the table.", ["is", "are", "were"], "The subject is box."),
        m("The students in my class ___ very friendly.", ["are", "is", "was"], "The subject is students."),
        m("One of my friends ___ in Salalah.", ["lives", "live", "are living"], "The subject is one."),
        m("The price of these shoes ___ too high.", ["is", "are", "have"], "The subject is price."),
        m("The books on the shelf ___ to my brother.", ["belong", "belongs", "is belonging"], "The subject is books."),
        f("The colour of the walls ___ (be) blue. Present tense.", "is", "The subject is colour."),
        f("The teachers at my school ___ (be) very kind. Present tense.", "are", "The subject is teachers."),
        f("A list of rules ___ (hang) on the wall. Present simple.", "hangs", "The subject is list."),
        b("Put the words in order.", "The keys to the door are missing.", "The subject is keys (plural)."),
        b("Put the words in order.", "One of the windows is broken.", "The subject is one (singular).")
      ]),
      T("Special subjects", "Choose or type the verb for these tricky subjects.", [
        m("Everyone ___ here today.", ["is", "are", "were"], "everyone → singular."),
        m("Nobody ___ the answer.", ["knows", "know", "are knowing"], "nobody → singular."),
        m("Each student ___ a laptop.", ["has", "have", "are having"], "each + noun → singular."),
        m("Ahmed and Khalid ___ cousins.", ["are", "is", "was"], "A and B → plural."),
        m("Neither the teacher nor the students ___ ready.", ["were", "was", "is"], "Nearer subject: students → were."),
        m("Either my parents or my sister ___ at home.", ["is", "are", "were"], "Nearer subject: sister → is."),
        m("The news ___ very surprising.", ["was", "were", "are"], "news is singular."),
        m("The police ___ looking for the thief.", ["are", "is", "was"], "police is plural."),
        mt("Match each subject with the correct verb.", [["Physics", "is difficult."], ["My clothes", "are wet."], ["Somebody", "has called you."], ["There", "are two problems."]], "physics → singular; clothes → plural; somebody → singular; two problems → are."),
        f("There ___ (be) a lot of people at the concert. Past tense.", "were", "people = plural → were.")
      ]),
      T("Find and fix the mistakes", "Correct the subject-verb agreement mistakes.", [
        c("The box of pens are on the desk.", "The box of pens is on the desk.", "The subject is box."),
        c("Everyone have a ticket.", "Everyone has a ticket.", "everyone → has."),
        c("Ali and his brother is here.", "Ali and his brother are here.", "A and B → are."),
        c("The news are bad.", "The news is bad.", "news is singular."),
        c("The people in this town is very kind.", "The people in this town are very kind.", "people is plural."),
        c("There is many cars outside.", "There are many cars outside.", "cars → are."),
        c("One of my friends live in Sur.", "One of my friends lives in Sur.", "The subject is one."),
        m("Which sentence is correct?", ["Neither Sara nor her sisters were at the party.", "Neither Sara nor her sisters was at the party.", "Neither Sara nor her sisters is at the party."], "Nearer subject: sisters → were."),
        m("Which sentence is correct?", ["My homework is finished.", "My homework are finished.", "My homeworks are finished."], "homework is uncountable → is."),
        tf("'Each of the players has a number.' is correct.", true, "each → singular verb.")
      ]),
      T("Agreement in context", "Read and complete or correct the text.", [
        f("Every year, our school ___ (organise) a trip. Present simple.", "organises|organizes", "school → organises."),
        f("This year, the students in Grade 10 ___ (be) going to Jabal Akhdar.", "are", "The subject is students."),
        f("Each student ___ (have) to bring water.", "has", "each → has."),
        f("The list of things to bring ___ (be) on the noticeboard.", "is", "The subject is list."),
        f("The news about the weather ___ (be) good.", "is", "news is singular."),
        c("Neither my friends nor my brother have read it.", "Neither my friends nor my brother has read it.", "Nearer subject: brother → has."),
        c("There is no clouds in the forecast.", "There are no clouds in the forecast.", "clouds → are."),
        c("Everyone are excited about the trip.", "Everyone is excited about the trip.", "everyone → is."),
        b("Put the words in order.", "The bus with the students leaves at seven.", "The subject is bus (singular)."),
        m("In 'The teachers on the trip were happy', what is the subject?", ["the teachers", "the trip", "happy"], "Ignore the phrase 'on the trip'.")
      ])
    ]
  };
})(window.EPZ_MEDIUM);
