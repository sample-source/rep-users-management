# People workspace

A mobile-friendly React portal for managing users and withdrawal requests. Firebase Authentication signs in portal staff; Cloud Firestore stores users and withdrawals and streams changes live.

## Start the portal

1. Create a Firebase project and register a web app.
2. Enable **Google** as a sign-in provider under Firebase Authentication and add your app's domain to its authorized domains.
3. Create a Firestore database.
4. Copy `.env.example` to `.env.local` and fill in the Firebase web-app configuration.
5. Each staff member signs in with their Google account once. In Firebase Authentication, find that account's UID and add a `portalUsers/{uid}` document using the UID as its document ID, with fields such as:

   ```json
   {
     "role": "master",
     "displayName": "Alex Morgan"
   }
   ```

   Set `role` to `admin` or `master`. Create these role documents in the Firebase console; the client rules intentionally prohibit role changes from the app.

6. Deploy the included Firestore rules:

   ```sh
   firebase use --add
   firebase deploy --only firestore:rules
   ```

7. Run `npm install`, then `npm run dev`.

Google handles staff identity; there are no username/password fields or public portal sign-up. Google accounts without a matching `portalUsers/{uid}` role document cannot use the portal. Do not replace the Firestore rules with publicly writable rules.

If Google sign-in reports `CONFIGURATION_NOT_FOUND`, initialize Firebase Authentication in the same project used by the web-app config, enable the Google provider, and set its support email. Confirm the current host (including `localhost` during development) is listed under Authentication → Settings → Authorized domains. If the API key is restricted in Google Cloud Console, allow the Identity Toolkit API. Restart Vite after changing `.env`.

If the portal reports **Missing or insufficient permissions** while checking the role, deploy `firestore.rules` to the same Firebase project configured in `.env`. That ruleset permits each signed-in user to read their own `portalUsers/{uid}` document. Confirm the document ID exactly matches the Firebase Authentication UID, then set its `role` to `admin` or `master`. The Firebase Console's active/published rules must be the ones deployed from this repository.

## Access and workflow

- **Master:** creates and edits users, hides/unhides users, sees only users they created, filters users by today/this month, and requests withdrawals for their users.
- **Admin:** has the master features across all users, and can approve a withdrawal with an adjusted amount or reject it.
- **Withdrawal commission:** an approved request records a 10% commission for its user, calculated from the final approved amount and rounded to two decimal places. It is tracked separately and does not change a balance or issue a payment.
- Both roles can see request status; master views are limited to requests associated with their own users.

## Firestore data

- `portalUsers/{uid}` — staff role (`admin` or `master`) and optional display name. Provision roles in the Firebase console.
- `managedUsers/{userId}` — name, email, phone, `createdBy`, `hidden`, `createdAt`, and `updatedAt`.
- `withdrawals/{withdrawalId}` — user and owner IDs, requested and approved amounts, `pending`/`approved`/`rejected` status, commission rate/amount, and timestamps.

User and withdrawal date filters use the browser's local calendar day/month. Amounts are stored as numbers; choose and consistently apply the currency used by your business.

## Scripts

- `npm run dev` — start the local development server
- `npm run build` — type-check and build for production
- `npm run lint` — lint the project
- `npm run preview` — preview the production build
