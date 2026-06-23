const textInput = document.getElementById("textInput");

const wordsEl = document.getElementById("words");
const charactersEl = document.getElementById("characters");
const charactersNoSpacesEl = document.getElementById("charactersNoSpaces");
const sentencesEl = document.getElementById("sentences");
const paragraphsEl = document.getElementById("paragraphs");
const readingTimeEl = document.getElementById("readingTime");

const copyBtn = document.getElementById("copyBtn");
const clearBtn = document.getElementById("clearBtn");

function updateStats() {

  const text = textInput.value;

  // عدد الكلمات
  const words = text.trim()
    ? text.trim().split(/\s+/).length
    : 0;

  // عدد الحروف
  const characters = text.length;

  // عدد الحروف بدون مسافات
  const charactersNoSpaces =
    text.replace(/\s/g, "").length;

  // عدد الجمل
  const sentences =
    text.trim()
      ? text.split(/[.!؟?]+/)
          .filter(sentence => sentence.trim().length > 0)
          .length
      : 0;

  // عدد الفقرات
  const paragraphs =
    text.trim()
      ? text.split(/\n+/)
          .filter(paragraph => paragraph.trim().length > 0)
          .length
      : 0;

  // وقت القراءة (200 كلمة بالدقيقة)
  const readingMinutes =
    Math.max(1, Math.ceil(words / 200));

  wordsEl.textContent = words;
  charactersEl.textContent = characters;
  charactersNoSpacesEl.textContent = charactersNoSpaces;
  sentencesEl.textContent = sentences;
  paragraphsEl.textContent = paragraphs;
  readingTimeEl.textContent =
    words === 0
      ? "0 دقيقة"
      : readingMinutes + " دقيقة";
}

textInput.addEventListener(
  "input",
  updateStats
);

copyBtn.addEventListener(
  "click",
  async () => {

    if (!textInput.value.trim()) {

      alert("لا يوجد نص للنسخ");

      return;
    }

    try {

      await navigator.clipboard.writeText(
        textInput.value
      );

      copyBtn.textContent = "تم النسخ ✓";

      setTimeout(() => {

        copyBtn.textContent = "نسخ النص";

      }, 2000);

    } catch {

      alert("تعذر نسخ النص");
    }
  }
);

clearBtn.addEventListener(
  "click",
  () => {

    textInput.value = "";

    updateStats();
  }
);

// تشغيل أولي
updateStats();
