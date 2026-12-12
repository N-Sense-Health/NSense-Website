import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowDownRight, CalendarDays, Mic, Send } from "lucide-react";
import { usePublicMotion } from "../context/PublicMotion";

const scenes = [
  {
    name: "Before",
    title: "A little order. More room for care.",
    body: "Plan around the doctor’s availability. Connect an optional appointment to an existing patient profile, then keep the daily queue in view.",
    note: "Scheduling, availability & patient context",
    href: "#clinic-day",
    cta: "Try the sample schedule",
    Icon: CalendarDays,
  },
  {
    name: "During",
    title: "Two voices. A draft to check.",
    body: "Recording starts with consent. Speaker-labeled words become an editable clinical draft, with the doctor checking the details and making the decisions.",
    note: "Consented capture, transcript & clinical review",
    href: "#sample-visit",
    cta: "Try the sample consultation",
    Icon: Mic,
  },
  {
    name: "After",
    title: "The next step comes with them.",
    body: "Once the doctor approves and releases the prescription, the patient can find it in their account. Planned medicine and follow-up reminders require their opt-in.",
    note: "Approved records & opted-in reminders",
    href: "#patient-continuity",
    cta: "Explore patient reminders",
    Icon: Send,
  },
];

function Illustration({ scene, reduced }: { scene: number; reduced: boolean }) {
  const stroke = {
    initial: { pathLength: reduced ? 1 : 0 },
    animate: { pathLength: 1 },
    transition: { duration: reduced ? 0 : 1.1, ease: "easeOut" as const },
  };
  const entrance = (delay = 0) => ({
    initial: reduced ? (false as const) : { opacity: 0, y: 12 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: reduced ? 0 : 0.4, delay: reduced ? 0 : delay },
  });
  return (
    <svg
      viewBox="0 0 600 360"
      fill="none"
      aria-hidden="true"
      className="spotlight-art"
    >
      <ellipse
        cx="300"
        cy="180"
        rx="264"
        ry="130"
        stroke="#657061"
        strokeDasharray="3 9"
      />
      {scene === 0 && (
        <>
          <motion.path
            d="M95 230 C180 290 235 80 325 130 S450 260 525 140"
            stroke="#e8ff4f"
            strokeWidth="3"
            {...stroke}
          />
          <motion.g {...entrance()}>
            <rect
              x="65"
              y="65"
              width="260"
              height="226"
              rx="26"
              fill="#f6f5f1"
            />
            <path d="M65 122 H325" stroke="#b3b8ac" />
            <path
              d="M120 50 V80 M270 50 V80"
              stroke="#e8ff4f"
              strokeWidth="8"
              strokeLinecap="round"
            />
            {Array.from({ length: 12 }, (_, i) => (
              <motion.rect
                key={i}
                x={90 + (i % 4) * 57}
                y={145 + Math.floor(i / 4) * 43}
                width="40"
                height="28"
                rx="10"
                fill={i === 6 ? "#171919" : "#d9ddcf"}
                initial={reduced ? false : { scale: 0 }}
                animate={{ scale: 1 }}
                transition={{
                  duration: reduced ? 0 : 0.25,
                  delay: reduced ? 0 : i * 0.035,
                }}
              />
            ))}
            <motion.path
              d="M209 200 l7 7 15 -16"
              stroke="#e8ff4f"
              strokeWidth="3"
              strokeLinecap="round"
              {...stroke}
            />
          </motion.g>
          <motion.g {...entrance(0.2)}>
            <rect
              x="365"
              y="152"
              width="170"
              height="108"
              rx="25"
              fill="#e8ff4f"
            />
            <circle cx="401" cy="188" r="15" fill="#171919" />
            <path
              d="M427 180 H506 M427 194 H482 M389 229 H505"
              stroke="#171919"
              strokeWidth="7"
              strokeLinecap="round"
            />
          </motion.g>
        </>
      )}
      {scene === 1 && (
        <>
          <motion.g {...entrance()}>
            <rect
              x="48"
              y="68"
              width="230"
              height="93"
              rx="30"
              fill="#e8ff4f"
            />
            <rect
              x="72"
              y="191"
              width="225"
              height="93"
              rx="30"
              fill="#f6f5f1"
            />
            {Array.from({ length: 22 }, (_, i) =>
              [110, 232].map((y, j) => (
                <motion.path
                  key={i + "-" + j}
                  d={`M${78 + i * 7 + j * 18} ${y - 7 - Math.abs(Math.sin(i * 1.7)) * 13} v${14 + Math.abs(Math.sin(i * 1.7)) * 26}`}
                  stroke="#171919"
                  strokeWidth="3"
                  strokeLinecap="round"
                  initial={reduced ? false : { scaleY: 0.2 }}
                  animate={{ scaleY: 1 }}
                  transition={{
                    duration: reduced ? 0 : 0.7,
                    delay: reduced ? 0 : i * 0.02,
                  }}
                />
              )),
            )}
          </motion.g>
          <motion.path
            d="M285 110 C360 110 300 240 365 240"
            stroke="#e8ff4f"
            strokeWidth="3"
            {...stroke}
          />
          <motion.g {...entrance(0.35)}>
            <rect
              x="350"
              y="64"
              width="196"
              height="238"
              rx="24"
              fill="#f6f5f1"
            />
            {[110, 139, 168, 197].map((y, i) => (
              <motion.path
                key={y}
                d={`M378 ${y} H${i === 3 ? 462 : 515}`}
                stroke="#687061"
                strokeWidth="6"
                strokeLinecap="round"
                {...stroke}
              />
            ))}
            <circle cx="483" cy="253" r="24" fill="#171919" />
            <motion.path
              d="M472 253 l8 8 15 -16"
              stroke="#e8ff4f"
              strokeWidth="3"
              {...stroke}
            />
          </motion.g>
        </>
      )}
      {scene === 2 && (
        <>
          <motion.g {...entrance()}>
            <rect
              x="65"
              y="65"
              width="190"
              height="230"
              rx="24"
              fill="#f6f5f1"
            />
            {[110, 138, 166].map((y) => (
              <path
                key={y}
                d={`M92 ${y} H225`}
                stroke="#737b6b"
                strokeWidth="6"
                strokeLinecap="round"
              />
            ))}
            <circle cx="159" cy="235" r="32" fill="#171919" />
            <motion.path
              d="M145 235 l10 10 20 -23"
              stroke="#e8ff4f"
              strokeWidth="4"
              {...stroke}
            />
          </motion.g>
          <motion.path
            d="M270 205 C330 205 302 115 370 115 M354 102 l16 13 -16 13"
            stroke="#e8ff4f"
            strokeWidth="3"
            {...stroke}
          />
          <motion.g {...entrance(0.25)}>
            <rect
              x="381"
              y="45"
              width="160"
              height="270"
              rx="30"
              fill="#e8ff4f"
            />
            <rect
              x="392"
              y="57"
              width="138"
              height="246"
              rx="23"
              fill="#252a25"
            />
            <path
              d="M436 71 H486"
              stroke="#e8ff4f"
              strokeWidth="4"
              strokeLinecap="round"
            />
            <rect
              x="407"
              y="109"
              width="108"
              height="74"
              rx="18"
              fill="#f6f5f1"
            />
            <path
              d="M424 131 H498 M424 151 H479"
              stroke="#171919"
              strokeWidth="5"
              strokeLinecap="round"
            />
            <circle cx="459" cy="240" r="28" stroke="#e8ff4f" strokeWidth="2" />
            <motion.path
              d="M459 223 V240 L471 246"
              stroke="#e8ff4f"
              strokeWidth="3"
              strokeLinecap="round"
              {...stroke}
            />
          </motion.g>
        </>
      )}
    </svg>
  );
}
export default function FeatureSpotlight() {
  const [scene, setScene] = useState(0);
  const reduced = usePublicMotion();
  const current = scenes[scene];
  return (
    <section className="feature-spotlight" aria-labelledby="spotlight-title">
      <div className="wrap">
        <div className="spotlight-heading">
          <p className="eyebrow">Explore the planned experience</p>
          <h2 id="spotlight-title">Care has a rhythm.</h2>
          <p>
            Choose a moment in the visit to see how the planned features
            connect.
          </p>
        </div>
        <div
          className="spotlight-switch"
          role="group"
          aria-label="Choose a moment in the visit"
        >
          {scenes.map(({ name, Icon }, i) => (
            <button
              key={name}
              aria-pressed={scene === i}
              aria-label={name + " the visit"}
              aria-controls="spotlight-panel"
              onClick={() => setScene(i)}
            >
              <Icon size={18} aria-hidden="true" />
              <span>
                {name}
                <span className="spotlight-label-suffix"> the visit</span>
              </span>
              <span className="spotlight-number" aria-hidden="true">
                0{i + 1}
              </span>
            </button>
          ))}
        </div>
        <div className="spotlight-panel" id="spotlight-panel">
          <figure>
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={scene}
                initial={reduced ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: reduced ? 0 : 0.15 }}
              >
                <Illustration scene={scene} reduced={reduced} />
              </motion.div>
            </AnimatePresence>
            <figcaption>{current.note} · Planned</figcaption>
          </figure>
          <div className="spotlight-copy" aria-live="polite" aria-atomic="true">
            <p className="eyebrow">
              0{scene + 1} / {current.name} the visit
            </p>
            <h3>{current.title}</h3>
            <p>{current.body}</p>
            <a className="spotlight-link" href={current.href}>
              {current.cta}
              <ArrowDownRight size={19} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
