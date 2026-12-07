# STUDY HUB

A responsive, static starter website for CBSE Class 10 and Class 12 students. It uses only HTML, CSS and vanilla JavaScript. No backend, database, API key or build step is required.

## Files
- `index.html` — page structure and interface
- `style.css` — responsive dark/violet design
- `script.js` — sample chapter data, search, filters, bookmarks, progress and quiz
- `questions.html`, `questions.css`, `questions.js` — separate bilingual revision page for current Class 10 catalog entries
- `README.md` — these instructions

## Run locally
Open `index.html` in a modern browser. For a local server, you can use VS Code's Live Server extension, but it is not required.

## Publish with GitHub Pages
1. Create a GitHub repository named `study-hub` (repository names cannot contain spaces).
2. Upload all project files to the repository's root folder. Make sure `index.html` is at the top level.
3. Open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select branch **main** and folder **/(root)**, then click **Save**.
6. Wait for GitHub Pages to publish. Your site URL will look like `https://YOUR-USERNAME.github.io/study-hub/`.

## Important content note
This project deliberately includes a small set of sample chapter entries and starter revision notes so you can test the interface. It does **not** contain every CBSE subject, chapter, NCERT solution, official sample paper or previous-year paper. Do not present the sample content as complete or official. Add verified, appropriately licensed material to the `data` object in `script.js` as you expand the library.

## Browser storage
Bookmarks, completed-topic marks and quiz scores are stored in the current browser using `localStorage`. They are not synced across devices and may be cleared if browser data is removed.

## Customising subjects and chapters
Open `script.js` and edit the `data` object near the top. For Class 10, add subjects and chapter arrays under `data["10"]`. For Class 12, add subjects under the relevant `Science`, `Commerce` or `Arts` stream in `data["12"]`. Each chapter is an array containing its title and short description.

Official CBSE resource links are mapped by class and subject in `script.js`. When adding a subject with chapters, add its official CBSE subject-resource URL to `officialResources` for the matching class. Clicking a chapter card opens that resource in a new tab; use its **Study Panel** button for the existing bookmark and progress tools.

The Q&amp;A page is linked from the main navigation. Its Class 10 view follows the chapter entries currently in the sample catalog; it is not a complete CBSE syllabus or official answer key. Class 12 Q&amp;A content is not included yet.
