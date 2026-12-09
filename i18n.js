(() => {
  const root = document.documentElement;
  const defaultLanguage = "en";
  const storageKey = "yunxiang-homepage-language";
  const languageSwitch = document.querySelector(".language-switch");
  const languageButtons = [...languageSwitch.querySelectorAll("[data-language]")];

  // English entries come from the static HTML so the fallback and translations stay in sync.
  const translations = {
    en: Object.create(null),
    "zh-CN": {
      siteTitle: "束云翔｜个人学术主页",
      description: "束云翔的个人学术主页。我目前就读于香港理工大学航空工程学（荣誉）工学士课程，研究方向涵盖运筹学、交通运输和随机优化。",
      author: "束云翔（Yunxiang SHU）",
      name: "束云翔",
      nameSuffix: "（Yunxiang SHU）",
      nameSuffixLang: "en",
      primaryNav: "主导航",
      nightMode: "夜间模式",
      switchToNight: "切换至夜间模式",
      switchToDay: "切换至日间模式",
      languageSelector: "语言选择",
      home: "首页",
      papers: "学术论文",
      selectedPapers: "代表性论文",
      education: "教育背景",
      experience: "科研经历",
      honours: "荣誉与奖项",
      email: "电子邮箱",
      scholar: "谷歌学术",
      portrait: "束云翔个人照片",
      // These five text segments surround four existing links, in their HTML order.
      intro: [
        "欢迎访问我的个人主页！我目前就读于",
        "航空工程学（荣誉）工学士课程，为本科四年级学生，并在",
        "的课题组担任兼职学生助理。此前，我曾参与",
        "领导的空中交通管理课题组的科研工作，并赴澳大利亚新南威尔士大学航空学院开展访问研究，师从",
        "。"
      ],
      polyu: "香港理工大学",
      wang: "王帅安教授",
      ng: "伍淦鸿教授",
      wu: "吴政隆博士",
      researchInterests: "我的研究主要集中于运筹学与交通运输的交叉领域，涵盖航空运输运营、低空交通、海运及物流系统等方向，重点研究不确定性下的数据驱动优化、随机规划及大规模精确求解算法。",
      uamTitle: "多机场系统中的城市空中交通接驳服务优化",
      uamMap: "粤港澳大湾区城市空中交通接驳服务网络示意图",
      lockerDroneTitle: "不确定需求下基于智能快递柜与无人机协同物流系统设计的末端配送网络优化",
      lockerDroneMap: "香港九龙地区智能快递柜与无人机协同物流网络示意图",
      degree: "香港理工大学 · 航空工程学（荣誉）工学士",
      degreeDates: "2023年至今",
      departmentGpa: "航空及民航工程学系 · GPA：",
      fleetDates: "2026年6月至今",
      fleetRole: "兼职学生助理，香港理工大学王帅安教授课题组",
      fleetResearch: "研究方向：面向随机运力部署的代表性需求学习。",
      urisDates: "2024年8月至2026年8月",
      urisRole: "本科生研究及创新计划（URIS）研究学生，香港理工大学",
      projectLabel: "研究项目：",
      urisProject: "不确定环境下基于智能快递柜与无人机协同物流系统规划的末端配送网络优化",
      projectIdOpen: "（",
      projectIdClose: "）。",
      urisSupervisor: "指导教师：伍淦鸿教授。",
      ratingLabel: "结题报告评级：",
      ratingPrefix: "优秀（",
      ratingSuffix: "）",
      ratingEnd: "。",
      unswDates: "2025年7月至9月",
      unswRole: "海外访学研究项目（Study Abroad Research Practicum），新南威尔士大学航空学院",
      unswResearch: "在吴政隆博士的指导下，开展多机场系统中的城市空中交通接驳服务优化研究。",
      stemDates: "2025年6月至8月",
      stemRole: "STEM 暑期实习生，香港理工大学",
      stemResearch: "开展城市空中交通系统优化及算法开发研究。",
      atmDates: "2024年2月至11月",
      atmRole: "兼职学生助理，香港理工大学空中交通管理课题组",
      atmResearch: "开展不确定需求下智能快递柜与无人机协同物流系统的随机优化研究。",
      governmentAward: "香港特别行政区政府奖学金，2025/26及2026/27学年",
      outstandingAward: "卓越学生奖（航空及民航工程学系），2026/27学年",
      urisAward: "2026年本科生研究及创新计划最佳研究项目奖（优异奖）",
      leungAward: "梁天培教授纪念奖学金，2025/26学年",
      sinopecAward: "中国石化“能源至净，生活至美”奖学金，2024/25及2025/26学年",
      urisScholarship: "本科生研究及创新计划奖学金，2024/25学年",
      presentationAward: "香港理工大学研究生学术会议最佳报告奖，2025年",
      deanAward: "院长嘉许名单，2023/24、2024/25及2025/26学年",
      ietAward: "英国工程技术学会（IET）奖，2024年",
      grantorLabel: "颁发机构：",
      grantorGovernment: "香港特别行政区政府",
      grantorSinopec: "中国石化及香港理工大学",
      grantorFaculty: "香港理工大学工程学院",
      grantorIet: "英国工程技术学会香港分会",
      footerName: "束云翔",
      updatedLabel: "最后更新："
    }
  };

  // Bind text, attributes, or direct text nodes without replacing nested links.
  const bindings = [];
  for (const element of document.querySelectorAll("[data-i18n]")) {
    for (const entry of element.dataset.i18n.split(/\s+/)) {
      const [key, target] = entry.split(":");
      if (target === "parts") {
        const nodes = [...element.childNodes].filter(node => node.nodeType === Node.TEXT_NODE);
        translations.en[key] = nodes.map(node => node.data);
        bindings.push({ key, update: parts => nodes.forEach((node, index) => { node.data = parts[index]; }) });
      } else if (target) {
        translations.en[key] = element.getAttribute(target);
        bindings.push({ key, update: value => element.setAttribute(target, value) });
      } else {
        translations.en[key] = element.textContent;
        bindings.push({ key, update: value => { element.textContent = value; } });
      }
    }
  }

  const languageSpecific = document.querySelectorAll("[data-i18n-only]");
  const updated = document.querySelector("footer time");
  const updatedDate = new Date(updated.dateTime + "-01T00:00:00Z");
  const header = document.querySelector(".site-header");
  const readingBlocks = document.querySelectorAll(
    "main h1, main h2, .intro-copy > p, .publication, #education li, .experience-list > li, .honours-list > li, footer"
  );

  function setLanguage(language, keepPosition = false) {
    const strings = translations[language];
    let readingBlock;
    let readingTop;
    if (keepPosition && window.scrollY > 0) {
      const readingLine = Math.max(0, header.getBoundingClientRect().bottom) + 16;
      readingBlock = [...readingBlocks].find(block => block.getBoundingClientRect().bottom > readingLine);
      readingTop = readingBlock?.getBoundingClientRect().top;
    }

    // Restore the same reading block ourselves, without a second browser scroll adjustment.
    if (readingBlock) root.style.overflowAnchor = "none";
    root.lang = language;
    for (const { key, update } of bindings) update(strings[key] ?? translations.en[key]);
    for (const element of languageSpecific) element.hidden = element.dataset.i18nOnly !== language;
    for (const button of languageButtons) {
      button.setAttribute("aria-pressed", String(button.dataset.language === language));
    }
    updated.textContent = new Intl.DateTimeFormat(language, {
      year: "numeric",
      month: "long",
      timeZone: "UTC"
    }).format(updatedDate);

    document.dispatchEvent(new Event("homepage:languagechange"));
    if (readingBlock) {
      window.scrollBy({ top: readingBlock.getBoundingClientRect().top - readingTop, behavior: "instant" });
      requestAnimationFrame(() => { root.style.overflowAnchor = ""; });
    }
  }

  let savedLanguage;
  try {
    savedLanguage = localStorage.getItem(storageKey);
  } catch {}
  setLanguage(Object.hasOwn(translations, savedLanguage) ? savedLanguage : defaultLanguage);
  languageSwitch.hidden = false;

  for (const button of languageButtons) {
    button.addEventListener("click", () => {
      const language = button.dataset.language;
      if (language === root.lang) return;
      setLanguage(language, true);
      try {
        localStorage.setItem(storageKey, language);
      } catch {}
    });
  }
})();
