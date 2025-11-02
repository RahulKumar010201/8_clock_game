const typedTextSpan = document.querySelector(".typed-text");
const cursor = document.querySelector(".cursor");
const startBtn = document.getElementById("start-btn");

// const words = ["Love", "Jhakaas", "Mast", "Dhinchak", "Weird", "Awesome", "Cool"];
const words = [
  "💖 MastLagtaHai", "💻 DilSeCode", "👑 CodeKaKing", "🔥 FullJhakaas", "😎 BindaasMode",
  "⚙️ TechKaTadka", "🧠 SmartWalaCode", "👑 RoyalVibes", "✨ SwagSeBana", "🚀 NextLevelScript",
  "💫 PerfectCombo", "🧩 KamaalLogic", "🌍 DuniyaKaBoss", "❤️ DilKaCode", "💥 BohotHard",
  "🌟 Zabardast", "🪄 MagicalTech", "🎨 ShandarCreation", "⚡ PowerKaDevta", "💥 FaduCode",
  "🇮🇳 DesiDeveloper", "🦸‍♂️ CodingHero", "💭 FeelWalaCode", "🔋 FullOnEnergy", "🏆 LegendBana",
  "💞 DilSeDynamic", "👑 CodeKaAsliRaja", "💫 TechWalaMagic", "😎 SwagWalaScript", "🎯 KamalKaDesign"
];

const typingDelay = 150;
const erasingDelay = 100;
const newWordDelay = 1500;
let wordIndex = 0;
let charIndex = 0;
let typingActive = false;

function type() {
  if (!typingActive) return;
  if (charIndex < words[wordIndex].length) {
    if (!cursor.classList.contains("typing")) cursor.classList.add("typing");
    typedTextSpan.textContent += words[wordIndex].charAt(charIndex);
    charIndex++;
    setTimeout(type, typingDelay);
  } else {
    cursor.classList.remove("typing");
    setTimeout(erase, newWordDelay);
  }
}

function erase() {
  if (!typingActive) return;
  if (charIndex > 0) {
    if (!cursor.classList.contains("typing")) cursor.classList.add("typing");
    typedTextSpan.textContent = words[wordIndex].substring(0, charIndex - 1);
    charIndex--;
    setTimeout(erase, erasingDelay);
  } else {
    cursor.classList.remove("typing");
    wordIndex++;
    if (wordIndex >= words.length) wordIndex = 0;
    setTimeout(type, typingDelay + 500);
  }
}


startBtn.addEventListener("click", () => {
  if (!typingActive) {
    typingActive = true;
    startBtn.style.display = "none"; 
    setTimeout(type, 500);
  }
});