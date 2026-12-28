# My Portfolio

> A portfolio website with 3D scenes, animated sections and project case studies.

![React](https://img.shields.io/badge/React-20232A?style=flat-square&logo=react&logoColor=61DAFB)
![Three.js](https://img.shields.io/badge/Three.js-000000?style=flat-square&logo=threedotjs&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=flat-square&logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)
![GSAP](https://img.shields.io/badge/GSAP-0AE448?style=flat-square&logo=gsap&logoColor=black)

This is the code for my personal portfolio, a one-page site built with React and Three.js. It opens with a moving 3D tunnel, then scrolls through my background, projects, skills and certifications, and ends with a contact section.

It is still a work in progress. The contact form runs in demo mode, so it shows a success message but doesn't send anything yet. The resume file and the project links still need to be added.

## Key features

- **3D first screen:** a wireframe tunnel moves behind the title
- **Moving background:** a field of particles turns with the mouse and shifts as you scroll
- **Project case studies:** cards tilt under the mouse and open a window with the problem, the solution, a gallery and the tools used
- **Contact section:** a 3D globe turns slowly behind the form
- **Dark and light themes:** the site remembers which one you chose
- Smooth scrolling, a custom cursor, numbers that count up and a short opening animation

## Screenshot

![My Portfolio screenshot](docs/screenshot.jpg)

## Quick start

**You need:** [Node.js](https://nodejs.org) 22.12 or newer and [Git](https://git-scm.com).

**On Windows,** run these commands in Command Prompt. PowerShell blocks `npm` by default.

1. Get the code and install it:

   ```bash
   git clone https://github.com/PIYUSHYUZTA/My-portfolio.git
   cd My-portfolio
   npm install
   ```

2. Start the site. Press Ctrl+C when you want to stop it.

   ```bash
   npm run dev
   ```

3. Open <http://localhost:5173> in your browser. The opening animation takes about four seconds.

## How to use it

1. Click **Enter System** to jump to the projects, or use the menu at the top.
2. Click a project card to open its case study.
3. Click the sun icon at the top right to switch between the dark and light themes.

## Make it your own

- **Text:** each part of the page is one file in `src/sections/`. The project list is at the top of `Projects.jsx`.
- **Resume:** save your file as `public/resume.pdf`, and the link in the About section will download it.
- **Contact form:** create an [EmailJS](https://www.emailjs.com) account. Then, in `src/sections/Contact.jsx`, delete the `if (true)` demo block, uncomment the code below it and fill in your three EmailJS keys.

To make a production build, run `npm run build`. The finished files go to `dist/`. The settings for hosting it on Netlify are already in `netlify.toml`.

## Tech stack

- **Framework:** React 19 with Vite 7
- **3D:** Three.js with React Three Fiber, Drei and React Postprocessing
- **Animation:** Framer Motion, GSAP and Lenis for smooth scrolling
- **Styling and icons:** Tailwind CSS 3, Lucide and React Icons

## What's next

The next steps are to connect the contact form, add the resume and real project links, fix the layout on phones and make the light theme easier to read.

## Author

Piyush Nawani · [GitHub](https://github.com/PIYUSHYUZTA) · [LinkedIn](https://www.linkedin.com/in/piyush-nawani-b60030249)
