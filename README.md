# PULSE ATHLETICS — beginner guide

This folder is the cleaned-up front-end prototype based on the supplied `exampulse-main` project and the supplied PULSE screenshot/footer reference images.

## 1. Open the project

1. Extract `Pulse-Athletics-Optimized.zip`.
2. Open Visual Studio Code.
3. Choose **File → Open Folder**.
4. Select the extracted `Pulse-Athletics-Optimized` folder.
5. Open `index.html`.
6. Install the **Live Server** extension (Ritwick Dey) if you do not already have it.
7. Right-click `index.html` and choose **Open with Live Server**.

When you edit a file, save it. Live Server refreshes the browser.

## 2. Folder structure

```text
Pulse-Athletics-Optimized/
├── index.html             # Page structure and content
├── css/
│   └── style.css          # Colours, fonts, layout and responsive rules
├── js/
│   └── script.js          # Menu, search demo, newsletter demo and footer behaviour
├── billeder/              # Supplied image and icon assets
└── README.md               # This guide
```

## 3. What each language does

- **HTML** creates the content and its meaning. It defines headings, sections, images, links, forms and buttons.
- **CSS** controls the visual presentation: colours, typography, spacing, grid layouts, hover states and mobile breakpoints.
- **JavaScript** adds behaviour: opening the menu, toggling search, showing a demo form message and expanding the footer.

Keep these responsibilities separate. Do not put long CSS rules inside HTML `style` attributes or large JavaScript blocks inside the HTML.

## 4. HTML tags used in this project

| Tag | Meaning in this project |
|---|---|
| `<!DOCTYPE html>` | Tells the browser to use modern HTML. |
| `<html lang="da">` | Root of the page; `da` identifies Danish content. |
| `<head>` | Metadata, title, font links, CSS and JavaScript references. |
| `<meta>` | Browser and search-engine information, including mobile viewport. |
| `<title>` | Text shown in the browser tab. |
| `<link>` | Loads external fonts and the CSS file. |
| `<script>` | Loads the JavaScript file. `defer` waits until HTML parsing is complete. |
| `<body>` | All visible page content. |
| `<aside>` | Complementary announcement, separate from the main page content. |
| `<header>` | Introductory area containing the site's navigation. |
| `<nav>` | A group of navigation links. |
| `<main>` | The central content of the page; there should normally be one main element. |
| `<section>` | A themed group of related content. Give important sections a heading. |
| `<article>` | A self-contained content item, used here for each feature. |
| `<div>` | A neutral container used for layout when no semantic tag is more appropriate. |
| `<figure>` | Groups an image with its visual meaning. |
| `<img>` | Displays an image. `alt` describes it for people who cannot see it. |
| `<h1>` | Main page heading. Use one clear page-level h1. |
| `<h2>` | Heading for a major section or feature. |
| `<h3>` | Heading below an h2, such as a footer category. |
| `<p>` | Paragraph text. |
| `<ul>` | Unordered/bulleted list. |
| `<li>` | One item in a list. |
| `<a>` | A link to another location or page. Use links for navigation. |
| `<button>` | An action the visitor can trigger. Use buttons for opening/closing controls. |
| `<form>` | Groups fields that collect information. |
| `<label>` | Gives an input an accessible name. `for` must match the input's `id`. |
| `<input>` | Field where the visitor types information. |
| `<span>` | Small inline wrapper, used for the footer arrow and icon text. |
| `<strong>` | Marks text as important, such as the feature label in the information list. |

### Important attributes

- `class="..."`: a reusable name used by CSS and JavaScript. Many elements can share a class.
- `id="..."`: a unique identifier. Use it for in-page links, labels and JavaScript selection.
- `src="..."`: file path for an image or script.
- `href="..."`: destination of a link or stylesheet.
- `alt="..."`: text alternative for an image. Use `alt=""` for purely decorative icons.
- `type="button"`: makes clear a button is not a form submit button.
- `type="email"`: asks the browser to validate email format.
- `required`: browser will not submit an empty required field.
- `aria-label`: accessible name when there is no visible label.
- `aria-expanded`: communicates whether a collapsible control is open (`true`) or closed (`false`).
- `aria-controls`: identifies the element controlled by a button.
- `aria-live="polite"`: lets assistive technology know when a message changes.
- `hidden`: hides an element until JavaScript removes this attribute.
- `loading="lazy"`: delays loading an image until it is near the visible area.

## 5. Fonts and brand colours

The project uses the four fonts you supplied:

- **Instrument Sans** — main paragraphs, forms and general interface text.
- **Playfair Display** — main headings and large editorial titles.
- **Source Serif 4** — used for product names and footer category headings. Source Serif 4 is the current Google Fonts family succeeding Source Serif Pro.
- **Metrophobic** — small labels, navigation and compact feature headings.

The CSS variables are at the top of `css/style.css` inside `:root`:

- `--color-background: #140721`
- `--color-lime: #B7F00B`
- `--color-blue: #6572FE`
- `--color-text: #EAF8BE`

To change a brand colour, edit its variable once. The rest of the stylesheet uses `var(--color-lime)` and similar references.

## 6. Footer behaviour explained

The footer is designed around the supplied `footerluket.png` and `footeråbent.png` references. The PNGs are reference screenshots, not the live footer itself. The live footer is built from HTML, CSS and JavaScript so its text, inputs and links remain usable.

- The `.footer-top` area contains the newsletter and social icons.
- The `.footer-toggle` is a real button. It is important on phones and for keyboard users because touch screens do not have mouse hover.
- The `#footer-details` element contains the three extra link columns. It starts with the HTML `hidden` attribute.
- JavaScript uses `mouseenter` to open the footer when a mouse enters it, and `mouseleave` to close it when the mouse leaves.
- The button click toggles the same content on touch screens.
- `focusin` and `focusout` make the expanded information available to keyboard users.
- `aria-expanded` changes between `true` and `false` so assistive technology can understand the state.

If you want the footer to open only by mouse and not by button, remove the footer button event listener—but keeping the button is recommended for accessibility and mobile.

## 7. JavaScript concepts in simple language

- `const name = ...` creates a variable whose value will not be reassigned.
- `document.querySelector(".class")` finds the first element matching a CSS selector. A dot means class; a hash means id.
- `if (element)` checks that an element was found before trying to use it.
- `addEventListener("click", ...)` waits for a click before running a function.
- `function` or `() => {}` defines a reusable group of instructions.
- `getAttribute()` reads an HTML attribute.
- `setAttribute()` changes an HTML attribute.
- `.hidden = true` hides an element; `.hidden = false` shows it.
- `event.preventDefault()` stops the browser's default action, for example reloading the page on form submission.
- `textContent` changes the text inside an element safely.
- `window.matchMedia("(hover: hover) and (pointer: fine)")` checks whether the current device supports precise pointer hover.

## 8. What is still a prototype (not a real shop)

This is a front-end prototype. These features are not connected to a real service yet:

1. Search opens and accepts text, but there is no product database to search.
2. Newsletter checks the name/email fields and displays a demo message, but it does not send or store subscriptions. Connect a mailing-list provider or backend before collecting real customer details.
3. Account and cart links are placeholders because no account or checkout pages were supplied.
4. Social media links use `#` placeholders. Replace them with the actual PULSE profile URLs before publishing.
5. The three watch colours are supplied as one combined image. The page keeps that image rather than pretending separate product image files exist. Export separate watch images from Figma if you want individual product cards.
6. Footer links point to relevant page sections as placeholders. Replace them with real pages when those pages exist.

## 9. Why some old code was removed

The first-semester project contains an older slideshow, a dark/light theme switch, and footer accordion code for individual footer columns. These are not part of the current supplied Figma direction, so they are not carried into this rebuild. The newer `exampulse-main` project was used as the visual and asset base.

The old JavaScript also contains an inline-style slideshow setup and separate theme functions. Removing unused functionality prevents code from running for elements that no longer exist and makes the project easier to explain.

## 10. Responsive design

At the bottom of `style.css` are media queries:

- `@media (max-width: 900px)` adjusts tablet layouts.
- `@media (max-width: 600px)` changes the hero and footer for phones.
- `@media (max-width: 360px)` makes small-phone adjustments.

A media query applies CSS only when the screen matches its condition. Test by opening browser developer tools and switching to a phone/tablet viewport.

## 11. Before submitting

- Check every image loads. Paths and file-name capitalisation must match exactly.
- Test the menu, search panel, newsletter demo and footer.
- Test with mouse, keyboard and phone-sized viewport.
- Check browser developer tools → Console for red errors.
- Replace social links and placeholder destinations if real URLs are available.
- Explain clearly that the newsletter and search are prototype interactions, not connected services.
