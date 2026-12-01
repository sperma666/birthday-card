const startButton = document.querySelector("#startButton");
const backgroundMusic = document.querySelector("#backgroundMusic");
backgroundMusic.volume = 0.8;
let currentMusicCharacter = null;

const characterMusic = {
  goth: "assets/audio/3goth.mp3",
  pasha: "assets/audio/2pasha.mp3",
  king: "assets/audio/4king.mp3"
};
const characterMusicStart = {
  goth: 0,
  pasha: 24,
  king: 0
};

function playCharacterMusic(characterKey) {
  if (currentMusicCharacter === characterKey) return;

  currentMusicCharacter = characterKey;

  backgroundMusic.src = characterMusic[characterKey];
  backgroundMusic.load();

  backgroundMusic.addEventListener("loadedmetadata", function () {
    backgroundMusic.currentTime = characterMusicStart[characterKey];

    backgroundMusic.play().catch(error => {
      console.log("Ошибка воспроизведения:", error);
    });
  }, { once: true });
}
const startScreen = document.querySelector("#startScreen");
const chapterOne = document.querySelector("#chapterOne");
const dialogue = document.querySelector("#dialogue");
const dialogueText = document.querySelector("#dialogueText");
const continueHint = document.querySelector("#continueHint");
const nextChapter = document.querySelector("#nextChapter");
const characterStage = document.querySelector(".character-stage");

const lines = [
  "Так-так-так...",
  "Кто сегодня стал на год легендарнее?",
  "С днём рождения! Желаю, чтобы каждый день приносил повод улыбнуться.",
  "Пусть рядом будут классные люди, а удача буквально ходит за тобой по пятам.",
  "Желаю побольше ярких моментов, исполнения желаний и всего самого крутого!",
  "А",
  "ЕЩЕ...",
  "Твой главный подарок находится по адресу:",
  "улица Пятая...",
  "ТВОЯ МАМА ПУЗАТАЯ!",
  "АХПАХХАПХХАПХ",
  "U MAD?",
];

let lineIndex = 0;
let typing = false;
let typeTimer;

function showLine() {
  clearInterval(typeTimer);
  const line = lines[lineIndex];
  dialogueText.textContent = "";
  continueHint.classList.remove("hidden");
  typing = true;
  let charIndex = 0;
  typeTimer = setInterval(() => {
    dialogueText.textContent += line[charIndex];
    charIndex += 1;
    if (charIndex >= line.length) {
      clearInterval(typeTimer);
      typing = false;
      if (lineIndex === lines.length - 1) {
        continueHint.classList.add("hidden");
        characterStage.classList.add("celebrate");
        nextChapter.classList.remove("hidden");
      }
    }
  }, 38);
}

function advanceDialogue() {
  if (nextChapter.classList.contains("hidden") === false) return;
  if (typing) {
    clearInterval(typeTimer);
    dialogueText.textContent = lines[lineIndex];
    typing = false;
    return;
  }
  if (lineIndex < lines.length - 1) {
    lineIndex += 1;
    showLine();
  }
}

startButton.addEventListener("click", () => {
backgroundMusic.currentTime = 93;
  backgroundMusic.play().catch(error => {
    console.log("Не удалось запустить музыку:", error);
  });

  startScreen.classList.add("hidden");
  chapterOne.classList.remove("hidden");
  showLine();
});

dialogue.addEventListener("click", advanceDialogue);
dialogue.addEventListener("keydown", (event) => {
  if (event.key === "Enter" || event.key === " ") {
    event.preventDefault();
    advanceDialogue();
  }
});

const chapterTwo = document.querySelector("#chapterTwo");
const chapterTwoDialogue = document.querySelector("#chapterTwoDialogue");
const chapterTwoText = document.querySelector("#chapterTwoText");
const speakerName = document.querySelector("#speakerName");
const chapterTwoHint = document.querySelector("#chapterTwoHint");
const toGiftButton = document.querySelector("#toGiftButton");
const castMembers = [...document.querySelectorAll(".cast-member")];

const characterLines = [
  { who: "3goth2002", key: "goth", lines: [
    "С днём рождения, братан!",
    "Да не братан ты мне...",
    "СЕСТРИЦА!!!",
    "Желаю много чикенбургеров тебе.",
    "Будь рокстар и ТИПО ПОХУЙ ТЕБЕ!",
    "ФЛЕКСА ТАМ ПОБОЛЬШЕ...",
    "СВЕГА ЖЕЛАТЕЛЬНО ТОЖЕ",
    "НУ И ЧТО БЫ В ЭТОТ ДЕНЬ...",
    "НЕ ПОВТОРИЛАСЬ ТАГАНСКАЯ 2"
  ]},
  { who: "Паша Техник", key: "pasha", lines: [
    "ЙОУ....",
    "СТАРЫЙ БОГ ЗДЕСЬ",
    "ШУЧУ Я ПРОСТО ОБЪЕБАННЫЙ",
    "Я БЛЯ УМЕР КАРОЧЕ...",
    "НО СКАЗАЛИ НАДО С ДР БРАТКА ПОЗДРАВИТЬ, ВОТ Я И РЕССНУЛСЯ",
    "НУ ЧЕ ТАМ БЛЯ СКАЗАТЬ ТО...",
    "ЖЕЛАЮ КСАНАКСА ТАМ ВМАЗАТЬСЯ ШИРИВОМ...",
    "НО НЕ КАК ЛИЛ ПИП ЧТО БЫ...",
    "НЕ ЛИЛ РИПНУЛАСЬ ЧТО БЫ...",
    "НУ ВСЕ КАРОЧЕ...",
    "ПОЙДУ ТРАХНУ ПИДОРАСИКА",
    "ВСЕМ ББ, БТВ"

  ]},
  { who: "Королевский XVII", key: "king", lines: [
    "ЕБАТЬ",
    "Я РЕАЛЬНО КОМПЬЮТЕР ИЗ ПЛОТИ И КРОВИ...",
    "МЕНЯ СОЗДАЛ ГПТ...",
    "А БОЛЬШОЙ ЕГОР ЗАГРУЗИЛ МОЙ МОЗГ",
    "ЖЕЛАЮ ЧТО БЫ ТЫ БЫЛА БЕЛЫЙ ПАРЕНЬ С МОЗГАМИ",
    "ЧТО БЫ ДЕНЬГИ ЛЮБИЛИ, ОБНИМАЛИ",
    "Желаю, чтобы вместо улицы у тебя был подиум.",
    "Чтобы дом был бутик!",
    "И ТИПО ЕДЖИ ЯМОМОТО",
  ]}
];

let characterIndex = 0;
let characterLineIndex = 0;
let chapterTwoTyping = false;
let chapterTwoTimer;

function showCharacterLine() {
  clearInterval(chapterTwoTimer);
  const character = characterLines[characterIndex];
  playCharacterMusic(character.key);
  const line = character.lines[characterLineIndex];
  speakerName.textContent = character.who.toUpperCase();
  castMembers.forEach(member => member.classList.toggle("active", member.dataset.character === character.key));
  chapterTwoText.textContent = "";
  chapterTwoHint.classList.remove("hidden");
  chapterTwoTyping = true;
  let i = 0;
  chapterTwoTimer = setInterval(() => {
    chapterTwoText.textContent += line[i++];
    if (i >= line.length) {
      clearInterval(chapterTwoTimer);
      chapterTwoTyping = false;
      if (characterIndex === characterLines.length - 1 && characterLineIndex === character.lines.length - 1) {
        chapterTwoHint.classList.add("hidden");
        toGiftButton.classList.remove("hidden");
      }
    }
  }, 34);
}

function advanceCharacterDialogue() {
  if (!toGiftButton.classList.contains("hidden")) return;
  if (chapterTwoTyping) {
    clearInterval(chapterTwoTimer);
    chapterTwoText.textContent = characterLines[characterIndex].lines[characterLineIndex];
    chapterTwoTyping = false;
    return;
  }
  const current = characterLines[characterIndex];
  if (characterLineIndex < current.lines.length - 1) {
    characterLineIndex++;
  } else if (characterIndex < characterLines.length - 1) {
    characterIndex++;
    characterLineIndex = 0;
  }
  showCharacterLine();
}

nextChapter.addEventListener("click", () => {
  alert("ОБРАБОТЧИК КНОПКИ РАБОТАЕТ!");
  console.log("КНОПКА НАЖАТА");
  console.log("chapterTwo:", chapterTwo);

  chapterOne.classList.add("hidden");
  chapterTwo.classList.remove("hidden");

  console.log("Класс hidden удалён:", chapterTwo.classList.contains("hidden"));

  characterIndex = 0;
  characterLineIndex = 0;
  showCharacterLine();
});

chapterTwoDialogue.addEventListener("click", advanceCharacterDialogue);
chapterTwoDialogue.addEventListener("keydown", event => {
  if (event.key === "Enter" || event.key === " ") {
    event.preventDefault();
    advanceCharacterDialogue();
  }
});
// ПЕРЕХОД К ТРЕТЬЕЙ ГЛАВЕ

const chapterThree = document.querySelector("#chapterThree");

toGiftButton.addEventListener("click", () => {
  chapterTwo.classList.add("hidden");
  chapterThree.classList.remove("hidden");
});


// ОТКРЫТИЕ ПОДАРКА

const giftChestButton = document.querySelector("#giftChestButton");
const giftHint = document.querySelector("#giftHint");
const giftIntro = document.querySelector("#giftIntro");
const finalMessage = document.querySelector("#finalMessage");

giftChestButton.addEventListener("click", () => {
  if (giftChestButton.classList.contains("is-open")) return;

  giftChestButton.classList.add("is-open");

  giftHint.classList.add("hidden");
  giftIntro.classList.add("hidden");

  setTimeout(() => {
    finalMessage.classList.remove("hidden");
    finalMessage.classList.add("show-message");
  }, 900);
});
