# CLAUDE.md

## The site

GasDrop is a demo website for gas delivery to a car. It has three pages: Home, Order, and Check my area.
GitHub Pages serves the files as they are from `main`, at https://leoncchen.github.io/

The site does not send, save, or charge anything.

## The three rules

If two rules conflict, the earlier rule wins.

1. If you do not need it, do not build it.
   - Use plain HTML, CSS, and JavaScript (ES modules).
   - Do not add a framework, a bundler, a build step, or npm packages.
   - Do not add TODO comments, empty functions, or placeholder code.
   - Each file must have a page that needs it.
2. Fail fast and verbose.
   - Each page script finds its elements at the start. It throws an error if one is missing.
   - Use this error form: `<file>: <what is wrong>. Got: <value>. Fix: <what to do>`.
   - Do not use an empty catch. Do not replace a bad value with a default value.
   - Do not log personal data (email, phone, ZIP code, address).
3. Write docs, comments, and messages in Simplified Technical English.
   - Use short sentences. Use commands. Use the active voice.
   - Use one word for one thing. Always say "page".

## Check your work

There are no automated tests in this version.

1. Run `python3 -m http.server 8000`.
2. Open http://localhost:8000.
3. Try each button, each error message, and each success message.
4. Stop the server.

## Code rules

- Use relative paths only. Do not start a path with `/`.
- Prices are only in `js/pricing.js`. Do the math in whole cents.
- Keep all styles in `css/styles.css`. The colors are CSS variables at the top.
- Use sizes in rem.
- The only outside files are the Google Fonts.
- Do not change the `design/` folder.

## Not in this version

- A backend, a database, a form service, or code that sends or saves data.
- Accounts, payments, maps, analytics, cookies, dark mode, or translations.
- Automated tests.

## Ask first

- Ask before you add a package, a page, or any code that sends data.
- Never commit or push unless the user asks.
