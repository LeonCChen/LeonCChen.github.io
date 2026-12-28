# CLAUDE.md

## The site

GasDrop is a demo website for gas delivery to a car. It has one page. Each answer in the order form opens the next question.
GitHub Pages serves the files from `main` at https://leoncchen.github.io/. The site does not send, save, or charge anything.

## Plan first

1. Start in plan mode for each task. `.claude/settings.json` turns plan mode on at the start.
2. Read the files that the task touches.
3. Show a plan: the files you change, the reason for each change (rule 1), and your questions.
4. Wait for the user to approve the plan. Then do the work in one run.

## The three rules

Apply these rules to every file, every decision, and every sentence. If two rules conflict, the earlier rule wins.

1. If you do not need it, do not build it.
   - Use plain HTML, CSS, and JavaScript (ES modules). Do not add a framework, a build step, or npm packages.
   - Do not add TODO comments, empty functions, or placeholder code.
   - Each file must have a page that needs it.
2. Fail fast and verbose.
   - Each page script finds its elements at the start. It throws an error if one is missing.
   - Use this error form: `<file>: <what is wrong>. Got: <value>. Fix: <what to do>`.
   - Do not use an empty catch. Do not replace a bad value with a default value.
   - Do not log personal data (email, phone, ZIP code, address).
   - If the same thing fails two times, stop. Report what you tried, the full error, and your best guess.
3. Write the README, this file, code comments, and user messages in Simplified Technical English (about 80% ASD-STE100).
   - "About 80%": follow these rules. You can use technical words (GitHub Pages, HTML) and code.
   - Use 20 words or fewer for an instruction. Use 25 words or fewer for a description.
   - Write one instruction in each sentence. Use the imperative, the active voice, and the present tense.
   - Use simple words, with no idioms or slang. Use one word for one thing: always "page".
   - Use "the", "a", and "an" before nouns. Give exact values: "$4.00 per gallon".
   - Use numbered steps with one action each. Show the result: "Result: The page opens."
   - Put a CAUTION before a step that can cause data loss or cost money.

## Check your work

1. Run `python3 -m http.server 8000`. Open http://localhost:8000.
2. Try each button, each error message, and each success message, on a phone size and a computer size.
3. Stop the server.

## Code rules

- Use relative paths only. Do not start a path with `/`.
- Prices are only in `js/pricing.js`. Do the math in whole cents.
- Tank sizes are only in `js/cars.js`. Use US versions, US gallons, and a source that you opened.
- Keep all styles in `css/styles.css`. Use sizes in rem. The only outside files are the Google Fonts.
- Do not change the `design/` folder.

## Not in this version

- A backend, a database, a form service, or code that sends or saves data.
- Accounts, payments, maps, analytics, cookies, dark mode, translations, or automated tests.

## Ask first

- Ask before you add a package, a page, or any code that sends data.
- Never commit or push unless the user asks.
