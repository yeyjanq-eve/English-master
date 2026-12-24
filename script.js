function Iamjack(text) {
const speech = new SpeechSynthesisUtterance(text);
speech.lang = 'en-US';
speech.rate = 1;
window.speechSynthesis.speak(speech);
}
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
