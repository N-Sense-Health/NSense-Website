import { ArrowUpRight, Lightbulb, Layers, MoveUpRight } from "lucide-react";

type Props = {
  onIdeas?: () => void;
  onWork?: () => void;
  onProjects?: () => void;
};

export default function IdeaOrbit({ onIdeas, onWork, onProjects }: Props) {
  const nodes = [
    {
      className: "question",
      label: "What if?",
      detail: "Ideas start here",
      Icon: Lightbulb,
      action: onIdeas,
      aria: "Explore ideas canvas",
    },
    {
      className: "experiment",
      label: "Try. Learn.",
      detail: "Give it direction",
      Icon: Layers,
      action: onProjects,
      aria: "Explore research projects",
    },
    {
      className: "momentum",
      label: "Make a move.",
      detail: "One step forward",
      Icon: MoveUpRight,
      action: onWork,
      aria: "Explore task board",
    },
  ];
  return (
    <div className="r-orbit" aria-label="From ideas to projects to progress">
      <svg
        className="r-orbit-lines"
        viewBox="0 0 480 320"
        fill="none"
        aria-hidden="true"
      >
        <ellipse
          cx="240"
          cy="160"
          rx="170"
          ry="104"
          transform="rotate(-19 240 160)"
        />
        <ellipse
          cx="240"
          cy="160"
          rx="110"
          ry="135"
          transform="rotate(29 240 160)"
        />
        <path d="M95 86C184 15 393 91 357 240M95 86C80 218 210 305 357 240" />
        <circle
          className="r-orbit-satellite"
          cx="240"
          cy="160"
          r="157"
          pathLength="100"
        />
      </svg>
      <div className="r-orbit-core">
        <img src="/nsense.svg" alt="" />
        <span>RESEARCH</span>
      </div>
      {nodes.map(({ className, label, detail, Icon, action, aria }) =>
        action ? (
          <button
            key={className}
            className={"r-orbit-node " + className}
            onClick={action}
            aria-label={aria}
          >
            <Icon size={18} />
            <strong>{label}</strong>
            <small>{detail}</small>
            <ArrowUpRight size={14} />
          </button>
        ) : (
          <div key={className} className={"r-orbit-node " + className}>
            <Icon size={18} />
            <strong>{label}</strong>
            <small>{detail}</small>
          </div>
        ),
      )}
      <span className="r-orbit-mark mark-a">+</span>
      <span className="r-orbit-mark mark-b">✳</span>
      <span className="r-orbit-mark mark-c">+</span>
    </div>
  );
}
