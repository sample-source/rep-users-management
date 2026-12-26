# REP Users Management

A mobile-friendly internal portal for managing user records and withdrawal requests. It uses React, TypeScript, and Vite for the frontend, with Firebase Authentication and Cloud Firestore for staff access and data storage.

## What it does

- Supports staff roles of **admin** and **master**. Masters manage their own users; admins can manage and approve users across the portal.
- Captures user identity, contact, date-of-birth, and bank details. The form validates Indian mobile numbers, Aadhaar numbers, bank account details, and an age over 18.
- Checks Aadhaar and personal mobile numbers for duplicates among the same owner's records.
- Keeps master-created users pending until an admin approves them. Admin-created users are approved immediately.
- Tracks visible/hidden users and filters user and withdrawal lists by date.
- Allows one pending withdrawal per user at a time. A master can cancel their own pending request; after a request is approved, rejected, or cancelled, another can be raised.
- Lets admins approve requests with an adjusted amount or reject them. Approved requests record a 10% commission; the app does not issue payments.

## Requirements

- Node.js 22 or newer and npm
- A Firebase project with Authentication and Cloud Firestore enabled
- Firebase CLI for deploying Firestore rules

## Local setup

1. Create a Firebase project and register a web app in it.
2. In Firebase Authentication, enable **Google** sign-in.
3. Create a Cloud Firestore database.
4. Copy `.env.example` to `.env.local` and enter the six values from the Firebase web app configuration:

   ```text
   VITE_FIREBASE_API_KEY
   VITE_FIREBASE_AUTH_DOMAIN
   VITE_FIREBASE_PROJECT_ID
   VITE_FIREBASE_STORAGE_BUCKET
   VITE_FIREBASE_MESSAGING_SENDER_ID
   VITE_FIREBASE_APP_ID
   ```

   PowerShell:

   ```powershell
   Copy-Item .env.example .env.local
   ```

   Do not commit `.env.local`.

5. Add `localhost` under Firebase Authentication → Settings → Authorized domains.
6. Deploy the Firestore rules from this repository to the same Firebase project:

   ```sh
   firebase login
   firebase use --add
   firebase deploy --only firestore:rules
   ```

7. Install dependencies and start the development server:

   ```sh
   npm ci
   npm run dev
   ```

The local Vite server prints its URL when it starts.

## Provision staff access

There is no public sign-up. Each staff member signs in with their Google account, then an admin provisions their access in Firestore:

1. Find the staff member's Firebase Authentication UID.
2. Create a `portalUsers/{uid}` document using that UID as the document ID.
3. Set `role` to `admin` or `master`. `displayName` is optional.

Example:

```json
{
  "role": "master",
  "displayName": "Alex Morgan"
}
```

Role documents must be managed in Firebase Console; the client rules do not allow the app to create or change them.

## GitHub Pages deployment

The `Deploy to GitHub Pages` workflow builds and publishes the frontend on pushes to `main`; it can also be started manually from the repository's Actions tab.

Before deploying:

1. In GitHub, open **Settings → Secrets and variables → Actions** and create repository Actions secrets for all six `VITE_FIREBASE_*` values listed above, using the Firebase web app configuration. The workflow stops with an error if any are missing.
2. Under **Settings → Pages**, choose **GitHub Actions** as the build and deployment source.
3. Add `sample-source.github.io` to Firebase Authentication → Settings → Authorized domains.
4. Push a commit to `main` or run the workflow manually.

The site URL is <https://sample-source.github.io/rep-users-management/>. GitHub Pages hosts only the frontend; Firebase Authentication and Firestore remain separate services. Deploy `firestore.rules` to Firebase separately.

## Data and access

- `portalUsers/{uid}` stores staff roles.
- `managedUsers/{userId}` stores user details, owner (`createdBy`), visibility, approval status, and a pending-withdrawal marker. Email is not collected by the current form; older records may still contain it.
- `withdrawals/{withdrawalId}` stores the requested amount, status, owner, decision details, and commission.

Firestore security rules restrict records by role and owner and enforce withdrawal state transitions. Deploy those rules before using the app with real data. Firebase web configuration is included in the browser build; access control must come from Firebase Authentication and Firestore rules, not from keeping frontend configuration private.

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the local Vite development server |
| `npm run build` | Type-check and create the production build |
| `npm run lint` | Run Oxlint |
| `npm run preview` | Preview the production build locally |

## Troubleshooting

- **Google sign-in configuration error:** Confirm Google sign-in is enabled, the Firebase Authentication support email is set, and the current host is listed under Authorized domains.
- **Missing or insufficient Firestore permissions:** Confirm the deployed rules target the same Firebase project as the app and that the signed-in UID has a matching `portalUsers/{uid}` document with a valid role.
- **GitHub Pages workflow reports missing Firebase settings:** Add all six required repository Actions secrets, then run the workflow again.
