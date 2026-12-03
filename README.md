# My Portfolio

A simple, dark-themed personal portfolio website built with plain HTML, CSS and JavaScript. It introduces me, lists my skills, links to my small practice projects, and has a contact form.

## Features

- Fixed navigation bar with smooth links to each section (Home, About, Projects, Contact)
- Home section with a photo and a "See My Projects" button
- About section with a short intro and skills
- Projects section with cards linking to three mini projects
- Contact form with validation (empty fields and a basic email check)
- Footer that shows the current year automatically

## Projects Included

| Project | Description | Files |
|---|---|---|
| Calculator | A simple calculator with basic operations | `project1.html`, `project1.css`, `project1.js` |
| Bank Account | Deposit and withdraw money with balance checking | `Memory_Match.html` |
| Tip Calculator | Calculates tip, total and per-person amount | `project2.html`, `project2.css`, `project2.js` |

## Project Structure

```
├── portfoil.html      # Main portfolio page
├── portfoil.css       # Portfolio styling
├── portfoil.js        # Footer year + contact form validation
├── project1.html      # Calculator
├── project1.css
├── project1.js
├── project2.html      # Tip Calculator
├── project2.css
├── project2.js
└── Memory_Match.html  # Bank Account (HTML, CSS and JS in one file)
```

## Technologies Used

- HTML5
- CSS3 (Flexbox, Grid, fixed navbar)
- JavaScript (DOM manipulation, form validation)

## How to Run

1. Download or clone this repository.
2. Keep all files in the same folder.
3. Open `portfoil.html` in any web browser.

No installation or build step is needed.

## How the Contact Form Works

The form checks that:
1. Name, email and message are all filled in.
2. The email contains an `@` symbol.

If the checks pass, a thank-you message is shown and the form is cleared. Note: this is front-end only, so no message is actually sent anywhere.

## Future Improvements

- Connect the contact form to a backend or a service like EmailJS
- Make the layout fully responsive for mobile screens
- Add more projects and screenshots
- Add a dark/light theme toggle

## Author

Made by me. Feel free to explore, learn from, and improve this project!
