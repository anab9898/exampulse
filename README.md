       
       
       What each language does
       
- HTML creates the page structure and content. It defines
  headings, sections, images, links, forms and buttons.
- CSS controls the visual presentation, including colours, fonts,
  spacing, layouts, hover states and responsive rules.
- JavaScript adds interactive behaviour, such as opening the menu,
  toggling the search panel, displaying a demo form message and
  expanding the footer.
Keep these responsibilities separate. Avoid placing large CSS rules
directly in HTML style attributes or adding large JavaScript blocks
inside the HTML file.

      HTML tags used in this project
  Tag                                 Meaning in this project
  <!DOCTYPE html>                   Tells the browser to use modern
HTML.

  <html lang="da">                  The root element of the page. The
da value identifies the page
language as Danish.

  <head>                            Contains metadata, the page title,
font links, CSS references and
other information for the browser.

  <meta>                            Provides browser and search-engine
information, including the mobile
viewport setting.

  <title>                           Sets the text displayed in the
browser tab.

  <link>                            Loads external resources, such as
fonts and the CSS file.

  <script>                          Loads the JavaScript file. The
defer attribute makes the browser
wait until the HTML has been parsed
before running the script.

  <body>                            Contains all visible page content.

  <aside>                           Contains complementary content,
such as an announcement.

  <header>                          Contains introductory content,
including the website navigation.

  <nav>                             Groups navigation links.

  <main>                            Contains the main content of the
page. A page should normally have
one main element.

  <section>                         Groups related content into a
themed section. Important sections
should have a heading.

  <article>                         Represents a self-contained piece
of content, used here for each
feature.

  <div>                             A general-purpose container used
for layout when no more meaningful
semantic element is suitable.

  <figure>                          Groups an image with its visual
meaning or caption.

  <img>                             Displays an image. The alt
attribute provides a text
alternative for people who cannot
see the image.

  <h1>                              The main page heading. Use one
clear page-level h1.

  <h2>                              A heading for a major section or
feature.

  <h3>                              A heading below an h2, such as a
footer category heading.

  <p>                               Defines a paragraph of text.

  <ul>                              Creates an unordered, bulleted
list.

  <li>                              Defines an item in a list.

  <a>                               Creates a link to another page,
file or location. Use links for
navigation.

  <button>                          Creates an action that a visitor
can trigger, such as opening or
closing a control.

  <form>                            Groups fields used to collect
information.

  <label>                           Gives an input field an accessible
name. Its for attribute should
match the input's id.

  <input>                           Creates a field where a visitor can
enter information.

  <span>                            Provides a small inline wrapper,
used here for footer arrow and icon
text.
<strong>                          Marks text as important, such as a
feature label in the information
list.
           
      Important HTML attributes

- class="...": A reusable name that CSS and JavaScript can use to
  select elements. Multiple elements can share the same class.
- id="...": A unique identifier for an element. It can be used for
  in-page links, labels and JavaScript selection.
- src="...": Specifies the path to an image or script file.
- href="...": Specifies the destination of a link or the path to a
  stylesheet.
- alt="...": Provides alternative text for an image. Use alt=""
  for purely decorative images or icons.
- type="button": Makes clear that a button is not intended to submit
  a form.
- type="email": Tells the browser to validate the format of an email
  address.
- required: Makes a field mandatory before the browser allows the
  form to be submitted.
- aria-label: Provides an accessible name when an element does not
  have a visible label.
- aria-expanded: Communicates whether a collapsible control is open
  (true) or closed (false).
- aria-controls: Identifies the element controlled by a button.
- aria-live="polite": Notifies assistive technology when a message
  or content changes.
- hidden: Hides an element until JavaScript removes this attribute.
- loading="lazy": Delays loading an image until it is close to the
  visible area of the page.


        Fonts and brand colours

The project uses the four supplied fonts:
- Instrument Sans --- used for paragraphs, forms and general
  interface text.
- Playfair Display --- used for main headings and large editorial
  titles.
- Source Serif 4 --- used for product names and footer category
  headings. Source Serif 4 is the current Google Fonts family
  succeeding Source Serif Pro.
- Metrophobic --- used for small labels, navigation and compact
  feature headings.
The CSS variables are defined at the top of css/style.css, inside
:root:
- --color-background: #140721
- --color-lime: #B7F00B
- --color-blue: #6572FE
- --color-text: #EAF8BE
To change a brand colour, edit its variable once. The rest of the
stylesheet uses references such as var(--color-lime).


     Footer behaviour explained

The footer is designed using the supplied footerluket.png and
footeråbent.png reference images. These PNG files are screenshots used
as visual references; they are not the live footer itself. The actual
footer is built with HTML, CSS and JavaScript so that its text, input
fields and links remain usable.
- The .footer-top area contains the newsletter form and social
  icons.
- The .footer-toggle is a real button. It is useful on phones and
  for keyboard users because touch screens do not support mouse hover.
- The #footer-details element contains the three additional link
  columns. It starts with the HTML hidden attribute.
- JavaScript uses mouseenter to open the footer when the mouse
  enters it and mouseleave to close it when the mouse leaves.
- Clicking the button toggles the same content on touch screens.
- focusin and focusout make the expanded information accessible to
  keyboard users.
- aria-expanded changes between true and false so assistive
  technology can understand whether the footer is expanded.
If you want the footer to open only when the mouse hovers over it, you
can remove the footer button's event listener. However, keeping the
button is recommended for accessibility and mobile use.

       JavaScript concepts in simple language
- const name = ... creates a variable that cannot be reassigned.
- document.querySelector(".class") finds the first element matching
  a CSS selector. A dot selects a class, while a hash selects an ID.
- if (element) checks whether an element was found before the code
  tries to use it.
- addEventListener("click", ...) waits for a click before running a
  function.
- function or () => {} defines a reusable group of instructions.
- getAttribute() reads an HTML attribute.
- setAttribute() changes an HTML attribute.
- .hidden = true hides an element, while .hidden = false makes it
  visible.
- event.preventDefault() stops the browser's default action, such as
  reloading the page when a form is submitted.
- textContent changes the text inside an element safely.
- window.matchMedia("(hover: hover) and (pointer: fine)") checks
  whether the current device supports precise pointer hover.

.
