const isLoggedIn =
    localStorage.getItem("gajaLoggedIn");


if (isLoggedIn !== "true") {

    window.location.href =
        "login.html";

}
/* =========================================================
   GAJA #03 OF 26
   CLASSICAL AI COMPANION

   LEVEL 6
   FUZZY LOGIC + MULTI-SIGNAL REASONING

   Concepts:
   - Rule-Based AI
   - Pattern Matching
   - Intent Detection
   - AND / OR / NOT
   - Knowledge Representation
   - Inference
   - Fuzzy Logic
   - Membership Values
   - Multi-Signal Reasoning

   No API
   No Flask
   No external libraries
========================================================= */
/* =========================================================
/* =========================================================
   GAJA #03 OF 26
   CLASSICAL AI COMPANION

   LEVEL 8
   FUZZY LOGIC
   MULTI-SIGNAL REASONING
   FORWARD CHAINING
   BACKWARD CHAINING

   Concepts:
   - Rule-Based AI
   - Pattern Matching
   - Intent Detection
   - AND / OR / NOT
   - Knowledge Representation
   - Inference
   - Fuzzy Logic
   - Membership Values
   - Multi-Signal Reasoning
   - Forward Chaining
   - Variable Binding
   - Derived Facts
   - Inference Rules
   - Multi-Step Reasoning
   - Inference Trace
   - Backward Chaining
   - Goal-Driven Reasoning
   - Unification
   - Recursive Proof Search
   - Hypothesis Testing
   - Proof Trace

   No API
   No Flask
   No External Libraries
========================================================= */


/* =========================================================
   1. KNOWLEDGE BASE
========================================================= */
 

const knowledgeBase = [

    {
        subject: "artificial intelligence",
        relation: "has_branch",
        object: "machine learning"
    },

    {
        subject: "artificial intelligence",
        relation: "has_branch",
        object: "deep learning"
    },

    {
        subject: "artificial intelligence",
        relation: "has_type",
        object: "rule-based ai"
    },

    {
        subject: "machine learning",
        relation: "learns_from",
        object: "data"
    },

    {
        subject: "machine learning",
        relation: "is_branch_of",
        object: "artificial intelligence"
    },

    {
        subject: "deep learning",
        relation: "is_subfield_of",
        object: "machine learning"
    },

    {
        subject: "deep learning",
        relation: "is_branch_of",
        object: "artificial intelligence"
    },

    {
        subject: "rule-based ai",
        relation: "uses",
        object: "explicit rules"
    },

    {
        subject: "rule-based ai",
        relation: "is_type_of",
        object: "artificial intelligence"
    },

    {
        subject: "artificial intelligence",
        relation: "performs",
        object: "reasoning"
    },

    {
        subject: "artificial intelligence",
        relation: "performs",
        object: "decision making"
    }
];


/* =========================================================
   2. CLASSICAL RULES
========================================================= */

const rules = [

    {
        id: "R01",
        intent: "greeting",
        priority: 10,

        condition: {
            OR: [
                ["hello"],
                ["hi"],
                ["hey"],
                ["namaste"],
                ["good", "morning"],
                ["good", "afternoon"],
                ["good", "evening"]
            ]
        },

        response:
            "Namaste! 🌿 It is wonderful to meet you. How can I help you today?"
    },


    {
        id: "R02",
        intent: "identity",
        priority: 20,

        condition: {
            OR: [
                ["who", "are", "you"],
                ["who", "you"],
                ["your", "name"],
                ["what", "are", "you"],
                ["tell", "me", "about", "yourself"]
            ]
        },

        response:
            "I am Gaja, a classical AI companion. I use rules, knowledge representation, inference, fuzzy reasoning, forward chaining, and backward chaining."
    },


    {
        id: "R03",
        intent: "working",
        priority: 30,

        condition: {
            OR: [
                ["how", "do", "you", "work"],
                ["how", "you", "work"],
                ["how", "does", "gaja", "work"],
                ["explain", "how", "you", "work"]
            ]
        },

        response:
            "I analyze your message, detect its topic and intent, search my knowledge base, perform inference, evaluate fuzzy signals, and use forward or backward reasoning when appropriate."
    },


    {
        id: "R04",
        intent: "artificial_intelligence",
        priority: 40,

        condition: {

            AND: [

                {
                    OR: [
                        ["ai"],
                        ["artificial", "intelligence"]
                    ]
                },

                {
                    OR: [
                        ["what"],
                        ["define"],
                        ["explain"],
                        ["meaning"]
                    ]
                }
            ],

            NOT: [
                ["machine", "learning"],
                ["rule", "based"],
                ["deep", "learning"]
            ]
        },

        response:
            "Artificial Intelligence is a field of computer science concerned with building systems that can perform tasks involving reasoning, perception, learning, and decision-making."
    },


    {
        id: "R05",
        intent: "machine_learning",
        priority: 50,

        condition: {

            AND: [

                ["machine", "learning"],

                {
                    OR: [
                        ["what"],
                        ["define"],
                        ["explain"],
                        ["meaning"]
                    ]
                }
            ]
        },

        response:
            "Machine Learning is a branch of Artificial Intelligence where systems learn patterns from data instead of relying entirely on manually written rules."
    },


    {
        id: "R06",
        intent: "rule_based_ai",
        priority: 60,

        condition: {

            AND: [

                {
                    OR: [
                        ["rule", "based"],
                        ["rule-based"]
                    ]
                },

                {
                    OR: [
                        ["ai"],
                        ["artificial", "intelligence"]
                    ]
                }
            ]
        },

        response:
            "Rule-Based AI makes decisions using explicitly defined IF-THEN rules."
    },


    {
        id: "R07",
        intent: "goodbye",
        priority: 10,

        condition: {
            OR: [
                ["bye"],
                ["goodbye"],
                ["see", "you"],
                ["exit"]
            ]
        },

        response:
            "Namaste! 👋 It was lovely talking with you."
    }
];


/* =========================================================
   3. FORWARD-CHAINING RULES
========================================================= */

const inferenceRules = [

    {
        id: "FC-R01",

        name:
            "Subfield → Branch → Related",

        conditions: [

            {
                subject: "X",
                relation: "is_subfield_of",
                object: "Y"
            },

            {
                subject: "Y",
                relation: "is_branch_of",
                object: "Z"
            }
        ],

        conclusion: {

            subject: "X",
            relation: "is_related_to",
            object: "Z"
        }
    },


    {
        id: "FC-R02",

        name:
            "Branch → Artificial Intelligence",

        conditions: [

            {
                subject: "X",
                relation: "is_branch_of",
                object: "artificial intelligence"
            }
        ],

        conclusion: {

            subject: "X",
            relation: "is_related_to",
            object: "artificial intelligence"
        }
    },


    {
        id: "FC-R03",

        name:
            "Type → Artificial Intelligence",

        conditions: [

            {
                subject: "X",
                relation: "is_type_of",
                object: "artificial intelligence"
            }
        ],

        conclusion: {

            subject: "X",
            relation: "is_related_to",
            object: "artificial intelligence"
        }
    }
];


/* =========================================================
   4. BACKWARD-CHAINING RULES
========================================================= */

const backwardRules = [

    {
        id: "BC-R01",

        name:
            "Subfield + Branch → Related",

        conditions: [

            {
                subject: "X",
                relation: "is_subfield_of",
                object: "Y"
            },

            {
                subject: "Y",
                relation: "is_branch_of",
                object: "Z"
            }
        ],

        conclusion: {

            subject: "X",
            relation: "is_related_to",
            object: "Z"
        }
    },


    {
        id: "BC-R02",

        name:
            "Branch → Related to AI",

        conditions: [

            {
                subject: "X",
                relation: "is_branch_of",
                object: "artificial intelligence"
            }
        ],

        conclusion: {

            subject: "X",
            relation: "is_related_to",
            object: "artificial intelligence"
        }
    },


    {
        id: "BC-R03",

        name:
            "Type → Related to AI",

        conditions: [

            {
                subject: "X",
                relation: "is_type_of",
                object: "artificial intelligence"
            }
        ],

        conclusion: {

            subject: "X",
            relation: "is_related_to",
            object: "artificial intelligence"
        }
    }
];


/* =========================================================
   5. TEXT PREPROCESSING
========================================================= */

function preprocess(text) {

    return text
        .toLowerCase()
        .replace(/[?!.,;:'"]/g, " ")
        .replace(/-/g, " ")
        .replace(/\s+/g, " ")
        .trim();
}


/* =========================================================
   6. TOKENIZATION
========================================================= */

function tokenize(text) {

    const cleaned = preprocess(text);

    if (!cleaned) {
        return [];
    }

    return cleaned.split(" ");
}


/* =========================================================
   7. PHRASE MATCHING
========================================================= */

function containsPhrase(words, phrase) {

    if (!phrase || phrase.length === 0) {
        return false;
    }

    if (phrase.length === 1) {
        return words.includes(phrase[0]);
    }

    for (
        let i = 0;
        i <= words.length - phrase.length;
        i++
    ) {

        let matched = true;

        for (
            let j = 0;
            j < phrase.length;
            j++
        ) {

            if (
                words[i + j] !== phrase[j]
            ) {

                matched = false;
                break;
            }
        }

        if (matched) {
            return true;
        }
    }

    return false;
}


/* =========================================================
   8. OR LOGIC
========================================================= */

function evaluateOR(words, conditions) {

    for (const condition of conditions) {

        if (
            containsPhrase(
                words,
                condition
            )
        ) {

            return {

                matched: true,

                explanation:
                    condition.join(" + ")
            };
        }
    }

    return {

        matched: false,

        explanation: null
    };
}


/* =========================================================
   9. AND LOGIC
========================================================= */

function evaluateAND(words, conditions) {

    const explanations = [];

    for (const condition of conditions) {

        if (Array.isArray(condition)) {

            if (
                !containsPhrase(
                    words,
                    condition
                )
            ) {

                return {

                    matched: false,

                    explanations: []
                };
            }

            explanations.push(
                condition.join(" + ")
            );
        }

        else if (condition.OR) {

            const result =
                evaluateOR(
                    words,
                    condition.OR
                );

            if (!result.matched) {

                return {

                    matched: false,

                    explanations: []
                };
            }

            explanations.push(
                result.explanation
            );
        }
    }

    return {

        matched: true,

        explanations
    };
}


/* =========================================================
   10. NOT LOGIC
========================================================= */

function evaluateNOT(words, conditions) {

    for (const condition of conditions) {

        if (
            containsPhrase(
                words,
                condition
            )
        ) {

            return false;
        }
    }

    return true;
}


/* =========================================================
   11. CLASSICAL RULE EVALUATION
========================================================= */

function evaluateRule(rule, words) {

    const condition =
        rule.condition;

    const explanation = [];


    if (condition.AND) {

        const result =
            evaluateAND(
                words,
                condition.AND
            );

        if (!result.matched) {

            return {

                matched: false,

                explanation: []
            };
        }

        explanation.push(
            ...result.explanations
        );
    }


    if (condition.OR) {

        const result =
            evaluateOR(
                words,
                condition.OR
            );

        if (!result.matched) {

            return {

                matched: false,

                explanation: []
            };
        }

        explanation.push(
            result.explanation
        );
    }


    if (condition.NOT) {

        const allowed =
            evaluateNOT(
                words,
                condition.NOT
            );

        if (!allowed) {

            return {

                matched: false,

                explanation: []
            };
        }

        explanation.push(
            "NOT conditions satisfied"
        );
    }


    return {

        matched: true,

        explanation
    };
}


/* =========================================================
   12. KNOWLEDGE SEARCH
========================================================= */

function findFacts(subject, relation) {

    return knowledgeBase.filter(
        function (fact) {

            return (
                fact.subject === subject &&
                fact.relation === relation
            );
        }
    );
}


/* =========================================================
   13. KNOWLEDGE ENGINE
========================================================= */

function runKnowledgeEngine(input) {

    /* AI BRANCHES */

    if (
        input.includes("branch") &&
        (
            input.includes("ai") ||
            input.includes(
                "artificial intelligence"
            )
        )
    ) {

        const facts =
            findFacts(
                "artificial intelligence",
                "has_branch"
            );

        const branches =
            facts.map(
                function (fact) {
                    return fact.object;
                }
            );

        return {

            matched: true,

            intent:
                "knowledge_query",

            ruleId:
                "K01",

            priority:
                90,

            explanation:
                "Knowledge Base → AI → has_branch",

            response:
                "According to my knowledge base, the AI branches I currently know are " +
                branches.join(", ") +
                "."
        };
    }


    /* MACHINE LEARNING → DATA */

    if (
        (
            input.includes(
                "machine learning"
            ) ||
            input.includes("ml")
        ) &&
        (
            input.includes("learn from") ||
            input.includes("learns from")
        )
    ) {

        const facts =
            findFacts(
                "machine learning",
                "learns_from"
            );

        if (facts.length > 0) {

            return {

                matched: true,

                intent:
                    "knowledge_query",

                ruleId:
                    "K02",

                priority:
                    90,

                explanation:
                    "Machine Learning → learns_from → data",

                response:
                    "According to my knowledge base, Machine Learning learns from " +
                    facts[0].object +
                    "."
            };
        }
    }


    /* DEEP LEARNING RELATION */

    if (
        input.includes(
            "deep learning"
        ) &&
        (
            input.includes("branch of") ||
            input.includes("subfield") ||
            input.includes("part of")
        )
    ) {

        const facts =
            findFacts(
                "deep learning",
                "is_subfield_of"
            );

        if (facts.length > 0) {

            return {

                matched: true,

                intent:
                    "knowledge_query",

                ruleId:
                    "K03",

                priority:
                    95,

                explanation:
                    "Deep Learning → is_subfield_of → Machine Learning",

                response:
                    "According to my knowledge base, Deep Learning is a subfield of " +
                    facts[0].object +
                    "."
            };
        }
    }


    /* RULE-BASED AI */

    if (
        input.includes(
            "rule based ai"
        ) &&
        (
            input.includes("use") ||
            input.includes("uses") ||
            input.includes("how does")
        )
    ) {

        const facts =
            findFacts(
                "rule-based ai",
                "uses"
            );

        if (facts.length > 0) {

            return {

                matched: true,

                intent:
                    "knowledge_query",

                ruleId:
                    "K04",

                priority:
                    95,

                explanation:
                    "Rule-Based AI → uses → explicit rules",

                response:
                    "According to my knowledge base, Rule-Based AI uses " +
                    facts[0].object +
                    "."
            };
        }
    }


    return {

        matched: false
    };
}


/* =========================================================
   14. FUZZY CONFUSION MEMBERSHIP
========================================================= */

function calculateConfusionMembership(input) {

    let value = 0;

    const confusionWords = [

        "confused",
        "confusion",
        "uncertain",
        "unsure",
        "lost",
        "don't understand",
        "do not understand"

    ];


    const hasConfusion =
        confusionWords.some(
            function (word) {

                return input.includes(word);
            }
        );


    if (!hasConfusion) {
        return 0;
    }


    if (
        input.includes("extremely") ||
        input.includes("completely") ||
        input.includes("totally") ||
        input.includes("deeply")
    ) {

        value = 1.00;
    }

    else if (
        input.includes("very") ||
        input.includes("really") ||
        input.includes("quite") ||
        input.includes("highly")
    ) {

        value = 0.75;
    }

    else if (
        input.includes("slightly") ||
        input.includes("little") ||
        input.includes("somewhat") ||
        input.includes("bit")
    ) {

        value = 0.25;
    }

    else {

        value = 0.50;
    }


    return value;
}


/* =========================================================
   15. FUZZY CATEGORY
========================================================= */

function getFuzzyCategory(value) {

    if (value === 0) {
        return "none";
    }

    if (value <= 0.25) {
        return "low";
    }

    if (value <= 0.50) {
        return "medium";
    }

    if (value <= 0.75) {
        return "high";
    }

    return "extreme";
}


/* =========================================================
   16. BASIC FUZZY ENGINE
========================================================= */

function runFuzzyEngine(input) {

    const confusion =
        calculateConfusionMembership(
            input
        );


    if (confusion === 0) {

        return {

            matched: false
        };
    }


    const category =
        getFuzzyCategory(
            confusion
        );


    let response;


    if (category === "low") {

        response =
            "It sounds like you are slightly confused. 🌿 Let's take it step by step.";
    }

    else if (category === "medium") {

        response =
            "You seem moderately confused. 🧠 Let me simplify the concept.";
    }

    else if (category === "high") {

        response =
            "Your confusion level appears high. 🌱 Let's break the problem into smaller parts.";
    }

    else {

        response =
            "You seem extremely confused. 🐘 Let's start from the very basics and build the idea slowly.";
    }


    return {

        matched: true,

        intent:
            "fuzzy_state",

        ruleId:
            "F-" +
            category.toUpperCase(),

        priority:
            110,

        explanation:
            "Fuzzification → confusion = " +
            confusion.toFixed(2) +
            " → " +
            category,

        response:
            response
    };
}


/* =========================================================
   17. QUESTION DETECTION
========================================================= */

function detectQuestionIntent(input) {

    return (

        input.includes("what") ||
        input.includes("why") ||
        input.includes("how") ||
        input.includes("define") ||
        input.includes("explain") ||
        input.includes("meaning") ||
        input.includes("is")
    );
}


/* =========================================================
   18. TOPIC DETECTION
========================================================= */

function detectTopic(input) {

    if (
        input.includes(
            "machine learning"
        ) ||
        input === "ml" ||
        input.includes(" ml ")
    ) {

        return "machine_learning";
    }


    if (
        input.includes(
            "artificial intelligence"
        ) ||
        input === "ai" ||
        input.startsWith("ai ")
    ) {

        return "artificial_intelligence";
    }


    if (
        input.includes(
            "rule based ai"
        )
    ) {

        return "rule_based_ai";
    }


    if (
        input.includes(
            "deep learning"
        )
    ) {

        return "deep_learning";
    }


    return "unknown";
}


/* =========================================================
   19. SIMPLE MACHINE LEARNING EXPLANATION
========================================================= */

function getSimpleMachineLearningExplanation(category) {

    if (category === "low") {

        return (
            "Machine Learning is a branch of Artificial Intelligence " +
            "where computers learn patterns from data instead of " +
            "being given every rule manually. 🌿"
        );
    }


    if (category === "medium") {

        return (
            "No worries 🌿 Let's make Machine Learning simple. " +
            "Machine Learning teaches a computer to find patterns " +
            "from examples or data. For example, if we give it many " +
            "examples of cats and dogs, it can learn patterns that " +
            "help it distinguish between them."
        );
    }


    if (category === "high") {

        return (
            "Let's start from the basics. 🧠 Machine Learning means " +
            "allowing a computer to learn patterns from examples. " +
            "Think of it like learning from practice: the computer " +
            "receives examples, finds patterns, and uses those " +
            "patterns to make predictions."
        );
    }


    return (
        "Let's forget the complicated terms for a moment. 🐘 " +
        "Machine Learning is simply teaching a computer using examples. " +
        "We give it data, it finds patterns in that data, and then " +
        "it uses those patterns to make predictions or decisions."
    );
}


/* =========================================================
   20. SIMPLE AI EXPLANATION
========================================================= */

function getSimpleAIExplanation(category) {

    if (category === "low") {

        return (
            "Artificial Intelligence means building computer systems " +
            "that can perform tasks that normally require intelligent reasoning."
        );
    }


    if (category === "medium") {

        return (
            "No worries 🌿 Artificial Intelligence, or AI, simply means " +
            "making computers capable of tasks such as reasoning, " +
            "learning, problem-solving, and decision-making."
        );
    }


    if (category === "high") {

        return (
            "Let's make AI very simple. 🧠 AI is about creating systems " +
            "that can perform tasks that usually require human-like " +
            "intelligence. For example, recognizing speech, finding " +
            "patterns, or making decisions."
        );
    }


    return (
        "Think of AI as a way of giving computers abilities that " +
        "appear intelligent. 🐘 These can include learning, reasoning, " +
        "recognizing patterns, and making decisions."
    );
}


/* =========================================================
   21. MULTI-SIGNAL REASONING
========================================================= */

function runMultiSignalEngine(input) {

    const confusion =
        calculateConfusionMembership(
            input
        );


    const asksQuestion =
        detectQuestionIntent(
            input
        );


    const topic =
        detectTopic(
            input
        );


    if (
        confusion === 0 ||
        !asksQuestion ||
        topic === "unknown"
    ) {

        return {

            matched: false
        };
    }


    const category =
        getFuzzyCategory(
            confusion
        );


    if (
        topic === "machine_learning"
    ) {

        return {

            matched: true,

            intent:
                "machine_learning_with_fuzzy_context",

            ruleId:
                "MF-" +
                category.toUpperCase(),

            priority:
                130,

            explanation:
                "Topic = Machine Learning | " +
                "Question = TRUE | " +
                "Confusion = " +
                confusion.toFixed(2) +
                " (" +
                category +
                ") | " +
                "Multi-signal inference",

            response:
                getSimpleMachineLearningExplanation(
                    category
                )
        };
    }


    if (
        topic ===
        "artificial_intelligence"
    ) {

        return {

            matched: true,

            intent:
                "artificial_intelligence_with_fuzzy_context",

            ruleId:
                "AF-" +
                category.toUpperCase(),

            priority:
                130,

            explanation:
                "Topic = Artificial Intelligence | " +
                "Question = TRUE | " +
                "Confusion = " +
                confusion.toFixed(2) +
                " (" +
                category +
                ") | " +
                "Multi-signal inference",

            response:
                getSimpleAIExplanation(
                    category
                )
        };
    }


    return {

        matched: false
    };
}


/* =========================================================
   22. VARIABLE DETECTION
========================================================= */

function isVariable(value) {

    return (

        typeof value === "string" &&

        value.length === 1 &&

        value === value.toUpperCase()
    );
}


/* =========================================================
   23. MATCH FACT AGAINST PATTERN
========================================================= */

function matchFactPattern(
    fact,
    pattern,
    bindings
) {

    const newBindings = {
        ...bindings
    };


    /* SUBJECT */

    if (
        isVariable(pattern.subject)
    ) {

        const variable =
            pattern.subject;


        if (
            newBindings[variable] &&
            newBindings[variable] !==
                fact.subject
        ) {

            return null;
        }


        newBindings[variable] =
            fact.subject;
    }

    else if (
        pattern.subject !==
        fact.subject
    ) {

        return null;
    }


    /* RELATION */

    if (
        pattern.relation !==
        fact.relation
    ) {

        return null;
    }


    /* OBJECT */

    if (
        isVariable(pattern.object)
    ) {

        const variable =
            pattern.object;


        if (
            newBindings[variable] &&
            newBindings[variable] !==
                fact.object
        ) {

            return null;
        }


        newBindings[variable] =
            fact.object;
    }

    else if (
        pattern.object !==
        fact.object
    ) {

        return null;
    }


    return newBindings;
}


/* =========================================================
   24. FIND ALL MATCHING BINDINGS
========================================================= */

function findMatchingBindings(
    facts,
    conditions
) {

    let bindingsList = [
        {}
    ];


    for (const condition of conditions) {

        const nextBindings = [];


        for (
            const bindings
            of bindingsList
        ) {

            for (
                const fact
                of facts
            ) {

                const result =
                    matchFactPattern(
                        fact,
                        condition,
                        bindings
                    );


                if (result) {

                    nextBindings.push(
                        result
                    );
                }
            }
        }


        bindingsList =
            nextBindings;


        if (
            bindingsList.length === 0
        ) {

            break;
        }
    }


    return bindingsList;
}


/* =========================================================
   25. GENERATE DERIVED FACT
========================================================= */

function generateDerivedFact(
    conclusion,
    bindings
) {

    const subject =
        bindings[
            conclusion.subject
        ] ||
        conclusion.subject;


    const object =
        bindings[
            conclusion.object
        ] ||
        conclusion.object;


    return {

        subject:
            subject,

        relation:
            conclusion.relation,

        object:
            object
    };
}


/* =========================================================
   26. DUPLICATE FACT CHECK
========================================================= */

function factExists(
    facts,
    newFact
) {

    return facts.some(
        function (fact) {

            return (

                fact.subject ===
                    newFact.subject &&

                fact.relation ===
                    newFact.relation &&

                fact.object ===
                    newFact.object
            );
        }
    );
}


/* =========================================================
   27. FORWARD CHAINING ENGINE
========================================================= */

function runForwardChaining() {

    const facts = [
        ...knowledgeBase
    ];


    const inferenceTrace = [];


    const MAX_ITERATIONS = 10;


    let iteration = 0;

    let newFactsAdded = true;


    while (
        newFactsAdded &&
        iteration < MAX_ITERATIONS
    ) {

        newFactsAdded = false;

        iteration++;


        for (
            const rule
            of inferenceRules
        ) {

            const bindingsList =
                findMatchingBindings(
                    facts,
                    rule.conditions
                );


            for (
                const bindings
                of bindingsList
            ) {

                const derivedFact =
                    generateDerivedFact(
                        rule.conclusion,
                        bindings
                    );


                if (
                    factExists(
                        facts,
                        derivedFact
                    )
                ) {

                    continue;
                }


                facts.push(
                    derivedFact
                );


                newFactsAdded = true;


                inferenceTrace.push({

                    ruleId:
                        rule.id,

                    ruleName:
                        rule.name,

                    bindings:
                        {
                            ...bindings
                        },

                    derivedFact:
                        {
                            ...derivedFact
                        },

                    iteration:
                        iteration
                });
            }
        }
    }


    return {

        facts:
            facts,

        derivedFacts:
            inferenceTrace.length,

        trace:
            inferenceTrace,

        iterations:
            iteration
    };
}


/* =========================================================
   28. BUILD FORWARD INFERENCE EXPLANATION
========================================================= */

function buildInferenceExplanation(
    trace
) {

    const bindings =
        Object.entries(
            trace.bindings
        )
        .map(
            function ([key, value]) {

                return (
                    key +
                    " = " +
                    value
                );
            }
        )
        .join(
            " | "
        );


    const fact =
        trace.derivedFact;


    return (

        "Forward Chaining | " +

        trace.ruleId +
        " | " +

        trace.ruleName +
        " | " +

        bindings +

        " | Derived: " +

        fact.subject +
        " → " +
        fact.relation +
        " → " +
        fact.object +

        " | Iteration: " +
        trace.iteration
    );
}


/* =========================================================
   29. FORWARD CHAINING QUERY
========================================================= */

function runForwardChainingQuery(
    input
) {

    const result =
        runForwardChaining();


    /* DEEP LEARNING → AI */

    if (
        input.includes(
            "deep learning"
        ) &&
        (
            input.includes("related") ||
            input.includes("relation") ||
            input.includes("connected") ||
            input.includes("connection") ||
            input.includes("relationship")
        ) &&
        (
            input.includes(
                "artificial intelligence"
            ) ||
            input.includes("ai")
        )
    ) {

        const targetFact =
            result.facts.find(
                function (fact) {

                    return (

                        fact.subject ===
                            "deep learning" &&

                        fact.relation ===
                            "is_related_to" &&

                        fact.object ===
                            "artificial intelligence"
                    );
                }
            );


        if (targetFact) {

            const trace =
                result.trace.find(
                    function (step) {

                        return (

                            step.derivedFact.subject ===
                                "deep learning" &&

                            step.derivedFact.relation ===
                                "is_related_to" &&

                            step.derivedFact.object ===
                                "artificial intelligence"
                        );
                    }
                );


            return {

                matched: true,

                intent:
                    "forward_chaining_inference",

                ruleId:
                    trace
                        ? trace.ruleId
                        : "FC",

                priority:
                    150,

                explanation:
                    trace
                        ? buildInferenceExplanation(
                            trace
                        )
                        :
                        "Forward chaining derived the requested relationship.",

                response:
                    "Through forward chaining, I can infer that Deep Learning is related to Artificial Intelligence. The reasoning chain is: Deep Learning → Machine Learning → Artificial Intelligence."
            };
        }
    }


    /* MACHINE LEARNING → AI */

    if (
        input.includes(
            "machine learning"
        ) &&
        (
            input.includes("related") ||
            input.includes("relation") ||
            input.includes("connected") ||
            input.includes("connection")
        ) &&
        (
            input.includes(
                "artificial intelligence"
            ) ||
            input.includes("ai")
        )
    ) {

        const targetFact =
            result.facts.find(
                function (fact) {

                    return (

                        fact.subject ===
                            "machine learning" &&

                        fact.relation ===
                            "is_related_to" &&

                        fact.object ===
                            "artificial intelligence"
                    );
                }
            );


        if (targetFact) {

            const trace =
                result.trace.find(
                    function (step) {

                        return (

                            step.derivedFact.subject ===
                                "machine learning" &&

                            step.derivedFact.relation ===
                                "is_related_to" &&

                            step.derivedFact.object ===
                                "artificial intelligence"
                        );
                    }
                );


            return {

                matched: true,

                intent:
                    "forward_chaining_inference",

                ruleId:
                    trace
                        ? trace.ruleId
                        : "FC",

                priority:
                    150,

                explanation:
                    trace
                        ? buildInferenceExplanation(
                            trace
                        )
                        :
                        "Forward chaining derived the requested relationship.",

                response:
                    "Through forward chaining, I can infer that Machine Learning is related to Artificial Intelligence because Machine Learning is a branch of Artificial Intelligence."
            };
        }
    }


    return {

        matched: false
    };
}


/* =========================================================
   30. BACKWARD CHAINING — UNIFICATION
========================================================= */

function unifyTerms(
    goalTerm,
    ruleTerm,
    bindings
) {

    const newBindings = {
        ...bindings
    };


    /* RULE VARIABLE */

    if (
        isVariable(ruleTerm)
    ) {

        if (
            newBindings[ruleTerm] &&
            newBindings[ruleTerm] !==
                goalTerm
        ) {

            return null;
        }


        newBindings[ruleTerm] =
            goalTerm;


        return newBindings;
    }


    /* GOAL VARIABLE */

    if (
        isVariable(goalTerm)
    ) {

        if (
            newBindings[goalTerm] &&
            newBindings[goalTerm] !==
                ruleTerm
        ) {

            return null;
        }


        newBindings[goalTerm] =
            ruleTerm;


        return newBindings;
    }


    /* CONSTANTS */

    if (
        goalTerm === ruleTerm
    ) {

        return newBindings;
    }


    return null;
}


/* =========================================================
   31. FACT UNIFICATION
========================================================= */

function unifyFact(
    goal,
    candidate,
    bindings = {}
) {

    let result =
        unifyTerms(
            goal.subject,
            candidate.subject,
            bindings
        );


    if (!result) {
        return null;
    }


    result =
        unifyTerms(
            goal.relation,
            candidate.relation,
            result
        );


    if (!result) {
        return null;
    }


    result =
        unifyTerms(
            goal.object,
            candidate.object,
            result
        );


    return result;
}


/* =========================================================
   32. SUBSTITUTE VARIABLE
========================================================= */

function substituteTerm(
    term,
    bindings
) {

    if (
        isVariable(term) &&
        bindings[term]
    ) {

        return bindings[term];
    }


    return term;
}


/* =========================================================
   33. APPLY BINDINGS TO FACT
========================================================= */

function applyBindingsToFact(
    fact,
    bindings
) {

    return {

        subject:
            substituteTerm(
                fact.subject,
                bindings
            ),

        relation:
            substituteTerm(
                fact.relation,
                bindings
            ),

        object:
            substituteTerm(
                fact.object,
                bindings
            )
    };
}


/* =========================================================
   34. FIND SUPPORTING FACT
========================================================= */

function findSupportingFact(
    goal,
    facts,
    bindings
) {

    for (
        const fact of facts
    ) {

        const result =
            unifyFact(
                goal,
                fact,
                bindings
            );


        if (result) {

            return {

                success: true,

                bindings:
                    result,

                fact:
                    fact
            };
        }
    }


    return {

        success: false
    };
}


/* =========================================================
   35. FIND RULES THAT CAN PROVE GOAL
========================================================= */

function findApplicableRules(
    goal
) {

    const matches = [];


    for (
        const rule of backwardRules
    ) {

        const bindings =
            unifyFact(
                goal,
                rule.conclusion,
                {}
            );


        if (bindings) {

            matches.push({

                rule:
                    rule,

                bindings:
                    bindings
            });
        }
    }


    return matches;
}


/* =========================================================
   36. GOAL KEY
========================================================= */

function createGoalKey(
    goal
) {

    return (

        goal.subject +
        " | " +
        goal.relation +
        " | " +
        goal.object
    );
}


/* =========================================================
   37. RECURSIVE BACKWARD PROOF SEARCH
========================================================= */

function proveGoal(
    goal,
    facts,
    trace,
    bindings = {},
    depth = 0,
    visited = new Set()
) {

    const resolvedGoal =
        applyBindingsToFact(
            goal,
            bindings
        );


    const MAX_DEPTH = 10;


    /* DEPTH PROTECTION */

    if (
        depth > MAX_DEPTH
    ) {

        trace.push({

            type:
                "depth_limit",

            goal:
                resolvedGoal,

            depth:
                depth
        });


        return {

            success: false,

            bindings:
                bindings
        };
    }


    /* LOOP PROTECTION */

    const goalKey =
        createGoalKey(
            resolvedGoal
        );


    if (
        visited.has(goalKey)
    ) {

        trace.push({

            type:
                "loop_detected",

            goal:
                resolvedGoal,

            depth:
                depth
        });


        return {

            success: false,

            bindings:
                bindings
        };
    }


    const nextVisited =
        new Set(
            visited
        );


    nextVisited.add(
        goalKey
    );


    /* TRACE GOAL */

    trace.push({

        type:
            "goal",

        goal:
            resolvedGoal,

        depth:
            depth
    });


    /* DIRECT FACT */

    const directFact =
        findSupportingFact(
            resolvedGoal,
            facts,
            bindings
        );


    if (
        directFact.success
    ) {

        trace.push({

            type:
                "fact",

            goal:
                resolvedGoal,

            fact:
                directFact.fact,

            depth:
                depth
        });


        return {

            success: true,

            bindings:
                directFact.bindings,

            proof: [

                {

                    type:
                        "fact",

                    fact:
                        directFact.fact
                }
            ]
        };
    }


    /* FIND RULES */

    const applicableRules =
        findApplicableRules(
            resolvedGoal
        );


    if (
        applicableRules.length === 0
    ) {

        trace.push({

            type:
                "failure",

            goal:
                resolvedGoal,

            reason:
                "No fact or rule can prove this goal.",

            depth:
                depth
        });


        return {

            success: false,

            bindings:
                bindings
        };
    }


    /* TRY RULES */

    for (
        const candidate
        of applicableRules
    ) {

        const rule =
            candidate.rule;


        let currentBindings = {

            ...bindings,

            ...candidate.bindings
        };


        trace.push({

            type:
                "rule_attempt",

            ruleId:
                rule.id,

            ruleName:
                rule.name,

            goal:
                resolvedGoal,

            depth:
                depth
        });


        const proofSteps = [];


        let allConditionsProved =
            true;


        /* PROVE CONDITIONS */

        for (
            const condition
            of rule.conditions
        ) {

            const conditionGoal =
                applyBindingsToFact(
                    condition,
                    currentBindings
                );


            const result =
                proveGoal(

                    conditionGoal,

                    facts,

                    trace,

                    currentBindings,

                    depth + 1,

                    nextVisited
                );


            if (
                !result.success
            ) {

                allConditionsProved =
                    false;

                break;
            }


            currentBindings = {

                ...currentBindings,

                ...result.bindings
            };


            proofSteps.push(
                ...(result.proof || [])
            );
        }


        /* RULE SUCCESS */

        if (
            allConditionsProved
        ) {

            const conclusion =
                applyBindingsToFact(
                    rule.conclusion,
                    currentBindings
                );


            trace.push({

                type:
                    "success",

                ruleId:
                    rule.id,

                ruleName:
                    rule.name,

                goal:
                    resolvedGoal,

                conclusion:
                    conclusion,

                depth:
                    depth
            });


            return {

                success: true,

                bindings:
                    currentBindings,

                proof: [

                    ...proofSteps,

                    {

                        type:
                            "rule",

                        ruleId:
                            rule.id,

                        ruleName:
                            rule.name,

                        conclusion:
                            conclusion
                    }
                ]
            };
        }
    }


    /* ALL RULES FAILED */

    trace.push({

        type:
            "failure",

        goal:
            resolvedGoal,

        reason:
            "All applicable rules failed.",

        depth:
            depth
    });


    return {

        success: false,

        bindings:
            bindings
    };
}


/* =========================================================
   38. RUN BACKWARD CHAINING
========================================================= */

function runBackwardChaining(
    goal
) {

    const facts = [
        ...knowledgeBase
    ];


    const trace = [];


    const result =
        proveGoal(

            goal,

            facts,

            trace
        );


    return {

        success:
            result.success,

        bindings:
            result.bindings || {},

        proof:
            result.proof || [],

        trace:
            trace
    };
}


/* =========================================================
   39. FORMAT FACT
========================================================= */

function formatFact(
    fact
) {

    return (

        fact.subject +
        " → " +
        fact.relation +
        " → " +
        fact.object
    );
}


/* =========================================================
   40. BUILD PROOF EXPLANATION
========================================================= */

function buildProofExplanation(
    result
) {

    if (
        !result.success
    ) {

        return (
            "Backward Chaining could not prove the goal."
        );
    }


    const successfulSteps =
        result.trace.filter(
            function (step) {

                return (
                    step.type === "success"
                );
            }
        );


    const factSteps =
        result.trace.filter(
            function (step) {

                return (
                    step.type === "fact"
                );
            }
        );


    const lines = [];


    lines.push(
        "Goal-driven reasoning started."
    );


    lines.push(
        "The system worked backward from the requested goal."
    );


    for (
        const step
        of successfulSteps
    ) {

        lines.push(

            "Applied " +
            step.ruleId +
            " (" +
            step.ruleName +
            ")"
        );
    }


    for (
        const step
        of factSteps
    ) {

        lines.push(

            "Supporting fact: " +
            formatFact(
                step.fact
            )
        );
    }


    lines.push(
        "Goal successfully proven."
    );


    return lines.join(
        " | "
    );
}


/* =========================================================
   41. FORMAT PROOF TRACE
========================================================= */

function formatProofTrace(
    trace
) {

    const lines = [];


    for (
        const step of trace
    ) {

        const indentation =
            "  ".repeat(
                step.depth || 0
            );


        if (
            step.type === "goal"
        ) {

            lines.push(

                indentation +
                "GOAL → " +
                formatFact(
                    step.goal
                )
            );
        }


        else if (
            step.type === "rule_attempt"
        ) {

            lines.push(

                indentation +
                "TRY " +
                step.ruleId +
                " → " +
                step.ruleName
            );
        }


        else if (
            step.type === "fact"
        ) {

            lines.push(

                indentation +
                "FACT ✓ → " +
                formatFact(
                    step.fact
                )
            );
        }


        else if (
            step.type === "success"
        ) {

            lines.push(

                indentation +
                "SUCCESS ✓ → " +
                formatFact(
                    step.conclusion
                )
            );
        }


        else if (
            step.type === "failure"
        ) {

            lines.push(

                indentation +
                "FAIL ✗ → " +
                (
                    step.reason ||
                    "Goal failed"
                )
            );
        }


        else if (
            step.type === "loop_detected"
        ) {

            lines.push(

                indentation +
                "LOOP DETECTED ⚠ → " +
                formatFact(
                    step.goal
                )
            );
        }


        else if (
            step.type === "depth_limit"
        ) {

            lines.push(

                indentation +
                "DEPTH LIMIT ⚠"
            );
        }
    }


    return lines.join(
        "\n"
    );
}


/* =========================================================
   42. DETECT BACKWARD-CHAINING GOAL
========================================================= */

function detectBackwardGoal(
    input
) {

    /* DEEP LEARNING → AI */

    if (

        input.includes(
            "deep learning"
        ) &&

        (
            input.includes("related") ||
            input.includes("relation") ||
            input.includes("connected") ||
            input.includes("connection") ||
            input.includes("relationship")
        ) &&

        (
            input.includes(
                "artificial intelligence"
            ) ||
            input.includes("ai")
        )
    ) {

        return {

            subject:
                "deep learning",

            relation:
                "is_related_to",

            object:
                "artificial intelligence"
        };
    }


    /* MACHINE LEARNING → AI */

    if (

        input.includes(
            "machine learning"
        ) &&

        (
            input.includes("related") ||
            input.includes("relation") ||
            input.includes("connected") ||
            input.includes("connection") ||
            input.includes("relationship")
        ) &&

        (
            input.includes(
                "artificial intelligence"
            ) ||
            input.includes("ai")
        )
    ) {

        return {

            subject:
                "machine learning",

            relation:
                "is_related_to",

            object:
                "artificial intelligence"
        };
    }


    /* RULE-BASED AI → AI */

    if (

        input.includes(
            "rule based ai"
        ) &&

        (
            input.includes("related") ||
            input.includes("relation") ||
            input.includes("connected") ||
            input.includes("connection")
        )
    ) {

        return {

            subject:
                "rule-based ai",

            relation:
                "is_related_to",

            object:
                "artificial intelligence"
        };
    }


    return null;
}


/* =========================================================
   43. BACKWARD-CHAINING QUERY
========================================================= */

function processLevel8Query(
    userInput
) {

    const input =
        preprocess(
            userInput
        );


    if (!input) {

        return {

            matched: false,

            intent:
                "empty",

            ruleId:
                "NONE",

            priority:
                0,

            explanation:
                "No goal was provided.",

            response:
                "Please give me a question or reasoning goal. 🐘"
        };
    }


    const goal =
        detectBackwardGoal(
            input
        );


    if (!goal) {

        return {

            matched: false
        };
    }


    const result =
        runBackwardChaining(
            goal
        );


    if (
        result.success
    ) {

        return {

            matched: true,

            intent:
                "backward_chaining",

            ruleId:
                findLastSuccessfulRule(
                    result.trace
                ),

            priority:
                170,

            explanation:
                buildProofExplanation(
                    result
                ),

            response:
                buildBackwardResponse(
                    goal,
                    result
                ),

            trace:
                result.trace
        };
    }


    return {

        matched: true,

        intent:
            "backward_chaining_failure",

        ruleId:
            "BC-FAIL",

        priority:
            170,

        explanation:
            "Backward Chaining → Goal tested → No complete proof found.",

        response:
            "I could not prove that relationship from my current knowledge base.",

        trace:
            result.trace
    };
}


/* =========================================================
   44. FIND LAST SUCCESSFUL RULE
========================================================= */

function findLastSuccessfulRule(
    trace
) {

    for (
        let i = trace.length - 1;
        i >= 0;
        i--
    ) {

        if (
            trace[i].type ===
            "success"
        ) {

            return trace[i].ruleId;
        }
    }


    return "BC";
}


/* =========================================================
   45. BUILD BACKWARD RESPONSE
========================================================= */

function buildBackwardResponse(
    goal,
    result
) {

    if (
        goal.subject ===
            "deep learning" &&

        goal.object ===
            "artificial intelligence"
    ) {

        return (

            "Yes. 🐘 Through backward chaining, I can prove that " +

            "Deep Learning is related to Artificial Intelligence. " +

            "I started with the goal, searched for a rule that could " +

            "prove it, then recursively proved the required conditions: " +

            "Deep Learning → Machine Learning → Artificial Intelligence."
        );
    }


    if (
        goal.subject ===
            "machine learning" &&

        goal.object ===
            "artificial intelligence"
    ) {

        return (

            "Yes. 🌿 Through backward chaining, I can prove that " +

            "Machine Learning is related to Artificial Intelligence. " +

            "The knowledge base states that Machine Learning is a " +

            "branch of Artificial Intelligence."
        );
    }


    if (
        goal.subject ===
            "rule-based ai"
    ) {

        return (

            "Yes. 🧠 Through backward chaining, I can prove that " +

            "Rule-Based AI is related to Artificial Intelligence " +

            "because the knowledge base states that Rule-Based AI " +

            "is a type of Artificial Intelligence."
        );
    }


    return (
        "The goal was successfully proven using backward chaining."
    );
}


/* =========================================================
   46. MAIN GAJA INTELLIGENCE PIPELINE
========================================================= */

function processInput(
    userInput
) {

    const input =
        preprocess(
            userInput
        );


    /* EMPTY INPUT */

    if (!input) {

        return {

            matched: false,

            intent:
                "empty",

            ruleId:
                "NONE",

            priority:
                0,

            explanation:
                "No input provided.",

            response:
                "Please say something and I will try to reason through it. 🐘"
        };
    }


    /* =====================================================
       LEVEL 8
       BACKWARD CHAINING
    ===================================================== */

    const level8Result =
        processLevel8Query(
            input
        );


    if (
        level8Result.matched
    ) {

        return level8Result;
    }


    /* =====================================================
       LEVEL 7
       FORWARD CHAINING
    ===================================================== */

    const forwardResult =
        runForwardChainingQuery(
            input
        );


    if (
        forwardResult.matched
    ) {

        return forwardResult;
    }


    /* =====================================================
       LEVEL 6
       MULTI-SIGNAL REASONING
    ===================================================== */

    const multiSignalResult =
        runMultiSignalEngine(
            input
        );


    if (
        multiSignalResult.matched
    ) {

        return multiSignalResult;
    }


    /* =====================================================
       KNOWLEDGE BASE
    ===================================================== */

    const knowledgeResult =
        runKnowledgeEngine(
            input
        );


    if (
        knowledgeResult.matched
    ) {

        return knowledgeResult;
    }


    /* =====================================================
       FUZZY LOGIC
    ===================================================== */

    const fuzzyResult =
        runFuzzyEngine(
            input
        );


    if (
        fuzzyResult.matched
    ) {

        return fuzzyResult;
    }


    /* =====================================================
       CLASSICAL RULE ENGINE
    ===================================================== */

    const words =
        tokenize(
            input
        );


    const matchedRules = [];


    for (
        const rule
        of rules
    ) {

        const result =
            evaluateRule(
                rule,
                words
            );


        if (
            result.matched
        ) {

            matchedRules.push({

                rule:
                    rule,

                explanation:
                    result.explanation
            });
        }
    }


    /* HIGHEST PRIORITY WINS */

    if (
        matchedRules.length > 0
    ) {

        matchedRules.sort(
            function (a, b) {

                return (
                    b.rule.priority -
                    a.rule.priority
                );
            }
        );


        const winner =
            matchedRules[0];


        return {

            matched: true,

            intent:
                winner.rule.intent,

            ruleId:
                winner.rule.id,

            priority:
                winner.rule.priority,

            explanation:
                winner.explanation.join(
                    " AND "
                ),

            response:
                winner.rule.response
        };
    }


    /* UNKNOWN */

    return {

        matched: false,

        intent:
            "unknown",

        ruleId:
            "NONE",

        priority:
            0,

        explanation:
            "No rule, fact, fuzzy condition, or inference matched.",

        response:
            "I couldn't understand the request yet. Try asking me about AI, Machine Learning, Rule-Based AI, Deep Learning, or their relationships."
    };
}


/* =========================================================
   47. UPDATE REASONING PANEL
========================================================= */

function updateReasoning(
    result
) {

    const intentElement =
        document.getElementById(
            "intentValue"
        );


    const ruleElement =
        document.getElementById(
            "ruleValue"
        );


    const matchElement =
        document.getElementById(
            "matchValue"
        );


    if (
        !intentElement ||
        !ruleElement ||
        !matchElement
    ) {

        return;
    }


    intentElement.textContent =
        result.intent ||
        "Unknown";


    ruleElement.textContent =
        result.ruleId ||
        "NONE";


    matchElement.textContent =
        result.explanation ||
        "No reasoning information available.";
}


/* =========================================================
   48. ADD CHAT MESSAGE
========================================================= */

function addMessage(
    text,
    sender
) {

    const chatArea =
        document.getElementById(
            "chatArea"
        );


    if (!chatArea) {
        return;
    }


    const message =
        document.createElement(
            "div"
        );


    message.classList.add(
        "message",
        sender
    );


    const bubble =
        document.createElement(
            "div"
        );


    bubble.classList.add(
        "bubble"
    );


    bubble.textContent =
        text;


    message.appendChild(
        bubble
    );


    chatArea.appendChild(
        message
    );


    chatArea.scrollTop =
        chatArea.scrollHeight;
}


/* =========================================================
   49. SEND MESSAGE
========================================================= */

function sendMessage() {

    const input =
        document.getElementById(
            "userInput"
        );


    if (!input) {
        return;
    }


    const userText =
        input.value.trim();


    if (!userText) {
        return;
    }


    addMessage(
        userText,
        "user"
    );


    input.value = "";


    setTimeout(
        function () {

            const result =
                processInput(
                    userText
                );


            updateReasoning(
                result
            );


            addMessage(
                result.response,
                "bot"
            );

        },
        250
    );
}


/* =========================================================
   50. SUGGESTION BUTTON
========================================================= */

function useSuggestion(
    text
) {

    const input =
        document.getElementById(
            "userInput"
        );


    if (!input) {
        return;
    }


    input.value =
        text;


    sendMessage();
}


/* =========================================================
   51. INITIALIZE UI
========================================================= */

document.addEventListener(
    "DOMContentLoaded",
    function () {

        const sendButton =
            document.getElementById(
                "sendButton"
            );


        const userInput =
            document.getElementById(
                "userInput"
            );


        /* SEND BUTTON */

        if (sendButton) {

            sendButton.addEventListener(
                "click",
                sendMessage
            );
        }


        /* ENTER KEY */

        if (userInput) {

            userInput.addEventListener(
                "keydown",
                function (event) {

                    if (
                        event.key === "Enter"
                    ) {

                        event.preventDefault();

                        sendMessage();
                    }
                }
            );
        }


        /* STARTUP INFORMATION */

        const forwardResult =
            runForwardChaining();


        console.log(
            "========================================"
        );

        console.log(
            "🐘 GAJA #03 — LEVEL 8"
        );

        console.log(
            "Classical AI Companion"
        );

        console.log(
            "========================================"
        );

        console.log(
            "Knowledge facts loaded:",
            knowledgeBase.length
        );

        console.log(
            "Classical rules loaded:",
            rules.length
        );

        console.log(
            "Forward rules loaded:",
            inferenceRules.length
        );

        console.log(
            "Backward rules loaded:",
            backwardRules.length
        );

        console.log(
            "Derived facts:",
            forwardResult.derivedFacts
        );

        console.log(
            "Forward iterations:",
            forwardResult.iterations
        );

        console.log(
            "Fuzzy reasoning: ACTIVE"
        );

        console.log(
            "Multi-signal reasoning: ACTIVE"
        );

        console.log(
            "Forward chaining: ACTIVE"
        );

        console.log(
            "Backward chaining: ACTIVE"
        );

        console.log(
            "Unification: ACTIVE"
        );

        console.log(
            "Recursive proof search: ACTIVE"
        );

        console.log(
            "Hypothesis testing: ACTIVE"
        );

        console.log(
            "Proof trace: ACTIVE"
        );


        /* =================================================
           LEVEL 8 SELF TEST
        ================================================= */

        const testGoal = {

            subject:
                "deep learning",

            relation:
                "is_related_to",

            object:
                "artificial intelligence"
        };


        const testResult =
            runBackwardChaining(
                testGoal
            );


        console.log(
            "----------------------------------------"
        );

        console.log(
            "LEVEL 8 SELF TEST"
        );

        console.log(
            "Goal:",
            formatFact(
                testGoal
            )
        );

        console.log(
            "Proved:",
            testResult.success
        );

        console.log(
            "Bindings:",
            testResult.bindings
        );

        console.log(
            "Proof:"
        );

        console.log(
            formatProofTrace(
                testResult.trace
            )
        );

        console.log(
            "----------------------------------------"
        );
    }
);
function logout() {

    localStorage.removeItem("gajaLoggedIn");

    localStorage.removeItem("gajaUser");

    window.location.href =
        "login.html";

}