/* =================================
   WASEL APPLICATION
================================= */

"use strict";


/* =================================
   TRANSLATIONS
================================= */

const translations = {

  ar: {

    nav_home: "الرئيسية",
    nav_translator: "المترجم",
    nav_about: "من نحن",
    nav_try: "جرّب واصل",

    eyebrow: "ترجمة صوتية أقرب إلى الحوار",

    hero_title: "خلّي الكلام يوصل.<br><em>بلا حواجز.</em>",

    hero_lead:
      "واصل يهدف إلى تحويل المحادثات والاجتماعات إلى تجربة مفهومة بلغتك، مع ترجمة صوتية مستمرة تحافظ على سير الحوار.",

    hero_cta: "استكشف تجربة واصل",
    hero_more: "اكتشف قصتنا",

    hero_note:
      "نبدأ بالعربية والإنجليزية، ونبني الطريق للتواصل بلغات أكثر.",

    visual_live: "الكلام يتحرّك",
    visual_ar: "بالعربية",
    visual_ar_text: "خلّينا نبدأ من الفكرة.",
    visual_caption: "المعنى يعبر. والحوار يستمر.",

    principle_1: "استمرارية الحوار",
    principle_2: "المعنى قبل الحرف",
    principle_3: "لغتك كما تتحدثها",

    workspace_kicker: "مساحة الترجمة",
    workspace_title: "مساحة واحدة، <em>لغتان أقرب.</em>",

    workspace_desc:
      "هذه معاينة لواجهة واصل. محرك الترجمة المباشرة سيُربط بعد استكمال الاختبارات التقنية.",

    prototype: "معاينة تصميم",

    source_language: "لغة الكلام",
    target_language: "لغة الترجمة",

    not_connected: "غير متصل بمحرك الترجمة",

    original_speech: "الكلام الأصلي",
    translation: "الترجمة",

    source_placeholder: "سيظهر الكلام الذي يلتقطه واصل هنا…",
    target_placeholder: "Your translation will appear here…",

    listening_placeholder: "بانتظار بدء الجلسة",
    translation_placeholder: "بانتظار الترجمة",

    privacy_note: "لا يتم تسجيل صوتك في هذه المعاينة.",

    preview_button: "ابدأ الاستماع",

    under_card:
      "هذه النسخة تعرض التصميم والتفاعل الأساسي فقط، ولا تدّعي تقديم ترجمة صوتية حية قبل ربط المحرك واختباره.",

    why_kicker: "لماذا واصل؟",

    why_title:
      "التواصل لا يجب أن<br><em>يتوقف عند اللغة.</em>",

    feature_1_title: "حوار مستمر",

    feature_1_desc:
      "الفكرة أن تتابع الحديث دون انتظار انتهاء كل جملة أو مقاطعة المتحدث.",

    feature_2_title: "المعنى والسياق",

    feature_2_desc:
      "نسعى إلى ترجمة تنقل المقصود بصورة طبيعية، لا إلى استبدال الكلمات كلمةً بكلمة.",

    feature_3_title: "لهجات حقيقية",

    feature_3_desc:
      "نولي اللهجات العربية اهتمامًا خاصًا، لأن الناس لا يتحدثون دائمًا بالفصحى.",

    closing_kicker: "كل حوار يستحق أن يُفهم",

    closing_title:
      "خلّي اللغة مساحة لقاء،<br>مو مسافة بين الناس.",

    closing_button: "تعرّف على واصل",

    footer_line:
      "واصل مشروع ناشئ، نبني فيه تجربة تجعل فهم بعضنا أسهل.",

    about_kicker: "قصتنا ورؤيتنا",

    about_title:
      "لأن العالم أوسع<br><em>من لغة واحدة.</em>",

    about_lead:
      "واصل مشروع ناشئ يعمل على تطوير تجربة ترجمة صوتية فورية، تساعد الناس على فهم بعضهم والتواصل بصورة أكثر طبيعية، مهما اختلفت لغاتهم.",

    story_label: "الفكرة",

    story_title:
      "التواصل أسهل عندما<br><em>نفهم بعضنا.</em>",

    story_text:
      "كثيراً ما تصبح اللغة حاجزاً أمام المشاركة في اجتماع، أو متابعة محاضرة، أو الدخول في حوار مع أشخاص من خلفيات مختلفة.\n\nواصل انطلق من هذه المشكلة، بهدف تطوير أداة تستمع إلى الكلام بلغته الأصلية وتقدم ترجمته بصورة مستمرة، حتى يتمكن المستخدم من متابعة الحوار دون الحاجة إلى مترجم بشري في كل مرة.",

    mission_title:
      "أن نجعل فهم الآخرين<br>أكثر سهولة.",

    mission_text:
      "نعمل على بناء تجربة ترجمة صوتية تجمع بين الدقة والاستمرارية وسهولة الاستخدام، وتراعي اختلاف اللهجات والسياقات.",

    vision_title:
      "عالم تتجاوز فيه<br>المحادثات حدود اللغة.",

    vision_text:
      "نطمح إلى أن يصبح التواصل بلغات مختلفة تجربة متاحة للجميع، وليست امتيازاً لمن يستطيع تحمل تكلفتها.",

    values_kicker: "ما الذي يوجهنا؟",
    values_title: "مبادئ نبني عليها <em>واصل.</em>",

    value_1_title: "الدقة",
    value_1_text: "نقل المعنى والسياق بأكبر قدر ممكن من الوضوح.",

    value_2_title: "الاستمرارية",
    value_2_text: "تجربة تواكب سير المحادثة ولا تجعل الترجمة عائقاً جديداً.",

    value_3_title: "التنوع اللغوي",
    value_3_text: "الاهتمام باللغة كما يستخدمها الناس فعلياً، بما فيها اللهجات.",

    value_4_title: "إمكانية الوصول",
    value_4_text: "السعي إلى تقديم تجربة مفيدة بتكلفة منخفضة.",

    development_label: "رحلة التطوير",
    development_title: "نحن في بداية الطريق.",

    development_text:
      "واصل مشروع ناشئ وقيد التطوير. نعمل على اختبار تقنياته وتحسين تجربة استخدامه خطوة بخطوة، بدءاً من العربية والإنجليزية، مع طموح للتوسع مستقبلاً.",

    development_status: "قيد التطوير",

    contact_kicker: "تواصل معنا",

    contact_title:
      "لديك فكرة أو ملاحظة؟<br><em>يسعدنا أن نسمعها.</em>",

    contact_text:
      "نرحب بالاقتراحات والاستفسارات والمهتمين برحلة تطوير واصل.",

    contact_button: "راسلنا",

    contact_note:
      "عنوان البريد المعروض تجريبي، ويجب استبداله ببريد المشروع الفعلي قبل النشر."

  },


  en: {

    nav_home: "Home",
    nav_translator: "Translator",
    nav_about: "About us",
    nav_try: "Explore Wasel",

    eyebrow: "A more natural way to translate speech",

    hero_title:
      "Let every word<br><em>reach its meaning.</em>",

    hero_lead:
      "Wasel aims to make conversations and meetings easier to follow in your language through continuous speech translation that keeps the conversation moving.",

    hero_cta: "Explore Wasel",
    hero_more: "Discover our story",

    hero_note:
      "Starting with Arabic and English, with more languages in our sights.",

    visual_live: "Speech in motion",
    visual_ar: "IN ARABIC",
    visual_ar_text: "Let’s start with the idea.",
    visual_caption: "Meaning travels. Conversation continues.",

    principle_1: "Continuous conversation",
    principle_2: "Meaning over literal words",
    principle_3: "Language as people speak it",

    workspace_kicker: "Translation workspace",

    workspace_title:
      "One space. <em>Two languages, closer.</em>",

    workspace_desc:
      "This is a preview of the Wasel interface. The live translation engine will be connected after technical testing.",

    prototype: "Design preview",

    source_language: "Spoken language",
    target_language: "Translation language",

    not_connected: "Translation engine not connected",

    original_speech: "Original speech",
    translation: "Translation",

    source_placeholder:
      "Speech captured by Wasel will appear here…",

    target_placeholder:
      "Your translation will appear here…",

    listening_placeholder: "Waiting for a session",
    translation_placeholder: "Waiting for translation",

    privacy_note:
      "Your voice is not recorded in this preview.",

    preview_button: "Start Listening",

    under_card:
      "This version demonstrates the interface only. Live speech translation will be available after the engine is connected and tested.",

    why_kicker: "Why Wasel?",

    why_title:
      "Communication should<br><em>never stop at language.</em>",

    feature_1_title: "Continuous conversation",

    feature_1_desc:
      "Follow the conversation without having to wait for every sentence to end or interrupt the speaker.",

    feature_2_title: "Meaning and context",

    feature_2_desc:
      "We aim for natural translations that convey what people mean, not just replace words one by one.",

    feature_3_title: "Real-world dialects",

    feature_3_desc:
      "Arabic dialects matter to us because people do not always speak in formal Arabic.",

    closing_kicker: "Every conversation deserves to be understood",

    closing_title:
      "Let language bring people together,<br>not keep them apart.",

    closing_button: "Discover Wasel",

    footer_line:
      "Wasel is an early-stage project building a more accessible way to understand one another.",

    about_kicker: "Our story and vision",

    about_title:
      "Because the world is bigger<br><em>than one language.</em>",

    about_lead:
      "Wasel is an early-stage project developing a real-time speech translation experience to help people understand one another and communicate more naturally across languages.",

    story_label: "The idea",

    story_title:
      "Communication gets easier<br><em>when we understand each other.</em>",

    story_text:
      "Language can become a barrier to joining a meeting, following a lecture, or having a conversation with people from different backgrounds.\n\nWasel grew out of this problem. Its goal is to develop a tool that listens to speech in its original language and continuously provides a translation, helping people follow conversations without relying on a human interpreter every time.",

    mission_title:
      "Making it easier<br>to understand one another.",

    mission_text:
      "We are building a speech translation experience focused on accuracy, continuity, and ease of use, while taking dialects and context into account.",

    vision_title:
      "A world where conversations<br>go beyond language barriers.",

    vision_text:
      "We envision communication across languages becoming accessible to everyone, not just those who can afford expensive services.",

    values_kicker: "What guides us?",
    values_title: "The principles behind <em>Wasel.</em>",

    value_1_title: "Accuracy",
    value_1_text: "Conveying meaning and context as clearly as possible.",

    value_2_title: "Continuity",
    value_2_text: "An experience that follows the conversation instead of becoming another interruption.",

    value_3_title: "Linguistic diversity",
    value_3_text: "Respecting language as people actually use it, including dialects.",

    value_4_title: "Accessibility",
    value_4_text: "Working towards a useful experience at a low cost.",

    development_label: "Our development journey",
    development_title: "We are just getting started.",

    development_text:
      "Wasel is an early-stage project under development. We are testing its technologies and improving the user experience step by step, starting with Arabic and English, with plans to expand in the future.",

    development_status: "In development",

    contact_kicker: "Get in touch",

    contact_title:
      "Have an idea or feedback?<br><em>We would love to hear it.</em>",

    contact_text:
      "We welcome suggestions, questions, and anyone interested in the development of Wasel.",

    contact_button: "Email us",

    contact_note:
      "The displayed email address is a placeholder and must be replaced with the project's actual email before launch."

  }

};


/* =================================
   LANGUAGE MANAGEMENT
================================= */

const languageToggle =
  document.getElementById("languageToggle");

let currentLanguage =
  localStorage.getItem("wasel-language") || "ar";


function setLanguage(language) {

  if (!translations[language]) {
    language = "ar";
  }

  currentLanguage = language;

  document.documentElement.lang = language;

  document.documentElement.dir =
    language === "ar" ? "rtl" : "ltr";

  document.body.dir =
    language === "ar" ? "rtl" : "ltr";

  document.body.lang = language;


  document.querySelectorAll("[data-i18n]").forEach(element => {

    const key = element.dataset.i18n;

    const translatedText = translations[language][key];

    if (translatedText !== undefined) {
      element.innerHTML = translatedText;
    }

  });


  if (languageToggle) {

    languageToggle.textContent =
      language === "ar" ? "EN" : "AR";

  }


  localStorage.setItem("wasel-language", language);


  if (window.location.pathname.endsWith("about.html")) {

    document.title =
      language === "ar"
        ? "من نحن | واصل Wasel"
        : "About Us | Wasel";

  } else {

    document.title =
      language === "ar"
        ? "واصل | الكلام يوصل"
        : "Wasel | Let Meaning Connect";

  }

  updateButton();

}


/* =================================
   LANGUAGE BUTTON
================================= */

if (languageToggle) {

  languageToggle.addEventListener("click", () => {

    const nextLanguage =
      currentLanguage === "ar" ? "en" : "ar";

    setLanguage(nextLanguage);

  });

}


/* =================================
   TRANSLATOR LANGUAGE SELECTORS
================================= */

const sourceLanguage =
  document.getElementById("sourceLanguage");

const targetLanguage =
  document.getElementById("targetLanguage");

const swapLanguages =
  document.getElementById("swapLanguages");


function updateLanguageLabels() {

  if (!sourceLanguage || !targetLanguage) {
    return;
  }

  const sourceValue = sourceLanguage.value;
  const targetValue = targetLanguage.value;

  const names = {

    ar: {
      ar: "العربية",
      en: "الإنجليزية"
    },

    en: {
      ar: "Arabic",
      en: "English"
    }

  };

  const sourcePanel =
    document.getElementById("sourcePanelLang");

  const targetPanel =
    document.getElementById("targetPanelLang");


  if (sourcePanel) {

    sourcePanel.textContent =
      names[currentLanguage][sourceValue];

  }

  if (targetPanel) {

    targetPanel.textContent =
      names[currentLanguage][targetValue];

  }

}


if (sourceLanguage && targetLanguage) {

  sourceLanguage.addEventListener(
    "change",
    updateLanguageLabels
  );

  targetLanguage.addEventListener(
    "change",
    updateLanguageLabels
  );

}


if (swapLanguages && sourceLanguage && targetLanguage) {

  swapLanguages.addEventListener("click", () => {

    const oldSource = sourceLanguage.value;

    sourceLanguage.value = targetLanguage.value;

    targetLanguage.value = oldSource;

    updateLanguageLabels();

  });

}


/* =================================
   LIVE SPEECH RECOGNITION
================================= */

const previewButton =
  document.getElementById("previewButton");

const demoMessage =
  document.getElementById("demoMessage");

const sourcePreview =
  document.getElementById("sourcePreview");

const targetPreview =
  document.getElementById("targetPreview");


const SpeechRecognition =
  window.SpeechRecognition ||
  window.webkitSpeechRecognition;

let recognition = null;
let isListening = false;
let shouldListen = false;
let isStarting = false;


function updateButton() {

  if (!previewButton) return;

  if (currentLanguage === "ar") {

    previewButton.textContent = shouldListen
      ? "إيقاف الاستماع"
      : "ابدأ الاستماع";

  } else {

    previewButton.textContent = shouldListen
      ? "Stop Listening"
      : "Start Listening";

  }

}


function startRecognition() {

  if (!shouldListen || isStarting || isListening) {
    return;
  }

  try {

    isStarting = true;
    recognition.start();

  } catch (error) {

    isStarting = false;

    if (error.name !== "InvalidStateError") {

      demoMessage.hidden = false;

      demoMessage.textContent =
        "تعذر بدء الاستماع: " + error.message;

    }

  }

}


if (previewButton && sourcePreview && demoMessage) {

  if (!SpeechRecognition) {

    demoMessage.hidden = false;

    demoMessage.textContent =
      "المتصفح لا يدعم خاصية التعرف على الكلام.";

  } else {

    recognition = new SpeechRecognition();

    recognition.continuous = true;
    recognition.interimResults = true;


    recognition.onstart = () => {

      isStarting = false;
      isListening = true;

      updateButton();

      demoMessage.hidden = false;

      demoMessage.textContent =
        "الميكروفون يعمل، تحدث الآن.";

    };


    recognition.onresult = (event) => {

      let finalText = "";
      let interimText = "";

      for (let i = 0; i < event.results.length; i++) {

        const transcript =
          event.results[i][0].transcript;

        if (event.results[i].isFinal) {

          finalText += transcript + " ";

        } else {

          interimText += transcript;

        }

      }

      sourcePreview.textContent =
        finalText + interimText;

    };


    recognition.onerror = (event) => {

      demoMessage.hidden = false;

      demoMessage.textContent =
        "حدث خطأ: " + event.error;

      if (
        event.error === "not-allowed" ||
        event.error === "service-not-allowed" ||
        event.error === "audio-capture"
      ) {

        shouldListen = false;
        updateButton();

      }

    };


    recognition.onend = () => {

      isListening = false;
      isStarting = false;

      if (shouldListen) {

        setTimeout(() => {
          startRecognition();
        }, 500);

      } else {

        updateButton();

      }

    };


    previewButton.addEventListener("click", () => {

      if (shouldListen) {

        shouldListen = false;

        recognition.stop();

        updateButton();

        demoMessage.textContent =
          "تم إيقاف الاستماع.";

        return;

      }

      recognition.lang =
        sourceLanguage.value === "ar"
          ? "ar"
          : "en-US";

      sourcePreview.textContent = "";

      shouldListen = true;

      updateButton();

      startRecognition();

    });

  }

}


/* =================================
   FOOTER YEAR
================================= */

const yearElement =
  document.getElementById("year");

if (yearElement) {

  yearElement.textContent =
    new Date().getFullYear();

}


/* =================================
   INITIALIZE
================================= */

setLanguage(currentLanguage);

updateLanguageLabels();
updateButton();

تنبيه تقني: إعادة التشغيل التلقائي محاولة لاستمرار الاستماع، وليست ضمانًا أن المتصفح سيبقي الميكروفون مفتوحًا بلا انقطاع. وقد تظهر أخطاء من خدمة التعرف نفسها.

بعد الحفظ، اختبري التوقف والصمت ثم الكلام مجددًا. ولا نعتبر مشكلة دقة العربية محلولة بهذا التعديل.
