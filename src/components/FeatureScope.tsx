import { usePublicMotion } from "../context/PublicMotion";
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowDownRight, ArrowUpRight, Search } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import {
  productFeatures,
  phaseLabels,
  type VisitPhase,
} from "../content/product";

export default function FeatureScope({ full = false }: { full?: boolean }) {
  const [phase, setPhase] = useState<"all" | VisitPhase>("all");
  const [query, setQuery] = useState("");
  const reduced = usePublicMotion();
  const filtered = useMemo(
    () =>
      productFeatures.filter(
        (item) =>
          (phase === "all" || item.phase === phase) &&
          (item.title + " " + item.detail)
            .toLowerCase()
            .includes(query.toLowerCase()),
      ),
    [phase, query],
  );
  return (
    <section
      className={"feature-scope " + (full ? "scope-full" : "")}
      id="product-scope"
      aria-labelledby="scope-title"
    >
      <div className="wrap">
        <div className="scope-heading">
          <div>
            <p className="eyebrow">The planned NSENSE scope</p>
            {full ? (
              <h1 id="scope-title">
                The visit.
                <br />
                <em>And the work around it.</em>
              </h1>
            ) : (
              <h2 id="scope-title">
                The visit.
                <br />
                <em>And the work around it.</em>
              </h2>
            )}
          </div>
          <div>
            <p>
              Appointments, patient history, conversations, and continuity
              belong in the same flow. Consultation remains at the center.
            </p>
            <span className="scope-status">
              <i /> Product in development / Planned features
            </span>
          </div>
        </div>
        <div className="scope-controls">
          <div role="group" aria-label="Filter planned features">
            {["all", "before", "during", "after"].map((value) => (
              <button
                key={value}
                aria-pressed={phase === value}
                onClick={() => setPhase(value as typeof phase)}
              >
                {value === "all"
                  ? "The whole visit"
                  : phaseLabels[value as VisitPhase]}
              </button>
            ))}
          </div>
          {full && (
            <label className="scope-search">
              <Search size={15} />
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Find a planned feature"
                aria-label="Search planned features"
              />
            </label>
          )}
        </div>
        <p className="scope-results" role="status" aria-live="polite">
          {filtered.length} planned{" "}
          {filtered.length === 1 ? "feature" : "features"}
          {phase !== "all" ? ` · ${phaseLabels[phase]}` : " · The whole visit"}
        </p>
        <div className="scope-list">
          <AnimatePresence mode="popLayout" initial={false}>
            {filtered.map((feature) => (
              <motion.details
                layout={!reduced}
                key={feature.title}
                initial={reduced ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: reduced ? 0 : 0.2 }}
              >
                <summary>
                  <span className="scope-phase">
                    {phaseLabels[feature.phase]}
                  </span>
                  <h3>{feature.title}</h3>
                  <ArrowDownRight size={22} />
                </summary>
                <p>{feature.detail}</p>
              </motion.details>
            ))}
          </AnimatePresence>
          {!filtered.length && (
            <p className="scope-empty">
              No features match. Try another term or phase.
            </p>
          )}
        </div>
        <div className="scope-foot">
          <p>
            Appointments are optional. Existing patient profiles and EMR stay
            part of NSENSE. No separate patient registration module.
          </p>
          {!full && (
            <Link className="text-link" to="/features">
              Explore the feature plan <ArrowUpRight size={16} />
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}
