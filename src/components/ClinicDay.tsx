import { usePublicMotion } from "../context/PublicMotion";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  Check,
  Clock3,
  ListOrdered,
  RotateCcw,
  Settings2,
} from "lucide-react";

type Status =
  "Scheduled" | "Waiting" | "In consultation" | "Completed" | "Cancelled";
type Appointment = {
  id: string;
  patient: string;
  time: string;
  status: Status;
};
const initial: Appointment[] = [
  { id: "jamie", patient: "Jamie Patel", time: "09:00", status: "Completed" },
  { id: "alex", patient: "Alex Morgan", time: "09:30", status: "Waiting" },
  { id: "riya", patient: "Riya Sen", time: "10:00", status: "Scheduled" },
];
const times = Array.from(
  { length: 12 },
  (_, index) =>
    `${String(9 + Math.floor(index / 4)).padStart(2, "0")}:${String((index % 4) * 15).padStart(2, "0")}`,
);
const statuses: Status[] = [
  "Scheduled",
  "Waiting",
  "In consultation",
  "Completed",
  "Cancelled",
];
export default function ClinicDay() {
  const [view, setView] = useState("schedule");
  const [appointments, setAppointments] = useState<Appointment[]>(initial);
  const [slot, setSlot] = useState<string | null>(null);
  const [patient, setPatient] = useState("Alex Morgan");
  const [breakOn, setBreakOn] = useState(true);
  const [message, setMessage] = useState("");
  const reduced = usePublicMotion();
  const occupied = (time: string) =>
    appointments.some(
      (item) => item.time === time && item.status !== "Cancelled",
    );
  const onBreak = (time: string) =>
    breakOn && (time === "10:30" || time === "10:45");
  function book() {
    if (!slot || occupied(slot) || onBreak(slot)) {
      setMessage(
        "Choose an available time before adding the sample appointment.",
      );
      return;
    }
    const time = slot;
    setAppointments((items) =>
      items.some((item) => item.time === time && item.status !== "Cancelled")
        ? items
        : [
            ...items,
            { id: crypto.randomUUID(), patient, time, status: "Scheduled" },
          ],
    );
    setSlot(null);
    setMessage(
      `${patient} added at ${time}. This sample is saved only while this page is open.`,
    );
    setView("queue");
  }
  function toggleBreak(next: boolean) {
    if (
      next &&
      appointments.some(
        (item) =>
          ["10:30", "10:45"].includes(item.time) && item.status !== "Cancelled",
      )
    ) {
      setMessage(
        "Move or cancel the 10:30–11:00 sample appointment before adding this break.",
      );
      return;
    }
    setBreakOn(next);
    if (next && (slot === "10:30" || slot === "10:45")) setSlot(null);
    setMessage(
      next
        ? "The 10:30–11:00 break is reserved."
        : "The 10:30–11:00 times are now available.",
    );
  }
  return (
    <section
      className="clinic-day"
      id="clinic-day"
      aria-labelledby="clinic-day-title"
    >
      <div className="wrap">
        <div className="cd-intro">
          <div>
            <p className="eyebrow">01 / Before the conversation · Planned</p>
            <h2 id="clinic-day-title">
              The next visit
              <br />
              starts <em>here.</em>
            </h2>
          </div>
          <div>
            <p>
              Give the day some structure. A doctor’s calendar, existing patient
              profiles, and a queue that keeps the next step in view.
            </p>
            <p className="cd-disclosure">
              Interactive illustration. Fictional patients. No live
              appointments.
            </p>
          </div>
        </div>
        <div className="day-stage">
          <div className="day-masthead">
            <span className="day-mark">
              <img src="/nsense.svg" alt="" /> A sample clinic day
            </span>
            <span className="day-session">
              <Clock3 size={14} /> 09:00–12:00 / 15-minute visits
            </span>
            <button
              aria-label="Reset sample clinic day"
              onClick={() => {
                setAppointments(initial);
                setPatient("Alex Morgan");
                setBreakOn(true);
                setSlot(null);
                setMessage("");
                setView("schedule");
              }}
            >
              <RotateCcw size={15} /> Reset
            </button>
          </div>
          <div className="day-layout">
            <div className="day-sidebar">
              <p className="day-small">YOUR VIEW</p>
              <div role="group" aria-label="Explore the sample clinic day">
                {[
                  { id: "schedule", title: "Schedule", Icon: CalendarDays },
                  { id: "queue", title: "Patient queue", Icon: ListOrdered },
                  {
                    id: "availability",
                    title: "Availability",
                    Icon: Settings2,
                  },
                ].map(({ id, title, Icon }) => (
                  <button
                    key={id}
                    aria-pressed={view === id}
                    onClick={() => setView(id)}
                  >
                    <Icon size={17} />
                    {title}
                    {view === id && (
                      <motion.i
                        layoutId="day-active"
                        transition={{ duration: reduced ? 0 : 0.25 }}
                      />
                    )}
                  </button>
                ))}
              </div>
              <div className="day-profile">
                <span>AM</span>
                <p>
                  Alex Morgan<small>Existing sample profile</small>
                </p>
              </div>
              <p className="day-profile-note">
                Appointments link to existing patient profiles. A doctor can
                also start a visit directly.
              </p>
            </div>
            <div className="day-workspace">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={view}
                  initial={reduced ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: reduced ? 0 : -8 }}
                  transition={{ duration: reduced ? 0 : 0.22 }}
                >
                  {view === "schedule" && (
                    <>
                      <div className="day-view-heading">
                        <div>
                          <span className="day-small">SAMPLE MORNING</span>
                          <h3>Choose the next opening.</h3>
                        </div>
                        <span className="day-availability-dot">
                          Availability checked
                        </span>
                      </div>
                      <div
                        className="day-slots"
                        role="group"
                        aria-label="Sample appointment times"
                      >
                        {times.map((time) => {
                          const booked = occupied(time),
                            pause = onBreak(time);
                          return (
                            <button
                              key={time}
                              disabled={booked || pause}
                              aria-pressed={slot === time}
                              aria-label={`${time}: ${pause ? "Break" : booked ? "Booked" : "Available"}`}
                              onClick={() => {
                                setSlot(time);
                                setMessage("");
                              }}
                            >
                              <strong>{time}</strong>
                              <span>
                                {pause
                                  ? "Break"
                                  : booked
                                    ? "Booked"
                                    : "Available"}
                              </span>
                              {slot === time && <Check size={15} />}
                            </button>
                          );
                        })}
                      </div>
                      <form
                        className="day-booking"
                        onSubmit={(event) => {
                          event.preventDefault();
                          book();
                        }}
                      >
                        <label>
                          Existing patient
                          <select
                            value={patient}
                            onChange={(event) => setPatient(event.target.value)}
                          >
                            {["Alex Morgan", "Jamie Patel", "Riya Sen"].map(
                              (name) => (
                                <option key={name}>{name}</option>
                              ),
                            )}
                          </select>
                        </label>
                        <div className="day-chosen">
                          <span>Selected time</span>
                          <strong>{slot || "Choose a slot"}</strong>
                        </div>
                        <button
                          className="button button-dark"
                          disabled={!slot}
                          type="submit"
                        >
                          Add sample appointment <ArrowRight size={15} />
                        </button>
                      </form>
                    </>
                  )}
                  {view === "queue" && (
                    <>
                      <div className="day-view-heading">
                        <div>
                          <span className="day-small">PATIENT QUEUE</span>
                          <h3>A clear next step.</h3>
                        </div>
                        <span className="day-queue-count">
                          {
                            appointments.filter(
                              (item) =>
                                !["Cancelled", "Completed"].includes(
                                  item.status,
                                ),
                            ).length
                          }{" "}
                          upcoming
                        </span>
                      </div>
                      <ol className="day-queue">
                        {[...appointments]
                          .sort((a, b) => a.time.localeCompare(b.time))
                          .map((item) => (
                            <motion.li
                              layout
                              key={item.id}
                              initial={reduced ? false : { opacity: 0, x: 18 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ duration: reduced ? 0 : 0.25 }}
                              data-status={item.status}
                            >
                              <time>{item.time}</time>
                              <span className="day-initial">
                                {item.patient
                                  .split(" ")
                                  .map((n) => n[0])
                                  .join("")}
                              </span>
                              <div>
                                <strong>{item.patient}</strong>
                                <span>Existing patient profile</span>
                              </div>
                              <select
                                aria-label={`Status for ${item.patient} at ${item.time}`}
                                value={item.status}
                                onChange={(event) => {
                                  const status = event.target.value as Status;
                                  if (
                                    status !== "Cancelled" &&
                                    (onBreak(item.time) ||
                                      appointments.some(
                                        (other) =>
                                          other.id !== item.id &&
                                          other.time === item.time &&
                                          other.status !== "Cancelled",
                                      ))
                                  ) {
                                    setMessage(
                                      "This time is now occupied or reserved for a break. Choose another opening in the schedule.",
                                    );
                                    return;
                                  }
                                  setAppointments((items) =>
                                    items.map((current) =>
                                      current.id === item.id
                                        ? { ...current, status }
                                        : current,
                                    ),
                                  );
                                  setMessage(
                                    `${item.patient} at ${item.time}: ${status}. Sample queue updated.`,
                                  );
                                }}
                              >
                                {statuses.map((status) => (
                                  <option key={status}>{status}</option>
                                ))}
                              </select>
                            </motion.li>
                          ))}
                      </ol>
                      <a className="day-consult-link" href="#sample-visit">
                        Explore a consented consultation{" "}
                        <ArrowUpRight size={16} />
                      </a>
                    </>
                  )}
                  {view === "availability" && (
                    <>
                      <div className="day-view-heading">
                        <div>
                          <span className="day-small">DOCTOR AVAILABILITY</span>
                          <h3>
                            Time for the visit.
                            <br />
                            Time between visits.
                          </h3>
                        </div>
                        <span className="day-duration">
                          15<span>MIN / SLOT</span>
                        </span>
                      </div>
                      <div className="day-hours">
                        <span>Morning session</span>
                        <strong>
                          09:00 <i>to</i> 12:00
                        </strong>
                        <div aria-hidden="true">
                          {times.map((time) => (
                            <span
                              key={time}
                              className={
                                onBreak(time)
                                  ? "is-break"
                                  : occupied(time)
                                    ? "is-booked"
                                    : ""
                              }
                            />
                          ))}
                        </div>
                        <div className="day-hours-label">
                          <span>09:00</span>
                          <span>10:30</span>
                          <span>12:00</span>
                        </div>
                      </div>
                      <label className="day-break">
                        <input
                          type="checkbox"
                          checked={breakOn}
                          onChange={(event) =>
                            toggleBreak(event.target.checked)
                          }
                        />
                        <span>
                          Reserve a break
                          <small>10:30–11:00 · Two 15-minute slots</small>
                        </span>
                        <span
                          className="day-break-indicator"
                          aria-hidden="true"
                        />
                      </label>
                      <p className="day-availability-note">
                        Try changing the break, then return to the schedule.
                        Reserved and occupied times cannot be booked.
                      </p>
                    </>
                  )}
                </motion.div>
              </AnimatePresence>
              {message && (
                <p className="day-feedback" role="status">
                  {message}
                </p>
              )}
            </div>
          </div>
          <div className="day-stage-foot">
            <span>
              <i /> Planned scheduling & queue features
            </span>
            <span>Appointment optional / Patient profile reused</span>
          </div>
        </div>
      </div>
    </section>
  );
}
