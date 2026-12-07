/*
 * STUDY HUB — CBSE Curriculum index (Session 2026–27)
 * Add this file to the same folder as index.html.
 *
 * IMPORTANT:
 * 1) This file only supplies curriculum data; your existing website must load and render it.
 * 2) Add <script src="chapters.js"></script> before your app's script in index.html.
 * 3) Class XII subjects are electives, not fixed compulsory "streams". Students select a
 *    combination, so show the subjects relevant to each learner.
 * 4) Where the CBSE curriculum gives units/topics rather than textbook chapter names,
 *    those are labelled as units/topics below.
 *
 * Official CBSE source: https://cbseacademic.nic.in/curriculum_2027.html
 */

window.STUDY_HUB_CURRICULUM = {
  session: "2026-27",
  board: "CBSE",
  classes: {
    "10": {
      label: "Class 10",
      subjects: {
        "Mathematics": {
          code: "041 / 241",
          type: "Main subject",
          syllabus: "https://cbseacademic.nic.in/web_material/CurriculumMain27/SecPart1/Maths_SecP1X_2026-27.pdf",
          chapters: [
            "Real Numbers",
            "Polynomials",
            "Pair of Linear Equations in Two Variables",
            "Quadratic Equations",
            "Arithmetic Progressions",
            "Coordinate Geometry",
            "Triangles",
            "Circles",
            "Introduction to Trigonometry",
            "Trigonometric Identities",
            "Heights and Distances",
            "Areas Related to Circles",
            "Surface Areas and Volumes",
            "Statistics",
            "Probability"
          ]
        },
        "Science": {
          code: "086",
          type: "Main subject",
          syllabus: "https://cbseacademic.nic.in/web_material/CurriculumMain27/SecPart1/Science_SecP1_2026-27.pdf",
          chapters: [],
          note: "Use the official 2026–27 syllabus PDF for the current topic/unit breakdown. Do not assume an older NCERT chapter list is unchanged."
        },
        "Social Science": {
          code: "087",
          type: "Main subject",
          syllabus: "https://cbseacademic.nic.in/web_material/CurriculumMain27/SecPart1/SocialScience_SecP1X_2026-27.pdf",
          sections: {
            "History": [
              "The Rise of Nationalism in Europe",
              "Nationalism in India",
              "The Making of a Global World",
              "The Age of Industrialisation",
              "Print Culture and the Modern World"
            ],
            "Geography": [
              "Resources and Development",
              "Forest and Wildlife Resources",
              "Water Resources",
              "Agriculture",
              "Minerals and Energy Resources",
              "Manufacturing Industries",
              "Lifelines of National Economy"
            ],
            "Political Science": [
              "Power-sharing",
              "Federalism",
              "Gender, Religion and Caste",
              "Political Parties",
              "Outcomes of Democracy"
            ],
            "Economics": [
              "Development",
              "Sectors of the Indian Economy",
              "Money and Credit",
              "Globalisation and the Indian Economy",
              "Consumer Rights (Project Work)"
            ]
          }
        },
        "English Language and Literature": {
          code: "184",
          type: "Language option",
          syllabus: "https://cbseacademic.nic.in/curriculum_2027.html",
          chapters: [],
          note: "Select the English course prescribed by your school; CBSE also lists English Communicative."
        },
        "English Communicative": {
          type: "Language option",
          syllabus: "https://cbseacademic.nic.in/curriculum_2027.html",
          chapters: []
        },
        "Hindi Course-A": {
          type: "Language option",
          syllabus: "https://cbseacademic.nic.in/curriculum_2027.html",
          chapters: []
        },
        "Hindi Course-B": {
          type: "Language option",
          syllabus: "https://cbseacademic.nic.in/curriculum_2027.html",
          chapters: []
        },
        "Sanskrit": {
          type: "Language option",
          syllabus: "https://cbseacademic.nic.in/curriculum_2027.html",
          chapters: []
        },
        "Computer Applications": {
          type: "Academic elective",
          syllabus: "https://cbseacademic.nic.in/curriculum_2027.html",
          chapters: []
        },
        "Home Science": {
          type: "Academic elective",
          syllabus: "https://cbseacademic.nic.in/curriculum_2027.html",
          chapters: []
        },
        "Painting": {
          type: "Academic elective",
          syllabus: "https://cbseacademic.nic.in/curriculum_2027.html",
          chapters: []
        }
      }
    },

    "12": {
      label: "Class 12",
      note: "CBSE does not prescribe fixed Science/Commerce/Arts subject bundles. These are common groupings for browsing only; schools and students choose permitted subject combinations.",
      groups: {
        "Science": ["Physics", "Chemistry", "Mathematics", "Biology", "Computer Science", "Informatics Practices", "Physical Education"],
        "Commerce": ["Accountancy", "Business Studies", "Economics", "Mathematics", "Applied Mathematics", "Entrepreneurship", "Informatics Practices"],
        "Humanities / Arts": ["History", "Geography", "Political Science", "Economics", "Psychology", "Sociology", "Legal Studies", "Home Science", "Fine Arts"]
      },
      subjects: {
        "Physics": {
          code: "042",
          syllabus: "https://cbseacademic.nic.in/web_material/CurriculumMain27/SecPart2/Physics_SecP2_2026-27.pdf",
          chapters: [],
          note: "See the official PDF for Class XII units; the PDF also contains Class XI content."
        },
        "Chemistry": {
          code: "043",
          syllabus: "https://cbseacademic.nic.in/web_material/CurriculumMain27/SecPart2/Chemistry_SecP2_2026-27.pdf",
          chapters: [],
          note: "See the official PDF for the Class XII course structure and chapter/unit list."
        },
        "Mathematics": {
          code: "041",
          syllabus: "https://cbseacademic.nic.in/curriculum_2027.html",
          chapters: []
        },
        "Biology": {
          code: "044",
          syllabus: "https://cbseacademic.nic.in/curriculum_2027.html",
          chapters: []
        },
        "Computer Science": {
          code: "083",
          syllabus: "https://cbseacademic.nic.in/curriculum_2027.html",
          chapters: []
        },
        "Informatics Practices": {
          code: "065",
          syllabus: "https://cbseacademic.nic.in/curriculum_2027.html",
          chapters: []
        },
        "Accountancy": {
          code: "055",
          syllabus: "https://cbseacademic.nic.in/web_material/CurriculumMain27/SecPart2/Accountancy_SecP2_2026-27.pdf",
          chapters: [],
          note: "See the Class XII section in the official curriculum PDF."
        },
        "Business Studies": {
          code: "054",
          syllabus: "https://cbseacademic.nic.in/web_material/CurriculumMain27/SecPart2/BusinessStudies_SecP2_2026-27.pdf",
          chapters: [],
          note: "See the Class XII section in the official curriculum PDF."
        },
        "Economics": {
          code: "030",
          syllabus: "https://cbseacademic.nic.in/curriculum_2027.html",
          chapters: []
        },
        "History": {
          code: "027",
          syllabus: "https://cbseacademic.nic.in/curriculum_2027.html",
          chapters: []
        },
        "Geography": {
          code: "029",
          syllabus: "https://cbseacademic.nic.in/curriculum_2027.html",
          chapters: []
        },
        "Political Science": {
          code: "028",
          syllabus: "https://cbseacademic.nic.in/web_material/CurriculumMain27/SecPart2/PoliticalScience_SecP2_2026-27.pdf",
          sections: {
            "Contemporary World Politics": [
              "The End of Bipolarity",
              "Contemporary Centres of Power",
              "Contemporary South Asia",
              "International Organizations",
              "Security in the Contemporary World",
              "Environment and Natural Resources",
              "Globalisation"
            ],
            "Politics in India Since Independence": [
              "Challenges of Nation-Building",
              "Era of One-Party Dominance",
              "Politics of Planned Development",
              "India’s External Relations",
              "Challenges to and Restoration of the Congress System",
              "The Crisis of Democratic Order",
              "Regional Aspirations",
              "Recent Developments in Indian Politics"
            ]
          }
        },
        "Psychology": {
          code: "037",
          syllabus: "https://cbseacademic.nic.in/curriculum_2027.html",
          chapters: []
        },
        "Sociology": {
          code: "039",
          syllabus: "https://cbseacademic.nic.in/curriculum_2027.html",
          chapters: []
        },
        "Legal Studies": {
          code: "074",
          syllabus: "https://cbseacademic.nic.in/curriculum_2027.html",
          chapters: []
        },
        "Physical Education": {
          code: "048",
          syllabus: "https://cbseacademic.nic.in/curriculum_2027.html",
          chapters: []
        },
        "Fine Arts": {
          syllabus: "https://cbseacademic.nic.in/curriculum_2027.html",
          chapters: []
        }
      }
    }
  }
};

/* Small helper functions for your website's JavaScript:
   const subjects = window.STUDY_HUB_CURRICULUM.classes["10"].subjects;
   const mathsChapters = subjects["Mathematics"].chapters;
*/
