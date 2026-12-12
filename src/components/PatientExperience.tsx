import { useId, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowUpRight,
  Bell,
  CalendarDays,
  Check,
  ChevronDown,
  FileCheck2,
  FolderHeart,
  RotateCcw,
  ShieldCheck,
} from "lucide-react";
import { usePublicMotion } from "../context/PublicMotion";

const views = [
  { id: "prescription", label: "My prescription", Icon: FileCheck2 },
  { id: "records", label: "My visits", Icon: FolderHeart },
  { id: "reminders", label: "My reminders", Icon: Bell },
] as const;
const benefits = [
  {
    Icon: FileCheck2,
    title: "Your plan, ready to return to.",
    body: "The prescription your doctor approves and releases is planned to appear in your patient account. A clear place to find the plan after you leave.",
  },
  {
    Icon: FolderHeart,
    title: "Your visits, with some context.",
    body: "Keep track of your accessible visit records and released prescriptions, so there is something to return to before the next conversation.",
  },
  {
    Icon: Bell,
    title: "A little help remembering.",
    body: "Choose whether to receive planned WhatsApp reminders for medicines and follow-up visits, based on the doctor-approved plan.",
  },
];

export default function PatientExperience({
  full = false,
}: {
  full?: boolean;
}) {
  const [view, setView] =
    useState<(typeof views)[number]["id"]>("prescription");
  const [medicine, setMedicine] = useState(false),
    [followUp, setFollowUp] = useState(false);
  const [expanded, setExpanded] = useState(false),
    [record, setRecord] = useState("latest");
  const reduced = usePublicMotion();
  const uid = useId();
  const panel = uid + "-panel";
  const heading = uid + "-heading";
  const BenefitHeading = full ? "h2" : "h3";
  const PanelHeading = full ? "h3" : "h4";
  return (
    <section
      className={"patient-experience " + (full ? "patient-full" : "")}
      id="for-patients"
      aria-labelledby={heading}
    >
      <div className="wrap">
        <div className="patient-intro">
          <div>
            <p className="eyebrow">For patients / Planned experience</p>
            {full ? (
              <h1 id={heading}>
                Leave the clinic.
                <br />
                <em>Keep the plan.</em>
              </h1>
            ) : (
              <h2 id={heading}>
                Leave the clinic.
                <br />
                <em>Keep the plan.</em>
              </h2>
            )}
          </div>
          <div>
            <p>
              A visit is only part of looking after yourself. NSENSE is being
              built to help you find your doctor-approved prescription, revisit
              your records, and keep the next step in sight.
            </p>
            <p className="patient-development">
              <span aria-hidden="true" /> In development. This is a fictional
              preview, not a live patient account.
            </p>
          </div>
        </div>
        <div className="patient-layout">
          <div className="patient-benefits">
            {benefits.map(({ Icon, title, body }, i) => (
              <article key={title}>
                <div>
                  <span className="patient-benefit-icon">
                    <Icon size={23} aria-hidden="true" />
                  </span>
                  <span className="patient-benefit-number" aria-hidden="true">
                    0{i + 1}
                  </span>
                </div>
                <BenefitHeading>{title}</BenefitHeading>
                <p>{body}</p>
              </article>
            ))}
          </div>
          <div className="patient-account">
            <div className="patient-account-top">
              <span>
                <img src="/nsense.svg" alt="" /> My NSENSE
              </span>
              <span>Fictional preview</span>
            </div>
            <div className="patient-account-greeting">
              <p>Your space after the visit</p>
              <BenefitHeading>Hello, Alex.</BenefitHeading>
              <span className="patient-avatar" aria-hidden="true">
                AM
              </span>
            </div>
            <div
              className="patient-account-nav"
              role="group"
              aria-label="Explore the sample patient account"
            >
              {views.map(({ id, label, Icon }) => (
                <button
                  type="button"
                  key={id}
                  aria-pressed={view === id}
                  aria-controls={panel}
                  onClick={() => setView(id)}
                >
                  <Icon size={17} aria-hidden="true" />
                  {label}
                </button>
              ))}
            </div>
            <div className="patient-account-panel" id={panel}>
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={view}
                  initial={reduced ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: reduced ? 0 : -6 }}
                  transition={{ duration: reduced ? 0 : 0.18 }}
                >
                  {view === "prescription" && (
                    <>
                      <div className="patient-preview-status">
                        <ShieldCheck size={16} aria-hidden="true" /> Reviewed
                        and released · Sample
                      </div>
                      <PanelHeading>Your follow-up visit</PanelHeading>
                      <p>
                        The version you receive comes after the doctor’s review
                        and release.
                      </p>
                      <button
                        className="patient-prescription-toggle"
                        type="button"
                        aria-expanded={expanded}
                        aria-controls={uid + "-prescription"}
                        onClick={() => setExpanded((value) => !value)}
                      >
                        {" "}
                        {expanded
                          ? "Close sample prescription"
                          : "Open sample prescription"}
                        <ChevronDown size={17} aria-hidden="true" />
                      </button>
                      {expanded && (
                        <div
                          className="patient-prescription-detail"
                          id={uid + "-prescription"}
                        >
                          <strong>Follow-up visit · Fictional example</strong>
                          <p>
                            Visit reviewed. The next appointment will be
                            confirmed with the clinic.
                          </p>
                          <p>
                            No medicine or dosage is included in this
                            illustration. Your real plan would come from your
                            doctor.
                          </p>
                        </div>
                      )}
                      <div className="patient-account-note">
                        <FileCheck2 size={19} aria-hidden="true" />
                        <p>
                          Your account is planned to show released
                          prescriptions. Audio, transcripts, and unfinished AI
                          drafts stay in the clinical workflow.
                        </p>
                      </div>
                    </>
                  )}
                  {view === "records" && (
                    <>
                      <span className="patient-panel-label">
                        YOUR VISIT HISTORY · SAMPLE
                      </span>
                      <PanelHeading>A record to return to.</PanelHeading>
                      <div
                        className="patient-record-options"
                        role="group"
                        aria-label="Choose a sample visit"
                      >
                        {[
                          {
                            id: "latest",
                            name: "Follow-up visit",
                            label: "Latest sample visit",
                          },
                          {
                            id: "previous",
                            name: "Consultation",
                            label: "Previous sample visit",
                          },
                        ].map((item) => (
                          <button
                            type="button"
                            key={item.id}
                            aria-pressed={record === item.id}
                            onClick={() => setRecord(item.id)}
                          >
                            <CalendarDays size={18} aria-hidden="true" />
                            <span>
                              {item.name}
                              <small>{item.label}</small>
                            </span>
                            {record === item.id && (
                              <Check size={17} aria-hidden="true" />
                            )}
                          </button>
                        ))}
                      </div>
                      <div className="patient-record-detail" aria-live="polite">
                        <strong>
                          {record === "latest"
                            ? "Follow-up visit"
                            : "Consultation"}
                        </strong>
                        <p>
                          {record === "latest"
                            ? "Doctor-reviewed follow-up summary and released prescription placeholder."
                            : "Earlier visit summary and released prescription placeholder."}
                        </p>
                        <small>
                          Fictional record · No clinical instructions
                        </small>
                      </div>
                    </>
                  )}
                  {view === "reminders" && (
                    <>
                      <span className="patient-panel-label">
                        YOUR CHOICE · PLANNED
                      </span>
                      <PanelHeading>Reminders, if you want them.</PanelHeading>
                      <p>
                        Try the sample preferences. Nothing is sent and no phone
                        number is collected.
                      </p>
                      <div className="patient-reminder-controls">
                        {[
                          {
                            checked: medicine,
                            set: setMedicine,
                            title: "Medicine reminders",
                            body: "Based on the approved medicine schedule",
                          },
                          {
                            checked: followUp,
                            set: setFollowUp,
                            title: "Follow-up visit reminders",
                            body: "Based on details shared by your clinic",
                          },
                        ].map((item) => (
                          <label key={item.title}>
                            <input
                              type="checkbox"
                              checked={item.checked}
                              onChange={(event) =>
                                item.set(event.target.checked)
                              }
                            />
                            <span>
                              {item.title}
                              <small>{item.body}</small>
                            </span>
                          </label>
                        ))}
                      </div>
                      <div className="patient-reminder-preview" role="status">
                        {medicine || followUp ? (
                          <>
                            <span className="patient-panel-label">
                              ILLUSTRATIVE WHATSAPP MESSAGE
                            </span>
                            <strong>
                              {medicine
                                ? "Your medicine reminder"
                                : "Your follow-up visit"}
                            </strong>
                            <p>
                              {medicine
                                ? "Check the medicine schedule in your doctor-approved prescription."
                                : "Check the upcoming follow-up details shared by your clinic."}
                            </p>
                            {medicine && followUp && (
                              <small>
                                Medicine and follow-up reminder previews are
                                enabled.
                              </small>
                            )}
                          </>
                        ) : (
                          <p>
                            Both reminder previews are off. Enable either
                            preference to explore a sample message.
                          </p>
                        )}
                      </div>
                    </>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>
            <div className="patient-account-bottom">
              <span>Browser-only illustration · No real patient data</span>
              <button
                type="button"
                aria-label="Reset sample patient account"
                onClick={() => {
                  setView("prescription");
                  setMedicine(false);
                  setFollowUp(false);
                  setExpanded(false);
                  setRecord("latest");
                }}
              >
                <RotateCcw size={14} aria-hidden="true" />
                Reset
              </button>
            </div>
          </div>
        </div>
        <div className="patient-invitation">
          <div>
            <strong>Your care. Your questions.</strong>
            <p>
              We’re shaping NSENSE for people receiving care as well as the
              clinics providing it. Tell us what you need after a visit.
            </p>
          </div>
          {full ? (
            <a
              className="button button-dark"
              href="mailto:contact@nsense.co.in?subject=NSENSE%20patient%20experience%20inquiry"
            >
              Ask about NSENSE for patients{" "}
              <ArrowUpRight size={17} aria-hidden="true" />
            </a>
          ) : (
            <Link className="button button-dark" to="/patients">
              Explore NSENSE for patients{" "}
              <ArrowUpRight size={17} aria-hidden="true" />
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}
