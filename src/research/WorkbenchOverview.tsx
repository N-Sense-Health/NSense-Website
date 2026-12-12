import { useState } from "react";
import { ArrowUpRight, ArrowRight, Plus, Circle, Clock3 } from "lucide-react";
import { type ResearchItem, type Member, type Kind } from "./model";

type View = "Overview" | "Task board" | "Ideas canvas" | "Projects" | "People";
type Props = {
  items: ResearchItem[];
  projects: ResearchItem[];
  projectTasks: ResearchItem[];
  members: Member[];
  editable: boolean;
  onOpen: (item: ResearchItem) => void;
  onCreate: (kind: Kind) => void;
  onView: (view: View) => void;
};

function dateKey(date: Date) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}
function shortDate(value: number | Date) {
  return new Intl.DateTimeFormat("en-IN", {
    month: "short",
    day: "numeric",
  }).format(value);
}

export default function WorkbenchOverview({
  items,
  projects,
  projectTasks,
  members,
  editable,
  onOpen,
  onCreate,
  onView,
}: Props) {
  const [selectedDay, setSelectedDay] = useState<string | null>(null);
  const tasks = items.filter((item) => item.kind === "task" && !item.archived);
  const ideas = items.filter((item) => item.kind === "idea" && !item.archived);
  const pending = tasks.filter((task) => task.status !== "Done");
  const rank = { High: 0, Medium: 1, Low: 2 };
  const queue = [...pending]
    .filter((task) => !selectedDay || task.due === selectedDay)
    .sort(
      (a, b) =>
        rank[a.priority] - rank[b.priority] ||
        (a.due || "9999").localeCompare(b.due || "9999") ||
        b.updatedAt - a.updatedAt,
    )
    .slice(0, 4);
  const today = new Date();
  const monday = new Date(
    today.getFullYear(),
    today.getMonth(),
    today.getDate() - ((today.getDay() + 6) % 7),
  );
  const days = Array.from(
    { length: 7 },
    (_, i) =>
      new Date(monday.getFullYear(), monday.getMonth(), monday.getDate() + i),
  );
  const selectedDate = days.find((day) => dateKey(day) === selectedDay);
  return (
    <div className="wb-overview">
      <section className="wb-main-column">
        <div className="wb-summary" aria-label="Workspace summary">
          <span>
            <strong>{String(projects.length).padStart(2, "0")}</strong> projects
          </span>
          <span>
            <strong>{String(pending.length).padStart(2, "0")}</strong> open
            tasks
          </span>
          <span>
            <strong>{String(ideas.length).padStart(2, "0")}</strong> ideas
          </span>
          <span className="wb-review-count">
            <Circle size={9} />
            {tasks.filter((task) => task.status === "In review").length} in
            review
          </span>
        </div>
        <section className="wb-projects" aria-label="Project overview">
          <div className="wb-section-head">
            <div>
              <span className="wb-section-index">01</span>
              <h2>Projects</h2>
            </div>
            {editable && (
              <button
                className="wb-inline-action"
                onClick={() => onCreate("project")}
              >
                <Plus size={14} /> New project
              </button>
            )}
          </div>
          <div className="wb-ledger-head">
            <span>PROJECT</span>
            <span>STATUS</span>
            <span>COMPLETION</span>
          </div>
          <div className="wb-project-ledger">
            {projects.map((project, index) => {
              const children = projectTasks.filter(
                (task) => task.projectId === project.id,
              );
              const done = children.filter(
                (task) => task.status === "Done",
              ).length;
              const percent = children.length
                ? Math.round((done / children.length) * 100)
                : 0;
              return (
                <button
                  className="wb-project-row"
                  key={project.id}
                  onClick={() => onOpen(project)}
                >
                  <span className={"wb-project-initial tone-" + (index % 3)}>
                    {project.title.slice(0, 1).toUpperCase()}
                  </span>
                  <span className="wb-project-name">
                    <strong>{project.title}</strong>
                    <small>
                      {project.description || "Add a project brief"}
                    </small>
                  </span>
                  <span
                    className={
                      "wb-state state-" +
                      project.status.toLowerCase().replaceAll(" ", "-")
                    }
                  >
                    <i />
                    {project.status}
                  </span>
                  <span className="wb-project-progress">
                    <span
                      className="wb-segments"
                      role="progressbar"
                      aria-label={project.title + " task completion"}
                      aria-valuenow={percent}
                      aria-valuemin={0}
                      aria-valuemax={100}
                    >
                      {Array.from({ length: 16 }, (_, i) => (
                        <i
                          key={i}
                          className={
                            i < Math.round((percent / 100) * 16) ? "filled" : ""
                          }
                        />
                      ))}
                    </span>
                    <small>
                      {done}/{children.length} tasks <strong>{percent}%</strong>
                    </small>
                  </span>
                  <ArrowUpRight size={17} />
                </button>
              );
            })}
            {!projects.length && (
              <div className="wb-empty">
                <p>No projects in this view.</p>
                <span>
                  {editable
                    ? "Start a project to organize a research goal and its tasks."
                    : "Projects appear here when your team creates them."}
                </span>
                {editable && (
                  <button
                    className="r-button r-primary"
                    onClick={() => onCreate("project")}
                  >
                    Create project <Plus size={15} />
                  </button>
                )}
              </div>
            )}
          </div>
        </section>
        <section className="wb-ideas" aria-label="Recent ideas">
          <div className="wb-section-head">
            <div>
              <span className="wb-section-index">02</span>
              <h2>Ideas on the table</h2>
            </div>
            <button
              className="wb-inline-action"
              onClick={() => onView("Ideas canvas")}
            >
              Open canvas <ArrowUpRight size={15} />
            </button>
          </div>
          <div className="wb-idea-strip">
            {[...ideas]
              .sort((a, b) => b.updatedAt - a.updatedAt)
              .slice(0, 3)
              .map((idea, index) => (
                <button
                  key={idea.id}
                  className={"wb-idea-card note-" + idea.color}
                  onClick={() => onOpen(idea)}
                >
                  <span className="wb-idea-number">
                    NOTE / {String(index + 1).padStart(2, "0")}
                    <ArrowUpRight size={15} />
                  </span>
                  <strong>{idea.title}</strong>
                  <p>{idea.description.slice(0, 110)}</p>
                  <span className="wb-idea-date">
                    {shortDate(idea.updatedAt)}
                  </span>
                </button>
              ))}
            {editable && (
              <button className="wb-idea-add" onClick={() => onCreate("idea")}>
                <Plus size={25} />
                <span>New thought</span>
                <small>Capture it before it goes.</small>
              </button>
            )}
            {!editable && !ideas.length && (
              <p className="wb-empty">No ideas in this view.</p>
            )}
          </div>
        </section>
        <section className="wb-activity" aria-label="Recent updates">
          <div className="wb-section-head">
            <div>
              <span className="wb-section-index">03</span>
              <h2>Recent updates</h2>
            </div>
            <span className="wb-section-note">Latest changes in this view</span>
          </div>
          {[...items]
            .sort((a, b) => b.updatedAt - a.updatedAt)
            .slice(0, 4)
            .map((item) => (
              <button
                className="wb-activity-row"
                key={item.id}
                onClick={() => onOpen(item)}
              >
                <span className="wb-activity-dot" />
                <span>
                  <strong>{item.title}</strong>
                  <small>
                    {item.kind} ·{" "}
                    {members.find((member) => member.email === item.updatedBy)
                      ?.name ||
                      item.updatedBy ||
                      "Workspace member"}
                  </small>
                </span>
                <time dateTime={new Date(item.updatedAt).toISOString()}>
                  {shortDate(item.updatedAt)}
                </time>
                <ArrowUpRight size={15} />
              </button>
            ))}
          {!items.length && (
            <p className="wb-empty">Your team's updates will appear here.</p>
          )}
        </section>
      </section>
      <aside className="wb-agenda" aria-label="Work agenda">
        <section className="wb-week">
          <div className="wb-section-head">
            <h2>This week</h2>
            <span className="wb-month">
              {new Intl.DateTimeFormat("en-IN", {
                month: "short",
                year: "numeric",
              }).format(today)}
            </span>
          </div>
          <p>Open tasks by due date</p>
          <div className="wb-week-days">
            {days.map((day) => {
              const key = dateKey(day),
                count = pending.filter((task) => task.due === key).length;
              return (
                <button
                  key={key}
                  className={
                    (key === dateKey(today) ? "is-today " : "") +
                    (key === selectedDay ? "is-selected" : "")
                  }
                  onClick={() =>
                    setSelectedDay((value) => (value === key ? null : key))
                  }
                  aria-pressed={key === selectedDay}
                  aria-label={`Due ${new Intl.DateTimeFormat("en-IN", { weekday: "long", month: "short", day: "numeric" }).format(day)}: ${count} open ${count === 1 ? "task" : "tasks"}`}
                >
                  <span>
                    {new Intl.DateTimeFormat("en-IN", { weekday: "short" })
                      .format(day)
                      .slice(0, 1)}
                  </span>
                  <strong>{day.getDate()}</strong>
                  <small>{count || "·"}</small>
                </button>
              );
            })}
          </div>
          {selectedDay && (
            <button
              className="wb-clear-day"
              onClick={() => setSelectedDay(null)}
            >
              Clear day filter
            </button>
          )}
        </section>
        <section className="wb-queue">
          <div className="wb-section-head">
            <h2>
              {selectedDate
                ? "Due " + shortDate(selectedDate)
                : "Priority queue"}
            </h2>
            {editable && (
              <button
                className="r-icon-button"
                onClick={() => onCreate("task")}
                aria-label="Add priority task"
              >
                <Plus size={17} />
              </button>
            )}
          </div>
          <p>
            {selectedDay
              ? "Open tasks due on this day."
              : "Open tasks, ordered by priority."}
          </p>
          {queue.map((task) => (
            <button
              key={task.id}
              className="wb-queue-task"
              onClick={() => onOpen(task)}
            >
              <span
                className={
                  "wb-queue-status status-" +
                  task.status.toLowerCase().replaceAll(" ", "-")
                }
              />
              <span>
                <strong>{task.title}</strong>
                <small>
                  {task.due ? (
                    <>
                      <Clock3 size={11} />
                      {task.due}
                    </>
                  ) : (
                    "No due date"
                  )}
                </small>
              </span>
              <span
                className={"r-priority priority-" + task.priority.toLowerCase()}
              >
                {task.priority}
              </span>
            </button>
          ))}
          {!queue.length && (
            <div className="wb-queue-empty">
              <Circle size={25} />
              <strong>
                {selectedDay ? "No tasks due." : "Queue is clear."}
              </strong>
              <p>
                {selectedDay
                  ? "Choose another day to see its tasks."
                  : "New tasks will appear here as you plan work."}
              </p>
            </div>
          )}
          <button
            className="wb-queue-link"
            onClick={() => onView("Task board")}
          >
            View all tasks <ArrowRight size={16} />
          </button>
        </section>
        <section className="wb-people-summary">
          <div className="wb-section-head">
            <h2>People</h2>
            <button
              className="wb-inline-action"
              onClick={() => onView("People")}
            >
              Manage <ArrowUpRight size={14} />
            </button>
          </div>
          <div className="wb-member-stack">
            {members.slice(0, 5).map((member) => (
              <span key={member.id} title={member.name || member.email}>
                {(member.name || member.email).slice(0, 1).toUpperCase()}
              </span>
            ))}
          </div>
          <p>
            {members.length}{" "}
            {members.length === 1 ? "person has" : "people have"} workspace
            access.
          </p>
        </section>
      </aside>
    </div>
  );
}
