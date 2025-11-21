# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

## App Features (from src/App.jsx)

- Rate-limited API calls: the app uses a small rate limiter (LIMIT_MS = 300) to avoid sending requests too quickly to the supplier API.
- Logged network requests: `loggedFetch` logs the request URL, HTTP status and request duration to the browser console for debugging.
- Response mapping: the API response `clicks` array is mapped to simplified objects with `clickId`, `country`, and `payout` (see `mapAllClicks` / `mapClickData`).
- Loading & error handling: the UI displays a loading indicator and shows errors returned during fetch.
- Placeholder API URL: the app uses a template supplier URL with placeholders for `publisher_id`, `subid`, and `country` — replace these with real values before use.
- UI output: the app renders the raw JSON as well as a friendly list (Click ID, Country, Payout) for each click.

- The answer to the 2nd question is available in `Answer.txt`.


