# Namebook

A React app for keeping a personal collection of names. Sign in with Google to add, edit, and delete names saved to Firebase Firestore. Each user's names are private to their account under the Firestore security rules.

## Setup

1. Create a Firebase project and register a **Web app**.
2. In **Authentication → Sign-in method**, enable **Google** and select a support email.
3. Create a **Cloud Firestore** database.
4. In Firestore's **Rules** tab, publish the rules from `firestore.rules`.
5. Copy `.env.example` to `.env` in the folder containing `package.json`:

   ```powershell
   Copy-Item .env.example .env
   ```

6. In Firebase **Project settings → General → Your apps**, select the web app and open **SDK setup and configuration → Config**. Add these values to `.env`:

   ```env
   VITE_FIREBASE_API_KEY=your_web_api_key
   VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
   VITE_FIREBASE_PROJECT_ID=your_project_id
   VITE_FIREBASE_APP_ID=your_web_app_id
   ```

   Replace the examples with your Firebase values. Don't add quotes or spaces around `=`. `.env` is excluded from Git.

## Run locally

From the directory containing `package.json` (the inner `name-crud` folder), run:

```powershell
npm install
npm run dev
```

Open the URL Vite prints, usually `http://localhost:5173`. Stop the server with **Ctrl+C**. Restart it after changing `.env`.

## Other commands

- `npm run build` — create a production build in `dist/`.
- `npm run preview` — preview the production build locally.
