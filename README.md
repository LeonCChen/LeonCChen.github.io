# GasDrop

GasDrop is a website where a person orders gas, and a driver comes to the car and fills the tank.

The address of the site is https://leoncchen.github.io/

## Status

This is a demo.

What works:

- The Home page, the Order page, and the Check my area page.
- On the Order page, you can select 2, 5, or 10 gallons or a full tank. The price estimate changes.
- On the Order page, the address check shows a message when the field is empty.
- On the Check my area page, the email, phone, and ZIP code checks show a message under each field.

What does not work:

- The site does not send, save, or charge anything.
- "Request sent!" and "Thanks! You're on the list." are demo messages only.

## What you need

- A web browser.
- Python 3, for the local server. We used Python 3.15.2.

You do not need Node or npm. The site has no build step and no packages.

## Open the site on your computer

1. Open Terminal.
2. Go to the folder of this repository.
3. Run `python3 -m http.server 8000`.
4. Open http://localhost:8000 in your browser. Result: The Home page opens.
5. Push Control-C in Terminal to stop the server.

Do not double-click `index.html`. The browser blocks the page scripts when you open a file that way. The Order page then shows no prices.

## Publish with GitHub Pages

This repository is named `LeonCChen.github.io`. GitHub serves it at https://leoncchen.github.io/

CAUTION: A public repository shows all files to all people, including the `design/` folder.

1. Push the files to the `main` branch.
2. Open the repository on GitHub.
3. Click Settings.
4. Click Pages.
5. Under "Source", select "Deploy from a branch".
6. Under "Branch", select `main` and the folder `/ (root)`.
7. Click Save. Result: After a few minutes, the site opens at https://leoncchen.github.io/

Notes:

- A free GitHub account can publish only from a public repository.
- GitHub Pages does not allow online stores or payments. Real orders will need a different host later.

## Files

```
index.html              Home page
order.html              Order page
area.html               Check my area page
css/styles.css          All styles. The colors are CSS variables at the top.
js/pricing.js           Price math only. The only file with the prices.
js/order.js             Order page behavior
js/area.js              Check my area page behavior and the form checks
assets/logo.svg         Logo and favicon
assets/app-icon-1024.png  Apple touch icon
assets/home-hero.svg    Home page art
assets/order-pump.svg   Order page art
assets/area-pin.svg     Check my area page art
assets/success-check.svg  Check mark on the sign-up success card
design/                 The approved design. Do not change it.
README.md               This file
CLAUDE.md               Rules for Claude Code in this repository
.claude/settings.json   Starts Claude Code in plan mode in this repository
.gitignore              Tells git to ignore .DS_Store
```

## Prices

Gas is $4.00 per gallon. The delivery fee is $0.50 per gallon. `js/pricing.js` keeps these values in whole cents (400 and 50).

| Pick | Gas | Delivery fee | Estimated total |
|---|---|---|---|
| 2 | 2 gal × $4.00 = $8.00 | 2 gal × $0.50 = $1.00 | $9.00 |
| 5 | 5 gal × $4.00 = $20.00 | 5 gal × $0.50 = $2.50 | $22.50 |
| 10 | 10 gal × $4.00 = $40.00 | 10 gal × $0.50 = $5.00 | $45.00 |
| Full | $4.00/gal | $0.50/gal | $4.50/gal |

To change a price, change it only in `js/pricing.js`.

## Our rules

1. If you do not need it, do not build it. Use plain HTML, CSS, and JavaScript. Do not add a framework, a build step, or packages.
2. Fail fast and verbose. When something is wrong, stop and show what is wrong. Error messages use this form: `<file>: <what is wrong>. Got: <value>. Fix: <what to do>`.
3. Write the docs in Simplified Technical English. Use short sentences, commands, and one word for one thing.

## Problems and fixes

| Problem | Cause | Fix |
|---|---|---|
| The Order page shows no prices. | You opened the file with a double-click. The browser blocks the page scripts. | Start the local server. Open http://localhost:8000/order.html. |
| The Order page shows no prices on a server. | A script has an error. | Open the browser console. Read the error. It names the file and the fix. |
| GitHub Pages shows "404". | Pages is off, or the first publish is not complete. | Do the steps in "Publish with GitHub Pages". Wait 10 minutes. Load the page again. |
| A link works on your computer but not on GitHub Pages. | The path starts with `/`, or the letter case is wrong. | Use relative paths, for example `order.html`. Use the same letter case as the file name. |
| An image does not show. | The `src` path is wrong. | Make sure the file is in `assets/`. Use the path `assets/<name>`. |

## Not in this version

- A framework, a bundler, a build step, or npm packages.
- A backend, a database, a form service, or code that sends or saves data.
- Accounts, payments, maps, analytics, cookies, dark mode, or translations.
- Automated tests.

Ideas for later:

- Send the sign-ups somewhere, for example to a form service.
- Take real orders.
- Take payments. This needs a host other than GitHub Pages.

## Work together

1. Pull the latest `main` before you start: `git pull`.
2. Make a branch: `git switch -c <branch-name>`.
3. Make your change.
4. Open the three pages on the local server. Try each button and each form.
5. Push the branch: `git push -u origin <branch-name>`.
6. Open a pull request on GitHub.
