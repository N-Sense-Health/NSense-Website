<p align="center">
  <img src="docs/brand/readme-cover.svg" width="1200" alt="NSENSE — The visit comes first. Doctor–patient consultation software in signature citron, charcoal, and porcelain." />
</p>

<p align="center">
  <a href="https://nsense.co.in">Visit NSENSE</a> &nbsp;·&nbsp;
  <a href="https://nsense.co.in/platform">Explore the consultation</a> &nbsp;·&nbsp;
  <a href="mailto:contact@nsense.co.in">Contact us</a>
</p>

## Built around the appointment

NSENSE is building a consultation workspace for Indian outpatient clinics. The workflow begins with the patient’s consent and carries the conversation through a speaker-labeled transcript, an editable clinical draft, and a prescription reviewed and released by the doctor.

Patients receive the approved prescription in their account. Planned WhatsApp reminders help them keep track of medicines and follow-up visits, with their opt-in and the doctor-approved plan.

## Inside a visit

| Moment | What happens |
| --- | --- |
| Consent | The patient agrees to recording before capture begins. |
| Conversation | Speech is transcribed with doctor and patient speaker labels. |
| Clinical review | AI prepares a draft for the doctor to check and edit against the transcript. |
| Approval | The doctor explicitly approves and releases the prescription. |
| Patient access | The approved prescription appears in the patient’s account. |
| Aftercare · planned | Patients can opt in to WhatsApp medicine and follow-up reminders. |

## Explore this repository

This repository powers the public NSENSE website and its interactive product preview.

- Switch between the conversation, the doctor’s draft, and the patient account.
- Walk through sample consent, simulated recording, transcript review, draft editing, approval, and delivery.
- Explore clinic scenarios involving consent, speaker attribution, interrupted connectivity, and record release.
- Read about the consultation architecture, privacy goals, and future research.

The walkthrough uses fictional, prewritten data in the browser. Capture, AI drafting, prescription release, and patient delivery are simulated. WhatsApp reminders are planned. The Firebase sign-in integration is present and requires deployment configuration.

### Nursing care plan research

A separate planned experiment explores fine-tuning for structured nursing care plan drafts. Its evaluation would examine factual consistency, omissions, unsupported additions, and usefulness with nursing experts. The module is experimental and has no clinical validation or deployment.

## The NSENSE identity

| Element | Specification | Use |
| --- | --- | --- |
| Signature citron | `#E8FF4F` | Custom N mark, primary actions, and selected states |
| Charcoal | `#171919` | Navigation, product surfaces, and primary text |
| Porcelain | `#F6F5F1` | Page backgrounds and text on charcoal |
| Manrope | Sans serif | Interface and body copy |
| IBM Plex Mono | Monospace | Transcript timestamps, metadata, and progress |
| Custom N | Shared geometry | Website wordmark and favicon |

Use the existing mark geometry in [Brand.tsx](src/components/Brand.tsx) and [nsense.svg](public/nsense.svg). The interface uses rounded surfaces, pill controls, clear focus states, and motion that respects reduced-motion preferences. Brand colors live in [src/index.css](src/index.css).

## Run locally

Use Node.js 22 and npm with the committed lockfile.

```sh
git clone https://github.com/N-Sense-Health/NSense-Website.git
cd NSense-Website
npm ci
npm run dev
```

The development server opens at `http://localhost:3000`.

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start Vite for local development |
| `npm run lint` | Run TypeScript checking |
| `npm run build` | Build the production site into `dist/` |
| `npm run preview` | Serve the production build locally |

### Configuration

The public walkthrough uses sample data. Firebase configuration currently lives in [src/lib/firebase.ts](src/lib/firebase.ts) and reads `process.env.FIREBASE_*` values with demo defaults. [vite.config.ts](vite.config.ts) explicitly defines the Gemini environment value. A working sign-in deployment needs Firebase values wired into the build and an authorized domain in Firebase.

The inherited [.env.example](.env.example) lists `GEMINI_API_KEY` and `APP_URL`. The consultation preview uses prewritten content. Keep private credentials out of browser bundles and Git commits.

### Deployment

The website builds as a Vite static application. Netlify publishes `dist/`. The [public/_redirects](public/_redirects) rule is copied into that directory so direct links and refreshes on application routes reach `index.html`.

## Find your way around

```text
src/
  components/   Brand, navigation, footer, and consultation preview
  context/      Firebase authentication state
  lib/          Firebase initialization
  pages/        Homepage, consultation, product information, and policies
  index.css     Brand tokens, layout, responsive styles, and motion
public/
  nsense.svg    Branded favicon
  _redirects    Netlify application-route fallback
docs/brand/     README artwork
```

## Working on NSENSE

Start a feature branch, keep the change focused, and run `npm run lint` and `npm run build` before opening a pull request. For interface changes, check the full interaction at desktop and mobile widths, including keyboard access and reduced motion.

Describe product capabilities according to their implementation status. Keep the doctor’s approval and the patient’s consent visible throughout the consultation story.

---

<p align="center">
  <strong>NSENSE</strong><br />
  <a href="mailto:contact@nsense.co.in">contact@nsense.co.in</a>
</p>
