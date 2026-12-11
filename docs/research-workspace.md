# NSENSE Research deployment

The research workspace is part of the existing Vite app. It opens automatically at `research.nsense.co.in` and can be reviewed at `/workspace` on a preview deployment. The public `/research` page keeps its existing product information.

## Cloud setup

Use a dedicated Firebase project for the research workspace.

1. Register a Firebase Web app and enable Email/Password authentication.
2. Create a Cloud Firestore database.
3. Publish `firestore.research.rules` using the Firebase console or `firebase deploy --only firestore:rules --config firebase.research.json --project YOUR_PROJECT_ID`.
4. Add these public Web app settings to the Netlify build environment.

```text
VITE_RESEARCH_FIREBASE_API_KEY=
VITE_RESEARCH_FIREBASE_AUTH_DOMAIN=
VITE_RESEARCH_FIREBASE_PROJECT_ID=
VITE_RESEARCH_FIREBASE_APP_ID=
```

These are Firebase client identifiers. Access to research documents is enforced by the Firestore rules.

5. Add `research.nsense.co.in` and your preview deployment hostname to Firebase Authentication's authorized domains.
6. Redeploy the website.
7. Create the owner's account from the research login and verify its email.
8. In the Firebase console, create `researchMembers/OWNER_EMAIL_IN_LOWERCASE` with the fields below. The Firebase console is the bootstrap path for owner access. The application cannot create or modify an owner membership.

```json
{
  "id": "owner@example.com",
  "email": "owner@example.com",
  "name": "Workspace owner",
  "role": "owner",
  "createdAt": 0
}
```

The owner signs in and uses People to grant admin, editor, or viewer access to specific email addresses. Share the workspace URL with each person. Each creates an account with their approved email and verifies it. Granting access records membership and does not send an invitation email.

## Subdomain

Add `research.nsense.co.in` as a custom domain on the existing Netlify site. If DNS is external, add the CNAME Netlify provides for `research`. Existing `public/_redirects` supports refreshes and direct visits. Confirm HTTPS before sharing the workspace.

## Behavior

- Projects, tasks, and ideas are separate Firestore documents with live updates.
- Transactional version checks reject stale edits and preserve concurrent changes.
- The ideas canvas stores each note's position. Task columns support drag/drop and a keyboard-accessible status selector.
- Archiving preserves a record. Include archived items to open and restore them.
- The immutable owner membership remains available when admins remove other members.
- Removing membership revokes data access through Firestore rules. The person's Firebase account can remain signed in but cannot read the workspace.
- Export downloads a JSON copy of the current workspace.
- Sample workspace data is fictional and saved only in the browser. It is separate from the Firebase workspace and grants no cloud access.
- The setup screen keeps cloud sign-in disabled until the Firebase client configuration is present.

## Local verification

Use `npm run lint` and `npm run build`. Verify the sample workspace at `http://localhost:3000/workspace`.

Run `npm run test:research-rules` with Java 21 or newer available. The command starts an isolated Firestore emulator with project `demo-nsense-research` and verifies access, roles, revocation, version checks, and record validation. Use `VITE_RESEARCH_USE_EMULATORS=true` only for local development. Deploy the reviewed rules before using the cloud workspace.

## Provisioned research backend

Firebase project `nsense-research` is provisioned on the Spark plan. The Web app is registered, Email/Password authentication is enabled, the default Firestore database is in `asia-south1` (Mumbai), and the tested rules are published. `researchMembers/aditya@nsense.co.in` is bootstrapped with the owner role. The owner still needs to create the authentication account and verify the email; no password has been generated or stored by this setup.

The existing Netlify `nsense` project has the four `VITE_RESEARCH_FIREBASE_*` build values. Netlify treats these client identifiers as secrets in its settings; `SECRETS_SCAN_OMIT_KEYS` excludes only those four public Firebase identifiers from output scanning because Vite includes them in the browser bundle. Access remains controlled by Firebase Authentication and the deployed Firestore rules.

Firebase authorizes `research.nsense.co.in`. No additional review domain was added to the authentication allowlist.

`research.nsense.co.in` is active as a domain alias on the existing Netlify `nsense` project, using Netlify DNS and HTTPS. PR #11 was merged separately during provisioning; its existing production branch (`main`) now serves both hosts. Production was rebuilt with the Firebase values, and the live research login is enabled. No separate Netlify project or research deployment branch was needed. Anonymous access to the live owner record was verified to return 403. The owner still needs to create the invited authentication account with `aditya@nsense.co.in`, choose a password, and verify the email before entering the workspace.
