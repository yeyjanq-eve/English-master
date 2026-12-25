function Iamjack(text) {
const speech = new SpeechSynthesisUtterance(text);
speech.lang = 'en-US';
speech.rate = 1;
window.speechSynthesis.speak(speech);
}
// كود المعلم الذكي للتفاعل الصوتي

function speak(text, callback) {
  const speech = new SpeechSynthesisUtterance(text);
  speech.lang = 'ar';
  speech.rate = 0.9; // سرعة مناسبة للأطفال

  speech.onend = function() {
    if (callback) callback();
  };
  window.speechSynthesis.speak(speech);
}

function listen(callback) {
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SpeechRecognition) {
    console.log("متصفحك لا يدعم الصوت");
    return;
  }

  const recognition = new SpeechRecognition();
  recognition.lang = 'ar';
  recognition.start();

  recognition.onresult = function(event) {
    const transcript = event.results[0][0].transcript;
    if (callback) callback(transcript);
  };
}

function startOnboarding() {
  speak(
    "أهلاً بك يا بطل! أنا معلمك الذكي، وعشان نبدأ رحلتنا، محتاج أعرف شوية حاجات عنك.",
    function() {
      speak(
        "أول حاجة، إيه هي لغتك الأساسية اللي بتحب نتكلم بيها؟",
        function() {
          listen(function(lang) {
            console.log("اللغة المختارة: " + lang);

            speak(
              "جميل جداً! دلوقتي، ممكن تقولي اسمك إيه؟",
              function() {
                listen(function(name) {
                  console.log("اسم الطفل: " + name);

                  speak(
                    `يا أهلاً بيك يا ${name}! وآخر حاجة، إيه هي مرحلتك العمرية؟ يعني كي جي وان، كي جي تو، أو ابتدائي؟",
                    function() {
                      listen(function(grade) {
                        console.log("المرحلة: " + grade);
                        speak(
                          "ممتاز! كده سجلنا كل بياناتك، وجاهزين نبدأ رحلتنا التعليمية!"
                        );
                      });
                    }
                  );
                });
              }
            );
          });
        }
      );
    }
  );
}
window.addEventListener('DOMContentLoaded', startOnboarding);

// هيكل بيانات المنهج (بداية من KG1)
const curriculum = [
  {
    stage: 'KG1 - التأسيس',
    topics: [
      { id: 1, letter: 'A', word: 'Apple', sound: '/æ/' },
      { id: 2, letter: 'B', word: 'Ball', sound: '/b/' }
      // Connect KG1 - Term 1 Interactive Exercises Data
const connectKG1Data = {
  grade: "KG1",
  curriculum: "Connect (Egypt) - Term 1",
  units: [
    {
      id: "unit-1",
      title: "Unit 1: It's Me",
      titleAr: "الوحدة الأولى: هذا أنا",
      exercises: [
        {
          id: "u1-q1",
          type: "mcq",
          question: "When you meet a friend, you say: ___!",
          questionAr: "عندما تقابل صديقاً، تقول:",
          options: ["Hello", "Book", "Red", "Nose"],
          answer: "Hello",
          explanationAr: "نستخدم كلمة Hello للتحية والترحيب."
        },
        {
          id: "u1-q2",
          type: "phonics",
          letter: "H",
          sound: "/h/",
          question: "Which word starts with the letter H?",
          questionAr: "أي كلمة تبدأ بحرف H؟",
          options: ["Hello", "Apple", "Ball", "Cat"],
          answer: "Hello",
          explanationAr: "كلمة Hello (مرحباً) تبدأ بحرف H."
        },
        {
          id: "u1-q3",
          type: "matching",
          question: "Match the greeting with its Arabic meaning:",
          questionAr: "صل التحية بمعناها بالعربية:",
          pairs: [
            { en: "Hello", ar: "مرحباً" },
            { en: "Goodbye", ar: "مع السلامة" },
            { en: "I'm...", ar: "أنا..." }
          ]
        }
      ]
    },
    {
      id: "unit-2",
      title: "Unit 2: My Body",
      titleAr: "الوحدة الثانية: جسمي",
      exercises: [
        {
          id: "u2-q1",
          type: "mcq",
          question: "I can see with my ___.",
          questionAr: "أستطيع أن أرى بـ ___.",
          options: ["eyes", "ears", "nose", "hands"],
          answer: "eyes",
          explanationAr: "نرى باستخدام العينين (eyes)."
        },
        {
          id: "u2-q2",
          type: "mcq",
          question: "I can hear with my ___.",
          questionAr: "أستطيع أن أسمع بـ ___.",
          options: ["ears", "mouth", "eyes", "legs"],
          answer: "ears",
          explanationAr: "نسمع باستخدام الأذنين (ears)."
        },
        {
          id: "u2-q3",
          type: "matching",
          question: "Match the body part with its Arabic meaning:",
          questionAr: "صل جزء الجسم بمعناه بالعربية:",
          pairs: [
            { en: "Eyes", ar: "عيون" },
            { en: "Ears", ar: "آذان" },
            { en: "Nose", ar: "أنف" },
            { en: "Mouth", ar: "فم" },
            { en: "Hands", ar: "يدين" }
          ]
        }
      ]
    },
    {
      id: "unit-3",
      title: "Unit 3: My Class",
      titleAr: "الوحدة الثالثة: فصلي",
      exercises: [
        {
          id: "u3-q1",
          type: "mcq",
          question: "I read a ___.",
          questionAr: "أنا أقرأ ___.",
          options: ["book", "bag", "chair", "table"],
          answer: "book",
          explanationAr: "نقرأ الكتاب (book)."
        },
        {
          id: "u3-q2",
          type: "phonics",
          letter: "B",
          sound: "/b/",
          question: "Which word starts with the letter B?",
          questionAr: "أي كلمة تبدأ بحرف B؟",
          options: ["Book", "Pen", "Red", "Ant"],
          answer: "Book",
          explanationAr: "كلمة Book (كتاب) تبدأ بحرف B."
        },
        {
          id: "u3-q3",
          type: "matching",
          question: "Match the classroom item with its Arabic meaning:",
          questionAr: "صل أدوات الفصل بمعناها بالعربية:",
          pairs: [
            { en: "Book", ar: "كتاب" },
            { en: "Pen", ar: "قلم جاف" },
            { en: "Bag", ar: "حقيبة" },
            { en: "Chair", ar: "كرسي" }
          ]
        }
      ]
    },
    {
      id: "unit-4",
      title: "Unit 4: My Family",
      titleAr: "الوحدة الرابعة: عائلتي",
      exercises: [
        {
          id: "u4-q1",
          type: "mcq",
          question: "This is my ___. She loves me.",
          questionAr: "هذه ___. إنها تحبني.",
          options: ["mom", "dad", "brother", "grandpa"],
          answer: "mom",
          explanationAr: "نستخدم كلمة mom (أم) مع الضمير She."
        },
        {
          id: "u4-q2",
          type: "matching",
          question: "Match the family member with its Arabic meaning:",
          questionAr: "صل فرد العائلة بمعناه بالعربية:",
          pairs: [
            { en: "Mom", ar: "أم" },
            { en: "Dad", ar: "أب" },
            { en: "Brother", ar: "أخ" },
            { en: "Sister", ar: "أخت" },
            { en: "Grandpa", ar: "جد" },
            { en: "Grandma", ar: "جدة" }
          ]
        }
      ]
    }
[
// Connect KG1 - Term 1 Interactive Exercises Data
const connectKG1Data = {
  grade: "KG1",
  curriculum: "Connect (Egypt) - Term 1",
  units: [
    {
      id: "unit-1",
      title: "Unit 1: It's Me",
      titleAr: "الوحدة الأولى: هذا أنا",
      exercises: [
        {
          id: "u1-q1",
          type: "mcq",
          question: "When you meet a friend, you say: ___!",
          questionAr: "عندما تقابل صديقاً، تقول:",
          options: ["Hello", "Book", "Red", "Nose"],
          answer: "Hello",
          explanationAr: "نستخدم كلمة Hello للتحية والترحيب."
        },
        {
          id: "u1-q2",
          type: "phonics",
          letter: "H",
          sound: "/h/",
          question: "Which word starts with the letter H?",
          questionAr: "أي كلمة تبدأ بحرف H؟",
          options: ["Hello", "Apple", "Ball", "Cat"],
          answer: "Hello",
          explanationAr: "كلمة Hello (مرحباً) تبدأ بحرف H."
        },
        {
          id: "u1-q3",
          type: "matching",
          question: "Match the greeting with its Arabic meaning:",
          questionAr: "صل التحية بمعناها بالعربية:",
          pairs: [
            { en: "Hello", ar: "مرحباً" },
            { en: "Goodbye", ar: "مع السلامة" },
            { en: "I'm...", ar: "أنا..." }
          ]
        }
      ]
    },
    {
      id: "unit-2",
      title: "Unit 2: My Body",
      titleAr: "الوحدة الثانية: جسمي",
      exercises: [
        {
          id: "u2-q1",
          type: "mcq",
          question: "I can see with my ___.",
          questionAr: "أستطيع أن أرى بـ ___.",
          options: ["eyes", "ears", "nose", "hands"],
          answer: "eyes",
          explanationAr: "نرى باستخدام العينين (eyes)."
        },
        {
          id: "u2-q2",
          type: "mcq",
          question: "I can hear with my ___.",
          questionAr: "أستطيع أن أسمع بـ ___.",
          options: ["ears", "mouth", "eyes", "legs"],
          answer: "ears",
          explanationAr: "نسمع باستخدام الأذنين (ears)."
        },
        {
          id: "u2-q3",
          type: "matching",
          question: "Match the body part with its Arabic meaning:",
          questionAr: "صل جزء الجسم بمعناه بالعربية:",
          pairs: [
            { en: "Eyes", ar: "عيون" },
            { en: "Ears", ar: "آذان" },
            { en: "Nose", ar: "أنف" },
            { en: "Mouth", ar: "فم" },
            { en: "Hands", ar: "يدين" }
          ]
        }
      ]
    },
    {
      id: "unit-3",
      title: "Unit 3: My Class",
      titleAr: "الوحدة الثالثة: فصلي",
      exercises: [
        {
          id: "u3-q1",
          type: "mcq",
          question: "I read a ___.",
          questionAr: "أنا أقرأ ___.",
          options: ["book", "bag", "chair", "table"],
          answer: "book",
          explanationAr: "نقرأ الكتاب (book)."
        },
        {
          id: "u3-q2",
          type: "phonics",
          letter: "B",
          sound: "/b/",
          question: "Which word starts with the letter B?",
          questionAr: "أي كلمة تبدأ بحرف B؟",
          options: ["Book", "Pen", "Red", "Ant"],
          answer: "Book",
          explanationAr: "كلمة Book (كتاب) تبدأ بحرف B."
        },
        {
          id: "u3-q3",
          type: "matching",
          question: "Match the classroom item with its Arabic meaning:",
          questionAr: "صل أدوات الفصل بمعناها بالعربية:",
          pairs: [
            { en: "Book", ar: "كتاب" },
            { en: "Pen", ar: "قلم جاف" },
            { en: "Bag", ar: "حقيبة" },
            { en: "Chair", ar: "كرسي" }
          ]
        }
      ]
    },
    {
      id: "unit-4",
      title: "Unit 4: My Family",
      titleAr: "الوحدة الرابعة: عائلتي",
      exercises: [
        {
          id: "u4-q1",
          type: "mcq",
          question: "This is my ___. She loves me.",
          questionAr: "هذه ___. إنها تحبني.",
          options: ["mom", "dad", "brother", "grandpa"],
          answer: "mom",
          explanationAr: "نستخدم كلمة mom (أم) مع الضمير She."
        },
        {
          id: "u4-q2",
          type: "matching",
          question: "Match the family member with its Arabic meaning:",
          questionAr: "صل فرد العائلة بمعناه بالعربية:",
          pairs: [
            { en: "Mom", ar: "أم" },
            { en: "Dad", ar: "أب" },
            { en: "Brother", ar: "أخ" },
            { en: "Sister", ar: "أخت" },
            { en: "Grandpa", ar: "جد" },
            { en: "Grandma", ar: "جدة" }
          ]
        }
      ]
    }
  ]
};

// تمارين مراجعة منهج الصف الأول الابتدائي (KG2 Review Test)
const kg2ReviewTest = [
  {
    question: "Listen and choose: What letter makes—

// دالة مساعدة لجلب تمارين وحدة محددة
function getUnitExercises(unitId) {
  const unit = connectKG1Data.units.find(u =&gt; u.id === unitId);
  return unit ? unit.exercises : [];
}

// تصدير البيانات للاستخدام في المشروع (ES Modules)
// export { connectKG1Data, getUnitExercises };

};

// دالة مساعدة لجلب تمارين وحدة محددة
function getUnitExercises(unitId) {
  const unit = connectKG1Data.units.find(u =&gt; u.id === unitId);
  return unit ? unit.exercises : [];
}

// تصدير البيانات للاستخدام في المشروع (ES Modules)
// export { connectKG1Data, getUnitExercises };

    ]
  }
];

// دالة النطق (تعتمد على Web Speech API)
function speakContent(text) {
  if ('speechSynthesis' in window) {
    const speech = new SpeechSynthesisUtterance(text);
    speech.lang = 'en-US';
    speech.rate = 1;
    window.speechSynthesis.speak(speech);
  } else {
    console.warn('Speech synthesis not supported');
  }
}

// دالة عرض أو تشغيل محتوى معين
function startLearning(topic) {
  console.log(`Starting: ${topic.word}`);
  // نطق الكلمة
  speakContent(topic.word);
}

// تشغيل تجريبي startLearning(curriculum[0].topics[0]);

function startVoiceInput() {
  const recognition = new (window.SpeechRecognition || window.webkitSpeechRecognition)();
  recognition.lang = 'ar'; // يمكنك تغييره إلى 'en'

  recognition.onresult = (event) => {
    const name = event.results[0][0].transcript;
    localStorage.setItem('studentName', name);
    startLearning();
  };

  recognition.start();
}

const kg1Exams = [

  {
    id: "exam-kg1-u1",
    unit: "Unit 1: It's Me",
    title: "اختبار الوحدة الأولى",
    questions: [
      {
        id: "q1",
        type: "mcq",
        question: "When you meet a friend, you say: ___",
        options: ["Hello", "Goodbye", "Sleep"],
        answer: "Hello"
      },
      {
        id: "q2",
        type: "matching",
        question: "طابق الكلمة بالصورة:",
        pairs: [
          { word: "Apple", match: "تفاحة" },
          { word: "Boy", match: "ولد" }
        ]
      }
    ]
  }
];

// أولاً: منهج الشرح لكي جي 2 (Curriculum)
const curriculumKg2 = [
  {  "stage": "كي جي 2",
    "units": [
      {
        "id": "kg2-u1",
        "title": "Hello School",
        "topics": [
          { "id": "kg2-u1-1", "word": "Teacher", "sound": "/ˈtiː.tʃər/", "meaning": "مُعلم" },
          { "id": "kg2-u1-2", "word": "Classroom", "sound": "/ˈklɑːs.ruːm/", "meaning": "فصل" },
          { "id": "kg2-u1-3", "word": "Pencil", "sound": "/ˈpɛn.səl/", "meaning": "قلم رصاص" },
          { "id": "kg2-u1-4", "word": "Bag", "sound": "/bæɡ/", "meaning": "حقيبة" }
        ]
      },
      {
        "id": "kg2-u2",
        "title": "My Family and Friends",
        "topics": [
          { "id": "kg2-u2-1", "word": "Father", "sound": "/ˈfɑː.ðər/", "meaning": "أب" },
          { "id": "kg2-u2-2", "word": "Mother", "sound": "/ˈmʌð.ər/", "meaning": "أم" },
          { "id": "kg2-u2-3", "word": "Friend", "sound": "/frɛnd/", "meaning": "صديق" }
        ]
      }
    ]
  }
];

// تمارين منهج— تمام، ده كود تمارين منهج كي جي 2 بالكامل في مصفوفة واحدة، جاهزة للنسخ والاستبدال:

```javascript
// تمارين منهج كي جي 2 الكاملة (Complete KG2 Exercises)
const exercisesKg2 = [
  {
    id: "kg2-ex-1",
    unitId: "kg2-u1",
    question: "اختر—

// ثالثاً: اختبارات منهج كي جي 2 الشاملة (Complete KG2 Exams)
const examsKg2 = [
  {
    "id": "kg2-exam-1",
    "title": "اختبار منهج كي جي 2 الشامل",
    "questions": [
      {
        "id": "q1",
        "question": "When you enter the school, you see your ___",
        "type": "mcq",
        "options": ["Teacher", "Car", "Tree"],
        "answer": "Teacher"
      },
      {
        "id": "q2",
        "question": "ما معنى كلمة (Bag) بالعربية؟",
        "type": "mcq",
        "options": ["كتاب", "حقيبة", "قلم"],
        "answer": "حقيبة"
      },
      {
        "id": "q3",
        "question": "اختر الكلمة التي تبدأ بحرف T:",
        "type": "mcq",
        "options": ["Teacher", "Apple", "Book"],
        "answer": "Teacher"
      },
      {
        "id": "q4",
        "question": "طابق الكلمات—

          const exercisesGrade1 = [
  {
    id: "g1-q1",
    type: "mcq",
    question: "Choose the correct spelling: The ___ is on the table.",
    options: ["book", "bok", "buck"],—

// أولاً: شرح منهج الصف الأول الابتدائي (Grade 1 Curriculum)
const curriculumGrade1 = [
  {
    "id": "g1-u1",
    "unit": "Unit 1: Hello!",
    "topics": [
      {
        "id": "g1-u1-t1",
        "title": "Greetings & Introductions",
        "explanation": "نتعلم إزاي نرحب بالناس ونعرف نفسنا باستخدام: Hello, I am... و Nice to meet you.",
        "keyVocabulary": ["Hello", "Goodbye", "Teacher", "Friends"],
        "grammarPoint": "استخدام ضمير المتكلم I مع فعل الكينونة am: (I am Youssef)."
      },
      {
        "id": "g1-u1-t2",
        "title": "School Supplies",
        "explanation": "التعرف على أدوات المدرسة الأساسية وطلبها بأدب.",
        "keyVocabulary": ["Bag", "Book", "Pen", "Pencil", "Eraser"],
        "grammarPoint": "استخدام أداة النكرة للمفرد الذي يبدأ بحرف ساكن: (a bag, a book)."
      }
    ]
  },
  {
    "id": "g1-u2",
    "unit": "Unit 2: My Body",
    "topics": [
      {
        "id": "g1-u2-t1",
        "title": "Parts of the Body",
        "explanation": "تسمية أجزاء الجسم المختلفة والتعبير عما نملكه.",
        "keyVocabulary": ["Head", "Eye", "Ear", "Mouth", "Hand", "Foot"],
        "grammarPoint": "استخدام فعل الملكية للمفرد والجمع: (This is my face / These are my hands)."
      }
    ]
  }
];

// ثانياً: تمارين منهج الصف الأول الابتدائي (Grade 1 Exercises)
const exercisesGrade1—

Grade 1 English Test (exercisesGrade1)
​ثانياً: تمارين منهج الصف الأول الابتدائي (Grade 1 Exercises)
const exercisesGrade1 = [
{
id: "g1_ex1",
title: "Letter Recognition & Phonics",
question: "Choose the correct starting letter for the picture of an Apple:",
options: ["A", "B", "C", "D"],
answer: "A"
},
{
id: "g1_ex2",
title: "Vocabulary - Colors",
question: "What color is the sky on a clear day?",
options: ["Red", "Blue", "Green", "Yellow"],
answer: "Blue"
},
{
id: "g1_ex3",
title: "Numbers & Counting",
question: "How many fingers do you have on one hand?",
options: ["3", "4", "5", "6"],
answer: "5"
},
{
id: "g1_ex4",
title: "Simple Animals",
question: "You have your dog, cat, cow, and duck...",
options: ["Dog", "Cat", "Cow", "Duck"],
answer: "Cat"
},
{
id: "g1_ex5",
title: "Family Members",
question: "Who is your mother's husband?",
options: ["Brother", "Father", "Uncle", "Grandfather"],
answer: "Father"
}
];

// تمارين مراجعة منهج الصف الأول الابتدائي (Grade 1 Review Test for Grade 2)
const grade1ForGrade2 = [
  {
    id: "g1-rev-1",
    type: "mcq",
    question: "Choose the correct spelling: The ___ is on the table.",
    options: ["book", "bok", "buck"],
    answer: "book"
  },
  {
    id: "g1-rev-2",
    type: "mcq",
    question: "Complete the sentence: He ___ a blue car.",
    options: ["have", "has", "having"],
    answer: "has"
  },
  {
    id: "g1-rev-3",
    type: "mcq",
    question: "What letter makes the /sh/ sound?",
    options: ["s", "sh", "ch"],
    answer: "sh"
  },
  {
    id: "g1-rev-4",
    type: "mcq",
    question: "Choose the word with the long 'a' sound:",
    options: ["cat", "cake", "cup"],
    answer: "cake"
  },
  {
    id: "g1-rev-5",
    type: "mcq",
    question: "Which word is opposite to 'big'?",
    options: ["small", "tall", "red"],
    answer: "small"
  },
  {
    id: "g1-rev-6",
    type: "mcq",
    question: "Look at the letter. What comes after 'B'?",
    options: ["A", "C", "D"],
    answer: "C"
  },
  {
    id: "g1-rev-7",
    type: "mcq",
    question: "Which one is a fruit?",
    options: ["Cat", "Apple", "Car"],
    answer: "Apple"
  }
];

      // الهيكل الشامل لمنهج الصف الثاني (Grade 2 Curriculum)
const curriculumGrade2 = [
{
id: "g2-unit-1",
title: "Unit 1: Back to School",
titleAR: "الوحدة الأولى: العودة إلى المدرسة",
vocabulary: [
{ en: "bag", ar: "حقيبة" },
{ en: "pencil", ar: "قلم رصاص" },
{ en: "book", ar: "كتاب" },
{ en: "rubber", ar: "ممحاة" }
],
structures: [
{ pattern: "What is this?", reply: "It is a..." },
{ pattern: "Open your...", reply: "Student demonstrates action" }
]
},
{
id: "g2-unit-2",
title: "Unit 2: My Family",
titleAR: "الوحدة الثانية: عائلتي",
vocabulary: [
{ en: "father", ar: "أب" },
{ en: "mother", ar: "أم" },
{ en: "brother", ar: "أخ" },
{ en: "sister", ar: "أخت" }
],
structures: [
{ pattern: "Who is this?", reply: "This is my..." },
{ pattern: "I love my...", reply: "Targeted sentence" }
]
},
{
id: "g2-unit-3",
title: "Unit 3: Parts of the Body",
titleAR: "الوحدة الثالثة: أجزاء الجسم",
vocabulary: [
{ en: "head", ar: "رأس" },
{ en: "hand", ar: "يد" },
{ en: "eye", ar: "عين" },
{ en: "ear", ar: "أذن" }
],
structures: [
{ pattern: "Touch your...", reply: "Student points to body part" },
{ pattern: "I have two...", reply: "Plural recognition" }
]
},
{
id: "g2-unit-4",
title: "Unit 4: Animals Around Us",
titleAR: "الوحدة الرابعة: حيوانات حولنا",
vocabulary: [
{ en: "cat", ar: "قطة" },
{ en: "dog", ar: "كلب" },
{ en: "bird", ar: "عصفور" },
{ en: "cow", ar: "بقرة" }
],
structures: [
{ pattern: "What does the cow say?", reply: "It says Moo." },
{ pattern: "It is a...", reply: "Identification" }
]
},
{
id: "g2-unit-5",
title: "Unit 5: My Day",
titleAR: "الوحدة الخامسة: يومي",
vocabulary: [
{ en: "morning", ar: "صباحاً" },
{ en: "evening", ar: "مساءً" },
{ en: "sleep", ar: "ينام" },
{ en: "eat", ar: "يأكل" }
],
structures: [
{ pattern: "I wake up in the...", reply: "Daily routine" },
{ pattern: "What time is it?", reply: "Simple time telling" }
]
},
{
id: "g2-unit-6",
title: "Unit 6: Seasons and Weather",
titleAR: "الوحدة السادسة: الفصول والطقس",
vocabulary: [
{ en: "sun", ar: "شمس" },
{ en: "rain", ar: "مطر" },
{ en: "hot", ar: "حار" },
{ en: "cold", ar: "بارد" }
],
structures: [
{ pattern: "How is the weather?", reply: "It is sunny." },
{ pattern: "I like...", reply: "Preference expression" }
]
}
];  

        
