# lab11-profiles

CS-301L Full Stack Web Development (Lab), Lab 11: React Basics, JSX, Components, Props and Styling.
A Developer Profiles page built with Vite + React (JavaScript). It uses only React, JSX, props and CSS
(no `useState`, no API calls).

## How to run

```bash
npm install
npm run dev        # development server (http://localhost:5173)
npm run build      # production build into dist/
npm run preview    # serve the production build locally
```

## Project structure

```
index.html
src/
  main.jsx
  App.jsx
  index.css                 (global: reset, font, background only)
  data/profiles.js          (array of developer objects)
  components/
    Header.jsx / Header.module.css
    AboutMe.jsx / AboutMe.module.css
    ProfileList.jsx / ProfileList.module.css
    ProfileCard.jsx / ProfileCard.module.css
    SkillList.jsx / SkillList.module.css
    SkillBadge.jsx            (inline styles, colour from a prop)
    Footer.jsx / Footer.module.css
screenshots/
```

## Component tree

```
App
├── Header
├── AboutMe
├── ProfileList            (props: profiles, onContact)
│   └── ProfileCard  x6    (props: name, role, level, isAvailable, skills, email, onContact, children)
│       └── SkillList      (props: skills, color)
│           └── SkillBadge x n   (props: label, color)
└── Footer
```

## Reflection questions

**1. What is JSX, and why can the browser not run it directly?**
JSX is a syntax extension that lets us write HTML-like markup inside JavaScript. It is not valid
JavaScript, so a tool (Vite, using Babel/esbuild) compiles every JSX tag into plain JavaScript function
calls (`React.createElement` or the modern `jsx()` runtime) before the browser receives the code.

**2. Why must a component start with a capital letter, and why can it return only one root element?**
React treats lowercase tags such as `<div>` as built-in HTML elements and capitalised tags such as
`<Header />` as our own components, so the capital letter tells React which one to call. A component
returns a single value, and a function can return only one thing, so several siblings must be wrapped
in one parent such as a `<div>` or a Fragment `<>...</>`.

**3. What is the difference between a prop and a normal variable? Why must a component never change its props?**
A normal variable lives inside one component and can be changed by it. A prop is an input passed in
from the parent, so it belongs to the parent. Props are read-only so data flows one way (parent to
child); if a child changed them, the same data would be modified in two places and the UI would become
unpredictable.

**4. Why does every item in a `map()` list need a key, and why is the array index a poor key when items can be reordered?**
React uses the key to match each item in the new render with the same item in the previous render, so it
updates only what changed. An index describes a position, not the item: if the list is reordered,
inserted into or filtered, the same index points to a different item, and React may reuse the wrong
element or keep wrong data. A stable unique value such as `id` avoids this.

**5. When would you choose a CSS Module, and when an inline style?**
A CSS Module is the default for component styling: its class names are scoped automatically, and it
supports `:hover`, `:focus`, `:disabled`, media queries and reuse. An inline style is for values that are
only known at run time, such as the level bar width `${level}%` or a colour from a prop. Inline styles
cannot use pseudo-classes or media queries.
