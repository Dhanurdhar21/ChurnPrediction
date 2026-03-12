# Churn Prediction System (ChurnIQ)

## Run locally

1) Install dependencies

```bash
npm install
```

2) Configure environment variables

- Copy `.env.example` to `.env.local`
- Fill in your Firebase project values (Firebase Console → Project settings → General → Your apps)

3) Start the dev server

```bash
npm run dev
```

Open the printed local URL (usually `http://localhost:5173/`).

## Authentication

The login page supports:

- Email/password sign-in
- Email/password sign-up
- Password reset (email)
- Google sign-in
- GitHub sign-in
- Anonymous (guest) sign-in

For Google/GitHub to work, enable the providers in Firebase Console → Authentication → Sign-in method.
