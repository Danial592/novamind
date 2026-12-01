# Run NovaMind in VS Code

1. Open the `novamind` folder in VS Code.
2. Make sure Node.js is installed and dependencies have been installed with `npm install` in the project folder and `npm install` in `backend`.
3. Press **Ctrl+Shift+B** and choose **NovaMind: Run website + API** if prompted.
4. Open `http://localhost:5173` in your browser. The API runs on `http://localhost:5000`.

The backend needs a valid `backend/.env` with its MongoDB settings. The local `.env` is ignored by Git and is not included in shared copies. To enable form email notifications, set `SMTP_APP_PASSWORD` in `backend/.env` to a Google App Password for `novamindsmc@gmail.com`, then restart the API task. Do not share the password in chat or commit it to the project.

To stop both services, focus either VS Code terminal and press **Ctrl+C**, then stop the other terminal as well.
