# GasDrop website: master prompt for Claude Code

## How to use this prompt (for you, not for Claude Code)

1. Put the `design` folder (from the handoff zip) inside your `gasdrop` folder.
2. Open Terminal and go to the folder: `cd ~/path/to/gasdrop`
3. Start Claude Code in plan mode: `claude --permission-mode plan`
   (Already in Claude Code? Press Shift+Tab until the bar says "plan mode on".)
4. Paste everything below the line. Press Return.
5. Read the plan. Answer its questions. Approve it.
6. Claude Code builds and tests the site, then stops. It gives you the commands to commit and publish.

---

# Task: build the GasDrop website

## Step 1: Plan mode first

Work in plan mode. If plan mode is not on, turn it on now, before you do anything else. Read the files in this folder. Then show me a plan and wait for my approval. Do not create or change any file until I approve.

After I approve, build everything in one run. Do not stop to ask more questions. If something small is unclear, pick the simplest option and write it down under "Assumptions" in your final report.

**Never run `git add`, `git commit`, `git push`, or `gh`.** I commit and publish myself. You may run `git status` to look.

## Step 2: Understand the job

GasDrop brings gas to your car. People who are sick, old, or busy at work order gas on the site. A driver comes and fills the tank.

- Build a **mobile-friendly website** with three pages: **Home**, **Order**, **Check my area**.
- It is published with **GitHub Pages** from a repository named **`gasdrop`**. The address will be `https://<username>.github.io/gasdrop/`.
- It is a **demo**. Nothing is sent, saved, or charged.
- The users are older people, busy professionals, and people with no time. Keep it very simple: big text, big buttons, plain words.
- The approved design is in `design/screens/` (`Home.dc.html`, `Order.dc.html`, `Interest.dc.html`). These files are almost plain HTML. Ignore their template parts (`{{ }}`, `<sc-if>`, `<sc-for>`, `<helmet>`, and the `class Component` script); they show the page logic. The cartoon art is in `design/art/`.
- If this prompt and the design disagree, follow this prompt.

## Step 3: Follow our three rules

These rules apply to every file, every decision, and every sentence you write. If two rules conflict, the earlier rule wins.

### Rule 1: If you do not need it, do not build it

Build only what this prompt asks for. Nothing "for later."

**Do:**
- Use plain HTML, CSS, and JavaScript. GitHub Pages serves the files as they are.
- Keep one CSS file. Keep one small JavaScript file for each page that needs one, plus the two logic files that the tests need (`pricing.js`, `contact.js`).
- Put ideas for later in the README under "Not in this version."

**Do not build:**
- A framework (React, Vue), a bundler, a build step, or npm packages.
- A backend, a database, a form service, or any code that sends or saves data.
- Accounts, payments, maps, analytics, cookies, dark mode, or translations.
- `TODO` comments, empty functions, or "placeholder" code for later features.

**Test for every file:** can you name the page or the test that needs it? If not, delete the file.

**One exception:** a `package.json` with **no dependencies**, only so that `npm test` runs Node's built-in test runner.

### Rule 2: Fail fast and verbose

When something is wrong, stop at once and say exactly what is wrong. Never hide a problem.

**In the site:**
- Check form input when the user clicks the button. Show a clear message under the field: what is wrong and what to do. Example: "Enter a 5-digit ZIP code."
- When a page script starts, find every element it needs. If one is missing, throw an error at once.
- Every error message uses this form: `"<file>: <what is wrong>. Got: <value>. Fix: <what to do>"`.
  - Example: `"order.js: Gallon option not known. Got: "7". Fix: use 2, 5, 10, or full."`
- Never use an empty `catch`. Never replace a bad value with a default value.
- Do not log personal data (email, phone, ZIP, address).

**In the tests:**
- A failed test says the file, the value it got, and the value it expected.
- The first test checks the Node version. If it is below 20, it fails with: "Node <version> is too old. Install Node 20 or later from https://nodejs.org."

**In your own work:**
- Run `npm test` after each build step. Do not start the next step while a test fails.
- If the same thing fails two times, stop. Tell me what you tried, the full error, and your best guess at the cause.

### Rule 3: Write the docs in Simplified Technical English (about 80% ASD-STE100)

This applies to `README.md`, `CLAUDE.md`, code comments, test names, and all messages the user sees. "About 80%" means: follow these rules, but you may use technical words (GitHub Pages, Node, npm, HTML) and code.

| Rule | Bad | Good |
|---|---|---|
| Short sentences: 20 words or fewer for instructions, 25 for descriptions. | "Once you have Node installed, which you can get from the website, you can run the tests by typing the command below." | "Install Node 20 or later. Run `npm test`." |
| One instruction per sentence. | "Open Terminal and go to the folder and start the server." | "Open Terminal. Go to the folder. Start the server." |
| Use commands (imperative). | "You should open the browser." | "Open the browser." |
| Active voice, present tense. | "The tests will be run by npm." | "npm runs the tests." |
| Simple words. No idioms or slang. | "Fire up the server." | "Start the server." |
| One word for one thing. | "page", "screen", and "view" for the same thing | Always "page" |
| Use "the", "a", "an". | "Click button." | "Click the button." |
| Numbered steps, one action each. Show the result. | (a paragraph of steps) | "1. Run `npm test`. Result: All tests pass." |
| Warn before the risky step. | (a warning after the step) | "CAUTION: A public repository shows all files." |
| Exact values. | "a small fee" | "$0.50 per gallon" |

## Step 4: Build the pages

### Files

```
index.html         Home page
order.html         Order page
area.html          Check my area page
css/styles.css     All styles. Colors at the top as CSS variables.
js/pricing.js      Price math only (no page code). Used by order.js and the tests.
js/contact.js      Form checks only (no page code). Used by area.js and the tests.
js/order.js        Order page behavior
js/area.js         Check my area page behavior
assets/            Art and icons, copied from design/art
tests/             node.test.js, pricing.test.js, contact.test.js, site.test.js
package.json       "private": true, "type": "module", "test": "node --test tests/*.test.js"
README.md
CLAUDE.md
.gitignore         .DS_Store
design/            Keep it unchanged
```

### Rules for every page

- **Links:** only relative paths (`order.html`, `css/styles.css`). Never start a path with `/`. A path with `/` at the start breaks on GitHub Pages.
- **Phone first:** looks right at 390 px wide. Works from 320 px with no sideways scroll. On a computer, show one centered column, 480 px wide at most.
- **Head:** `lang="en"`, viewport meta tag, a title, a description, `assets/logo.svg` as the favicon, `assets/app-icon-1024.png` as the Apple touch icon.
- **Fonts:** Fredoka for headings, Atkinson Hyperlegible for body text, from Google Fonts, with a system font fallback. No other outside files.
- **Text sizes in `rem`**, so the page works when the user zooms to 200%.
- **Easy to use:** real buttons, links, and labels. Tap targets 44 px or larger. Strong contrast. A visible focus outline. Art has `alt=""`.
- **Bottom bar on every page:** "Home", "Order", "My area". The current page is green and has `aria-current="page"`.
- **Demo notice on every page,** under the bottom bar, small: "GasDrop is a demo. Orders and sign-ups are not sent yet."

### Colors

| Name | Value | Use |
|---|---|---|
| Navy | `#1B2A4A` | Text, selected option |
| Slate | `#3A4866` | Second text |
| Green | `#1F7A4D` | Main buttons, totals, current page |
| Yellow | `#FFC93C` | Accents |
| Cream | `#FFF4CC` | "How it works" card, price card |
| Mint | `#E3F4EA` | Success messages |
| Red | `#B42318` | Error messages |
| Light gray | `#E6EAF2` | Card borders |
| Field gray | `#8A96AD` | Field borders |

Main buttons are 64 px tall with 18 px corners. Fields are 56 px tall with 14 px corners. Cards have 24 px corners.

### Home page (`index.html`)

Use this text exactly.

1. Logo + "GasDrop"
2. Art: `assets/home-hero.svg`
3. Title: **"Gas delivered right to your car."**
4. Text: "Feeling sick? Busy at work? Stay put. We drive to you and fill up your tank."
5. Green button: **"Order gas →"** (goes to `order.html`)
6. Outline button: **"Do you serve my area?"** (goes to `area.html`)
7. Card **"How it works"**:
   1. **Choose your gallons**: "Pick how much gas you need and see the price right away."
   2. **We drive to you**: "Home, the office, or the doctor's. Wherever your car is parked."
   3. **Your tank is full**: "We fill it up. You never leave your couch."

### Order page (`order.html`)

1. Back arrow to Home + title **"Order gas"**
2. Art: `assets/order-pump.svg`, with a white speech bubble on the right side: **"Fill 'er up?"** / "I already did the math!"
3. Card **"How many gallons?"**: four big buttons in a 2 × 2 grid. One is selected. **5 is selected at the start.**

   | Button | Big text | Small text |
   |---|---|---|
   | 1 | 2 | gallons |
   | 2 | 5 | gallons |
   | 3 | 10 | gallons |
   | 4 | Full | fill to the top |

   Selected button: navy with white text. Under the grid: "Gas price today: **$4.00** per gallon"
4. Card **"Price estimate"** (cream). It changes when the user picks a button:

   | Pick | Gas | Delivery fee | Estimated total |
   |---|---|---|---|
   | 2 | 2 gal × $4.00 = $8.00 | 2 gal × $0.50 = $1.00 | **$9.00** |
   | 5 | 5 gal × $4.00 = $20.00 | 5 gal × $0.50 = $2.50 | **$22.50** |
   | 10 | 10 gal × $4.00 = $40.00 | 10 gal × $0.50 = $5.00 | **$45.00** |
   | Full | $4.00/gal | $0.50/gal | **$4.50/gal** |

   With Full, add: "We fill your tank to the top. You pay only for the gallons we pump."
5. Field **"Where is your car?"** (placeholder "Street address")
6. Green button: **"Request delivery · $22.50"** (shows the current total). With Full: **"Request a full tank"**.
   - Address empty → red message under the field: "Enter the street address of your car."
   - Address filled → mint box: "**Request sent!** (Demo only. No real order was placed.)"
7. Small text: "This is an estimate. The final price may change if gas prices change."

### Check my area page (`area.html`)

1. Back arrow to Home + "Check my area"
2. Art: `assets/area-pin.svg`, with a small speech bubble: "Where are you?"
3. Title: **"Are we in your area yet?"**
4. Text: "We're starting in a few towns first. Leave your email or phone and your ZIP code, and we'll tell you when we arrive."
5. Field **"Email or phone number"** (placeholder "you@email.com or 555-123-4567")
6. Field **"ZIP code"** (placeholder "12345", number keypad, 5 digits at most, letters removed as the user types)
7. Green button: **"Let me know"**
8. Small text: "We'll only contact you about GasDrop. No spam, ever."

Checks when the user clicks "Let me know":

| Field | Valid when | Error message |
|---|---|---|
| Email or phone | An email (one `@`, a `.` after it, no spaces) **or** a phone number with exactly 10 digits (ignore spaces, `-`, `(`, `)`, `.`, and a leading `+1` or `1`) | "Enter an email address or a 10-digit phone number." |
| ZIP code | Exactly 5 digits | "Enter a 5-digit ZIP code." |

If both fields are valid, hide the form and show a mint card:
- `assets/success-check.svg`
- **"Thanks! You're on the list."**
- "This demo does not save your info yet. When sign-ups go live, we'll reach out at {contact} as soon as GasDrop comes to {zip}."
- Outline button: **"Back to home"**

### Prices

- Put the prices in **one place only**: `js/pricing.js`. Gas = 400 cents per gallon. Delivery fee = 50 cents per gallon.
- Do the math in **whole cents**, not dollars with decimals. This prevents rounding errors.
- Show money as US dollars: "$22.50".

## Step 5: Test

`npm test` runs four test files:

| File | What it checks |
|---|---|
| `node.test.js` | Node is version 20 or later. |
| `pricing.test.js` | Every row of the price table above. An unknown option throws an error. |
| `contact.test.js` | Good and bad emails. Phones: `5551234567`, `(555) 123-4567`, `+1 555 123 4567`, 9 digits, 11 digits. ZIPs: 4, 5, 6 digits, and letters. Empty fields. |
| `site.test.js` | Every local link and image points to a file that exists. No path starts with `/`. Each page has a title, a viewport tag, and one main title. Every field has a label. No file contains `TODO`. |

Then look at the site:

1. Start a local server: `python3 -m http.server 8000`
2. If you have a browser tool, open each page at phone size (390 × 844) and computer size (1280 × 800). Compare each page with the design. Fix clear differences. Try every button, every error, and every success message.
3. If you have no browser tool, give me a short checklist to check by hand.
4. Stop the server.

## Step 6: Write the README and CLAUDE.md

Write both in Simplified Technical English (Rule 3). My friend reads the README. My friend did not see this chat.

**README.md sections, in this order:**

1. **GasDrop**: what the site does, in one sentence. The address: `https://<username>.github.io/gasdrop/`
2. **Status**: "This is a demo." What works. What does not work.
3. **What you need**: a browser. Node 20 or later (for tests). Python 3 (for the local server).
4. **Open the site on your computer**: numbered steps. Explain why a double-click on `index.html` does not work.
5. **Run the tests**: `npm test`. What a pass looks like. What a failure looks like.
6. **Publish with GitHub Pages**: numbered steps (Settings → Pages → Deploy from a branch → `main` → `/ (root)` → Save). Notes:
   - A free GitHub account can publish only from a **public** repository.
   - CAUTION: A public repository shows all files, including `design/`.
   - GitHub Pages does not allow online stores or payments. Real orders will need a different host later.
7. **Files**: a file tree, one line for each file.
8. **Prices**: the price table.
9. **Our rules**: the three rules, short.
10. **Problems and fixes**: a table: Problem | Cause | Fix. Include a blank price, a 404 page on GitHub Pages, broken links, and each test failure.
11. **Not in this version**: the "Do not build" list from Rule 1, plus ideas: where sign-ups go, real orders, payments.
12. **Work together**: pull first, make a branch, run `npm test`, open a pull request.

No marketing words. No emoji.

**Example of the style to use:**

> ## Open the site on your computer
>
> 1. Open Terminal.
> 2. Go to the `gasdrop` folder.
> 3. Run `python3 -m http.server 8000`.
> 4. Open `http://localhost:8000` in your browser.
>    Result: The Home page opens.
>
> Do not double-click `index.html`. The browser blocks the page scripts when you open a file that way.

**CLAUDE.md** (under 60 lines, same style): what the site is, the three rules, the test command, "Use relative paths only", "Prices are only in `js/pricing.js`", "Ask before you add a package, a page, or any code that sends data", and "Never commit or push unless the user asks."

## Your plan must show

1. What you found in the folder (Node version, Python, the `design` folder, `git status`).
2. Every file you will make, and why it is needed (Rule 1).
3. Any place where you will not follow the design, and why.
4. Your questions (5 at most).

Then wait for my approval.

## When you finish

Stop. Do not commit. Give me:

1. What you built, in 5 lines or fewer.
2. The `npm test` result.
3. Your assumptions, and any difference from the design.
4. The hand checklist, if you had no browser tool.
5. The commands for me to run:
   - If this folder is not a git repository yet:
     `git init -b main` → `git add .` → `git commit -m "Add the GasDrop demo site"` → `git remote add origin https://github.com/<username>/gasdrop.git` → `git push -u origin main`
   - If it is already a git repository: `git add .` → `git commit -m "Add the GasDrop demo site"` → `git push`
   - Then: how to turn on GitHub Pages, and how to invite my friend (Settings → Collaborators → Add people).

## Done checklist

- [ ] `npm test` passes.
- [ ] The three pages match the design and use the exact text above.
- [ ] The gallon options are 2, 5, 10, and Full, and the prices match the table.
- [ ] The site works on a phone, on a computer, at 200% zoom, and with only a keyboard.
- [ ] All paths are relative.
- [ ] No file or feature that this prompt did not ask for.
- [ ] The README and CLAUDE.md follow Rule 3.
- [ ] Nothing is committed or pushed.
