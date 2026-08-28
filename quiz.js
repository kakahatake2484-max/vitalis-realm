/* ============================================================
   VITALISREALM QUIZ SYSTEM
   quiz.js

   Works with:
   quizzes.html
   quiz.css
============================================================ */


/* ============================================================
   1. QUESTION BANK
============================================================ */

const questionBank = {

    nutrition: [

        {
            question: "Which nutrient is mainly responsible for building and repairing body tissues?",
            type: "multiple",
            options: ["Protein", "Water", "Fiber", "Minerals"],
            answer: "Protein",
            difficulty: "easy",
            explanation: "Protein provides amino acids needed for growth and repair of body tissues."
        },

        {
            question: "Which of these is a good source of dietary fiber?",
            type: "multiple",
            options: ["Whole grains", "Soft drinks", "Butter", "Table sugar"],
            answer: "Whole grains",
            difficulty: "easy",
            explanation: "Whole grains contain dietary fiber, which supports healthy digestion."
        },

        {
            question: "True or False: A balanced diet should contain only carbohydrates because they provide energy.",
            type: "truefalse",
            options: ["True", "False"],
            answer: "False",
            difficulty: "easy",
            explanation: "A balanced diet includes carbohydrates, proteins, fats, vitamins, minerals and water."
        },

        {
            question: "Which nutrient provides the highest amount of energy per gram?",
            type: "multiple",
            options: ["Fat", "Protein", "Carbohydrate", "Water"],
            answer: "Fat",
            difficulty: "medium",
            explanation: "Fat provides about 9 calories per gram, while protein and carbohydrates provide about 4."
        },

        {
            question: "Which group contains mainly micronutrients?",
            type: "multiple",
            options: ["Vitamins and minerals", "Protein and fat", "Carbohydrates and fat", "Water and carbohydrates"],
            answer: "Vitamins and minerals",
            difficulty: "medium",
            explanation: "Vitamins and minerals are micronutrients because the body generally needs them in smaller amounts."
        },

        {
            question: "Why is calcium important in the body?",
            type: "multiple",
            options: [
                "It helps support bones and teeth",
                "It replaces all body water",
                "It is the body's only source of energy",
                "It prevents the need for protein"
            ],
            answer: "It helps support bones and teeth",
            difficulty: "easy",
            explanation: "Calcium is important for bones and teeth and also has roles in muscles and nerves."
        },

        {
            question: "Which food is generally a good source of vitamin C?",
            type: "multiple",
            options: ["Orange", "Butter", "White sugar", "Cooking oil"],
            answer: "Orange",
            difficulty: "easy",
            explanation: "Citrus fruits such as oranges are good sources of vitamin C."
        },

        {
            question: "True or False: Eating a variety of foods can help provide different nutrients.",
            type: "truefalse",
            options: ["True", "False"],
            answer: "True",
            difficulty: "easy",
            explanation: "Different foods contain different combinations of nutrients."
        },

        {
            question: "Which food choice is generally the better source of complex carbohydrates?",
            type: "multiple",
            options: ["Oats", "Sweets", "Soft drink", "Table sugar"],
            answer: "Oats",
            difficulty: "medium",
            explanation: "Oats contain complex carbohydrates and also provide fiber and other nutrients."
        },

        {
            question: "What is one major role of iron in the body?",
            type: "multiple",
            options: [
                "Helping transport oxygen in blood",
                "Replacing water",
                "Making bones completely rigid",
                "Providing all of the body's calories"
            ],
            answer: "Helping transport oxygen in blood",
            difficulty: "medium",
            explanation: "Iron is a component of hemoglobin, which helps carry oxygen in the blood."
        },

        {
            question: "A meal contains rice, beans, vegetables and a source of healthy fat. Which statement best describes it?",
            type: "multiple",
            options: [
                "It provides several different types of nutrients",
                "It contains only carbohydrates",
                "It contains no micronutrients",
                "It cannot contribute to a balanced diet"
            ],
            answer: "It provides several different types of nutrients",
            difficulty: "tricky",
            explanation: "Combining different food groups can provide carbohydrates, protein, fats, vitamins, minerals and fiber."
        },

        {
            question: "True or False: All fats should be completely removed from a healthy diet.",
            type: "truefalse",
            options: ["True", "False"],
            answer: "False",
            difficulty: "medium",
            explanation: "The body needs some fats. The type and overall amount matter."
        },

        {
            question: "Which nutrient is especially important for growth and tissue repair?",
            type: "multiple",
            options: ["Protein", "Fiber", "Water", "Sodium"],
            answer: "Protein",
            difficulty: "easy",
            explanation: "Protein supplies amino acids used to build and repair tissues."
        },

        {
            question: "Which choice is generally the most nutrient-dense?",
            type: "multiple",
            options: [
                "A variety of vegetables, fruits, legumes and whole foods",
                "Candy only",
                "Soft drinks only",
                "Refined sugar only"
            ],
            answer: "A variety of vegetables, fruits, legumes and whole foods",
            difficulty: "tricky",
            explanation: "A variety of minimally processed foods can provide many nutrients."
        },

        {
            question: "Which statement best describes a balanced diet?",
            type: "multiple",
            options: [
                "A diet containing a suitable variety of nutrients and foods",
                "A diet containing only one food group",
                "A diet containing no fats",
                "A diet containing only protein"
            ],
            answer: "A diet containing a suitable variety of nutrients and foods",
            difficulty: "medium",
            explanation: "Balance involves getting a suitable variety and amount of nutrients."
        }

    ],


    hydration: [

        {
            question: "Why is water important to the human body?",
            type: "multiple",
            options: [
                "It supports many normal body functions",
                "It completely replaces all nutrients",
                "It is only needed during exercise",
                "It is unnecessary when eating food"
            ],
            answer: "It supports many normal body functions",
            difficulty: "easy",
            explanation: "Water is involved in many body processes, including temperature regulation and transport."
        },

        {
            question: "True or False: The body loses water through processes such as sweating and urination.",
            type: "truefalse",
            options: ["True", "False"],
            answer: "True",
            difficulty: "easy",
            explanation: "Water is continually lost through urine, sweat, breathing and other processes."
        },

        {
            question: "Which situation can increase the need for fluids?",
            type: "multiple",
            options: [
                "Prolonged exercise in hot conditions",
                "Sitting quietly for a few minutes",
                "Sleeping for one minute",
                "Reading a short sentence"
            ],
            answer: "Prolonged exercise in hot conditions",
            difficulty: "easy",
            explanation: "Heat and prolonged exercise can increase fluid losses."
        },

        {
            question: "Which body process is water especially important for during hot conditions?",
            type: "multiple",
            options: [
                "Temperature regulation",
                "Changing bones into muscles",
                "Replacing all vitamins",
                "Creating dietary fiber"
            ],
            answer: "Temperature regulation",
            difficulty: "medium",
            explanation: "Sweating and evaporation help the body regulate temperature."
        },

        {
            question: "True or False: Thirst can be one signal that the body needs fluids.",
            type: "truefalse",
            options: ["True", "False"],
            answer: "True",
            difficulty: "easy",
            explanation: "Thirst is one of the body's signals related to fluid needs."
        },

        {
            question: "Which drink is usually the simplest choice for everyday hydration?",
            type: "multiple",
            options: ["Water", "Energy drink", "Soft drink", "Very sugary drink"],
            answer: "Water",
            difficulty: "easy",
            explanation: "Water is a simple way to provide fluid without added sugar."
        },

        {
            question: "Why might hydration be particularly important during exercise?",
            type: "multiple",
            options: [
                "The body can lose fluid through sweat",
                "Exercise completely stops sweating",
                "Water becomes a vitamin",
                "Muscles stop using water"
            ],
            answer: "The body can lose fluid through sweat",
            difficulty: "medium",
            explanation: "Sweating during exercise can increase fluid losses."
        },

        {
            question: "Which sign can be useful when thinking about hydration status?",
            type: "multiple",
            options: [
                "Urine color",
                "Hair length",
                "Shoe size",
                "Eye color"
            ],
            answer: "Urine color",
            difficulty: "medium",
            explanation: "Urine color can provide a rough indication of hydration, although it is not a perfect measurement."
        },

        {
            question: "True or False: Hydration needs are exactly the same for every person every day.",
            type: "truefalse",
            options: ["True", "False"],
            answer: "False",
            difficulty: "medium",
            explanation: "Fluid needs can vary with activity, environment, food intake and individual circumstances."
        },

        {
            question: "Which combination is most likely to increase fluid loss?",
            type: "multiple",
            options: [
                "Hot weather and prolonged exercise",
                "Cool weather and sitting quietly",
                "Reading and drawing",
                "Sleeping and watching a short video"
            ],
            answer: "Hot weather and prolonged exercise",
            difficulty: "medium",
            explanation: "Heat and prolonged exercise can both increase sweating and fluid loss."
        },

        {
            question: "A student finishes a long workout on a hot day. What should they pay attention to?",
            type: "multiple",
            options: [
                "Replacing fluids appropriately",
                "Avoiding all fluids",
                "Drinking only sugary drinks",
                "Ignoring thirst completely"
            ],
            answer: "Replacing fluids appropriately",
            difficulty: "tricky",
            explanation: "After substantial activity and sweating, replacing lost fluids is important."
        },

        {
            question: "True or False: Food can also contribute some water to the body's total fluid intake.",
            type: "truefalse",
            options: ["True", "False"],
            answer: "True",
            difficulty: "tricky",
            explanation: "Many foods, especially fruits and vegetables, contain significant amounts of water."
        },

        {
            question: "Which habit can make regular hydration easier?",
            type: "multiple",
            options: [
                "Keeping water available during the day",
                "Waiting until the end of the day to drink",
                "Avoiding fluids after waking",
                "Only drinking when exercising"
            ],
            answer: "Keeping water available during the day",
            difficulty: "easy",
            explanation: "Having water available can make it easier to drink regularly."
        },

        {
            question: "Which statement is most accurate about hydration?",
            type: "multiple",
            options: [
                "Needs can change depending on circumstances",
                "Everyone requires exactly the same amount",
                "Only athletes need water",
                "Water has no role in temperature regulation"
            ],
            answer: "Needs can change depending on circumstances",
            difficulty: "hard",
            explanation: "Hydration needs vary depending on factors such as activity and environmental conditions."
        },

        {
            question: "True or False: Drinking fluids is completely unrelated to physical activity.",
            type: "truefalse",
            options: ["True", "False"],
            answer: "False",
            difficulty: "easy",
            explanation: "Physical activity can increase fluid loss and therefore affect hydration needs."
        }

    ],


    workout: [

        {
            question: "What is the main purpose of a warm-up?",
            type: "multiple",
            options: [
                "Prepare the body for activity",
                "Make the workout unnecessary",
                "Replace sleep",
                "Prevent all possible injuries"
            ],
            answer: "Prepare the body for activity",
            difficulty: "easy",
            explanation: "A warm-up gradually prepares the body for the activity that follows."
        },

        {
            question: "Which activity is an example of cardiovascular exercise?",
            type: "multiple",
            options: ["Jogging", "Reading", "Sleeping", "Sitting"],
            answer: "Jogging",
            difficulty: "easy",
            explanation: "Jogging raises heart rate and challenges the cardiovascular system."
        },

        {
            question: "True or False: Rest and recovery are important parts of a training routine.",
            type: "truefalse",
            options: ["True", "False"],
            answer: "True",
            difficulty: "easy",
            explanation: "Recovery allows the body to adapt and helps manage fatigue."
        },

        {
            question: "Which exercise primarily trains the pushing muscles of the upper body?",
            type: "multiple",
            options: ["Push-up", "Pull-up", "Calf raise", "Walking"],
            answer: "Push-up",
            difficulty: "easy",
            explanation: "Push-ups primarily involve the chest, shoulders and triceps."
        },

        {
            question: "Which exercise primarily involves pulling the body upward?",
            type: "multiple",
            options: ["Pull-up", "Push-up", "Squat jump", "Calf raise"],
            answer: "Pull-up",
            difficulty: "easy",
            explanation: "Pull-ups are a pulling exercise involving the back and arm muscles."
        },

        {
            question: "Why is proper exercise technique important?",
            type: "multiple",
            options: [
                "It helps perform movements safely and effectively",
                "It makes recovery unnecessary",
                "It guarantees unlimited strength",
                "It means warm-ups are never needed"
            ],
            answer: "It helps perform movements safely and effectively",
            difficulty: "medium",
            explanation: "Good technique helps you perform movements with appropriate control and alignment."
        },

        {
            question: "True or False: Doing more exercise is always better, regardless of recovery.",
            type: "truefalse",
            options: ["True", "False"],
            answer: "False",
            difficulty: "medium",
            explanation: "Training needs to be balanced with recovery."
        },

        {
            question: "Which activity is useful for developing agility?",
            type: "multiple",
            options: ["Side shuffles", "Sleeping", "Reading", "Sitting still"],
            answer: "Side shuffles",
            difficulty: "medium",
            explanation: "Side shuffles challenge lateral movement and coordination."
        },

        {
            question: "Which exercise is commonly used to train the calf muscles?",
            type: "multiple",
            options: ["Calf raise", "Biceps curl", "Push-up", "Plank"],
            answer: "Calf raise",
            difficulty: "easy",
            explanation: "Calf raises primarily train the muscles of the lower leg."
        },

        {
            question: "A beginner wants to improve fitness. Which approach is generally most sensible?",
            type: "multiple",
            options: [
                "Start appropriately and progress gradually",
                "Immediately train as hard as possible every day",
                "Ignore technique",
                "Never take rest days"
            ],
            answer: "Start appropriately and progress gradually",
            difficulty: "medium",
            explanation: "Gradual progression helps the body adapt to increasing training demands."
        },

        {
            question: "Which exercise mainly challenges the core's ability to resist movement?",
            type: "multiple",
            options: ["Plank", "Biceps curl", "Calf raise", "Wrist curl"],
            answer: "Plank",
            difficulty: "medium",
            explanation: "Planks challenge the trunk muscles to maintain a stable position."
        },

        {
            question: "True or False: A cool-down can help transition the body gradually toward a resting state.",
            type: "truefalse",
            options: ["True", "False"],
            answer: "True",
            difficulty: "medium",
            explanation: "A gradual cool-down can help transition from exercise toward rest."
        },

        {
            question: "Which component of fitness is most directly related to the ability to continue an activity for an extended period?",
            type: "multiple",
            options: ["Endurance", "Flexibility only", "Reaction time only", "Balance only"],
            answer: "Endurance",
            difficulty: "medium",
            explanation: "Endurance is the ability to sustain physical activity over time."
        },

        {
            question: "Which situation suggests that a person should pay more attention to recovery?",
            type: "multiple",
            options: [
                "Persistent unusual fatigue",
                "Feeling normal after rest",
                "Being well rested",
                "Having a normal training session"
            ],
            answer: "Persistent unusual fatigue",
            difficulty: "tricky",
            explanation: "Persistent unusual fatigue can be a sign that training and recovery need attention."
        },

        {
            question: "Which statement best describes progressive overload?",
            type: "multiple",
            options: [
                "Gradually increasing training demands over time",
                "Doing exactly the same workload forever",
                "Avoiding exercise completely",
                "Training maximally every single day"
            ],
            answer: "Gradually increasing training demands over time",
            difficulty: "hard",
            explanation: "Progressive overload involves gradually increasing the challenge placed on the body."
        }

    ],


    sleep: [

        {
            question: "Why is sleep important?",
            type: "multiple",
            options: [
                "It supports recovery and normal body functions",
                "It completely replaces exercise",
                "It removes the need for food",
                "It prevents the body from needing water"
            ],
            answer: "It supports recovery and normal body functions",
            difficulty: "easy",
            explanation: "Sleep supports physical recovery, brain function and many normal body processes."
        },

        {
            question: "True or False: Sleep is important for learning and memory.",
            type: "truefalse",
            options: ["True", "False"],
            answer: "True",
            difficulty: "easy",
            explanation: "Sleep plays an important role in learning, memory and brain function."
        },

        {
            question: "What does REM stand for?",
            type: "multiple",
            options: [
                "Rapid Eye Movement",
                "Resting Energy Motion",
                "Rapid Exercise Method",
                "Recovery Energy Mode"
            ],
            answer: "Rapid Eye Movement",
            difficulty: "easy",
            explanation: "REM means Rapid Eye Movement."
        },

        {
            question: "Which habit can support a consistent sleep routine?",
            type: "multiple",
            options: [
                "Keeping a regular sleep schedule",
                "Changing bedtime drastically every night",
                "Using bright screens all night",
                "Sleeping at random times whenever possible"
            ],
            answer: "Keeping a regular sleep schedule",
            difficulty: "easy",
            explanation: "A consistent sleep schedule can support healthy sleep habits."
        },

        {
            question: "True or False: Sleep and physical recovery are completely unrelated.",
            type: "truefalse",
            options: ["True", "False"],
            answer: "False",
            difficulty: "easy",
            explanation: "Sleep is an important part of physical recovery."
        },

        {
            question: "Which environment is generally more suitable for sleep?",
            type: "multiple",
            options: [
                "Cool, dark and quiet",
                "Extremely bright and noisy",
                "Constantly changing temperature",
                "Very loud music"
            ],
            answer: "Cool, dark and quiet",
            difficulty: "medium",
            explanation: "A comfortable, dark and quiet environment can support sleep."
        },

        {
            question: "Why can excessive screen use close to bedtime be unhelpful for some people?",
            type: "multiple",
            options: [
                "It can make winding down more difficult",
                "It guarantees deeper sleep",
                "It replaces the need for sleep",
                "It automatically improves concentration"
            ],
            answer: "It can make winding down more difficult",
            difficulty: "medium",
            explanation: "Screen use and stimulating activities close to bedtime can make it harder for some people to wind down."
        },

        {
            question: "Which statement about sleep schedules is generally true?",
            type: "multiple",
            options: [
                "Consistency can help support good sleep habits",
                "Changing sleep times constantly is always better",
                "Sleep timing never matters",
                "Only weekend sleep matters"
            ],
            answer: "Consistency can help support good sleep habits",
            difficulty: "medium",
            explanation: "Regular sleep and wake times can help support healthy sleep patterns."
        },

        {
            question: "True or False: The brain remains active during sleep.",
            type: "truefalse",
            options: ["True", "False"],
            answer: "True",
            difficulty: "medium",
            explanation: "The brain remains active during sleep and goes through different sleep stages."
        },

        {
            question: "Which choice is most likely to support winding down before bed?",
            type: "multiple",
            options: [
                "A calm bedtime routine",
                "Intense stimulation immediately before sleep",
                "Bright lights throughout the night",
                "Changing bedtime every night"
            ],
            answer: "A calm bedtime routine",
            difficulty: "easy",
            explanation: "A calm and consistent bedtime routine can help prepare the body and mind for sleep."
        },

        {
            question: "What is one reason sleep matters for students?",
            type: "multiple",
            options: [
                "It supports attention and learning",
                "It removes the need to study",
                "It makes every subject automatically easy",
                "It eliminates the need for breaks"
            ],
            answer: "It supports attention and learning",
            difficulty: "medium",
            explanation: "Adequate sleep supports attention, memory and learning."
        },

        {
            question: "True or False: Sleep quality is affected only by the number of hours slept.",
            type: "truefalse",
            options: ["True", "False"],
            answer: "False",
            difficulty: "tricky",
            explanation: "Sleep quality can also be affected by factors such as interruptions, environment and consistency."
        },

        {
            question: "Which action is least supportive of a regular sleep routine?",
            type: "multiple",
            options: [
                "Changing bedtime dramatically every night",
                "Keeping a consistent bedtime",
                "Having a relaxing routine",
                "Keeping the room comfortable"
            ],
            answer: "Changing bedtime dramatically every night",
            difficulty: "easy",
            explanation: "Large changes in bedtime can make it harder to maintain a consistent routine."
        },

        {
            question: "Which statement best describes sleep?",
            type: "multiple",
            options: [
                "It is an active biological process involving different stages",
                "It is simply the complete shutdown of the brain",
                "It is unnecessary when exercising",
                "It only matters to children"
            ],
            answer: "It is an active biological process involving different stages",
            difficulty: "hard",
            explanation: "Sleep involves different stages and ongoing brain and body activity."
        },

        {
            question: "True or False: A healthy lifestyle generally includes both physical activity and adequate recovery.",
            type: "truefalse",
            options: ["True", "False"],
            answer: "True",
            difficulty: "medium",
            explanation: "Exercise and recovery complement each other in a healthy lifestyle."
        }

    ],


    posture: [

        {
            question: "What is posture?",
            type: "multiple",
            options: [
                "The way the body is positioned and held",
                "The speed at which someone runs",
                "The amount of water someone drinks",
                "The number of hours someone sleeps"
            ],
            answer: "The way the body is positioned and held",
            difficulty: "easy",
            explanation: "Posture refers to how the body is positioned and supported."
        },

        {
            question: "Which habit can help when sitting for a long period?",
            type: "multiple",
            options: [
                "Taking regular movement breaks",
                "Staying completely still for hours",
                "Twisting constantly",
                "Ignoring discomfort"
            ],
            answer: "Taking regular movement breaks",
            difficulty: "easy",
            explanation: "Regular movement breaks can reduce prolonged static positioning."
        },

        {
            question: "True or False: Ergonomics is concerned with designing environments and tasks to better fit people.",
            type: "truefalse",
            options: ["True", "False"],
            answer: "True",
            difficulty: "easy",
            explanation: "Ergonomics considers how tasks, tools and environments interact with people."
        },

        {
            question: "When using a computer, the screen should generally be positioned so that you do not have to constantly bend your neck downward.",
            type: "truefalse",
            options: ["True", "False"],
            answer: "True",
            difficulty: "medium",
            explanation: "A suitable screen position can help reduce unnecessary neck strain."
        },

        {
            question: "Which position is generally better for prolonged sitting?",
            type: "multiple",
            options: [
                "A supported, comfortable position with regular movement",
                "A twisted position held for hours",
                "Leaning entirely to one side all day",
                "Sitting without changing position"
            ],
            answer: "A supported, comfortable position with regular movement",
            difficulty: "medium",
            explanation: "Good ergonomics combines comfortable positioning with regular movement."
        },

        {
            question: "What is one purpose of an ergonomic workstation?",
            type: "multiple",
            options: [
                "To make tasks more comfortable and efficient",
                "To force the body into one position",
                "To prevent all movement",
                "To make the screen as far away as possible"
            ],
            answer: "To make tasks more comfortable and efficient",
            difficulty: "medium",
            explanation: "Ergonomics aims to improve the interaction between people and their work environment."
        },

        {
            question: "True or False: Good posture means staying completely rigid and never moving.",
            type: "truefalse",
            options: ["True", "False"],
            answer: "False",
            difficulty: "tricky",
            explanation: "Healthy posture is not about being rigid. Regular movement and changing positions are important."
        },

        {
            question: "Which setup is generally more ergonomic for computer work?",
            type: "multiple",
            options: [
                "Screen positioned comfortably with a suitable chair and keyboard position",
                "Screen placed extremely low",
                "Keyboard positioned so the shoulders must stay raised",
                "Chair adjusted so the feet cannot be supported"
            ],
            answer: "Screen positioned comfortably with a suitable chair and keyboard position",
            difficulty: "medium",
            explanation: "A workstation should allow comfortable positioning of the screen, chair, keyboard and other equipment."
        },

        {
            question: "Why are movement breaks useful during prolonged sitting?",
            type: "multiple",
            options: [
                "They interrupt long periods of static positioning",
                "They make sleep unnecessary",
                "They replace all exercise",
                "They guarantee perfect posture"
            ],
            answer: "They interrupt long periods of static positioning",
            difficulty: "medium",
            explanation: "Movement breaks reduce the amount of time spent in one static position."
        },

        {
            question: "Which action is most likely to encourage a healthier desk routine?",
            type: "multiple",
            options: [
                "Regularly changing position and moving",
                "Sitting in exactly the same position for hours",
                "Ignoring discomfort",
                "Keeping the shoulders tense"
            ],
            answer: "Regularly changing position and moving",
            difficulty: "easy",
            explanation: "Changing position and moving regularly can make prolonged desk work more comfortable."
        },

        {
            question: "True or False: Ergonomics applies only to office workers.",
            type: "truefalse",
            options: ["True", "False"],
            answer: "False",
            difficulty: "easy",
            explanation: "Ergonomics can apply to many activities, environments and occupations."
        },

        {
            question: "A student notices that their neck feels uncomfortable after looking down at a device for a long time. What would be sensible?",
            type: "multiple",
            options: [
                "Change position and take a movement break",
                "Hold the same position even longer",
                "Ignore the discomfort completely",
                "Increase the time spent looking down"
            ],
            answer: "Change position and take a movement break",
            difficulty: "medium",
            explanation: "Changing position and taking breaks can help reduce prolonged awkward positioning."
        },

        {
            question: "Which statement about posture is most accurate?",
            type: "multiple",
            options: [
                "There is not one single perfect posture for every situation",
                "One posture should never change",
                "Movement is always bad",
                "Posture has no relationship to how tasks are performed"
            ],
            answer: "There is not one single perfect posture for every situation",
            difficulty: "hard",
            explanation: "Posture needs vary by task, and changing positions is generally preferable to staying static."
        },

        {
            question: "Which is an example of an ergonomic adjustment?",
            type: "multiple",
            options: [
                "Adjusting a chair so the working position is more comfortable",
                "Making the desk harder to use",
                "Forcing the neck into one position",
                "Removing all opportunities to move"
            ],
            answer: "Adjusting a chair so the working position is more comfortable",
            difficulty: "easy",
            explanation: "Adjusting equipment to better suit the person is an example of ergonomics."
        },

        {
            question: "True or False: Taking regular movement breaks can be useful even when your sitting position is comfortable.",
            type: "truefalse",
            options: ["True", "False"],
            answer: "True",
            difficulty: "tricky",
            explanation: "Even a comfortable position becomes static if held for too long, so regular movement is useful."
        }

    ]

};


/* ============================================================
   2. DOM ELEMENTS
============================================================ */

const categoryCards = document.querySelectorAll(
    ".quiz-category-card"
);

const questionCountSelect = document.querySelector(
    "#question-count"
);

const difficultySelect = document.querySelector(
    "#difficulty"
);

const selectedCategoryName = document.querySelector(
    "#selected-category-name"
);

const quizSection = document.querySelector(
    "#quiz-section"
);

const quizResults = document.querySelector(
    "#quiz-results"
);

const quizForm = document.querySelector(
    "#quiz-form"
);

const questionsContainer = document.querySelector(
    "#questions-container"
);

const quizProgress = document.querySelector(
    "#quiz-progress"
);

const quizTimer = document.querySelector(
    "#quiz-timer"
);

const activeQuizTitle = document.querySelector(
    "#active-quiz-title"
);

const submitQuizButton = document.querySelector(
    "#submit-quiz"
);

const resetQuizButton = document.querySelector(
    "#reset-quiz"
);

const retakeQuizButton = document.querySelector(
    "#retake-quiz"
);

const resultsResetButton = document.querySelector(
    "#results-reset-quiz"
);

const scoreNumber = document.querySelector(
    "#score-number"
);

const resultTitle = document.querySelector(
    "#result-title"
);

const feedback = document.querySelector(
    "#feedback"
);

const answerReview = document.querySelector(
    "#answer-review"
);

const scoreCircle = document.querySelector(
    "#score-circle"
);


/* ============================================================
   3. QUIZ STATE
============================================================ */

let selectedCategory = null;

let currentQuestions = [];

let currentQuestionIndex = 0;

let userAnswers = [];

let timerInterval = null;

let timeRemaining = 0;

let quizFinished = false;


/* ============================================================
   4. CONSTANTS
============================================================ */

const timerLengths = {
    5: 4 * 60,
    10: 7 * 60,
    15: 10 * 60
};


/* ============================================================
   5. UTILITY FUNCTIONS
============================================================ */


/* Fisher-Yates shuffle */

function shuffle(array) {

    const shuffled = [...array];

    for (
        let i = shuffled.length - 1;
        i > 0;
        i--
    ) {

        const j = Math.floor(
            Math.random() * (i + 1)
        );

        [
            shuffled[i],
            shuffled[j]
        ] = [
            shuffled[j],
            shuffled[i]
        ];
    }

    return shuffled;
}


/* ============================================================
   6. GET RANDOM QUESTIONS
============================================================ */

function getQuestionPool(category) {

    if (category === "random") {

        return Object.values(questionBank)
            .flat();

    }

    return questionBank[category] || [];
}


/* ============================================================
   7. FILTER BY DIFFICULTY
============================================================ */

function getQuestionsByDifficulty(
    questions,
    difficulty,
    amount
) {

    if (difficulty === "mixed") {

        return shuffle(questions)
            .slice(0, amount);
    }


    const matching = questions.filter(
        question =>
            question.difficulty === difficulty
    );


    /*
       If the selected difficulty does not contain
       enough questions, fill the remaining spaces
       from the other available questions.
    */

    const selected = shuffle(matching)
        .slice(0, amount);


    if (selected.length < amount) {

        const selectedSet = new Set(selected);

        const remaining = questions.filter(
            question =>
                !selectedSet.has(question)
        );


        return [
            ...selected,
            ...shuffle(remaining)
                .slice(
                    0,
                    amount - selected.length
                )
        ];
    }


    return selected;
}


/* ============================================================
   8. PREPARE QUIZ
============================================================ */

function prepareQuiz() {

    const amount = Number(
        questionCountSelect.value
    );

    const difficulty =
        difficultySelect.value;


    let availableQuestions =
        getQuestionPool(selectedCategory);


    if (!availableQuestions.length) {

        alert(
            "There are no questions available for this category yet."
        );

        return false;
    }


    currentQuestions =
        getQuestionsByDifficulty(
            availableQuestions,
            difficulty,
            amount
        );


    currentQuestions =
        shuffle(currentQuestions);


    /*
       Each question receives a shuffled answer list.
    */

    currentQuestions =
        currentQuestions.map(question => ({
            ...question,
            shuffledOptions:
                shuffle(question.options)
        }));


    userAnswers =
        new Array(currentQuestions.length)
            .fill(null);


    currentQuestionIndex = 0;

    quizFinished = false;


    return true;
}


/* ============================================================
   9. CATEGORY SELECTION
============================================================ */

categoryCards.forEach(card => {

    card.addEventListener(
        "click",
        () => {

            categoryCards.forEach(
                otherCard => {
                    otherCard.classList.remove(
                        "selected"
                    );
                }
            );


            card.classList.add(
                "selected"
            );


            selectedCategory =
                card.dataset.category;


            const title =
                card.querySelector("h3");


            selectedCategoryName.textContent =
                title
                    ? title.textContent.trim()
                    : selectedCategory;


            /*
               Hide old results when selecting
               another category.
            */

            quizResults.hidden = true;

        }
    );

});


/* ============================================================
   10. START QUIZ
============================================================ */

function startQuiz() {

    if (!selectedCategory) {

        alert(
            "Please choose a quiz category first."
        );

        return;
    }


    if (!prepareQuiz()) {
        return;
    }


    quizResults.hidden = true;

    quizSection.hidden = false;


    const categoryTitle =
        selectedCategoryName.textContent;


    activeQuizTitle.textContent =
        `${categoryTitle} Quiz`;


    submitQuizButton.textContent =
        "Submit Answer";


    renderCurrentQuestion();

    startTimer();


    /*
       Scroll smoothly to the active quiz.
    */

    quizSection.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

}


/* ============================================================
   11. RENDER CURRENT QUESTION
============================================================ */

function renderCurrentQuestion() {

    if (!currentQuestions.length) {
        return;
    }


    const question =
        currentQuestions[currentQuestionIndex];


    const questionNumber =
        currentQuestionIndex + 1;


    const total =
        currentQuestions.length;


    quizProgress.textContent =
        `Question ${questionNumber} of ${total}`;


    questionsContainer.innerHTML = "";


    const questionCard =
        document.createElement("div");


    questionCard.className =
        "question-card";


    const numberElement =
        document.createElement("div");


    numberElement.className =
        "question-number";


    numberElement.textContent =
        `Question ${questionNumber}`;


    questionCard.appendChild(
        numberElement
    );


    const questionText =
        document.createElement("div");


    questionText.className =
        "question-text";


    questionText.textContent =
        question.question;


    questionCard.appendChild(
        questionText
    );


    const optionsContainer =
        document.createElement("div");


    optionsContainer.className =
        "answer-options";


    const letters = [
        "A",
        "B",
        "C",
        "D"
    ];


    question.shuffledOptions.forEach(
        (option, index) => {

            const label =
                document.createElement("label");


            label.className =
                "answer-option";


            const input =
                document.createElement("input");


            input.type = "radio";

            input.name =
                "current-question";

            input.value =
                option;


            input.id =
                `answer-${currentQuestionIndex}-${index}`;


            const content =
                document.createElement("span");


            content.className =
                "answer-option-content";


            const letter =
                document.createElement("span");


            letter.className =
                "answer-letter";


            letter.textContent =
                letters[index];


            const answerText =
                document.createElement("span");


            answerText.className =
                "answer-text";


            answerText.textContent =
                option;


            content.appendChild(
                letter
            );

            content.appendChild(
                answerText
            );


            label.appendChild(
                input
            );

            label.appendChild(
                content
            );


            optionsContainer.appendChild(
                label
            );


            /*
               Restore answer if the user goes back
               or re-renders the question.
            */

            if (
                userAnswers[
                    currentQuestionIndex
                ] === option
            ) {

                input.checked = true;
            }

        }
    );


    questionCard.appendChild(
        optionsContainer
    );


    questionsContainer.appendChild(
        questionCard
    );


    /*
       On the final question, change the button text.
    */

    if (
        currentQuestionIndex ===
        currentQuestions.length - 1
    ) {

        submitQuizButton.textContent =
            "Finish Quiz";

    } else {

        submitQuizButton.textContent =
            "Next Question";
    }


    /*
       Disable the button until an answer
       is selected if no answer exists.
    */

    updateSubmitButton();
}


/* ============================================================
   12. ANSWER SELECTION
============================================================ */

questionsContainer.addEventListener(
    "change",
    event => {

        if (
            event.target.matches(
                'input[type="radio"]'
            )
        ) {

            userAnswers[
                currentQuestionIndex
            ] = event.target.value;


            updateSubmitButton();
        }

    }
);


/* ============================================================
   13. UPDATE SUBMIT BUTTON
============================================================ */

function updateSubmitButton() {

    const hasAnswer =
        userAnswers[
            currentQuestionIndex
        ] !== null;


    submitQuizButton.disabled =
        !hasAnswer;


    if (hasAnswer) {

        submitQuizButton.style.opacity =
            "1";

        submitQuizButton.style.cursor =
            "pointer";

    } else {

        submitQuizButton.style.opacity =
            "0.55";

        submitQuizButton.style.cursor =
            "not-allowed";
    }
}


/* ============================================================
   14. SUBMIT / NEXT QUESTION
============================================================ */

quizForm.addEventListener(
    "submit",
    event => {

        event.preventDefault();


        if (quizFinished) {
            return;
        }


        const selectedAnswer =
            userAnswers[
                currentQuestionIndex
            ];


        if (!selectedAnswer) {

            alert(
                "Please select an answer first."
            );

            return;
        }


        const question =
            currentQuestions[
                currentQuestionIndex
            ];


        const isCorrect =
            selectedAnswer === question.answer;


        showImmediateFeedback(
            question,
            isCorrect
        );


        /*
           Give the user a short moment to see
           the feedback before moving forward.
        */

        submitQuizButton.disabled =
            true;


        setTimeout(
            () => {

                if (
                    currentQuestionIndex <
                    currentQuestions.length - 1
                ) {

                    currentQuestionIndex++;

                    renderCurrentQuestion();

                } else {

                    finishQuiz();

                }

            },
            850
        );

    }
);


/* ============================================================
   15. IMMEDIATE FEEDBACK
============================================================ */

function showImmediateFeedback(
    question,
    isCorrect
) {

    const feedbackElement =
        document.createElement("div");


    feedbackElement.className =
        `answer-feedback ${
            isCorrect
                ? "correct"
                : "incorrect"
        }`;


    if (isCorrect) {

        feedbackElement.innerHTML =
            `<strong>Correct!</strong>
             ${question.explanation}`;

    } else {

        feedbackElement.innerHTML =
            `<strong>Not quite.</strong>
             The correct answer is
             <strong>${escapeHTML(
                 question.answer
             )}</strong>.
             ${escapeHTML(
                 question.explanation
             )}`;
    }


    questionsContainer.appendChild(
        feedbackElement
    );
}


/* ============================================================
   16. TIMER
============================================================ */

function startTimer() {

    stopTimer();


    const questionCount =
        Number(
            questionCountSelect.value
        );


    timeRemaining =
        timerLengths[
            questionCount
        ] || 7 * 60;


    updateTimerDisplay();


    timerInterval =
        setInterval(
            () => {

                timeRemaining--;


                updateTimerDisplay();


                if (
                    timeRemaining <= 0
                ) {

                    stopTimer();

                    finishQuiz(true);
                }

            },
            1000
        );
}


/* ============================================================
   17. STOP TIMER
============================================================ */

function stopTimer() {

    if (timerInterval !== null) {

        clearInterval(
            timerInterval
        );

        timerInterval = null;
    }
}


/* ============================================================
   18. UPDATE TIMER DISPLAY
============================================================ */

function updateTimerDisplay() {

    const minutes =
        Math.floor(
            timeRemaining / 60
        );


    const seconds =
        timeRemaining % 60;


    quizTimer.textContent =
        `${String(minutes).padStart(2, "0")}:${String(
            seconds
        ).padStart(2, "0")}`;


    quizTimer.classList.remove(
        "warning",
        "danger"
    );


    if (timeRemaining <= 30) {

        quizTimer.classList.add(
            "danger"
        );

    } else if (timeRemaining <= 60) {

        quizTimer.classList.add(
            "warning"
        );
    }
}


/* ============================================================
   19. FINISH QUIZ
============================================================ */

function finishQuiz(timeExpired = false) {

    if (quizFinished) {
        return;
    }


    quizFinished = true;


    stopTimer();


    /*
       If time runs out, unanswered questions
       remain null and are counted as incorrect.
    */

    let score = 0;


    currentQuestions.forEach(
        (question, index) => {

            if (
                userAnswers[index] ===
                question.answer
            ) {

                score++;
            }

        }
    );


    const total =
        currentQuestions.length;


    const percentage =
        Math.round(
            (score / total) * 100
        );


    displayResults(
        score,
        total,
        percentage,
        timeExpired
    );


    quizSection.hidden = true;

    quizResults.hidden = false;


    quizResults.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

}


/* ============================================================
   20. DISPLAY RESULTS
============================================================ */

function displayResults(
    score,
    total,
    percentage,
    timeExpired
) {

    scoreNumber.textContent =
        `${score}/${total}`;


    /*
       Result message
    */

    if (percentage >= 90) {

        resultTitle.textContent =
            "Excellent!";

        feedback.textContent =
            "Outstanding work! You demonstrated a very strong understanding of the material.";

    } else if (percentage >= 75) {

        resultTitle.textContent =
            "Great Job!";

        feedback.textContent =
            "Very good work! You have a strong understanding of the topics.";

    } else if (percentage >= 60) {

        resultTitle.textContent =
            "Good Effort!";

        feedback.textContent =
            "You're doing well. Review the questions you missed and keep practicing.";

    } else if (percentage >= 40) {

        resultTitle.textContent =
            "Keep Practicing!";

        feedback.textContent =
            "You have a foundation to build on. Review the answers and try again.";

    } else {

        resultTitle.textContent =
            "Keep Learning!";

        feedback.textContent =
            "Don't worry. Use the review below to learn from the questions you missed and try again.";
    }


    if (timeExpired) {

        feedback.textContent +=
            " The timer reached zero, so the quiz was submitted automatically.";
    }


    /*
       Score circle
    */

    const degrees =
        Math.round(
            (percentage / 100) * 360
        );


    scoreCircle.style.background =
        `conic-gradient(
            rgb(220, 190, 0) ${degrees}deg,
            rgb(220, 220, 220) ${degrees}deg
        )`;


    /*
       Answer review
    */

    answerReview.innerHTML = "";


    currentQuestions.forEach(
        (question, index) => {

            const item =
                document.createElement("div");


            const userAnswer =
                userAnswers[index];


            const correct =
                userAnswer ===
                question.answer;


            item.className =
                `review-item ${
                    correct
                        ? "correct"
                        : "incorrect"
                }`;


            const questionElement =
                document.createElement("div");


            questionElement.className =
                "review-question";


            questionElement.textContent =
                `${index + 1}. ${question.question}`;


            item.appendChild(
                questionElement
            );


            const userAnswerElement =
                document.createElement("div");


            userAnswerElement.className =
                "review-answer";


            userAnswerElement.innerHTML =
                `<strong>Your answer:</strong> ${
                    userAnswer
                        ? escapeHTML(userAnswer)
                        : "Not answered"
                }`;


            item.appendChild(
                userAnswerElement
            );


            if (!correct) {

                const correctAnswerElement =
                    document.createElement("div");


                correctAnswerElement.className =
                    "review-correct-answer";


                correctAnswerElement.innerHTML =
                    `<strong>Correct answer:</strong>
                     ${escapeHTML(
                         question.answer
                     )}`;


                item.appendChild(
                    correctAnswerElement
                );
            }


            const explanation =
                document.createElement("div");


            explanation.className =
                "review-answer";


            explanation.innerHTML =
                `<strong>Explanation:</strong>
                 ${escapeHTML(
                     question.explanation
                 )}`;


            item.appendChild(
                explanation
            );


            answerReview.appendChild(
                item
            );

        }
    );

}


/* ============================================================
   21. RESET QUIZ
============================================================ */

function resetQuiz() {

    stopTimer();


    selectedCategory = null;

    currentQuestions = [];

    currentQuestionIndex = 0;

    userAnswers = [];

    quizFinished = false;


    categoryCards.forEach(
        card => {
            card.classList.remove(
                "selected"
            );
        }
    );


    selectedCategoryName.textContent =
        "None";


    questionsContainer.innerHTML =
        "";


    quizProgress.textContent =
        "Question 0 of 0";


    quizTimer.textContent =
        "00:00";


    quizTimer.classList.remove(
        "warning",
        "danger"
    );


    quizSection.hidden = true;

    quizResults.hidden = true;


    scoreNumber.textContent =
        "0/0";


    answerReview.innerHTML =
        "";


    scoreCircle.style.background =
        `conic-gradient(
            rgb(220, 190, 0) 0deg,
            rgb(220, 190, 0) 0deg,
            rgb(220, 220, 220) 0deg
        )`;


    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}


/* ============================================================
   22. RETAKE QUIZ
============================================================ */

retakeQuizButton.addEventListener(
    "click",
    () => {

        quizResults.hidden = true;

        startQuiz();

    }
);


/* ============================================================
   23. RESET BUTTON
============================================================ */

resetQuizButton.addEventListener(
    "click",
    () => {

        resetQuiz();

    }
);


/* ============================================================
   24. CHOOSE ANOTHER QUIZ
============================================================ */

resultsResetButton.addEventListener(
    "click",
    () => {

        resetQuiz();

        const categories =
            document.querySelector(
                ".quiz-categories-section"
            );


        if (categories) {

            categories.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        }

    }
);


/* ============================================================
   25. START QUIZ WHEN CATEGORY IS DOUBLE-CLICKED
============================================================ */

/*
   The category cards first select a category.

   The quiz starts when the user chooses a category
   and then double-clicks it.

   We also provide a keyboard-friendly shortcut:
   pressing Enter on the selected card starts it.
*/

categoryCards.forEach(
    card => {

        card.addEventListener(
            "dblclick",
            () => {

                selectedCategory =
                    card.dataset.category;

                selectedCategoryName.textContent =
                    card.querySelector("h3")
                        .textContent
                        .trim();

                startQuiz();

            }
        );


        card.addEventListener(
            "keydown",
            event => {

                if (
                    event.key === "Enter" ||
                    event.key === " "
                ) {

                    event.preventDefault();


                    if (
                        selectedCategory ===
                        card.dataset.category
                    ) {

                        startQuiz();

                    } else {

                        card.click();
                    }
                }

            }
        );

    }
);


/* ============================================================
   26. ADD START BUTTON WITHOUT CHANGING HTML
============================================================ */

/*
   The original HTML has category cards and settings,
   but no separate "Start Quiz" button.

   Rather than forcing you to rewrite the HTML,
   JavaScript creates one underneath the settings.
*/

const settingsSection =
    document.querySelector(
        ".quiz-settings-section"
    );


const startButton =
    document.createElement("button");


startButton.type = "button";

startButton.id =
    "start-quiz-button";

startButton.className =
    "quiz-button primary-button";


startButton.textContent =
    "Start Quiz";


const selectedDisplay =
    document.querySelector(
        "#selected-category-display"
    );


if (
    settingsSection &&
    selectedDisplay
) {

    selectedDisplay.insertAdjacentElement(
        "afterend",
        startButton
    );
}


startButton.addEventListener(
    "click",
    () => {

        startQuiz();

    }
);


/* ============================================================
   27. ESCAPE HTML
============================================================ */

function escapeHTML(value) {

    const div =
        document.createElement("div");


    div.textContent =
        String(value);


    return div.innerHTML;
}


/* ============================================================
   28. INITIAL STATE
============================================================ */

quizSection.hidden = true;

quizResults.hidden = true;


submitQuizButton.disabled = true;

submitQuizButton.style.opacity =
    "0.55";

submitQuizButton.style.cursor =
    "not-allowed";


/* ============================================================
   29. CONSOLE CONFIRMATION
============================================================ */

console.log(
    "VitalisRealm Quiz System loaded successfully."
);

console.log(
    `Question categories available: ${
        Object.keys(questionBank).join(", ")
    }`
);