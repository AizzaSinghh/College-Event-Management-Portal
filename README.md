# CampusPulse — College Event Management Portal

CampusPulse helps students discover campus events and clubs, save events, and manage their registrations. Organizers can create and edit event listings and view registrations from their dashboard.

The React app lives in `frontend/` and reuses the original CampusPulse stylesheet and images.

## Run locally

Install Node.js and npm, then run these commands from the repository root:

```bash
npm ci --prefix frontend
npm --prefix frontend run dev
```

Open the local URL printed by Vite, usually `http://localhost:5173/`.

To build the React app for production:

```bash
npm --prefix frontend run build
```

Vite writes the build to `frontend/dist/`.

## Features

- **Public pages** include the homepage, Events and Clubs directories, detail pages, About, and Contact.
- **Students** can create a demo account, register for events, save events, cancel registrations, and edit their profile.
- **Organizers** can create, edit, and delete local events, view registrations for their events, and edit their club profile.
- **Profiles** store names, avatar colors, and preferences. Dark mode persists across refreshes.
- **Contact and newsletter forms** simulate asynchronous submissions and save their demo records in the browser.

## React concepts used

| Concept | Where it is used |
| --- | --- |
| `useState` | Form feedback, mobile navigation, profile drafts, and dashboard data |
| `useContext` | Shared session and theme state through `PortalContext` |
| `useEffect` | Persisting session and theme state, scrolling to URL sections, and timed redirects |
| Arrays and `.map()` | Rendering homepage images, club cards, event listings, and timelines |
| Promises and `async`/`await` | Simulating contact and newsletter submissions |
| `localStorage` | Keeping demo data across page reloads |
| React Router | Navigating between pages and redirecting visitors based on their demo account role |

## Project structure

```text
frontend/
  src/
    components/             React pages and shared UI
    context/PortalContext.jsx
    eventStorage.js         Local events, registrations, and saved events
    App.jsx                 Routes and homepage layout
    main.jsx                React entry point
css/style.css               Original shared stylesheet
images/                     Original campus and club images
html/                       Original static pages
js/                         Original browser scripts
```

## Demo limitations

This is a browser-only demo. Accounts, events, and registrations are stored in `localStorage` and are specific to the browser profile and site URL. To test organizer and student interactions, use both demo accounts in the same browser at the same URL.

The demo stores passwords locally in plaintext, so use made-up credentials. The React version does not send password-reset emails, deliver contact messages or newsletters, or support Google sign-in.