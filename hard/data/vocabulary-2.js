/* Hard Level / Vocabulary / Part 2: Word Formation */
(function (E) {
  var h = E.h, m = h.m, tf = h.tf, f = h.f, c = h.c, cs = h.cs, b = h.b, mt = h.mt, T = h.T;
  E.parts["vocabulary-2"] = {
    learn: [
      { k: "intro", kick: "Topic", e: "🧱", h: "Word formation", p: ["Many English words belong to a **word family**: the same root appears as a **noun**, a **verb**, an **adjective** and an **adverb**.", "In tests and in writing, you often know the root word but need a **different form** to fit the sentence. The words around the gap tell you which form you need."], ex: [["**decide** (verb) → **decision** (noun) → **decisive** (adjective) → **decisively** (adverb)", "one root, four word classes"], ["She made an important **decision**.", "after 'an important' we need a noun"]] },
      { k: "table", kick: "Word classes", h: "What does each word class do?", head: ["Word class", "Job in the sentence", "Example"], rows: [["**noun**", "a person, thing or idea", "Her **success** surprised everyone."], ["**verb**", "an action or state", "She **succeeded** in her exams."], ["**adjective**", "describes a noun", "She is a **successful** student."], ["**adverb**", "describes a verb or adjective", "She completed the course **successfully**."]], note: "Look **before and after** the gap: a/an/the + ___ → noun; is/seems + ___ → adjective; verb + ___ → adverb." },
      { k: "words", kick: "Word family 1", h: "Families with common patterns", items: [["⚖️", "decide → decision → decisive", "make a choice / a choice / able to decide quickly", "dih-SIZH-un / dih-SY-siv", "A good captain is calm and **decisive**."], ["🏆", "succeed → success → successful", "achieve / achievement / achieving a lot", "suk-SEED / suk-SES / suk-SES-ful", "The festival was a great **success**."], ["🎨", "create → creation → creative", "make / something made / good at new ideas", "kree-AY-shun / kree-AY-tiv", "Children are naturally **creative**."], ["🌍", "pollute → pollution → polluted", "make dirty / dirt in the environment / made dirty", "puh-LOO-shun", "Air **pollution** is a problem in big cities."], ["📏", "wide → width → widen", "broad / how wide / make wider", "WIDTH / WY-dun", "They plan to **widen** the main road."], ["💡", "explain → explanation → explanatory", "make clear / reasons / that explains", "ek-spluh-NAY-shun", "The teacher's **explanation** was very clear."]] },
      { k: "words", kick: "Word family 2", h: "Families with spelling changes", items: [["🔁", "repeat → repetition → repetitive", "do again / doing again / boring because it repeats", "rep-uh-TISH-un / rih-PET-ih-tiv", "The job is very **repetitive**."], ["📢", "pronounce → pronunciation", "say a word / the way it is said", "pruh-nun-see-AY-shun", "Your **pronunciation** has improved a lot."], ["🔬", "science → scientist → scientific", "study of nature / person / related to science", "sy-un-TIF-ik", "The results were checked by a **scientific** method."], ["⚡", "strong → strength → strengthen", "powerful / power / make stronger", "STRENGTH / STRENG-thun", "Exercise **strengthens** your muscles."], ["🧾", "describe → description → descriptive", "say what something is like / words that describe", "dih-SKRIP-shun", "Write a short **description** of your town."], ["🤝", "maintain → maintenance", "keep in good condition / the work of doing that", "MAYN-tuh-nuns", "The lift is closed for **maintenance**."]] },
      { k: "table", kick: "Common patterns", h: "Endings that show the word class", head: ["Word class", "Common endings", "Examples"], rows: [["noun", "**-tion / -sion, -ment, -ness, -ity, -ance / -ence**", "information, development, kindness, ability, importance"], ["verb", "**-ise / -ize, -en, -ify, -ate**", "realise, widen, simplify, activate"], ["adjective", "**-ful, -less, -ive, -ous, -al, -able / -ible**", "useful, careless, active, dangerous, national, comfortable"], ["adverb", "**-ly**", "quickly, carefully, dangerously"]] },
      { k: "table", kick: "Spelling changes", h: "Watch the spelling", head: ["Rule", "Examples"], rows: [["drop final **-e** before a vowel ending", "create → **creative**, use → **usable**"], ["**y → i** before an ending", "happy → **happiness**, easy → **easily**, beauty → **beautiful**"], ["**-le** adjective → **-ly**", "possible → **possibly**, comfortable → **comfortably**"], ["**-ic** adjective → **-ically**", "basic → **basically**, scientific → **scientifically**"], ["vowel or letter changes", "pronounce → **pronunciation**, maintain → **maintenance**, long → **length**"]] },
      { k: "steps", kick: "Guided example", h: "Finding the right form", q: "The ___ of the river is 200 metres. (WIDE)", items: [["Look at the words around the gap.", "**The** ___ **of** the river"], ["Decide the word class.", "after 'the' and before 'of' → a **noun**"], ["Find the noun in the word family.", "wide → **width**"], ["Check the spelling.", "w-i-d-t-h (the e disappears)"]], p: "Answer: The **width** of the river is 200 metres." },
      { k: "examples", kick: "Words in context", h: "One family, four sentences", items: [["We need to **strengthen** the bridge.", "verb (to + ___)"], ["Her greatest **strength** is her patience.", "noun (her greatest + ___)"], ["He is **strong** enough to lift it.", "adjective (is + ___)"], ["The plan was **strongly** supported.", "adverb (was + ___ + past participle)"], ["She spoke **confidently**; her **confidence** inspired us.", "adverb, then noun"]] },
      { k: "mistakes", h: "Common mistakes", items: [["She made a good decide.", "She made a good **decision**.", "After 'a good' we need a noun."], ["He drives very careful.", "He drives very **carefully**.", "An adverb describes the verb drives."], ["Your pronounciation is good.", "Your **pronunciation** is good.", "The noun drops the o: pro-NUN-ciation."], ["The exam was succesful.", "The exam was **successful**.", "Double c and double s."], ["Smoking is danger for your health.", "Smoking is **dangerous** for your health.", "After 'is' we need an adjective."]] },
      { k: "tip", h: "Memory tips", items: ["Learn new words as **families**: write the noun, verb, adjective and adverb together.", "Look at the **word before the gap**: a / the / his → noun; very / so / is → adjective; verb → adverb.", "Check whether the gap needs a **plural** (-s) or a **negative** (un-, -less).", "Make a list of **spelling traps**: pronunciation, maintenance, length, width."] },
      { k: "practice", h: "Short practice", p: "Choose or type the answer, then check.", qs: [m("She made a quick ___. (DECIDE)", ["decision", "decisive", "decide"], "After 'a quick' we need a noun."), f("He finished the race ___. (SUCCESS) Type the adverb.", "successfully", "Success → successful → successfully."), m("Exercise ___ your heart. (STRONG)", ["strengthens", "strength", "strongly"], "A verb is needed after the subject."), tf("'Pronounciation' is the correct spelling.", false, "Pronunciation (no o after n)."), c("Air pollute is a big problem.", "Air pollution is a big problem.", "A noun is needed: pollution.")] }
    ],
    tests: [
      T("Nouns from Verbs and Adjectives", "Type or choose the correct noun.", [
        m("We need to make a ___ before Friday. (DECIDE)", ["decision", "decisive", "decided", "decisively"], "After 'a' → noun."),
        m("Her ___ in the exam made her parents proud. (SUCCEED)", ["success", "successful", "succeed", "successfully"], "After 'her' → noun."),
        m("The ___ of the road is ten metres. (WIDE)", ["width", "wideness", "widen", "widely"], "Wide → width."),
        m("There is too much ___ in the river. (POLLUTE)", ["pollution", "polluted", "polluting", "pollute"], "After 'too much' → noun."),
        m("The teacher gave a clear ___. (EXPLAIN)", ["explanation", "explaining", "explainable", "explain"], "After 'a clear' → noun."),
        f("Patience is his greatest ___. (STRONG) Type the noun.", "strength", "Strong → strength."),
        f("Write a short ___ of your bedroom. (DESCRIBE) Type the noun.", "description", "Describe → description."),
        tf("The noun of 'pronounce' is 'pronounciation'.", false, "The noun is pronunciation."),
        m("The lift is closed for ___. (MAINTAIN)", ["maintenance", "maintainance", "maintaining", "maintained"], "Maintain → maintenance."),
        m("I was impressed by her ___. (KIND)", ["kindness", "kindly", "kind", "kindful"], "After 'her' → noun.")
      ]),
      T("Verbs from Nouns and Adjectives", "Type or choose the correct verb.", [
        m("The city plans to ___ the bridge. (WIDE)", ["widen", "width", "widely", "wideness"], "After 'to' → verb."),
        m("Daily exercise ___ your bones. (STRONG)", ["strengthens", "strength", "strongly", "strongs"], "A verb after the subject; add -s for 'exercise'."),
        m("Can you ___ this long text? (SIMPLE)", ["simplify", "simple", "simply", "simplicity"], "Simple → simplify."),
        m("I didn't ___ how late it was. (REAL)", ["realise", "real", "reality", "really"], "Real → realise (or realize)."),
        m("They want to ___ their business to other countries. (EXPANSION)", ["expand", "expansive", "expanded", "expansion"], "After 'to' → base verb."),
        f("Please ___ the meaning of this word. (EXPLANATION) Type the verb.", "explain", "Explanation → explain."),
        f("Dark colours ___ the room. They make it darker. (DARK) Type the verb.", "darken", "Dark → darken."),
        tf("'-en' can make verbs from adjectives, as in 'short → shorten'.", true, "Widen, shorten, darken."),
        mt("Match each word with its verb.", [["strong", "strengthen"], ["simple", "simplify"], ["wide", "widen"], ["real", "realise"]], "Endings -en, -ify, -ise make verbs."),
        c("We need to wide the entrance for wheelchairs.", "We need to widen the entrance for wheelchairs.", "A verb is needed: widen.")
      ]),
      T("Adjectives and Adverbs", "Type or choose the correct adjective or adverb.", [
        m("She is a very ___ artist. (CREATE)", ["creative", "creation", "creatively", "create"], "After 'very' and before a noun → adjective."),
        m("He solved the problem ___. (QUICK)", ["quickly", "quick", "quickness", "quicken"], "Describes the verb → adverb."),
        m("The experiment was done in a ___ way. (SCIENCE)", ["scientific", "scientist", "science", "scientifically"], "Before a noun → adjective."),
        m("Driving fast in the rain is ___. (DANGER)", ["dangerous", "danger", "dangerously", "endanger"], "After 'is' → adjective."),
        m("He passed the test ___. (EASY)", ["easily", "easy", "easyly", "ease"], "Y → i + ly."),
        f("Please drive ___. (CARE) Type the adverb.", "carefully", "Care → careful → carefully."),
        f("The work is boring and ___. (REPEAT) Type the adjective.", "repetitive", "Repeat → repetitive."),
        tf("The adverb of 'possible' is 'possibly'.", true, "-le → -ly."),
        c("The children played happyly in the park.", "The children played happily in the park.", "Y → i before -ly."),
        b("Put the words in order.", "She completed the project successfully on time.", "Subject + verb + object + adverb + time.")
      ]),
      T("Spelling and Word Families", "Choose the correct spelling and form.", [
        m("Which spelling is correct?", ["pronunciation", "pronounciation", "pronunsiation", "prononciation"], "The o disappears in the noun."),
        m("Which spelling is correct?", ["successful", "succesful", "sucessful", "successfull"], "Double c, double s, one l."),
        m("Which is the adverb of 'basic'?", ["basically", "basicly", "basicaly", "basicily"], "-ic → -ically."),
        m("Which is the noun of 'long'?", ["length", "longness", "longth", "lengthy"], "Long → length."),
        m("Which word is an adjective?", ["comfortable", "comfort", "comfortably", "comforting them"], "-able is an adjective ending."),
        f("Smoking is not good for your health. It's ___. (HARM) Type the adjective that ends in -ful.", "harmful", "Harm → harmful."),
        f("This sofa is very ___. (COMFORT) Type the adjective.", "comfortable", "Comfort → comfortable."),
        tf("'Happiness' is formed by changing y to i and adding -ness.", true, "Happy → happiness."),
        mt("Match each root with its noun.", [["able", "ability"], ["important", "importance"], ["develop", "development"], ["kind", "kindness"]], "-ity, -ance, -ment, -ness."),
        c("His pronounciation is excellent.", "His pronunciation is excellent.", "Pronunciation is the correct spelling.")
      ]),
      T("Word Formation in Context: Mixed Challenge", "Read each sentence and form the correct word from the word in brackets.", [
        f("The ___ of the new hospital took three years. (CONSTRUCT) Type the noun.", "construction", "After 'the' → noun."),
        f("Thank you for your quick and ___ answer. (HELP) Type the adjective.", "helpful", "Before a noun → adjective."),
        f("The museum was ___ designed. (BEAUTY) Type the adverb.", "beautifully", "Beauty → beautiful → beautifully."),
        f("Many young people have ___ about the future. (WORRY) Type the plural noun.", "worries", "Y → ies in the plural."),
        c("The team played very good and won the cup.", "The team played very well and won the cup.", "The adverb of good is well."),
        c("She is a decisive leader who makes decisions quick.", "She is a decisive leader who makes decisions quickly.", "An adverb describes 'makes'."),
        c("Their develop of the new app took a year.", "Their development of the new app took a year.", "After 'their' → noun."),
        b("Put the words in order.", "The government wants to strengthen the economy.", "To + verb (strengthen)."),
        cs("Correct the capital letter and punctuation: her creativity and confidence impressed the judges", "Her creativity and confidence impressed the judges.", "Capital H and a full stop."),
        m("Choose the correct set: 'His ___ answer showed his ___.' (CONFIDE)", ["confident / confidence", "confidence / confident", "confidently / confidence", "confident / confidently"], "Adjective before the noun answer; noun after his.")
      ])
    ]
  };
})(window.EPZ_HARD);
