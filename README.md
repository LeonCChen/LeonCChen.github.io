# GasDrop

GasDrop is a website where a person orders gas, and a driver comes to the car and fills the tank.

The address of the site is https://leoncchen.github.io/

## Status

This is a demo.

What works:

- The site has one page. Each answer in the order form opens the next question.
- You select your car from a list of 100 common cars. You can also select "Not listed".
- You move a slider to set the gallons. The tank size of the car sets the end of the slider.
- The price estimate changes when you move the slider.
- The order form asks for an email address and an optional phone number.
- The member form at the bottom asks for a name, an email address, an optional phone number, and a ZIP code.
- Each field that is not correct shows a message under the field.

What does not work:

- The site does not send, save, or charge anything.
- "Request sent!" and "Thanks!" are demo messages only.
- The member form does not make an account.
- The site does not know which ZIP codes have delivery. It accepts each 5-digit ZIP code.

## What you need

- A current web browser. For Safari, use version 15.4 or newer.
- Python 3, for the local server. We used Python 3.15.2.

You do not need Node or npm. The site has no build step and no packages.

## Open the site on your computer

1. Open Terminal.
2. Go to the folder of this repository.
3. Run `python3 -m http.server 8000`.
4. Open http://localhost:8000 in your browser. Result: The page opens.
5. Push Control-C in Terminal to stop the server.

Do not double-click `index.html`. The browser blocks the page scripts when you open a file that way. The car list is then empty.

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
index.html              The page
css/styles.css          All styles. The colors are CSS variables at the top.
js/order.js             Order form behavior
js/member.js            Member form behavior
js/checks.js            Shared code for the two forms
js/pricing.js           Price math only. The only file with the prices.
js/cars.js              Tank sizes. The only file with the cars.
assets/logo.svg         Logo and favicon
assets/app-icon-1024.png  Apple touch icon
assets/home-hero.svg    Art at the top of the page
assets/order-pump.svg   Art above the slider
assets/success-check.svg  Check mark on the success cards
design/                 The approved design. Do not change it.
README.md               This file
.claude/settings.json   Starts Claude Code in plan mode in this repository
.gitignore              Tells git to ignore .DS_Store and CLAUDE.md
```

## Prices

An order has three parts. `js/pricing.js` keeps the values in whole cents.

- Gas: $4.00 per gallon.
- Per-gallon fee: $0.50 per gallon.
- Delivery fee: $5.00 for each order.

| Gallons | Gas | Per-gallon fee | Delivery fee | Estimated total |
|---|---|---|---|---|
| 2 | 2 × $4.00 = $8.00 | 2 × $0.50 = $1.00 | $5.00 | $14.00 |
| 5 | 5 × $4.00 = $20.00 | 5 × $0.50 = $2.50 | $5.00 | $27.50 |
| 10 | 10 × $4.00 = $40.00 | 10 × $0.50 = $5.00 | $5.00 | $50.00 |
| 15 | 15 × $4.00 = $60.00 | 15 × $0.50 = $7.50 | $5.00 | $72.50 |
| 20 | 20 × $4.00 = $80.00 | 20 × $0.50 = $10.00 | $5.00 | $95.00 |

To change a price, change it only in `js/pricing.js`.

## Cars

`js/cars.js` has 100 common cars. All are US versions, and all sizes are in US gallons.
The sizes come from US carmaker documents and Kelley Blue Book (kbb.com). We read them in December 2026.

Limits:

- The list shows common cars. It is not an exact sales ranking.
- Each year range has one size, for the most common gasoline version. Other versions can have a different tank.
- Pickup trucks have the largest differences. A Ford F-150 can have a tank of 23, 26, or 36 gallons.
- The Ford Bronco size is for the four-door version (20.8 gallons). The two-door version has 16.9 gallons.
- The sources for the 2015 to 2017 Ford Edge give 18.2 to 19.2 gallons. We use 18.3.
- Two sources disagree about the 2026 Volkswagen Jetta (12.8 or 13.2 gallons). We use 12.8.

To add or change a car:

1. Find the tank size on a US page of the carmaker, or on kbb.com.
2. Open `js/cars.js`.
3. Add or change one line. Use this form: `{ make: "Honda", model: "Civic", tanks: [[2012, 2015, 13.2], [2016, 2026, 12.4]] },`
4. Make sure that the year ranges of one model do not overlap.
5. Load the page again. Result: The car shows in the list.

## Our rules

1. If you do not need it, do not build it. Use plain HTML, CSS, and JavaScript. Do not add a framework, a build step, or packages.
2. Fail fast and verbose. When something is wrong, stop and show what is wrong. Error messages use this form: `<file>: <what is wrong>. Got: <value>. Fix: <what to do>`.
3. Write the docs in Simplified Technical English. Use short sentences, commands, and one word for one thing.

## Problems and fixes

| Problem | Cause | Fix |
|---|---|---|
| The car list is empty. | You opened the file with a double-click. The browser blocks the page scripts. | Start the local server. Open http://localhost:8000. |
| The car list is empty on a server. | A script has an error. | Open the browser console. Read the error. It names the file and the fix. |
| An old link to `order.html` or `area.html` shows "404". | The site has only one page now. | Use https://leoncchen.github.io/ |
| GitHub Pages shows "404" for the site. | Pages is off, or the first publish is not complete. | Do the steps in "Publish with GitHub Pages". Wait 10 minutes. Load the page again. |
| A link works on your computer but not on GitHub Pages. | The path starts with `/`, or the letter case is wrong. | Use relative paths, for example `css/styles.css`. Use the same letter case as the file name. |
| An image does not show. | The `src` path is wrong. | Make sure the file is in `assets/`. Use the path `assets/<name>`. |

## Not in this version

- A framework, a bundler, a build step, or npm packages.
- A backend, a database, a form service, or code that sends or saves data.
- Accounts, payments, maps, analytics, cookies, dark mode, or translations.
- Automated tests.

Ideas for later:

- Send the orders and the member sign-ups somewhere, for example to a form service.
- Take real orders.
- Check the ZIP code against a list of delivery areas.
- Take payments. This needs a host other than GitHub Pages.

## Work together

1. Pull the latest `main` before you start: `git pull`.
2. Make a branch: `git switch -c <branch-name>`.
3. Make your change.
4. Open the page on the local server. Try each question and each error message.
5. Push the branch: `git push -u origin <branch-name>`.
6. Open a pull request on GitHub.
