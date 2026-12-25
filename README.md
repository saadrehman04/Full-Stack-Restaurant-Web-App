# Restaurant Dashboard

Front end for a restaurant management dashboard, with Firebase sign-in and staff roles.

## What's in it

- Screens for orders, menu, tables, staff and analytics
- Email and Google sign-in with Firebase Authentication
- Admin or staff role read from Firestore at sign-in
- Light and dark themes

## Built with

Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4, Firebase, Zustand

## Run it locally

You need Node.js 20.9 or later.

```bash
git clone https://github.com/saadrehman04/Full-Stack-Restaurant-Web-App.git
cd Full-Stack-Restaurant-Web-App
npm install
npm run dev
```

Open http://localhost:3000.

To use sign-in, create a Firebase project with Authentication and Firestore turned on, then add its web app settings to `.env.local`:

```
NEXT_PUBLIC_FIREBASE_API_KEY=
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=
NEXT_PUBLIC_FIREBASE_PROJECT_ID=
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=
NEXT_PUBLIC_FIREBASE_APP_ID=
```

## Status

Work in progress. Sign-in and roles use Firebase, while the dashboard screens show sample data. The redirect that sends signed-out visitors to the login page is switched off so the screens can be previewed.
