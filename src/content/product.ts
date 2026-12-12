export type VisitPhase = "before" | "during" | "after";
export const productFeatures = [
  {
    title: "Appointment scheduling",
    phase: "before",
    detail:
      "Plan, reschedule, and cancel appointments against existing patient profiles. Appointments are optional.",
  },
  {
    title: "Doctor calendars & availability",
    phase: "before",
    detail:
      "Set working hours, visit duration, breaks, and unavailable periods. Check availability before confirming a slot.",
  },
  {
    title: "Appointment status & daily queue",
    phase: "before",
    detail:
      "Track scheduled, waiting, in-consultation, completed, and cancelled visits in a shared daily view.",
  },
  {
    title: "Patient profiles & EMR",
    phase: "before",
    detail:
      "Open an existing patient profile with medical history, prior visits, and clinical records. No separate registration module.",
  },
  {
    title: "Consented consultation recording",
    phase: "during",
    detail:
      "Ask for permission before recording. The consultation can continue when recording is declined.",
  },
  {
    title: "Speaker-labeled transcripts",
    phase: "during",
    detail:
      "Follow doctor and patient speech separately, with speaker attribution checked during review.",
  },
  {
    title: "AI clinical drafts",
    phase: "during",
    detail:
      "Organize the conversation into an editable clinical draft. The doctor verifies and corrects it.",
  },
  {
    title: "Doctor-approved prescriptions",
    phase: "during",
    detail:
      "Keep prescribing decisions with the doctor. Explicit approval and release precede patient delivery.",
  },
  {
    title: "Patient account & records",
    phase: "after",
    detail:
      "Give the patient a place to return to the released prescription and their accessible records.",
  },
  {
    title: "Follow-up management",
    phase: "after",
    detail:
      "Connect the approved plan to a future visit, with or without a previously scheduled appointment.",
  },
  {
    title: "Patient communication",
    phase: "after",
    detail:
      "Keep visit information and follow-up communication connected to the patient’s care.",
  },
  {
    title: "WhatsApp reminders",
    phase: "after",
    detail:
      "Planned medicine and follow-up visit reminders use the doctor-approved plan and require patient opt-in.",
  },
] as const;
export const phaseLabels: Record<VisitPhase, string> = {
  before: "Before the visit",
  during: "During the visit",
  after: "After the visit",
};
