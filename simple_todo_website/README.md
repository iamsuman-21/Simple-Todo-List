# Simple To-Do List Website (Frontend + Backend)

A beginner-friendly full-stack To-Do List app built with HTML, CSS, JavaScript, Node.js and Express. Tasks are saved in `tasks.json`.

## Features
- Add tasks
- Mark tasks as completed / not completed
- Delete tasks
- View task and completion counts
- Server-side JSON file storage

## Requirements
Install Node.js (LTS) from https://nodejs.org/

## Run in VS Code / PowerShell
1. Extract the ZIP file.
2. Open the extracted `simple_todo_website` folder in VS Code.
3. Open Terminal in VS Code.
4. Install dependencies:
   ```bash
   npm install
   ```
5. Start the backend server:
   ```bash
   npm start
   ```
6. Open this address in your browser: http://localhost:3000

Keep the terminal running while using the website. Press `Ctrl + C` to stop the server.

## Project structure
- `server.js` — Express backend and API
- `tasks.json` — task data storage
- `public/index.html` — frontend page
- `public/style.css` — website design
- `public/script.js` — frontend behavior and API calls
