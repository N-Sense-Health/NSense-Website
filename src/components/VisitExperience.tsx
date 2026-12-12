import { usePublicMotion } from "../context/PublicMotion";
import { useRef, useState } from "react";
import {
  motion,
  useMotionValueEvent,
  useScroll,
  useTransform,
} from "motion/react";
import { Link } from "react-router-dom";
import { ArrowDown, Check, Pause, Play } from "lucide-react";
import ConsultationMotion from "./ConsultationMotion";

export function OpeningConversation() {
  const [paused, setPaused] = useState(false);
  const reduced = usePublicMotion();
  const target = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [0, reduced ? 0 : 110]);

  return (
    <section
      ref={target}
      className="experience-opening"
      aria-labelledby="experience-title"
    >
      <div className="wrap opening-layout">
        <div className="opening-copy">
          <p className="eyebrow">NSENSE · For outpatient care</p>
          <h1 id="experience-title">
            Every visit
            <br />
            starts with
            <br />
            <em>a conversation.</em>
          </h1>
          <p>
            NSENSE is building a workspace that carries the doctor–patient
            conversation into a reviewed clinical draft, an approved
            prescription, and the patient’s account.
          </p>
          <div className="actions">
            <a className="button button-primary" href="#visit-story">
              Follow the conversation <ArrowDown size={17} aria-hidden="true" />
            </a>
            <Link className="text-link" to="/contact">
              Talk to NSENSE
            </Link>
          </div>
        </div>
        <motion.div
          className="conversation-field"
          style={{ y }}
          data-paused={paused || !!reduced}
        >
          <div className="conversation-thread" aria-hidden="true">
            <span />
            <span />
            <span />
          </div>
          <p className="field-label">A fictional follow-up visit</p>
          <div className="conversation-fragment fragment-doctor">
            <span>Doctor</span>
            <p>
              “What’s been on your mind
              <br />
              since we last spoke?”
            </p>
            <div className="fragment-wave" aria-hidden="true">
              {Array.from({ length: 30 }, (_, i) => (
                <i
                  key={i}
                  style={{
                    height: 6 + Math.abs(Math.sin(i * 1.8)) * 29,
                    animationDelay: i * -0.11 + "s",
                  }}
                />
              ))}
            </div>
          </div>
          <div className="conversation-fragment fragment-patient">
            <span>Patient</span>
            <p>
              “Let’s go over
              <br />
              my progress.”
            </p>
          </div>
          <div className="conversation-fragment fragment-record">
            <Check size={18} aria-hidden="true" />
            <span>
              Captured with consent.
              <br />
              Ready for clinical review.
            </span>
          </div>
          {!reduced && (
            <button
              type="button"
              className="field-playback"
              aria-label={
                paused ? "Play opening motion" : "Pause opening motion"
              }
              onClick={() => setPaused(!paused)}
            >
              {paused ? <Play size={16} /> : <Pause size={16} />}
            </button>
          )}
        </motion.div>
      </div>
      <div className="opening-baseline wrap">
        <span>Consent at the start.</span>
        <span>Doctor review before release.</span>
        <span>Patient access afterward.</span>
      </div>
    </section>
  );
}

const chapters = [
  {
    label: "During the visit",
    title: "Let the conversation happen.",
    body: "The patient gives permission before capture begins. The doctor can stay with the conversation while the recording preserves what was said.",
    note: "Consent is a patient choice.",
  },
  {
    label: "After the conversation",
    title: "Find the words that matter.",
    body: "A speaker-labeled transcript helps the doctor follow the exchange. The clinical draft organizes the visit for review, and the original conversation stays available to check.",
    note: "Trace the draft back to the visit.",
  },
  {
    label: "At the doctor’s desk",
    title: "Read it. Correct it. Approve it.",
    body: "Clinical responsibility stays with the doctor. They edit the draft and explicitly approve and release the prescription before it reaches the patient.",
    note: "Approval is a distinct step.",
  },
  {
    label: "With the patient",
    title: "Take the plan home.",
    body: "The released prescription appears in the patient’s account. Planned WhatsApp reminders will help patients remember medicines and follow-up visits, with their opt-in.",
    note: "A clear handoff after the appointment.",
  },
];

export function VisitStory() {
  const target = useRef<HTMLElement>(null);
  const [chapter, setChapter] = useState(0);
  const reduced = usePublicMotion();
  const { scrollYProgress } = useScroll({
    target,
    offset: ["start center", "end center"],
  });
  useMotionValueEvent(scrollYProgress, "change", (value) => {
    setChapter(
      Math.min(chapters.length - 1, Math.floor(value * chapters.length)),
    );
  });

  return (
    <section
      className="visit-story wrap"
      id="visit-story"
      ref={target}
      aria-labelledby="story-title"
    >
      <div className="story-introduction">
        <p className="eyebrow">02 / During the visit · Planned V1</p>
        <h2 id="story-title">
          Follow a visit
          <br />
          all the way through.
        </h2>
        <p className="section-intro">
          Scroll through the consultation. The illustration follows consent,
          speaker attribution, doctor review, and patient delivery with
          fictional data.
        </p>
      </div>
      <div className="story-layout">
        <div className="story-visual">
          <ConsultationMotion sceneIndex={chapter} />
          <a className="text-link" href="#sample-visit">
            Try the interactive walkthrough
          </a>
        </div>
        <div className="story-chapters">
          {chapters.map(({ label, title, body, note }, i) => (
            <motion.article
              key={label}
              className="story-chapter"
              data-current={chapter === i}
              initial={false}
              animate={{ opacity: 1 }}
              viewport={{ amount: 0.55 }}
            >
              <p className="eyebrow">
                <span className="story-chapter-number">0{i + 1}</span>
                {label}
              </p>
              <h3>{title}</h3>
              <p>{body}</p>
              <span className="chapter-note">{note}</span>
              <div className="mobile-chapter-scene">
                <ConsultationMotion sceneIndex={i} />
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function AttentionSection() {
  const reduced = usePublicMotion();
  return (
    <section className="attention-section">
      <div className="wrap attention-layout">
        <div>
          <p className="eyebrow">The work around the visit</p>
          <h2>
            Listening.
            <br />
            Documenting.
            <br />
            <em>Following through.</em>
          </h2>
        </div>
        <div className="attention-notes">
          {[
            [
              "In the room",
              "An appointment holds more than a list of symptoms. Questions, context, and the patient’s own words all shape the visit.",
            ],
            [
              "At the desk",
              "Turning that conversation into a useful record takes attention. NSENSE is designed to prepare a draft the doctor can verify and refine.",
            ],
            [
              "Afterward",
              "The patient needs the approved plan in a place they can return to, with reminders that help them follow it.",
            ],
          ].map(([title, body], i) => (
            <motion.article
              key={title}
              initial={reduced ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{
                duration: reduced ? 0 : 0.5,
                delay: reduced ? 0 : i * 0.08,
              }}
            >
              <h3>{title}</h3>
              <p>{body}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
