// 🔹 Browser support check
// Kuch browsers SpeechRecognition ko 'webkitSpeechRecognition' naam se support karte hain
const SpeechRecognition =
  window.SpeechRecognition || window.webkitSpeechRecognition;


// 🔹 HTML se elements ko access kar rahe hain
// result → jahan speech ka text show hoga
const result = document.getElementById("result");

// startBtn → button jo voice listening start karega
const startBtn = document.getElementById("startBtn");


// 🔹 Agar browser Speech Recognition support hi nahi karta
if (!SpeechRecognition) {

  // User ko message dikhao
  result.innerText = "Speech Recognition not supported in this browser.";

} else {

  // 🔹 SpeechRecognition ka object create kar rahe hain
  // Ye object microphone se voice sunta hai
  const recognition = new SpeechRecognition();


  // 🔹 Language set kar rahe hain
  // "en-US" = English (United States)
  recognition.lang = "en-US";


  // 🔹 continuous = false
  // Matlab: AI sirf ek sentence sunega, continuous nahi rahega
  recognition.continuous = false;


  // 🔹 interimResults = false
  // Matlab: beech-beech ke half words nahi dikhayega
  // Sirf final complete sentence milega
  recognition.interimResults = false;


  // 🔹 Button click hone par listening start hogi
  startBtn.addEventListener("click", () => {

    // User ko bata rahe hain ki AI sun raha hai
    result.innerText = "Listening...";

    // 🔹 Mic ko activate karne ka command
    recognition.start();
  });


  // 🔹 Jab user bol chuka ho aur AI ko result mil jaye
  recognition.onresult = (event) => {

    // event.results → speech recognition ka pura data hota hai
    // [0][0].transcript → actual spoken text
    const speechText = event.results[0][0].transcript;

    // Speech ko screen pe show kar rahe hain
    result.innerText = speechText;
  };


  // 🔹 Agar koi error aaye
  // jaise mic permission deny, network error, etc.
  recognition.onerror = (event) => {

    // Error message show kar rahe hain
    result.innerText = "Error: " + event.error;
  };
}
