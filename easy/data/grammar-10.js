/* Easy Level / Grammar / Part 10: Quantifiers */
(function (E) {
  var h = E.h, m = h.m, tf = h.tf, f = h.f, c = h.c, b = h.b, mt = h.mt, T = h.T;
  E.parts["grammar-10"] = {
    learn: [
      { k: "intro", kick: "What are they?", e: "🧺", h: "Quantifiers: how much? how many?", p: ["**Quantifiers** are words that tell us **how much** or **how many**: some, any, much, many, a lot of, a few, a little.", "To choose the right one, first ask: can I **count** this noun?"], ex: [["There are **some** apples."], ["I don't have **much** time."], ["She has **a few** friends."]] },
      { k: "table", kick: "Step 1", h: "Countable and uncountable nouns", head: ["Countable (you can count them)", "Uncountable (you can't count them)"], rows: [["an apple, two apples", "water, milk, juice"], ["a book, three books", "rice, bread, sugar"], ["a friend, many friends", "money, time, homework"], ["a chair, ten chairs", "information, music, furniture"]], note: "Countable nouns have a **plural** (books). Uncountable nouns have **no plural** (~~rices~~, ~~homeworks~~) and take a singular verb: The water **is** cold." },
      { k: "table", kick: "some and any", h: "some in positive sentences, any in negatives and questions", head: ["Sentence", "Example"], rows: [["positive", "There is **some** milk. There are **some** eggs."], ["negative", "There isn't **any** milk. There aren't **any** eggs."], ["question", "Is there **any** milk? Are there **any** eggs?"], ["offer or request", "Would you like **some** tea? Can I have **some** water?"]], note: "some and any go with **both** countable (plural) and uncountable nouns." },
      { k: "table", kick: "much and many", h: "many + countable, much + uncountable", head: ["", "Countable (plural)", "Uncountable"], rows: [["negative", "I don't have **many** books.", "I don't have **much** money."], ["question", "Are there **many** students?", "Is there **much** sugar?"], ["How...?", "**How many** brothers do you have?", "**How much** water do you drink?"]], note: "In positive sentences we usually say **a lot of**: I have **a lot of** books. I have **a lot of** money." },
      { k: "table", kick: "a lot of / lots of", h: "A big amount, for both kinds of nouns", head: ["Countable", "Uncountable"], rows: [["She has **a lot of** friends.", "We have **a lot of** homework."], ["There are **lots of** cars.", "He drinks **lots of** water."]], note: "**a lot of** and **lots of** mean the same. Don't forget **of**: ~~a lot friends~~." },
      { k: "table", kick: "a few and a little", h: "A small amount", head: ["a few + countable (plural)", "a little + uncountable"], rows: [["I have **a few** friends in Sur.", "I have **a little** money."], ["There are **a few** eggs left.", "There is **a little** milk left."], ["Wait **a few** minutes.", "Add **a little** salt."]] },
      { k: "examples", kick: "All together", h: "From a lot to nothing", items: [["There are **a lot of** apples. / There is **a lot of** juice.", "a big amount"], ["There are **some** apples. / There is **some** juice.", "an amount (not exact)"], ["There are **a few** apples. / There is **a little** juice.", "a small amount"], ["There aren't **any** apples. / There isn't **any** juice.", "zero"]] },
      { k: "passage", kick: "In context", h: "Shopping for a picnic", text: "Mum: Is there **any** bread? Let's check.\nAhmed: There is **a little** bread, but there aren't **any** eggs.\nMum: How **many** people are coming?\nAhmed: Eight. We need **a lot of** sandwiches!\nMum: OK. Let's buy **some** eggs, **some** cheese and **a few** bottles of water. We don't need **much** sugar.", p: "any in questions and negatives, some in positives, many and few with countable nouns, much and little with uncountable nouns." },
      { k: "mistakes", h: "Be careful with these", items: [["How much brothers do you have?", "How **many** brothers do you have?", "Brothers are countable: many."], ["I don't have many money.", "I don't have **much** money.", "Money is uncountable: much."], ["There aren't some eggs.", "There aren't **any** eggs.", "Negative: any."], ["I have a few water.", "I have **a little** water.", "Water is uncountable: a little."], ["She has a lot friends.", "She has **a lot of** friends.", "Don't forget of."], ["I have many homeworks.", "I have **a lot of homework**.", "Homework is uncountable: no s."]] },
      { k: "tip", h: "Quick tips", items: ["First ask: **can I count it?** Then choose the quantifier.", "**many / a few / How many** → countable. **much / a little / How much** → uncountable.", "**some** → positive. **any** → negatives and questions. Offers use **some**: Would you like some tea?", "**a lot of** works with everything."] },
      { k: "practice", h: "Short practice", p: "Choose or type the answer.", qs: [m("How ___ water do you drink?", ["much", "many", "few"], "Water is uncountable: much."), m("There aren't ___ chairs.", ["any", "some", "much"], "Negative: any."), f("I have a ___ friends in my class. (a small number)", "few", "Friends are countable: a few."), c("I don't have many time.", "I don't have much time.", "Time is uncountable: much.")] }
    ],
    tests: [
      T("Countable or uncountable?", "Decide if you can count the noun, then choose.", [
        m("Which noun is uncountable?", ["rice", "apple", "chair"], "We can't count rice: no plural."),
        m("Which noun is countable?", ["egg", "milk", "sugar"], "One egg, two eggs."),
        m("Which noun is uncountable?", ["homework", "book", "pen"], "Homework has no plural."),
        m("Which noun is countable?", ["friend", "money", "information"], "One friend, two friends."),
        m("Choose the correct sentence.", ["The water is cold.", "The water are cold.", "The waters is cold."], "Uncountable nouns take a singular verb."),
        mt("Match each noun with its type.", [["bread", "uncountable"], ["banana", "countable"], ["music", "uncountable (no plural)"], ["student", "countable (has a plural)"]], "Can you count it? Does it have a plural?"),
        tf("'Rice' has a plural: 'rices'.", false, "Rice is uncountable: no plural."),
        tf("'Book' is a countable noun.", true, "One book, two books."),
        tf("Uncountable nouns have no plural.", true, "water, rice, money, homework: no s."),
        f("Write the plural of 'egg'. Two ___.", "eggs", "Egg is countable: eggs.")
      ]),
      T("some and any", "Choose or type some or any.", [
        m("There is ___ milk in the fridge.", ["some", "any", "many"], "Positive sentence: some."),
        m("There aren't ___ eggs.", ["any", "some", "much"], "Negative: any."),
        m("Are there ___ students in the classroom?", ["any", "some", "much"], "Question: any."),
        m("Would you like ___ tea?", ["some", "any", "many"], "An offer uses some."),
        m("I don't have ___ money.", ["any", "some", "many"], "Negative: any."),
        f("We have ___ bananas. (positive)", "some", "Positive sentence: some."),
        f("Is there ___ juice left? (question)", "any", "Question: any."),
        f("She didn't buy ___ bread. (negative)", "any", "Negative: any."),
        tf("We use 'some' and 'any' with countable and uncountable nouns.", true, "some eggs, some milk; any eggs, any milk."),
        tf("'There aren't some chairs.' is correct.", false, "Negative: There aren't any chairs.")
      ]),
      T("much, many and a lot of", "Choose or type the correct quantifier.", [
        m("How ___ brothers do you have?", ["many", "much", "little"], "Brothers are countable: many."),
        m("How ___ sugar do you want?", ["much", "many", "few"], "Sugar is uncountable: much."),
        m("I don't have ___ time.", ["much", "many", "a few"], "Time is uncountable: much."),
        m("There aren't ___ cars in the street.", ["many", "much", "a little"], "Cars are countable: many."),
        m("She has ___ friends.", ["a lot of", "a lot", "much"], "Positive sentence: a lot of."),
        m("We have ___ homework today.", ["a lot of", "many", "a few"], "Homework is uncountable; a lot of works."),
        f("How ___ money does it cost?", "much", "Money is uncountable: How much."),
        f("How ___ students are in your class?", "many", "Students are countable: How many."),
        b("Put the words in order.", "He drinks a lot of water.", "a lot of + noun."),
        tf("'a lot of' can go with countable and uncountable nouns.", true, "a lot of friends, a lot of water.")
      ]),
      T("a few, a little and fixing mistakes", "Choose or correct the quantifier.", [
        m("There are ___ eggs left.", ["a few", "a little", "much"], "Eggs are countable: a few."),
        m("Add ___ salt to the soup.", ["a little", "a few", "many"], "Salt is uncountable: a little."),
        m("Wait ___ minutes, please.", ["a few", "a little", "much"], "Minutes are countable: a few."),
        m("I have ___ money, not a lot.", ["a little", "a few", "many"], "Money is uncountable: a little."),
        c("How much brothers do you have?", "How many brothers do you have?", "Countable: many."),
        c("I don't have many money.", "I don't have much money.", "Uncountable: much."),
        c("There aren't some eggs.", "There aren't any eggs.", "Negative: any."),
        c("I have a few water.", "I have a little water.", "Uncountable: a little."),
        c("She has a lot friends.", "She has a lot of friends.", "a lot of."),
        c("We have many homeworks.", "We have a lot of homework.", "Homework is uncountable: a lot of homework.")
      ]),
      T("Quantifiers in context", "Read the shopping dialogue, then complete or fix the sentences.", [
        f("Mum: Is there ___ bread? (question)", "any", "Question: any."),
        f("Ali: There is a ___ bread, but not much. (small amount, uncountable)", "little", "Bread is uncountable: a little."),
        f("Mum: How ___ people are coming to dinner?", "many", "People are countable: how many."),
        f("Ali: There aren't ___ tomatoes. We need to buy some. (negative)", "any", "Negative: any."),
        f("Mum: Let's buy a ___ bottles of water. (small number)", "few", "Bottles are countable: a few."),
        c("We don't need many sugar.", "We don't need much sugar.", "Sugar is uncountable: much."),
        c("How much eggs do we need?", "How many eggs do we need?", "Eggs are countable: how many."),
        b("Put the words in order.", "We need some cheese.", "Positive sentence: some."),
        m("Mum: 'Would you like ___ juice?'", ["some", "any", "many"], "An offer uses some."),
        mt("Match the amount with the sentence.", [["a big amount", "There is a lot of rice."], ["a small amount", "There is a little rice."], ["zero", "There isn't any rice."]], "a lot of > a little > not any.")
      ])
    ]
  };
})(window.EPZ_EASY);
