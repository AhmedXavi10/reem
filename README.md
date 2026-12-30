# For Reem

A small Vite website with an interactive letter.

## Run locally

Requires Node.js 20.19 or newer.

Double-click `OPEN-LETTER.bat` to install dependencies if needed, start the local server, and open the website.

Or run the commands manually:

```powershell
npm ci
npm run dev
```

Open the local URL printed by Vite.

## Build for publishing

```powershell
npm run build
```

The production website is generated in `dist`. Upload the contents of that folder to a static hosting provider. Vercel can build this project directly from the repository using the `npm run build` script and `dist` output directory.
