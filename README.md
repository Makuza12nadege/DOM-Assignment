# Explorer Hub

A dynamic, interactive single-page web application built with HTML, CSS, and vanilla JavaScript that demonstrates a wide range of DOM manipulation techniques.

---

## Short Description

Explorer Hub is an activity discovery page where users can browse featured activities, manage a personal activity list, switch between light and dark themes, and interact with various dynamic UI elements — all without any page reloads.

---

## Features Implemented

| Feature | Description |
|---|---|
| **Navigation Highlighting** | Active nav link is highlighted; only one link is active at a time |
| **Dropdown Menu** | Nested "Explore" menu with show/hide toggle via JavaScript |
| **Hamburger Menu** | Responsive hamburger icon toggles the nav on small screens |
| **Text Manipulation** | "Inspire Me" button cycles through motivational quotes; "Reset" restores original text |
| **Dark / Light Mode** | Theme toggle button dynamically switches background and text colors |
| **Input & Display** | User input is captured and displayed on the page without a reload |
| **Dynamic List** | Users can add custom activities to a personal list |
| **Element Removal** | Clicking any list item removes it from the DOM |
| **Search / Filter** | Real-time search filters list items as the user types |
| **Activity Cards** | 6 cards (Hiking, Street Food, Museum, Rafting, Kayaking, Cooking) each with an "Add to My List" button |

---

## What the Project Demonstrates

- Selecting DOM elements using `getElementById`, `querySelector`, and `querySelectorAll`
- Attaching and handling events with `addEventListener`
- Dynamically creating and removing DOM elements (`createElement`, `remove`)
- Modifying text content (`textContent`)
- Toggling CSS classes to change styles (`classList.toggle`, `classList.add`, `classList.remove`)
- Showing and hiding elements using a `.hidden` CSS utility class
- Filtering displayed content based on user input
- Responsive design using CSS media queries and a JavaScript-driven hamburger menu
- CSS custom properties (variables) for seamless light/dark mode switching

---

## Project Structure

```
explorer-hub/
├── index.html   — Page structure and content
├── style.css    — Styling, CSS variables, responsive layout
├── script.js    — All DOM manipulation and interactivity
└── README.md    — Project documentation
```

---

## How to Run

1. Clone or download the repository
2. Open `index.html` in any modern web browser
3. No build tools or dependencies required

---

## Student Information

- **Student Name:** [Your Name]
- **Course:** [Your Course Name]
- **Assignment:** DOM Manipulation — Interactive Web Page

---

## Commit History Overview

Each commit represents a meaningful stage of development:

1. `init: project structure and base HTML`
2. `feat: navbar with dropdown and hamburger menu`
3. `feat: hero section, text manipulation, dark mode toggle`
4. `feat: input capture, activity cards, and card interaction`
5. `feat: dynamic list, item removal, and search filter`
6. `style: responsive layout and CSS polish`
7. `docs: add README and final review`
