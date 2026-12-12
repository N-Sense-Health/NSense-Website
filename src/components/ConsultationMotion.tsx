import { usePublicMotion } from "../context/PublicMotion";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView } from "motion/react";
import { Check, MessageCircle, Pause, Play } from "lucide-react";

const scenes = [
  {
    label: "Conversation",
    title: "Two voices. One visit.",
    detail: "With the patient’s consent, capture the consultation.",
    type: "conversation",
  },
  {
    label: "Transcript",
    title: "Keep track of who said what.",
    detail: "Speaker labels help the doctor review the conversation.",
    type: "transcript",
  },
  {
    label: "Doctor review",
    title: "The doctor makes the call.",
    detail: "Check the draft, make corrections, then approve release.",
    type: "review",
  },
  {
    label: "Patient access",
    title: "The approved plan goes home.",
    detail: "Release the prescription to the patient’s account.",
    type: "delivery",
  },
];

export default function ConsultationMotion({
  sceneIndex,
}: {
  sceneIndex?: number;
}) {
  const [scene, setScene] = useState(0);
  const [playing, setPlaying] = useState(true);
  const reducedMotion = usePublicMotion();
  const container = useRef<HTMLElement>(null);
  const visible = useInView(container, { amount: 0.2 });
  const activeScene = sceneIndex ?? scene;
  const current = scenes[activeScene];

  useEffect(() => {
    if (sceneIndex !== undefined || !playing || reducedMotion || !visible)
      return;
    const timer = window.setTimeout(
      () => setScene((value) => (value + 1) % scenes.length),
      5200,
    );
    return () => window.clearTimeout(timer);
  }, [scene, playing, reducedMotion, visible, sceneIndex]);

  function selectScene(index: number) {
    setScene(index);
    setPlaying(false);
  }

  return (
    <section
      ref={container}
      className="consultation-motion"
      aria-label="Animated consultation overview"
    >
      <div className="motion-caption">
        <span>Fictional visit · Workflow illustration</span>
        {sceneIndex === undefined && !reducedMotion && (
          <button
            type="button"
            onClick={() => setPlaying(!playing)}
            aria-label={
              playing
                ? "Pause consultation animation"
                : "Play consultation animation"
            }
          >
            {playing ? <Pause size={16} /> : <Play size={16} />}
          </button>
        )}
      </div>
      <div
        className="motion-theatre"
        data-running={playing && visible && !reducedMotion}
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={current.type}
            className="motion-scene"
            initial={reducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: reducedMotion ? 0 : -10 }}
            transition={{ duration: reducedMotion ? 0 : 0.3 }}
          >
            {activeScene === 0 && (
              <div className="voice-duet">
                <div className="voice-track">
                  <span>Doctor</span>
                  <div aria-hidden="true">
                    {Array.from({ length: 28 }, (_, i) => (
                      <i
                        key={i}
                        style={{
                          height: 8 + Math.abs(Math.sin(i * 1.3)) * 43,
                          animationDelay: i * -0.09 + "s",
                        }}
                      />
                    ))}
                  </div>
                </div>
                <p className="spoken-line">
                  “What would you like to discuss today?”
                </p>
                <div className="voice-track patient">
                  <span>Patient</span>
                  <div aria-hidden="true">
                    {Array.from({ length: 28 }, (_, i) => (
                      <i
                        key={i}
                        style={{
                          height: 8 + Math.abs(Math.cos(i * 1.7)) * 43,
                          animationDelay: i * -0.13 + "s",
                        }}
                      />
                    ))}
                  </div>
                </div>
                <p className="spoken-line">“I’m here to review my progress.”</p>
              </div>
            )}
            {activeScene === 1 && (
              <div className="transcript-reveal">
                {[
                  ["Doctor", "What would you like to discuss today?"],
                  ["Patient", "I’m here to review my progress."],
                  ["Doctor", "Let’s confirm your follow-up plan."],
                ].map(([speaker, line], i) => (
                  <motion.div
                    key={line}
                    initial={reducedMotion ? false : { opacity: 0, x: -14 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: reducedMotion ? 0 : i * 0.35 }}
                  >
                    <span>{speaker}</span>
                    <p>{line}</p>
                  </motion.div>
                ))}
              </div>
            )}
            {activeScene === 2 && (
              <div className="review-document">
                <div className="document-heading">
                  <span>Clinical draft</span>
                  <span>Doctor review</span>
                </div>
                <h3>Follow-up visit</h3>
                <p>Review progress since the previous appointment.</p>
                <div className="review-edit">
                  <span>Plan</span>
                  <p>Confirm the next appointment with the patient.</p>
                </div>
                <motion.div
                  className="approval-mark"
                  initial={reducedMotion ? false : { opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: reducedMotion ? 0 : 0.9 }}
                >
                  <Check size={18} /> Sample approved by doctor
                </motion.div>
              </div>
            )}
            {activeScene === 3 && (
              <div className="delivery-scene">
                <motion.div
                  className="delivery-seal"
                  initial={reducedMotion ? false : { scale: 0.5 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", bounce: 0.25 }}
                >
                  <Check size={36} />
                </motion.div>
                <p className="delivery-name">Alex’s patient account</p>
                <h3>Prescription received.</h3>
                <p>Reviewed and released by the doctor.</p>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
      <div className="motion-description">
        <h2>{current.title}</h2>
        <p>{current.detail}</p>
      </div>
      {sceneIndex === undefined && (
        <div
          className="motion-controls"
          role="group"
          aria-label="Choose a consultation scene"
        >
          {scenes.map(({ label }, i) => (
            <button
              key={label}
              type="button"
              aria-pressed={activeScene === i}
              onClick={() => selectScene(i)}
            >
              <span>{label}</span>
              <i
                aria-hidden="true"
                className={activeScene === i ? "selected-scene" : ""}
              />
            </button>
          ))}
        </div>
      )}
    </section>
  );
}

export function AftercareMotion() {
  const [reminder, setReminder] = useState<"medicine" | "visit">("medicine");
  const reducedMotion = usePublicMotion();
  return (
    <section
      className="aftercare-section"
      id="patient-continuity"
      aria-label="Planned patient reminders"
    >
      <div className="wrap aftercare-layout">
        <div>
          <p className="eyebrow">After the appointment · Planned</p>
          <h2>
            A little help
            <br />
            remembering.
          </h2>
          <p className="section-intro">
            Patients will be able to opt in to WhatsApp reminders for medicines
            and follow-up visits, based on the doctor-approved plan.
          </p>
          <div
            className="aftercare-options"
            role="group"
            aria-label="Preview a reminder"
          >
            <button
              type="button"
              aria-pressed={reminder === "medicine"}
              onClick={() => setReminder("medicine")}
            >
              Medicine reminder
            </button>
            <button
              type="button"
              aria-pressed={reminder === "visit"}
              onClick={() => setReminder("visit")}
            >
              Follow-up visit
            </button>
          </div>
        </div>
        <div className="reminder-device">
          <div className="reminder-device-head">
            <MessageCircle size={22} />
            <span>NSENSE · WhatsApp preview</span>
          </div>
          <div className="reminder-day">Illustrative message</div>
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              className="reminder-message"
              key={reminder}
              initial={
                reducedMotion ? false : { opacity: 0, y: 20, scale: 0.95 }
              }
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: reducedMotion ? 0 : 0.25 }}
            >
              <strong>
                {reminder === "medicine"
                  ? "Your medicine reminder"
                  : "Your follow-up visit"}
              </strong>
              <p>
                {reminder === "medicine"
                  ? "It’s time to check the medicine schedule in your doctor-approved prescription."
                  : "You have an upcoming follow-up. Check the appointment details shared by your clinic."}
              </p>
              <span>
                Based on your approved care plan <Check size={14} />
              </span>
            </motion.div>
          </AnimatePresence>
          <p className="reminder-footnote">
            Planned feature · Patient opt-in required
          </p>
        </div>
      </div>
    </section>
  );
}
