import { createContext, useContext, useState, type ReactNode } from "react";
import { MotionConfig, useReducedMotion } from "motion/react";

const PublicMotion = createContext({
  reduced: false,
  disabled: false,
  toggle: () => {},
});
export function PublicMotionProvider({ children }: { children: ReactNode }) {
  const systemReduced = useReducedMotion();
  const [disabled, setDisabled] = useState(() => {
    try {
      return localStorage.getItem("nsense-reduce-motion") === "true";
    } catch {
      return false;
    }
  });
  const reduced = !!systemReduced || disabled;
  function toggle() {
    setDisabled((value) => {
      try {
        localStorage.setItem("nsense-reduce-motion", String(!value));
      } catch {
        /* Private browsing can block storage. */
      }
      return !value;
    });
  }
  return (
    <PublicMotion.Provider value={{ reduced, disabled, toggle }}>
      <MotionConfig reducedMotion={reduced ? "always" : "never"}>
        <div className="public-site" data-reduced-motion={reduced}>
          {children}
        </div>
      </MotionConfig>
    </PublicMotion.Provider>
  );
}
export function usePublicMotion() {
  return useContext(PublicMotion).reduced;
}
export function MotionPreference() {
  const { reduced, disabled, toggle } = useContext(PublicMotion);
  const systemReduced = useReducedMotion();
  return (
    <button
      type="button"
      className="motion-preference"
      aria-pressed={reduced}
      onClick={toggle}
      disabled={!!systemReduced}
      title={
        systemReduced
          ? "Your device’s reduced-motion setting is active"
          : undefined
      }
    >
      <span aria-hidden="true">{reduced ? "Ⅱ" : "↗"}</span>
      {systemReduced
        ? "Reduced motion · device setting"
        : disabled
          ? "Reduced motion on"
          : "Reduce motion"}
    </button>
  );
}
