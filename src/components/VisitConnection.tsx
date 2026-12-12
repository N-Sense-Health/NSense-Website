import { usePublicMotion } from "../context/PublicMotion";
import { useRef } from "react";
import {
  CalendarDays,
  Mic,
  ClipboardCheck,
  MessageCircle,
  ArrowDownRight,
} from "lucide-react";
import {
  motion,
  useMotionValue,
  useMotionValueEvent,
  useScroll,
  useTransform,
} from "motion/react";
const stages = [
  {
    title: "A time to meet",
    detail: "Schedule & patient context",
    href: "#clinic-day",
    Icon: CalendarDays,
  },
  {
    title: "A conversation",
    detail: "Consented capture & review",
    href: "#visit-story",
    Icon: Mic,
  },
  {
    title: "A checked plan",
    detail: "Doctor approval & release",
    href: "#sample-visit",
    Icon: ClipboardCheck,
  },
  {
    title: "A next step",
    detail: "Records & opted-in reminders",
    href: "#patient-continuity",
    Icon: MessageCircle,
  },
];
const d = "M150 150 C280 150 285 50 450 50 S620 250 750 250 S930 150 1050 150";
export default function VisitConnection() {
  const section = useRef<HTMLElement>(null),
    path = useRef<SVGPathElement>(null);
  const reduced = usePublicMotion();
  const { scrollYProgress } = useScroll({
    target: section,
    offset: ["start .85", "end .25"],
  });
  const progress = useTransform(scrollYProgress, [0.05, 0.9], [0, 1]);
  const x = useMotionValue(150),
    y = useMotionValue(150);
  const drawProgress = useTransform(progress, (value) => (reduced ? 1 : value));
  useMotionValueEvent(progress, "change", (value) => {
    if (!path.current) return;
    const point = path.current.getPointAtLength(
      path.current.getTotalLength() * value,
    );
    x.set(point.x);
    y.set(point.y);
  });
  return (
    <section
      className="visit-connection"
      ref={section}
      aria-labelledby="connection-title"
    >
      <div className="wrap">
        <div className="connection-heading">
          <p className="eyebrow">One connected visit / Planned V1</p>
          <h2 id="connection-title">
            Before a word.
            <br />
            <em>Beyond the room.</em>
          </h2>
          <ArrowDownRight size={55} aria-hidden="true" />
        </div>
        <div className="connection-rail">
          <svg viewBox="0 0 1200 400" fill="none" aria-hidden="true">
            <path ref={path} d={d} stroke="#d6dacf" strokeWidth="2" />
            <motion.path
              d={d}
              stroke="#748635"
              strokeWidth="3"
              style={{ pathLength: drawProgress }}
            />
            {!reduced && (
              <motion.circle
                cx={x}
                cy={y}
                r="9"
                fill="#e8ff4f"
                stroke="#171919"
                strokeWidth="2"
              />
            )}
          </svg>
          <nav aria-label="Explore the connected visit">
            {stages.map(({ title, detail, href, Icon }, i) => (
              <a href={href} key={title}>
                <span className="connection-node">
                  <Icon size={24} />
                  <small>0{i + 1}</small>
                </span>
                <strong>{title}</strong>
                <span>{detail}</span>
              </a>
            ))}
          </nav>
        </div>
        <p className="connection-foot">
          Scheduling supports the visit. The doctor–patient conversation stays
          at its heart.
        </p>
      </div>
    </section>
  );
}
