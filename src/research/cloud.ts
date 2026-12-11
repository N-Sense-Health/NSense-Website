import { initializeApp } from "firebase/app";
import { getAuth, connectAuthEmulator } from "firebase/auth";
import { getFirestore, connectFirestoreEmulator } from "firebase/firestore";

const env = (
  import.meta as ImportMeta & { env: Record<string, string | undefined> }
).env;
const config = {
  apiKey: env.VITE_RESEARCH_FIREBASE_API_KEY,
  authDomain: env.VITE_RESEARCH_FIREBASE_AUTH_DOMAIN,
  projectId: env.VITE_RESEARCH_FIREBASE_PROJECT_ID,
  appId: env.VITE_RESEARCH_FIREBASE_APP_ID,
};

export const researchConfigured = Object.values(config).every(Boolean);
const app = researchConfigured
  ? initializeApp(config, "nsense-research")
  : null;
export const researchAuth = app ? getAuth(app) : null;
export const researchDb = app ? getFirestore(app) : null;

if (env.DEV && app && env.VITE_RESEARCH_USE_EMULATORS === "true") {
  // Connect only when explicitly enabled for local security verification.

  connectAuthEmulator(researchAuth!, "http://127.0.0.1:9099", {
    disableWarnings: true,
  });
  connectFirestoreEmulator(researchDb!, "127.0.0.1", 8080);
}
