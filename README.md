# Prasanna Vijayakumar | AI Engineer Portfolio

Personal portfolio of Prasanna Vijayakumar, AI Engineer at Zlendo Technologies, working on LLMs, RAG, agents and computer vision.

![Home page: portrait in front of a large red AI Engineer title](public/og-image.png)

**Live site:** https://prasanna-ai-portfolio.web.app

It is a React site with no backend, database or environment variables. All text and project data live in `src/data/`.

- Dark and light themes, remembered between visits
- A small vector search over the projects, running entirely in the browser
- A page for each main project: the problem, how it works, contributions and results
- Works on phones, and respects the reduced-motion setting

## Quick start

You need [Node.js](https://nodejs.org/) 20 or newer, which includes npm.

```sh
git clone https://github.com/Prasannavij/Portfolio.git
cd Portfolio
npm ci
npm run dev
```

Open http://localhost:8080. The page reloads as you edit.

## Commands

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the development server on port 8080 |
| `npm run build` | Build the production site into `dist/` |
| `npm run preview` | Serve the built `dist/` locally to check it before deploying |
| `npm test` | Run the Vitest tests once |
| `npm run test:watch` | Run the tests on every change |
| `npm run test:e2e` | Check layout, fonts and navigation in a real browser (needs Google Chrome) |
| `npm run lint` | Check the code with ESLint |

## Built with

| Area | Technology |
| --- | --- |
| UI | React 18, TypeScript |
| Build tool | Vite 5 with the SWC React plugin |
| Styling | Tailwind CSS 3, shadcn/ui (Radix UI) |
| Animation | Framer Motion |
| Icons | Lucide |
| Routing | React Router 6 |
| Themes | next-themes |
| Tests | Vitest, Testing Library, Playwright |
| Hosting | Firebase Hosting |

## Project structure

```text
├── index.html              Page title, description and social preview tags
├── public/                 Photo, resume, favicon and social preview
├── src/
│   ├── main.tsx            Entry point
│   ├── App.tsx             Providers and routes
│   ├── index.css           Theme colours and shared styles
│   ├── data/
│   │   ├── profile.ts      Bio, skills, jobs, education, contact details
│   │   └── projects.ts     All projects and their detail pages
│   ├── pages/
│   │   ├── Index.tsx       Home page: sets the order of the sections
│   │   ├── ProjectPage.tsx Project detail page at /projects/<slug>
│   │   ├── ResumePage.tsx  Shows the resume PDF at /resume
│   │   └── NotFound.tsx    404 page
│   ├── components/         One file per section
│   │   └── ui/             shadcn/ui components
│   ├── lib/vector-search.ts TF-IDF search used by "Search my work"
│   └── test/               Unit tests
├── e2e/                    Browser tests
├── tailwind.config.ts      Fonts, colours and animations
├── vite.config.ts          Dev server port and the `@` alias for `src/`
└── firebase.json           Hosting configuration
```

## Updating the content

| To change | Edit |
| --- | --- |
| Name, role, bio, skills, jobs, education, contact details | `src/data/profile.ts` |
| Projects | `src/data/projects.ts` |
| Menu links | `navLinks` in `src/components/Navbar.tsx` |
| Colours | CSS variables at the top of `src/index.css` |
| About photo | Replace `public/Photo/my_pic.png` (see below) |
| Home page photo | Replace `public/Photo/my_pic_cutout.webp`, a square WebP with a transparent background |
| "How I work" steps | `process` in `src/data/profile.ts` |
| Resume | Replace `public/Resume/Prasanna_vijayakumar.pdf` (see below) |
| Search and social preview text | `index.html` |

To add a project, add an entry to the `projects` array:

```ts
{
  slug: "my-project",
  title: "My project",
  kind: "Personal project",
  tagline: "What it does, in one sentence.",
  tech: ["Python", "FastAPI"],
  links: [{ label: "Source code", href: "https://github.com/..." }],
  featured: true, // large card; leave out for a smaller entry
},
```

Add `details` to give it its own page at `/projects/my-project`. Existing entries show how. For company work, list what it can do in `features` and leave out `steps`. To group small projects into one category, add `items` instead. Leave `links` empty for private work.

"More projects" lists the first three entries without `featured`, in file order. The rest stay in "Search my work" and on GitHub.

### Changing the photo or resume

The site loads both files from the `main` branch on GitHub, so there is no need to deploy again:

The home page uses a separate cut-out, `my_pic_cutout.webp`. It does not change when you replace `my_pic.png`, so replace both to change the photo everywhere.

1. Give the new file exactly the same name: `my_pic.png` or `Prasanna_vijayakumar.pdf`.
2. On a computer or phone, open the upload page for the [photo](https://github.com/Prasannavij/Portfolio/upload/main/public/Photo) or the [resume](https://github.com/Prasannavij/Portfolio/upload/main/public/Resume), and choose the file.
3. Select **Commit changes**. The site shows the new file after about 5 minutes.

Run `git pull` before working on the code again. If GitHub can't be reached, the site shows the copies from the last deploy.

## Deployment

The site is hosted on the Firebase project `prasanna-ai-portfolio`, set in `.firebaserc`. Deploying needs access to that project.

```sh
npm run build
npx firebase-tools login
npx firebase-tools deploy --only hosting
```

`firebase.json` publishes `dist/` and sends every path to `index.html`, so client-side routes work after a refresh.

## Contact

[LinkedIn](https://www.linkedin.com/in/PrasannaV08/) · [GitHub](https://github.com/Prasannavij)
