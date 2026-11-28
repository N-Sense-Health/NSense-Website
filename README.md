# NSENSE

NSENSE is building a doctor–patient consultation workspace for consented audio capture, speaker-labeled transcripts, reviewable clinical drafts, and patient access to doctor-approved prescriptions.

The public consultation walkthrough runs in the browser with fictional, prewritten data. It simulates recording, drafting, approval, and delivery without microphone access, clinical APIs, or patient storage. Existing account sign-in uses Firebase.

Nursing care plan generation and fine-tuning are planned research. The experiment has no clinical validation or deployment.

## Local development

```sh
npm ci
npm run dev
npm run lint
npm run build
```

The production build is generated in `dist/`. Configure the existing host to serve `index.html` for application routes such as `/platform` and `/research`.
