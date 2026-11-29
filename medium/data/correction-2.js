/* Medium Level / Fix the Mistake / Part 2: Subject-Verb Agreement */
(function (E) {
  var h = E.h, m = h.m, tf = h.tf, f = h.f, c = h.c, cs = h.cs, ms = h.ms, b = h.b, mt = h.mt, T = h.T;
  E.parts["correction-2"] = {
    learn: [
      { k: "intro", kick: "Editing skill", e: "🤝", h: "Subject-verb agreement", p: ["The **verb** must **agree** with its **subject**: a **singular** subject takes a **singular** verb, and a **plural** subject takes a **plural** verb.", "This sounds simple, but mistakes happen when the subject is long, when other words come between the subject and the verb, or with words like **everyone**, **each** and **news**."], ex: [["The **student** **is** ready. / The **students** **are** ready.", "singular / plural"], ["The **box** of books **is** heavy.", "the subject is box, not books"]] },
      { k: "table", kick: "Basic rules", h: "Singular and plural subjects", head: ["Subject", "Verb", "Example"], rows: [["he / she / it / one person or thing", "verb + **s**, **is**, **was**, **has**", "My brother **works** in Sohar."], ["I / you / we / they / plural nouns", "base verb, **are**, **were**, **have**", "My brothers **work** in Sohar."], ["two subjects joined by **and**", "plural", "Ali **and** Hamad **are** cousins."], ["**either... or / neither... nor**", "agree with the **nearer** subject", "Either my sisters **or** my brother **is** coming."]] },
      { k: "table", kick: "Tricky subjects", h: "Indefinite pronouns and special nouns", head: ["Always singular", "Always plural", "Example"], rows: [["everyone, everybody, someone, nobody, each, every", "", "**Everyone is** here. **Each** student **has** a book."], ["", "both, few, many, several", "**Both are** correct. **Many have** finished."], ["news, mathematics, physics, information", "", "The **news is** good."], ["", "people, police, children, the sciences", "The **police are** here. **People are** waiting."]] },
      { k: "steps", kick: "How to identify the error", h: "Find the real subject", q: "The list of new students are on the board.", items: [["Find the verb", "**are**."], ["Ask: who or what is on the board?", "the **list** (not the students)."], ["Ignore the words between them", "'of new students' just describes the list."], ["Make them agree", "The list of new students **is** on the board."]] },
      { k: "examples", kick: "Separated subjects", h: "Words between the subject and the verb", items: [["The **teacher**, together with the students, **is** going on the trip.", "together with... does not change the subject"], ["The **colour** of these walls **is** too dark.", "subject = colour"], ["One **of** my friends **lives** in Nizwa.", "subject = one"], ["The **players** in the team **were** tired.", "subject = players"]] },
      { k: "examples", kick: "Why it happens", h: "Reasons for agreement mistakes", items: [["The writer agrees the verb with the **nearest noun**, not the real subject.", "The box of pens are... ✗"], ["Words like **everyone** sound plural but are singular.", "Everyone are... ✗"], ["Students forget the **-s** for he / she / it in the present simple.", "He play... ✗"], ["**There is / there are** depends on the noun that follows.", "There is many people... ✗"]] },
      { k: "mistakes", h: "Common mistakes", items: [["My father work in a bank.", "My father **works** in a bank.", "He / she / it + -s."], ["Everyone are happy today.", "Everyone **is** happy today.", "Everyone is singular."], ["There is many cars outside.", "There **are** many cars outside.", "Many cars is plural."], ["The news are very good.", "The news **is** very good.", "News is singular."], ["Ali and his brother is late.", "Ali and his brother **are** late.", "Two subjects with and → plural."]] },
      { k: "tip", h: "Practical editing tips", items: ["Find the **verb**, then ask **who / what** does it: that is the subject.", "Cover the words between the subject and verb ('of the books', 'with his friends').", "Remember: **every-, some-, no-, any- + one/body/thing** are singular.", "Check **there is / there are** against the noun after it."] },
      { k: "table", kick: "There is / there are", h: "Agree with the noun after", head: ["Singular", "Plural"], rows: [["There **is** a park near my house.", "There **are** two parks near my house."], ["There **was** a problem.", "There **were** some problems."], ["There **is** some water.", "There **are** some bottles of water."]] },
      { k: "practice", h: "Correction practice", p: "Correct the mistakes, then check.", qs: [c("She play the guitar very well.", "She plays the guitar very well.", "She + plays."), c("Everyone in my class are friendly.", "Everyone in my class is friendly.", "Everyone is singular."), m("The box of oranges ___ on the table.", ["is", "are", "were"], "The subject is box."), tf("'The police is coming' is correct.", false, "Police is plural: the police are coming.")] }
    ],
    tests: [
      T("Singular or Plural?", "Correct the agreement mistakes.", [
        c("My brother go to university in Muscat.", "My brother goes to university in Muscat.", "He → goes."),
        c("The students was very quiet during the test.", "The students were very quiet during the test.", "Plural → were."),
        c("Ali and Majid is my best friends.", "Ali and Majid are my best friends.", "Two subjects → are."),
        c("She don't like spicy food.", "She doesn't like spicy food.|She does not like spicy food.", "She → doesn't."),
        m("My sister ___ a teacher in Sur.", ["is", "are", "be", "am"], "Singular → is."),
        m("The children ___ playing in the garden.", ["are", "is", "was", "has"], "Children is plural."),
        f("Our school ___ (have) a new science lab. Type the correct form.", "has", "Singular → has."),
        f("My parents ___ (live) in Nizwa. Type the correct form.", "live", "Plural → live."),
        tf("'He have a new bike' is correct.", false, "He has a new bike."),
        mt("Match each subject with the correct verb.", [["My father", "works"], ["My parents", "work"], ["Everyone", "is"], ["Both of them", "are"]], "Singular / plural agreement.")
      ]),
      T("Separated Subjects", "Find the real subject and correct the verb.", [
        c("The box of old books are in the garage.", "The box of old books is in the garage.", "Subject = box."),
        c("The colour of the walls are too dark.", "The colour of the walls is too dark.", "Subject = colour."),
        c("One of my cousins live in Germany.", "One of my cousins lives in Germany.", "Subject = one."),
        c("The players in the team was very tired after the match.", "The players in the team were very tired after the match.", "Subject = players."),
        c("The teacher, together with her students, are planning a trip.", "The teacher, together with her students, is planning a trip.", "Subject = the teacher."),
        m("The list of names ___ on the notice board.", ["is", "are", "were", "have"], "Subject = list."),
        m("The keys to the classroom ___ in the office.", ["are", "is", "was", "has"], "Subject = keys."),
        f("The price of these phones ___ (be) very high. Type the present form.", "is", "Subject = price."),
        tf("In 'One of the boys is absent', the verb agrees with 'one'.", true, "One is singular."),
        m("Which sentence is correct?", ["The bag with all my books is very heavy.", "The bag with all my books are very heavy.", "The bag with all my books were very heavy.", "The bag with all my books be very heavy."], "Subject = bag.")
      ]),
      T("Everyone, Each and Nobody", "Correct mistakes with indefinite pronouns and special nouns.", [
        c("Everyone in the class have a laptop.", "Everyone in the class has a laptop.", "Everyone is singular."),
        c("Nobody know the answer.", "Nobody knows the answer.", "Nobody is singular."),
        c("Each of the students have a locker.", "Each of the students has a locker.", "Each is singular."),
        c("The news about the match are exciting.", "The news about the match is exciting.", "News is singular."),
        c("Mathematics are my favourite subject.", "Mathematics is my favourite subject.", "Mathematics is singular."),
        m("Somebody ___ left a bag in the classroom.", ["has", "have", "are", "were"], "Somebody is singular."),
        m("Both of my brothers ___ engineers.", ["are", "is", "was", "has"], "Both is plural."),
        f("The police ___ (be) looking for the driver. Type the present form.", "are", "Police is plural."),
        tf("'Every student need a pen' is correct.", false, "Every student needs a pen."),
        mt("Match each subject with the verb.", [["Nobody", "knows"], ["The news", "is"], ["The police", "are"], ["Many people", "agree"]], "Special subjects.")
      ]),
      T("There Is and There Are", "Correct mistakes with there is / there are and compound subjects.", [
        c("There is many tourists in Muscat in winter.", "There are many tourists in Muscat in winter.", "Many tourists → are."),
        c("There are a problem with my computer.", "There is a problem with my computer.", "A problem → is."),
        c("There was three people in the car.", "There were three people in the car.", "Three people → were."),
        c("Either my brothers or my sister are coming.", "Either my brothers or my sister is coming.", "Agree with the nearer subject: sister."),
        c("Neither the teacher nor the students was ready.", "Neither the teacher nor the students were ready.", "Nearer subject: students → were."),
        m("There ___ some milk in the fridge.", ["is", "are", "were", "have"], "Milk is uncountable → is."),
        m("There ___ two new shops near the school.", ["are", "is", "was", "has"], "Two shops → are."),
        f("There ___ (be) a lot of traffic yesterday. Type the past form.", "was", "Traffic is uncountable → was."),
        tf("In 'There is / there are', the verb agrees with the noun that comes after it.", true, "There are two shops."),
        m("Which sentence is correct?", ["My father and my uncle are going to Mecca.", "My father and my uncle is going to Mecca.", "My father and my uncle was going to Mecca.", "My father and my uncle goes to Mecca."], "Two subjects → are.")
      ]),
      T("Agreement: Mixed Challenge", "Correct the agreement mistakes in these sentences from student writing.", [
        c("My school have more than 600 students.", "My school has more than 600 students.", "School is singular."),
        c("The information on these websites are not always correct.", "The information on these websites is not always correct.", "Information is singular."),
        c("Each team have five players.", "Each team has five players.", "Each → has."),
        c("The number of cars on the roads are increasing.", "The number of cars on the roads is increasing.", "Subject = number."),
        c("Physics are difficult but interesting.", "Physics is difficult but interesting.", "Physics is singular."),
        cs("Correct the verb and add the missing capital letter: everyone in my family love dates.", "Everyone in my family loves dates.", "Capital E; everyone → loves."),
        f("Many people in Oman ___ (speak) English. Type the present form.", "speak", "People is plural."),
        f("My grandmother, as well as my parents, ___ (live) with us. Type the present form.", "lives", "Subject = my grandmother."),
        m("Which sentence is correct?", ["Here are the photos from the trip.", "Here is the photos from the trip.", "Here was the photos from the trip.", "Here be the photos from the trip."], "Photos → are."),
        ms("Choose the correctly written sentence.", ["The news is on at eight.", "The news are on at eight.", "the news is on at eight.", "The news is on at eight"], "News is singular, with a capital and a full stop.")
      ])
    ]
  };
})(window.EPZ_MEDIUM);
