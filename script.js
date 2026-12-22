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
