const $ = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];
const data = {
  "10": {
    "Mathematics": [
      ["Real Numbers","Number systems, Euclid’s division algorithm and prime factorisation."],
      ["Polynomials","Zeros of a polynomial and the relationship between zeros and coefficients."],
      ["Pair of Linear Equations","Graphical and algebraic methods for solving two linear equations."],
      ["Quadratic Equations","Standard form, factorisation and the quadratic formula."],
      ["Arithmetic Progressions","Nth term and sum of the first n terms of an AP."]
    ],
    "Science": [
      ["Chemical Reactions and Equations","Types of reactions, balanced equations and oxidation-reduction."],
      ["Acids, Bases and Salts","Indicators, pH scale and common salts."],
      ["Life Processes","Nutrition, respiration, transportation and excretion."],
      ["Light – Reflection and Refraction","Ray diagrams, mirrors, lenses and image formation."],
      ["Electricity","Current, potential difference, resistance and Ohm’s law."]
    ],
    "Social Science": [
      ["The Rise of Nationalism in Europe","The growth of nationalism and the making of nation-states."],
      ["Resources and Development","Resource planning, land use and soil conservation."],
      ["Power Sharing","Why power sharing matters in a democracy."],
      ["Development","Income, public facilities and sustainable development."]
    ],
    "English": [["A Letter to God","A short story about faith, hope and human kindness."],["Nelson Mandela: Long Walk to Freedom","Ideas of freedom, courage and equality."],["Two Stories About Flying","Confidence, fear and overcoming challenges."]],
    "Hindi": [["बड़े भाई साहब","प्रेमचंद की कहानी और शिक्षा का महत्व।"],["डायरी का एक पन्ना","स्वतंत्रता आंदोलन और नागरिक साहस।"],["तताँरा-वामीरो कथा","लोककथा, परंपरा और मानवीय संवेदना।"]],
    "Information Technology": [["Digital Documentation","Styles, formatting and document design."],["Electronic Spreadsheet","Formulas, functions and data analysis."]]
  },
  "12": {
    "Science": {
      "Physics":[["Electric Charges and Fields","Electric charge, Coulomb’s law and electric field."],["Electrostatic Potential and Capacitance","Potential, equipotential surfaces and capacitors."],["Current Electricity","Drift velocity, resistance and electrical circuits."]],
      "Chemistry":[["Solutions","Concentration terms, solubility and colligative properties."],["Electrochemistry","Electrochemical cells, Nernst equation and conductance."],["Chemical Kinetics","Rate of reaction, order and activation energy."]],
      "Mathematics":[["Relations and Functions","Types of relations, functions and composition."],["Inverse Trigonometric Functions","Principal values and properties."],["Matrices","Types of matrices, operations and transpose."]],
      "Biology":[["Sexual Reproduction in Flowering Plants","Flower structure, pollination and fertilisation."],["Human Reproduction","Reproductive systems and reproductive health."],["Molecular Basis of Inheritance","DNA, RNA and the flow of genetic information."]]
    },
    "Commerce": {
      "Accountancy":[["Accounting for Partnership Firms","Fundamentals, admission and retirement of partners."],["Company Accounts","Issue of shares and debentures."],["Cash Flow Statement","Operating, investing and financing activities."]],
      "Business Studies":[["Nature and Significance of Management","Objectives, importance and functions of management."],["Principles of Management","Core principles and their application."],["Planning","Planning process, features and limitations."]],
      "Economics":[["National Income Accounting","Aggregates and methods of calculating national income."],["Money and Banking","Money creation, central bank and commercial banks."],["Determination of Income and Employment","Aggregate demand, supply and equilibrium."]
      ]
    },
    "Arts": {
      "History":[["Bricks, Beads and Bones","Harappan civilisation and archaeological sources."],["Kings, Farmers and Towns","Political and economic histories of early states."],["Kinship, Caste and Class","Social histories and their sources."]],
      "Political Science":[["The End of Bipolarity","The collapse of the Soviet Union and its consequences."],["Contemporary Centres of Power","The rise of new centres in world politics."],["Challenges of Nation Building","Issues faced by India after independence."]],
      "Geography":[["Human Geography: Nature and Scope","Nature, fields and approaches of human geography."],["The World Population","Distribution, density and growth of population."],["Human Development","Concepts and measures of human development."]],
      "Psychology":[["Variations in Psychological Attributes","Individual differences and assessment."],["Self and Personality","Personality approaches and assessment."],["Meeting Life Challenges","Stress, coping and promoting health."]]
    },
    "English":[["The Last Lesson","Language, identity and the value of education."],["Lost Spring","Childhood, poverty and lost opportunities."],["Deep Water","Fear, determination and overcoming adversity."]],
    "Hindi":[["आत्मपरिचय","कविता का भावार्थ और काव्य-सौंदर्य।"],["पतंग","बालमन, प्रकृति और कल्पना।"],["भक्तिन","चरित्र-चित्रण और सामाजिक संदर्भ।"]]
  }
};
window.STUDY_HUB_LIBRARY_DATA = data;
if (!window.STUDY_HUB_QA_PAGE) {
const cbseCurriculumUrl = "https://cbseacademic.nic.in/curriculum_2027.html";
const officialResources = {
  "10": {
    "Mathematics": "https://cbseacademic.nic.in/web_material/CurriculumMain27/SecPart1/Maths_SecP1X_2026-27.pdf",
    "Science": "https://cbseacademic.nic.in/web_material/CurriculumMain27/SecPart1/Science_SecP1_2026-27.pdf",
    "Social Science": "https://cbseacademic.nic.in/web_material/CurriculumMain27/SecPart1/SocialScience_SecP1X_2026-27.pdf",
    "English": "https://cbseacademic.nic.in/web_material/CurriculumMain27/SecPart1/English_LL_SecP1_2026-27.pdf",
    "Hindi": "https://cbseacademic.nic.in/web_material/CurriculumMain27/SecPart1/Hindi_B_SecP1_2026-27.pdf",
    "Information Technology": "https://cbseacademic.nic.in/web_material/Curriculum27/Sec/402-IT-X.pdf"
  },
  "12": {
    "Physics": "https://cbseacademic.nic.in/web_material/CurriculumMain27/SecPart2/Physics_SecP2_2026-27.pdf",
    "Chemistry": "https://cbseacademic.nic.in/web_material/CurriculumMain27/SecPart2/Chemistry_SecP2_2026-27.pdf",
    "Mathematics": "https://cbseacademic.nic.in/web_material/CurriculumMain27/SecPart2/Maths_SecP2_2026-27.pdf",
    "Biology": "https://cbseacademic.nic.in/web_material/CurriculumMain27/SecPart2/Biology_SecP2_2026-27.pdf",
    "Accountancy": "https://cbseacademic.nic.in/web_material/CurriculumMain27/SecPart2/Accountancy_SecP2_2026-27.pdf",
    "Business Studies": "https://cbseacademic.nic.in/web_material/CurriculumMain27/SecPart2/BusinessStudies_SecP2_2026-27.pdf",
    "Economics": "https://cbseacademic.nic.in/web_material/CurriculumMain27/SecPart2/Economics_SecP2_2026-27.pdf",
    "History": "https://cbseacademic.nic.in/web_material/CurriculumMain27/SecPart2/History_SecP2_2026-27.pdf",
    "Political Science": "https://cbseacademic.nic.in/web_material/CurriculumMain27/SecPart2/PoliticalScience_SecP2_2026-27.pdf",
    "Geography": "https://cbseacademic.nic.in/web_material/CurriculumMain27/SecPart2/Geography_SecP2_2026-27.pdf",
    "Psychology": "https://cbseacademic.nic.in/web_material/CurriculumMain27/SecPart2/Psychology_SecP2_2026-27.pdf",
    "English": "https://cbseacademic.nic.in/web_material/CurriculumMain27/SecPart2/English_core_SecP2_2026-27.pdf",
    "Hindi": "https://cbseacademic.nic.in/web_material/CurriculumMain27/SecPart2/Hindi_Core_SecP2_2026-27.pdf"
  }
};
const quiz = [
  {q:"If 2x + 5 = 15, what is the value of x?",o:["5","10","15","20"],a:0,e:"Subtract 5 from both sides: 2x = 10, so x = 5."},
  {q:"Which gas is released during photosynthesis?",o:["Oxygen","Nitrogen","Carbon dioxide","Hydrogen"],a:0,e:"Plants release oxygen as a by-product of photosynthesis."},
  {q:"What is the SI unit of electric current?",o:["Volt","Ampere","Ohm","Watt"],a:1,e:"Electric current is measured in amperes (A)."},
  {q:"Which is the largest planet in our solar system?",o:["Earth","Saturn","Jupiter","Mars"],a:2,e:"Jupiter is the largest planet in the solar system."},
  {q:"The Constitution of India came into effect on:",o:["15 August 1947","26 January 1950","26 November 1949","2 October 1950"],a:1,e:"It came into effect on 26 January 1950."}
];
const translations = {
  en:{navHome:"Home",navLibrary:"Library",navPractice:"Practice",navProgress:"Progress",eyebrow:"YOUR SMARTER STUDY SPACE",heroTitle:'Learn smarter.<br><span>Achieve more.</span>',heroText:"Everything you need for your CBSE journey, organised in one calm and focused space.",explore:"Explore study library",takeQuiz:"Take a quick quiz",heroMeta:"Made for Class 10 & 12 learners",savedTopics:"Saved topics",completed:"Topics completed",quizzesTaken:"Quizzes taken",bestScore:"Best quiz score",libraryTitle:"Find your next topic",librarySub:"Choose your class, stream and subject to get started.",classLabel:"CLASS",streamLabel:"STREAM",subjectLabel:"SUBJECT",searchLabel:"SEARCH",searchPlaceholder:"Search chapters, notes...",subjects:"SUBJECTS",tipTitle:"Study tip",tipText:"Small, consistent study sessions beat last-minute cramming.",practiceTitle:"Practice makes progress",practiceSub:"Try a short sample quiz and track your score.",quizTitle:"Daily knowledge check",quizText:"A quick sample quiz to warm up your brain. More subject-wise tests can be added as you build your library.",startQuiz:"Start sample quiz",progressTitle:"Progress, at a glance",progressSub:"Your activity is stored privately in this browser.",learningProgress:"Learning progress",complete:"complete",progressHint:"Mark a chapter as complete from its study panel to see your progress grow.",bookmarks:"Your bookmarks",footerText:"A student-friendly learning space. Built for practice, not pressure."},
  hi:{navHome:"होम",navLibrary:"लाइब्रेरी",navPractice:"अभ्यास",navProgress:"प्रगति",eyebrow:"आपकी स्मार्ट स्टडी स्पेस",heroTitle:'स्मार्ट तरीके से पढ़ें।<br><span>बेहतर परिणाम पाएं।</span>',heroText:"CBSE की पढ़ाई के लिए ज़रूरी सामग्री, एक व्यवस्थित जगह पर।",explore:"स्टडी लाइब्रेरी देखें",takeQuiz:"क्विज़ दें",heroMeta:"कक्षा 10 और 12 के विद्यार्थियों के लिए",savedTopics:"सेव किए विषय",completed:"पूरे किए विषय",quizzesTaken:"दिए गए क्विज़",bestScore:"सर्वश्रेष्ठ स्कोर",libraryTitle:"अपना अगला विषय चुनें",librarySub:"शुरू करने के लिए कक्षा, स्ट्रीम और विषय चुनें।",classLabel:"कक्षा",streamLabel:"स्ट्रीम",subjectLabel:"विषय",searchLabel:"खोजें",searchPlaceholder:"अध्याय या नोट्स खोजें...",subjects:"विषय",tipTitle:"पढ़ाई की सलाह",tipText:"नियमित छोटे अध्ययन सत्र आखिरी समय की पढ़ाई से बेहतर हैं।",practiceTitle:"अभ्यास से प्रगति",practiceSub:"एक छोटा क्विज़ दें और अपना स्कोर देखें।",quizTitle:"आज का ज्ञान परीक्षण",quizText:"अभ्यास के लिए एक छोटा नमूना क्विज़।",startQuiz:"नमूना क्विज़ शुरू करें",progressTitle:"आपकी प्रगति",progressSub:"आपकी गतिविधि इसी ब्राउज़र में सुरक्षित रहती है।",learningProgress:"पढ़ाई की प्रगति",complete:"पूरा",progressHint:"प्रगति देखने के लिए किसी अध्याय को पूरा चिह्नित करें।",bookmarks:"आपके बुकमार्क",footerText:"विद्यार्थियों के लिए सीखने की जगह। अभ्यास के लिए, दबाव के लिए नहीं।"}
};
let lang="en", current={cls:"10",stream:"Science",subject:"Mathematics",chapter:null}, quizIndex=0, quizScore=0, quizAnswered=false;
const getStore=(key, fallback)=>{try{return JSON.parse(localStorage.getItem(key)) ?? fallback}catch{return fallback}};
const save=(key,val)=>localStorage.setItem(key,JSON.stringify(val));
let bookmarks=getStore("studyhub_bookmarks",[]), completed=getStore("studyhub_completed",[]), quizHistory=getStore("studyhub_quizzes",[]);
function subjectsFor(){const cls=current.cls;if(cls==="10")return Object.keys(data["10"]);const st=data["12"][current.stream];return [...new Set([...Object.keys(st),...(Array.isArray(data["12"].English)?["English"]:[]),...(Array.isArray(data["12"].Hindi)?["Hindi"]:[])])]}
function chaptersFor(subject){if(current.cls==="10")return data["10"][subject]||[];const group=data["12"][current.stream];return group[subject]||data["12"][subject]||[]}
function officialResourceFor(subject){return officialResources[current.cls][subject]||cbseCurriculumUrl}
function topicId(subject,chapter){return `${current.cls}|${current.stream}|${subject}|${chapter}`}
function renderSubjects(){const list=subjectsFor();if(!list.includes(current.subject))current.subject=list[0];$("#subjectSelect").innerHTML=list.map(s=>`<option ${s===current.subject?"selected":""}>${s}</option>`).join("");$("#subjectList").innerHTML=list.map(s=>`<button class="subject-item ${s===current.subject?"active":""}" data-subject="${escapeHtml(s)}">${escapeHtml(s)}</button>`).join("");$$(".subject-item").forEach(b=>b.addEventListener("click",()=>{current.subject=b.dataset.subject;renderSubjects();renderChapters()}));$("#streamField").classList.toggle("hidden",current.cls==="10")}
function renderChapters(){const all=chaptersFor(current.subject),term=$("#searchInput").value.trim().toLowerCase(),items=all.filter(x=>(x[0]+" "+x[1]).toLowerCase().includes(term)),resource=officialResourceFor(current.subject);$("#selectedSubjectTitle").textContent=current.subject;$("#chapterCount").textContent=`${all.length} sample chapters · notes & practice`;$("#chapterGrid").innerHTML=items.map((c,i)=>{const id=topicId(current.subject,c[0]),done=completed.includes(id),saved=bookmarks.includes(id);return `<article class="chapter-card" data-chapter="${escapeHtml(c[0])}" tabindex="0" role="group" aria-label="Open the official CBSE resource for ${escapeHtml(c[0])}"><div class="chapter-number">CHAPTER ${(all.indexOf(c)+1).toString().padStart(2,"0")} ${done?"· COMPLETED":""}</div><h4><a class="chapter-link" href="${resource}" target="_blank" rel="noopener noreferrer" title="Open the official CBSE ${current.cls} ${escapeHtml(current.subject)} resource">${escapeHtml(c[0])}<span class="external-link-icon" aria-hidden="true">↗</span></a></h4><p>${escapeHtml(c[1])}</p><div class="chapter-footer"><a class="chapter-link" href="${resource}" target="_blank" rel="noopener noreferrer" aria-label="Open official CBSE ${current.cls} ${escapeHtml(current.subject)} resource for ${escapeHtml(c[0])}"><span>${saved?"★ SAVED · ":""}OPEN CBSE RESOURCE</span><b aria-hidden="true">↗</b></a><button type="button" class="chapter-study-button">STUDY PANEL</button></div></article>`}).join("");$("#emptyState").classList.toggle("hidden",items.length!==0);$$(".chapter-card").forEach(card=>{const openStudyPanel=()=>openStudy(card.dataset.chapter);card.addEventListener("click",e=>{if(e.target.closest(".chapter-study-button")){openStudyPanel();return}if(e.target.closest(".chapter-link"))return;window.open(resource,"_blank","noopener,noreferrer")});card.addEventListener("keydown",e=>{if(e.target.closest(".chapter-link,.chapter-study-button"))return;if(e.key==="Enter"||e.key===" "){e.preventDefault();window.open(resource,"_blank","noopener,noreferrer")}})})}
function escapeHtml(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function openStudy(chapter){const desc=chaptersFor(current.subject).find(c=>c[0]===chapter)?.[1]||"";current.chapter={name:chapter,desc,subject:current.subject,id:topicId(current.subject,chapter)};$("#modalTitle").textContent=chapter;$("#modalMeta").textContent=`Class ${current.cls} · ${current.subject} · Sample learning material`;$("#modalContent").innerHTML=`<p>${escapeHtml(desc)}</p><p><a class="chapter-link" href="${officialResourceFor(current.subject)}" target="_blank" rel="noopener noreferrer">Open official CBSE subject resource <span class="external-link-icon" aria-hidden="true">↗</span></a></p><h3>Key ideas to revise</h3><ul><li>Read the relevant NCERT textbook section carefully.</li><li>Write down important definitions, formulae or key terms.</li><li>Try explaining the concept in your own words.</li><li>Practise textbook exercises and CBSE-style questions.</li></ul><h3>Quick revision checklist</h3><p>Understand the core concept, review examples, solve practice questions and revisit any mistakes. This is starter content, not a complete chapter guide or official CBSE material.</p>`;updateStudyButtons();showModal("studyModal")}
function updateStudyButtons(){const id=current.chapter.id;$("#bookmarkBtn").textContent=bookmarks.includes(id)?"★ Saved":"☆ Save topic";$("#completeBtn").textContent=completed.includes(id)?"✓ Completed — undo":"Mark as complete ✓"}
function showModal(id){$("#"+id).classList.remove("hidden");document.body.style.overflow="hidden"}
function closeModal(id){$("#"+id).classList.add("hidden");document.body.style.overflow=""}
$$("[data-close]").forEach(b=>b.addEventListener("click",()=>closeModal(b.dataset.close)));$$(".modal-backdrop").forEach(m=>m.addEventListener("click",e=>{if(e.target===m)closeModal(m.id)}));document.addEventListener("keydown",e=>{if(e.key==="Escape")$$(".modal-backdrop:not(.hidden)").forEach(m=>closeModal(m.id))});
$("#bookmarkBtn").addEventListener("click",()=>{const id=current.chapter.id;bookmarks=bookmarks.includes(id)?bookmarks.filter(x=>x!==id):[...bookmarks,id];save("studyhub_bookmarks",bookmarks);updateStudyButtons();renderDashboard();renderChapters();toast(bookmarks.includes(id)?"Topic saved to bookmarks":"Bookmark removed")});
$("#completeBtn").addEventListener("click",()=>{const id=current.chapter.id;completed=completed.includes(id)?completed.filter(x=>x!==id):[...completed,id];save("studyhub_completed",completed);updateStudyButtons();renderDashboard();renderChapters();toast(completed.includes(id)?"Marked as completed":"Completion mark removed")});
$("#downloadBtn").addEventListener("click",()=>{const c=current.chapter;const body=`STUDY HUB — ${c.name}\nClass ${current.cls} | ${c.subject}\n\nOverview\n${c.desc}\n\nRevision checklist\n- Read the relevant NCERT section.\n- Note key definitions and concepts.\n- Practise textbook questions.\n- Review mistakes.\n\nNote: This is sample starter material, not a complete or official CBSE chapter guide.`;const blob=new Blob([body],{type:"text/plain;charset=utf-8"}),url=URL.createObjectURL(blob),a=document.createElement("a");a.href=url;a.download=`study-hub-${c.name.toLowerCase().replace(/[^a-z0-9]+/g,"-")}.txt`;a.click();URL.revokeObjectURL(url);toast("Sample revision notes downloaded")});
function renderDashboard(){const total=Object.values(data["10"]).flat().length+Object.values(data["12"]).flatMap(v=>Array.isArray(v[0])?v:[...Object.values(v).filter(Array.isArray)]).length;$("#savedCount").textContent=bookmarks.length;$("#completedCount").textContent=completed.length;$("#quizCount").textContent=quizHistory.length;$("#bestScore").textContent=quizHistory.length?`${Math.max(...quizHistory)}%`:"—";$("#bookmarkCount").textContent=`${bookmarks.length} saved`;$("#bookmarkList").innerHTML=bookmarks.length?bookmarks.map(id=>{const parts=id.split("|");return `<div class="bookmark-row"><span>${escapeHtml(parts[2])} · ${escapeHtml(parts[3])}</span><button data-open-id="${escapeHtml(id)}">Open ↗</button></div>`}).join(""):'<p class="muted-text">Your saved topics will appear here.</p>';$$("[data-open-id]").forEach(b=>b.addEventListener("click",()=>{const p=b.dataset.openId.split("|");current.cls=p[0];current.stream=p[1];current.subject=p[2];$("#classSelect").value=current.cls;$("#streamSelect").value=current.stream;renderSubjects();renderChapters();openStudy(p[3]);$("#library").scrollIntoView()}));const pct=total?Math.round(completed.length/total*100):0;$("#progressPercent").textContent=`${pct}%`;$("#progressRing").style.background=`conic-gradient(#a982f2 ${pct*3.6}deg,#352743 0deg)`;$("#progressSummary").textContent=`${completed.length} topics completed`;$("#year").textContent=new Date().getFullYear()}
function toast(msg){const t=$("#toast");t.textContent=msg;t.classList.add("show");clearTimeout(toast.timer);toast.timer=setTimeout(()=>t.classList.remove("show"),2300)}
$("#classSelect").addEventListener("change",e=>{current.cls=e.target.value;renderSubjects();renderChapters()});$("#streamSelect").addEventListener("change",e=>{current.stream=e.target.value;renderSubjects();renderChapters()});$("#subjectSelect").addEventListener("change",e=>{current.subject=e.target.value;renderSubjects();renderChapters()});$("#searchInput").addEventListener("input",renderChapters);
function applyLanguage(){const dict=translations[lang];$$("[data-i18n]").forEach(el=>{const k=el.dataset.i18n;if(dict[k])el.innerHTML=dict[k]});$$("[data-i18n-placeholder]").forEach(el=>{const k=el.dataset.i18nPlaceholder;if(dict[k])el.placeholder=dict[k]});$("#languageBtn").textContent=lang==="en"?"हिन्दी":"English";document.documentElement.lang=lang==="en"?"en":"hi"}
$("#languageBtn").addEventListener("click",()=>{lang=lang==="en"?"hi":"en";applyLanguage()});$("#themeBtn").addEventListener("click",()=>document.body.classList.toggle("light"));$("#menuBtn").addEventListener("click",()=>$(".desktop-nav").classList.toggle("open"));$$(".desktop-nav a").forEach(a=>a.addEventListener("click",()=>$(".desktop-nav").classList.remove("open")));
function startQuiz(){quizIndex=0;quizScore=0;quizAnswered=false;renderQuiz();showModal("quizModal")}
function renderQuiz(){const q=quiz[quizIndex];$("#quizStep").textContent=`Question ${quizIndex+1} of ${quiz.length}`;$("#quizProgressBar").style.width=`${(quizIndex+1)/quiz.length*100}%`;$("#quizQuestion").textContent=q.q;$("#quizOptions").innerHTML=q.o.map((o,i)=>`<button class="quiz-option" data-option="${i}">${String.fromCharCode(65+i)}. ${o}</button>`).join("");$("#quizFeedback").textContent="";$("#nextQuestion").disabled=true;$("#nextQuestion").textContent=quizIndex===quiz.length-1?"See my score":"Next question →";$$(".quiz-option").forEach(b=>b.addEventListener("click",()=>answerQuiz(Number(b.dataset.option))))}
function answerQuiz(choice){if(quizAnswered)return;quizAnswered=true;const q=quiz[quizIndex];if(choice===q.a)quizScore++;$$(".quiz-option").forEach((b,i)=>{b.disabled=true;if(i===q.a)b.classList.add("correct");else if(i===choice)b.classList.add("wrong")});$("#quizFeedback").textContent=(choice===q.a?"Correct! ":"Not quite. ")+q.e;$("#nextQuestion").disabled=false}
$("#startQuiz").addEventListener("click",startQuiz);$("#nextQuestion").addEventListener("click",()=>{if(quizIndex<quiz.length-1){quizIndex++;quizAnswered=false;renderQuiz()}else{const score=Math.round(quizScore/quiz.length*100);quizHistory.push(score);save("studyhub_quizzes",quizHistory);renderDashboard();$("#quizModalTitle").textContent="Quiz complete!";$("#quizStep").textContent=`${quizScore} out of ${quiz.length} correct`;$("#quizQuestion").textContent=`You scored ${score}%`;$("#quizOptions").innerHTML=`<p class="muted-text">Keep practising and revisit the topics you found challenging.</p>`;$("#quizFeedback").textContent="Your score has been saved in this browser.";$("#nextQuestion").textContent="Close";$("#nextQuestion").onclick=()=>closeModal("quizModal")}});
$("#nextQuestion").addEventListener("click",()=>{if(quizIndex<quiz.length-1){quizIndex++;quizAnswered=false;renderQuiz()}});
renderSubjects();renderChapters();renderDashboard();applyLanguage();
}
