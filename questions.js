(() => {
  const data = window.STUDY_HUB_LIBRARY_DATA;
  const subjectSelect = document.querySelector("#qaSubject");
  const search = document.querySelector("#qaSearch");
  const chapterList = document.querySelector("#qaChapterList");
  const empty = document.querySelector("#qaEmpty");
  const summariesHi = {
    "Mathematics": {
      "Real Numbers": "इस अध्याय में संख्या पद्धति, यूक्लिड विभाजन एल्गोरिथ्म और अभाज्य गुणनखंडन पढ़ते हैं।",
      "Polynomials": "बहुपद के शून्यकों और शून्यकों तथा गुणांकों के संबंध को समझते हैं।",
      "Pair of Linear Equations": "दो रैखिक समीकरणों को ग्राफ़ीय और बीजगणितीय तरीकों से हल करना सीखते हैं।",
      "Quadratic Equations": "मानक रूप, गुणनखंडन और द्विघात सूत्र से द्विघात समीकरण हल करना सीखते हैं।",
      "Arithmetic Progressions": "अंकगणितीय श्रेणी का nवाँ पद और पहले n पदों का योग पढ़ते हैं।"
    },
    "Science": {
      "Chemical Reactions and Equations": "रासायनिक अभिक्रियाओं के प्रकार, संतुलित समीकरण और ऑक्सीकरण-अपचयन पढ़ते हैं।",
      "Acids, Bases and Salts": "सूचक, pH पैमाना और सामान्य लवणों के गुण समझते हैं।",
      "Life Processes": "पोषण, श्वसन, परिवहन और उत्सर्जन जैसी जीवन प्रक्रियाएँ पढ़ते हैं।",
      "Light – Reflection and Refraction": "किरण आरेख, दर्पण, लेंस और प्रतिबिंब निर्माण का अध्ययन करते हैं।",
      "Electricity": "विद्युत धारा, विभवांतर, प्रतिरोध और ओम का नियम समझते हैं।"
    },
    "Social Science": {
      "The Rise of Nationalism in Europe": "राष्ट्रवाद के विकास और राष्ट्र-राज्यों के निर्माण की प्रक्रिया का अध्ययन करते हैं।",
      "Resources and Development": "संसाधन नियोजन, भूमि उपयोग और मृदा संरक्षण के विचार समझते हैं।",
      "Power Sharing": "लोकतंत्र में सत्ता की साझेदारी के महत्व को समझते हैं।",
      "Development": "आय, सार्वजनिक सुविधाओं और सतत विकास के विचारों का अध्ययन करते हैं।"
    },
    "English": {
      "A Letter to God": "यह कहानी विश्वास, आशा और मानवीय दयालुता के बारे में है।",
      "Nelson Mandela: Long Walk to Freedom": "यह पाठ स्वतंत्रता, साहस और समानता के विचारों पर केंद्रित है।",
      "Two Stories About Flying": "इन कहानियों में आत्मविश्वास, डर और चुनौतियों पर काबू पाने की बात है।"
    },
    "Information Technology": {
      "Digital Documentation": "दस्तावेज़ की शैलियों, फ़ॉर्मेटिंग और डिज़ाइन का अभ्यास करते हैं।",
      "Electronic Spreadsheet": "स्प्रेडशीट में सूत्रों, फ़ंक्शनों और डेटा विश्लेषण का उपयोग सीखते हैं।"
    }
  };
  const questionTemplates = [
    ["What is the main focus of this chapter?", "इस अध्याय का मुख्य विषय क्या है?"],
    ["Which important ideas should you revise?", "इस अध्याय के किन मुख्य विचारों को दोहराना चाहिए?"],
    ["What should you be able to explain after studying it?", "इस अध्याय को पढ़ने के बाद आप क्या समझा सकेंगे?"],
    ["How would you describe the chapter's key takeaway?", "इस अध्याय की मुख्य सीख आप कैसे बताएँगे?"],
    ["Give a short revision summary of the chapter.", "इस अध्याय का संक्षिप्त पुनरावलोकन दीजिए।"]
  ];
  const cbseResources = {
    "Mathematics": "https://cbseacademic.nic.in/web_material/CurriculumMain27/SecPart1/Maths_SecP1X_2026-27.pdf",
    "Science": "https://cbseacademic.nic.in/web_material/CurriculumMain27/SecPart1/Science_SecP1_2026-27.pdf",
    "Social Science": "https://cbseacademic.nic.in/web_material/CurriculumMain27/SecPart1/SocialScience_SecP1X_2026-27.pdf",
    "English": "https://cbseacademic.nic.in/web_material/CurriculumMain27/SecPart1/English_LL_SecP1_2026-27.pdf",
    "Hindi": "https://cbseacademic.nic.in/web_material/CurriculumMain27/SecPart1/Hindi_B_SecP1_2026-27.pdf",
    "Information Technology": "https://cbseacademic.nic.in/web_material/Curriculum27/Sec/402-IT-X.pdf"
  };

  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, (char) => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    })[char]);
  }

  function render() {
    const subject = subjectSelect.value;
    const chapters = data["10"][subject] || [];
    const term = search.value.trim().toLocaleLowerCase();
    const matches = chapters.filter(([name, description]) =>
      `${name} ${description}`.toLocaleLowerCase().includes(term));

    document.querySelector("#qaSubjectTitle").textContent = subject;
    document.querySelector("#qaChapterCount").textContent = `${matches.length} chapters`;
    chapterList.innerHTML = matches.map(([name, description]) => {
      const summaryHi = summariesHi[subject]?.[name] || `इस अध्याय में ${name} के मुख्य विचारों का अध्ययन करते हैं।`;
      const questions = questionTemplates.map(([questionEn, questionHi], index) => `
        <article class="qa-pair">
          <p class="qa-question"><span class="qa-label">Q${index + 1} · EN</span> ${questionEn}</p>
          <p class="qa-answer"><span class="qa-label">A · EN</span> ${escapeHtml(description)}</p>
          <p class="qa-question"><span class="qa-label">प्र${index + 1} · HI</span> ${questionHi}</p>
          <p class="qa-answer" lang="hi"><span class="qa-label">उ · HI</span> ${escapeHtml(summaryHi)}</p>
        </article>`).join("");
      return `<article class="qa-chapter-card">
        <h3>${escapeHtml(name)}</h3>
        <div>${questions}</div>
        <a class="qa-resource" href="${cbseResources[subject] || "https://cbseacademic.nic.in/curriculum_2027.html"}" target="_blank" rel="noopener noreferrer">Open official CBSE Class 10 ${escapeHtml(subject)} resource ↗</a>
      </article>`;
    }).join("");
    empty.classList.toggle("hidden", matches.length > 0);
  }

  subjectSelect.innerHTML = Object.keys(data["10"]).map((subject) =>
    `<option value="${escapeHtml(subject)}">${escapeHtml(subject)}</option>`).join("");
  subjectSelect.addEventListener("change", render);
  search.addEventListener("input", render);

  const tabs = [
    [document.querySelector("#class10Tab"), document.querySelector("#class10Panel")],
    [document.querySelector("#class12Tab"), document.querySelector("#class12Panel")]
  ];
  tabs.forEach(([tab, panel]) => tab.addEventListener("click", () => {
    tabs.forEach(([otherTab, otherPanel]) => {
      const active = otherTab === tab;
      otherTab.classList.toggle("active", active);
      otherTab.setAttribute("aria-selected", String(active));
      otherPanel.classList.toggle("hidden", !active);
    });
  }));
  render();
})();
