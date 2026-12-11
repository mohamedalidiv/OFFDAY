# OFFDAY

A calm personal growth space: tasks, habits, goals, XP and a freeform drawing canvas.
Built with React 18 and Vite. All data is saved in your browser (localStorage).

## Run

    npm install
    npm run dev       # http://localhost:5173
    npm run build     # production build in dist/
    npm run preview   # serve the build

## Structure

    src/data.js                 seed data, helpers, XP and streak logic
    src/App.jsx                 shell, routing (hash), all six pages
    src/components/Studio.jsx   the drawing canvas and toolbar
    src/components/Focus.jsx    focus timer
    src/components/ui.jsx       icons, bars, task row, sketch thumbnail
    src/styles.css              all styling
