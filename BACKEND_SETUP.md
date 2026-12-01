# NovaMind Backend Setup and Deployment

The backend is an Express API. It saves Contact and Courses form submissions to MongoDB and can send each submission to `NOTIFICATION_EMAIL` by email.

## Local development

1. Copy `backend/.env.example` to `backend/.env`.
2. Set a working `MONGO_URI`. Keep all real credentials in `backend/.env`; do not commit or upload that file.
3. In a terminal:

   ```bash
   cd backend
   npm install
   npm run dev
   ```

4. The API listens on port 5000 by default. Open `http://localhost:5000/api/health`; it should return `"database":"connected"`.
5. For local form email notifications, set `SMTP_USER`, `SMTP_APP_PASSWORD`, and `NOTIFICATION_EMAIL`. Gmail requires an App Password; do not use the regular account password.

## Production hosting

The host must support a long-running Node.js application. A static-only web host can serve the React frontend, but cannot run this API.

1. Create an API subdomain such as `api.example.com` and point it to a Node.js application in the hosting panel.
2. Use Node.js 20 or newer, set the application root to the `backend` folder, startup file to `src/server.js`, and start command to `npm start`.
3. Upload the backend source and package files. Do not upload `node_modules`, `.env`, or any file containing credentials. Run `npm install` from the backend application root using the host terminal or its package installer.
4. Create a MongoDB Atlas database user and database, allow the host's outbound IP in Atlas Network Access, and copy the Atlas URI into the host's private environment settings.
5. Set these environment variables in the hosting panel:

   ```text
   NODE_ENV=production
   MONGO_URI=<private MongoDB Atlas connection string>
   JWT_SECRET=<unique random secret, at least 32 characters>
   CLIENT_URL=https://example.com,https://www.example.com
   NOTIFICATION_EMAIL=novamindsmc@gmail.com
   SMTP_HOST=smtp.gmail.com
   SMTP_PORT=465
   SMTP_SECURE=true
   SMTP_USER=novamindsmc@gmail.com
   SMTP_APP_PASSWORD=<Google App Password>
   ```

   Let the host supply `PORT` when it does so automatically. Otherwise use the port assigned to the Node.js application. Never put database, JWT, or SMTP secrets in the React frontend or in a public folder.

6. Restart the Node.js application. It must log `MongoDB connected successfully`. Missing production settings or a MongoDB connection failure now stops the API from starting.
7. Check `https://api.example.com/` for the API status and `https://api.example.com/api/health` for `"database":"connected"`. The health route now checks the real Mongoose connection.
8. In the frontend project root, set `VITE_API_URL=https://api.example.com/api` in `.env.production`, run `npm run build`, then upload the contents of `dist` to the web root. This value is compiled into the frontend at build time.
9. Submit a Contact and a Courses form. Confirm each record reaches MongoDB and an email arrives at `NOTIFICATION_EMAIL`. Check spam and Node logs if email delivery fails.

## Create the first admin account (optional)

The API has an admin login route. There are no default credentials. Set `ADMIN_NAME`, `ADMIN_EMAIL`, and a unique `ADMIN_PASSWORD` of at least 12 characters in the private backend environment, then run this once from the backend application root:

```bash
npm run create-admin
```

The script refuses to overwrite an existing account and does not print the password. Remove the temporary `ADMIN_PASSWORD` environment setting after account creation.

## API routes

- `POST /api/contact` — validate and save a Contact submission, then send a notification email when SMTP is configured.
- `POST /api/courses/inquiry` — validate and save a course inquiry, then send a notification email when SMTP is configured.
- `POST /api/auth/login` — authenticate an existing admin.
- `GET /api/health` — report API and MongoDB connection status.
