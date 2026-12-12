<p align="center">
  <img src="docs/brand/readme-cover.svg" width="1200" alt="NSENSE — The visit comes first. A workspace for the doctor–patient conversation." />
</p>

<p align="center">
  <a href="https://nsense.co.in"><strong>Explore NSENSE</strong></a> &nbsp; / &nbsp;
  <a href="https://nsense.co.in/platform">Try a consultation</a> &nbsp; / &nbsp;
  <a href="mailto:contact@nsense.co.in">Get in touch</a>
</p>

NSENSE is building a consultation workspace for Indian outpatient clinics. It brings consented recording, speaker-labeled transcripts, editable clinical drafts, and doctor-approved prescriptions into the same visit. Patients receive the released prescription in their account. Planned scheduling, doctor calendars and availability, appointment statuses, and daily queues connect to existing patient profiles and EMR. Appointments are optional. NSENSE retains its consultation focus; there is no separate patient registration module.

<p align="center">
  <img src="docs/brand/consultation-flow.svg" width="1200" alt="The proposed workflow moves from patient consent to speaker transcript, clinical draft, doctor approval, and patient access." />
</p>

## Explore the planned product scope

The public [feature plan](https://nsense.co.in/features) groups NSENSE’s planned capabilities before, during, and after a visit. Scheduling, availability, queues, profiles and EMR, consultation intelligence, prescribing review, patient access, follow-ups, communication, and WhatsApp reminders remain in development. The clinic-day and consultation demonstrations use fictional browser data.

## Step inside a consultation

The website lets you explore the same fictional visit from the conversation, the doctor’s desk, and the patient’s account. In the walkthrough, confirm consent, simulate a recording, read the transcript, edit the draft, then approve and release the sample prescription.

Capture, AI drafting, and account delivery are simulated with prewritten browser data. The Firebase sign-in integration requires deployment configuration.

<p align="center">
  <a href="https://nsense.co.in/platform"><strong>Walk through the sample visit</strong></a>
</p>

<p align="center">
  <img src="docs/brand/patient-reminders.svg" width="1200" alt="Planned WhatsApp reminders for medicines and follow-up visits, with patient opt-in and the doctor-approved plan. Message examples are illustrative." />
</p>

WhatsApp medicine and follow-up reminders are planned. The reminders shown above illustrate the patient experience being designed.

<p align="center">
  <img src="docs/brand/architecture.svg" width="1200" alt="The intended product architecture assigns capture, processing, clinical review, and patient delivery distinct responsibilities." />
</p>

<details>
<summary><strong>Explore the design questions</strong></summary>

- **Patient choice** — Recording begins after consent. A patient can decline and continue the appointment.
- **Speaker attribution** — The doctor checks who said what before relying on a draft.
- **Interrupted connectivity** — The intended capture buffer and upload queue need recovery testing during clinic evaluation.
- **Clinical release** — The patient receives the prescription after the doctor explicitly approves and releases it.

</details>

<p align="center">
  <img src="docs/brand/research.svg" width="1200" alt="Planned nursing care plan research explores structured drafts and expert evaluation for factual consistency, omissions, and usefulness." />
</p>

A separate experimental module explores nursing care plan generation and fine-tuning. It has no clinical validation or deployment. Evaluation would involve nursing experts and case-grounded review.

<p align="center">
  <img src="docs/brand/identity.svg" width="1200" alt="NSENSE identity uses citron E8FF4F, charcoal 171919, porcelain F6F5F1, Manrope, IBM Plex Mono, and the custom N mark." />
</p>

The shared N geometry lives in [Brand.tsx](src/components/Brand.tsx) and [nsense.svg](public/nsense.svg). Brand tokens, responsive layouts, and reduced-motion styles live in [src/index.css](src/index.css).

<details>
<summary><strong>Development, configuration, and deployment</strong></summary>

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

</details>

## Build with care

Start a feature branch and run TypeScript checking and the production build before opening a pull request. For interface changes, check desktop and mobile layouts, keyboard access, and reduced motion.

Keep capability descriptions aligned with implementation status, including the patient’s consent and the doctor’s approval.

---

<p align="center">
  <strong>NSENSE</strong><br />
  <a href="https://nsense.co.in">nsense.co.in</a> &nbsp; · &nbsp;
  <a href="mailto:contact@nsense.co.in">contact@nsense.co.in</a>
</p>

### For patients and clinics

The public homepage offers both patient and clinic perspectives. The [patient experience](https://nsense.co.in/patients) explains planned approved prescriptions, accessible visit records, and opted-in WhatsApp reminders through a fictional browser-only account. No real patient data is collected, no messages are sent, and access or pricing is not implied to be available.
