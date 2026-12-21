/* Easy Level / Grammar / Part 9: Zero Conditional */
(function (E) {
  var h = E.h, m = h.m, tf = h.tf, f = h.f, c = h.c, b = h.b, mt = h.mt, T = h.T;
  E.parts["grammar-9"] = {
    learn: [
      { k: "intro", kick: "What is it?", e: "🔥", h: "The zero conditional", p: ["We use the **zero conditional** for things that are **always true**: facts, science and things that happen every time.", "It has two parts: the **if part** (the condition) and the **result**. Both parts use the **present simple**."], ex: [["If you **heat** ice, it **melts**."], ["If it **rains**, the ground **gets** wet."], ["If I **drink** coffee at night, I **don't sleep** well."]] },
      { k: "table", kick: "Sentence structure", h: "If + present simple, present simple", head: ["If part (condition)", "Result"], rows: [["If you **mix** red and blue,", "you **get** purple."], ["If water **reaches** 100°C,", "it **boils**."], ["If my sister **is** tired,", "she **goes** to bed early."]], note: "Remember the present simple: he / she / it + **s**: it boil**s**, she go**es**." },
      { k: "table", kick: "Two orders", h: "The if part can come first or second", head: ["If part first (use a comma)", "Result first (no comma)"], rows: [["If you heat ice**,** it melts.", "Ice melts if you heat it."], ["If plants don't get water**,** they die.", "Plants die if they don't get water."]], note: "When the **if part comes first**, put a **comma** after it. When it comes second, there is no comma." },
      { k: "table", kick: "If or when?", h: "In the zero conditional, if = when", head: ["With if", "With when"], rows: [["**If** you press this button, the light comes on.", "**When** you press this button, the light comes on."], ["**If** I'm late, my teacher gets angry.", "**When** I'm late, my teacher gets angry."]], note: "For things that happen **every time**, if and when have almost the same meaning." },
      { k: "examples", kick: "When do we use it?", h: "Facts, science and habits", items: [["If you **freeze** water, it **becomes** ice.", "a science fact"], ["If you **don't water** plants, they **die**.", "a fact about nature"], ["If I **wake up** late, I **miss** the bus.", "something that happens every time"], ["If my baby brother **is** hungry, he **cries**.", "a habit"]] },
      { k: "table", kick: "Negatives and questions", h: "Use don't / doesn't and do / does", head: ["Form", "Example"], rows: [["negative in the if part", "If you **don't eat**, you get hungry."], ["negative in the result", "If it's cold, my cat **doesn't go** outside."], ["question", "What **happens** if you **mix** oil and water?"], ["answer", "If you **mix** oil and water, the oil **floats**."]] },
      { k: "passage", kick: "In context", h: "Science class", text: "Today our science teacher showed us some experiments. 'If you **put** ice in the sun, it **melts**,' she said. 'If you **heat** water, it **turns** into steam.'\nThen she dropped a stone into water. 'If something **is** heavier than water, it **sinks**. If it **is** lighter, it **floats**.'", p: "Every sentence is a fact that is always true, so both parts use the present simple." },
      { k: "mistakes", h: "Be careful with these", items: [["If you heats ice, it melts.", "If you **heat** ice, it melts.", "You + base verb, no s."], ["If water reach 100°C, it boils.", "If water **reaches** 100°C, it boils.", "Water = it, so add s (reaches)."], ["If it will rain, the ground gets wet.", "If it **rains**, the ground gets wet.", "Do not use will in the if part."], ["If you mix red and yellow you get orange.", "If you mix red and yellow**,** you get orange.", "If part first: put a comma."], ["If plants doesn't get water, they die.", "If plants **don't** get water, they die.", "Plants = they, so use don't."]] },
      { k: "tip", h: "Quick tips", items: ["Is it **always true**? Use the zero conditional: present simple + present simple.", "Check the **s**: he, she, it needs -s in the present simple.", "If part first? Add a **comma**.", "You can often change **if** to **when** without changing the meaning."] },
      { k: "practice", h: "Short practice", p: "Choose or type the answer.", qs: [m("If you heat ice, it ___.", ["melts", "melt", "melted"], "Ice = it, so add s: melts."), f("If you ___ (mix) blue and yellow, you get green.", "mix", "You + base verb."), c("If it rain, the grass gets wet.", "If it rains, the grass gets wet.", "It + rains."), tf("In the zero conditional, both parts use the present simple.", true, "Present simple + present simple.")] }
    ],
    tests: [
      T("Facts that are always true", "Choose the correct present simple form.", [
        m("If you heat water, it ___.", ["boils", "boil", "boiled"], "Water = it, so add s: boils."),
        m("If you ___ water, it becomes ice.", ["freeze", "freezes", "froze"], "You + base verb: freeze."),
        m("If it rains, the streets ___ wet.", ["get", "gets", "got"], "The streets = they: get."),
        m("If plants ___ sun, they grow.", ["get", "gets", "getting"], "Plants = they: get."),
        m("If you mix red and white, you ___ pink.", ["get", "gets", "got"], "You + get."),
        m("If my cat is hungry, it ___ loudly.", ["meows", "meow", "meowed"], "It + meows."),
        m("Which sentence is a zero conditional?", ["If you drop a glass, it breaks.", "I dropped a glass yesterday.", "I am dropping a glass."], "If + present simple, present simple."),
        tf("We use the zero conditional for facts that are always true.", true, "Facts, science and things that happen every time."),
        tf("'If you heat ice, it melted.' is a zero conditional.", false, "Both parts need the present simple: it melts."),
        tf("In the zero conditional, the result uses the present simple.", true, "Example: If you heat ice, it melts.")
      ]),
      T("Making zero conditional sentences", "Type or build the sentence.", [
        f("If you ___ (touch) fire, it burns you.", "touch", "You + base verb."),
        f("If water ___ (get) very cold, it freezes.", "gets", "Water = it: gets."),
        f("If I eat too much, I ___ (feel) sick.", "feel", "I + base verb: feel."),
        f("If my father ___ (be) tired, he sleeps early.", "is", "He + is."),
        f("If the sun ___ (shine), the snow melts.", "shines", "The sun = it: shines."),
        b("Put the words in order.", "If you heat ice, it melts.", "If part + comma + result."),
        b("Put the words in order.", "Plants die if they don't get water.", "Result first, no comma."),
        m("Choose the correct sentence.", ["If you press this button, the door opens.", "If you press this button, the door open.", "If you presses this button, the door opens."], "You press, the door opens."),
        m("Choose the correct sentence.", ["Ice melts if you heat it.", "Ice melt if you heat it.", "Ice melts if you heats it."], "Ice melts, you heat."),
        tf("'If my sister is sad, she cry.' is correct.", false, "She + cries: If my sister is sad, she cries.")
      ]),
      T("Commas, when, negatives and questions", "Choose or type the correct answer.", [
        m("Which sentence has the correct comma?", ["If you mix oil and water, the oil floats.", "If you mix oil, and water the oil floats.", "If you mix oil and water the oil, floats."], "If part first, then a comma."),
        m("Which sentence is correct?", ["Metal gets hot if you leave it in the sun.", "Metal gets hot, if you leave it in the sun.", "Metal gets hot if, you leave it in the sun."], "Result first: no comma."),
        m("'If I'm late, my teacher gets angry.' Which word can replace 'If'?", ["When", "But", "Because of"], "In the zero conditional, if is like when."),
        m("If you ___ eat breakfast, you get hungry in class.", ["don't", "doesn't", "not"], "You + don't."),
        m("If it's cold, my grandmother ___ go out.", ["doesn't", "don't", "isn't"], "She + doesn't."),
        m("What ___ if you mix red and yellow?", ["happens", "happen", "is happen"], "What happens...? (it)"),
        f("If you ___ (not / sleep) enough, you feel tired. Type the short form.", "don't sleep|do not sleep", "You + don't + base verb."),
        f("My phone ___ (not / work) if the battery is empty. Type the short form.", "doesn't work|does not work", "It + doesn't + base verb."),
        tf("When the if part comes first, we put a comma after it.", true, "If you heat ice, it melts."),
        mt("Match each condition with its result.", [["If you freeze water,", "it becomes ice."], ["If you don't water plants,", "they die."], ["If you press the switch,", "the light comes on."], ["If babies are hungry,", "they cry."]], "Each sentence is always true.")
      ]),
      T("Find and fix the mistakes", "Correct the mistakes in the zero conditional.", [
        c("If you heats butter, it melts.", "If you heat butter, it melts.", "You + base verb."),
        c("If water reach 0°C, it freezes.", "If water reaches 0°C, it freezes.", "Water = it: reaches."),
        c("If it will rain, the ground gets wet.", "If it rains, the ground gets wet.", "No will in the if part."),
        c("If you mix blue and red you get purple.", "If you mix blue and red, you get purple.", "If part first: add a comma."),
        c("If plants doesn't get light, they die.", "If plants don't get light, they die.", "Plants = they: don't."),
        c("If my brother is hungry, he get angry.", "If my brother is hungry, he gets angry.", "He + gets."),
        m("Which sentence is wrong?", ["If you drops an egg, it breaks.", "If you drop an egg, it breaks.", "An egg breaks if you drop it."], "You + drop, not drops."),
        m("Which sentence is correct?", ["If I drink coffee at night, I don't sleep well.", "If I drink coffee at night, I doesn't sleep well.", "If I drinks coffee at night, I don't sleep well."], "I + drink, I + don't."),
        tf("'Water boils if you heat it to 100°C.' is correct.", true, "Result first, present simple in both parts, no comma."),
        tf("'If you will press here, the door opens.' is correct.", false, "No will in the if part: If you press here.")
      ]),
      T("Zero conditional in context", "Read, then complete or fix the sentences.", [
        f("Science fact: If you ___ (put) salt in water, it disappears.", "put", "You + base verb."),
        f("If a plant ___ (not / get) water, it dies. Type the short form.", "doesn't get|does not get", "A plant = it: doesn't get."),
        f("My dog ___ (bark) if somebody knocks on the door.", "barks", "It + barks."),
        f("If you ___ (mix) yellow and blue, you get green.", "mix", "You + base verb."),
        c("If my mum cook rice, she adds salt.", "If my mum cooks rice, she adds salt.", "She + cooks."),
        c("If you don't brush your teeth you get holes in them.", "If you don't brush your teeth, you get holes in them.", "If part first: add a comma."),
        b("Put the words in order.", "If it is hot, we stay inside.", "If part + comma + result."),
        b("Put the words in order.", "What happens if you heat ice?", "What happens + if part?"),
        m("Read: 'If my grandfather walks a lot, his legs hurt. When he is tired, he sits in the garden.' What happens when he walks a lot?", ["His legs hurt.", "He goes to the garden.", "He walks more."], "If he walks a lot, his legs hurt."),
        mt("Match each sentence with the same meaning.", [["If I'm late, I take a taxi.", "When I'm late, I take a taxi."], ["Ice melts if you heat it.", "If you heat ice, it melts."], ["If it rains, we play inside.", "When it rains, we play inside."]], "If = when; the order of the parts can change.")
      ])
    ]
  };
})(window.EPZ_EASY);
