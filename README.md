# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

## Contact form email

The contact form writes each inquiry to the Firestore `mail` collection. The Firebase
Trigger Email extension watches that collection and sends the email to
`4dpestcontrolservices@gmail.com`. Each queued document temporarily stores the
inquiry fields and the extension's `to` and `message` fields.

1. Create a Firebase project, add a web app, and enable Cloud Firestore.
2. Add the values from `.env.example` to `.env.local` using the web app
   configuration from Firebase project settings. Set the same `VITE_FIREBASE_*`
   variables in your deployment environment, such as Vercel.
   To enable Analytics, link or enable Google Analytics for the Firebase project
   and set `VITE_FIREBASE_MEASUREMENT_ID` to the web app's GA4 Measurement ID.
   The site tracks page views, contact-link clicks, and successfully submitted
   contact forms. Review events in the linked GA4 property's Realtime or DebugView
   reports.
3. Install the Firebase **Trigger Email** extension from the Firebase console.
   Configure its SMTP connection and set its email documents collection to `mail`.
4. Install the Firebase CLI and select your project with `firebase use --add`.
   Deploy the Firestore rules and delivered-mail cleanup function with
   `firebase deploy --only firestore:rules,functions:deleteDeliveredMail`.
5. Restart the dev server after changing `.env.local`.

The Firestore rules allow only valid inquiry documents addressed to the business
email and do not allow clients to read, update, or delete mail documents. Configure
Firebase App Check for the web app before production to help reduce automated abuse.
The cleanup function deletes mail documents only after the Trigger Email extension
marks them `SUCCESS`; failed deliveries remain available for investigation or retry.
