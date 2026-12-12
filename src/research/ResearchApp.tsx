import { useEffect, useState, type FormEvent, type DragEvent } from "react";
import {
  onAuthStateChanged,
  sendEmailVerification,
  signOut,
  type User,
} from "firebase/auth";
import {
  ArrowUpRight,
  ChevronDown,
  Download,
  FlaskConical,
  FolderOpen,
  Grip,
  LayoutDashboard,
  LayoutGrid,
  Lightbulb,
  Minus,
  ArrowRight,
  Sparkles,
  LogOut,
  Plus,
  Search,
  Users,
} from "lucide-react";
import { researchAuth } from "./cloud";
import {
  canEdit,
  canManage,
  newItem,
  statuses,
  type Kind,
  type Member,
  type ResearchItem,
  type Role,
  type Status,
} from "./model";
import { useWorkspace } from "./useWorkspace";
import ResearchLogin from "./ResearchLogin";
import ItemEditor from "./ItemEditor";
import IdeaOrbit from "./IdeaOrbit";
import "./research.css";
import "./studio.css";

type View = "Overview" | "Task board" | "Ideas canvas" | "Projects" | "People";
const navigation = [
  { name: "Overview" as View, icon: LayoutDashboard },
  { name: "Task board" as View, icon: LayoutGrid },
  { name: "Ideas canvas" as View, icon: Lightbulb },
  { name: "Projects" as View, icon: FolderOpen },
  { name: "People" as View, icon: Users },
];

function formatDate(value: number) {
  return new Intl.DateTimeFormat("en-IN", {
    month: "short",
    day: "numeric",
  }).format(value);
}

function completion(items: ResearchItem[]) {
  return items.length
    ? Math.round(
        (items.filter((item) => item.status === "Done").length / items.length) *
          100,
      )
    : 0;
}

export default function ResearchApp() {
  const [user, setUser] = useState<User | null>(null);
  const [verified, setVerified] = useState(false);
  const [authReady, setAuthReady] = useState(!researchAuth);
  const [preview, setPreview] = useState(false);
  const [view, setView] = useState<View>("Overview");
  const [projectId, setProjectId] = useState("");
  const [query, setQuery] = useState("");
  const [mine, setMine] = useState(false);
  const [includeArchived, setIncludeArchived] = useState(false);
  const [editing, setEditing] = useState<ResearchItem | null>(null);
  const [canvasZoom, setCanvasZoom] = useState(1);
  const [notice, setNotice] = useState("");
  const [busy, setBusy] = useState(false);
  const workspace = useWorkspace(
    verified ? user?.email?.toLowerCase() || null : null,
    preview,
  );
  const self = workspace.self;
  const editable = !!self && canEdit(self.role);
  const admin = !!self && canManage(self.role);
  const active = workspace.items.filter(
    (item) => !item.archived || includeArchived,
  );
  const projects = active.filter((item) => item.kind === "project");
  const filtered = active.filter(
    (item) =>
      (!projectId || item.projectId === projectId || item.id === projectId) &&
      (!mine || item.assignee === self?.email) &&
      (item.title + " " + item.description)
        .toLowerCase()
        .includes(query.toLowerCase()),
  );
  const tasks = filtered.filter((item) => item.kind === "task");
  const ideas = filtered.filter((item) => item.kind === "idea");

  useEffect(() => {
    document.title = "NSENSE Research · Workspace";
    if (!researchAuth) return;
    return onAuthStateChanged(researchAuth, (account) => {
      setUser(account);
      setVerified(!!account?.emailVerified);
      setAuthReady(true);
    });
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [view]);

  async function perform(action: () => Promise<void>, success: string) {
    setBusy(true);
    setNotice("");
    try {
      await action();
      setNotice(success);
    } catch (cause) {
      setNotice(
        cause instanceof Error
          ? cause.message
          : "That change could not be saved. Please try again.",
      );
    } finally {
      setBusy(false);
    }
  }

  function create(kind: Kind) {
    const item = newItem(kind, self!.email, projectId);
    if (kind === "idea") {
      item.x = 40 + (ideas.length % 3) * 300;
      item.y = 40 + Math.floor(ideas.length / 3) * 240;
    }
    setEditing(item);
  }

  async function save(item: ResearchItem) {
    const existing = workspace.items.find((current) => current.id === item.id);
    await workspace.saveItem(item, existing ? item.version : undefined);
    setNotice("Saved.");
  }

  function moveTask(item: ResearchItem, status: Status) {
    if (!editable || item.status === status || busy) return;
    void perform(
      () => workspace.saveItem({ ...item, status }, item.version),
      "Task moved to " + status + ".",
    );
  }

  function dropTask(event: DragEvent, status: Status) {
    event.preventDefault();
    const id = event.dataTransfer.getData("application/nsense-task");
    const item = tasks.find((task) => task.id === id);
    if (item) moveTask(item, status);
  }

  function dropIdea(event: DragEvent<HTMLDivElement>) {
    event.preventDefault();
    if (!editable || busy) return;
    const id = event.dataTransfer.getData("application/nsense-idea");
    const item = ideas.find((idea) => idea.id === id);
    if (!item) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = Math.max(
      12,
      Math.min(900, (event.clientX - bounds.left) / canvasZoom - 100),
    );
    const y = Math.max(
      12,
      Math.min(1250, (event.clientY - bounds.top) / canvasZoom - 20),
    );
    void perform(
      () => workspace.saveItem({ ...item, x, y }, item.version),
      "Idea position saved.",
    );
  }

  function createTaskFromIdea(idea: ResearchItem) {
    const id = "task-from-" + idea.id;
    const existing = workspace.items.find((item) => item.id === id);
    setEditing(
      existing || {
        ...newItem("task", self!.email, idea.projectId),
        id,
        title: idea.title,
        description: idea.description + "\n\nOriginating idea: " + idea.id,
      },
    );
    setView("Task board");
  }

  async function leave() {
    setNotice("");
    try {
      if (preview) setPreview(false);
      else await signOut(researchAuth!);
      setEditing(null);
      setView("Overview");
      setProjectId("");
      setQuery("");
      setMine(false);
    } catch {
      setNotice("Sign-out failed. Please try again.");
    }
  }

  function download() {
    const blob = new Blob(
      [
        JSON.stringify(
          {
            exportedAt: new Date().toISOString(),
            items: workspace.items,
            members: workspace.members,
          },
          null,
          2,
        ),
      ],
      { type: "application/json" },
    );
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download =
      "nsense-research-" + new Date().toISOString().slice(0, 10) + ".json";
    link.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  if (!authReady)
    return (
      <div className="research-app r-gate" role="status">
        Opening research…
      </div>
    );
  if (!preview && !user)
    return (
      <div className="research-app">
        <ResearchLogin onPreview={() => setPreview(true)} />
      </div>
    );

  if (!preview && !verified) {
    return (
      <div className="research-app r-gate">
        <section>
          <FlaskConical size={28} />
          <h1>Verify your email.</h1>
          <p>
            Open the verification email for {user?.email}, then return here.
          </p>
          <button
            className="r-button r-primary"
            disabled={busy}
            onClick={() =>
              void perform(async () => {
                await user!.reload();
                await user!.getIdToken(true);
                setVerified(!!user!.emailVerified);
                if (!user!.emailVerified)
                  throw new Error("Your email is still awaiting verification.");
              }, "Email verified.")
            }
          >
            I’ve verified my email
          </button>
          <button
            className="r-button r-secondary"
            disabled={busy}
            onClick={() =>
              void perform(
                () => sendEmailVerification(user!),
                "Verification email requested.",
              )
            }
          >
            Resend email
          </button>
          <button className="r-text-button" onClick={leave}>
            Sign out
          </button>
          {notice && <p role="status">{notice}</p>}
        </section>
      </div>
    );
  }

  if (workspace.loading)
    return (
      <div className="research-app r-gate" role="status">
        Checking workspace access…
      </div>
    );
  if (!self)
    return (
      <div className="research-app r-gate">
        <section>
          <FlaskConical size={28} />
          <h1>Access is by invitation.</h1>
          <p>
            Your account is signed in as {user?.email}. Ask the workspace owner
            to grant this email access.
          </p>
          {workspace.error && <p role="alert">{workspace.error}</p>}
          <button className="r-button r-secondary" onClick={leave}>
            Sign out
          </button>
        </section>
      </div>
    );

  const viewDescription = {
    Overview: "A little perspective on what’s moving.",
    "Task board": "Turn the next step into something you can finish.",
    "Ideas canvas": "A place for the questions before they become tasks.",
    Projects: "Give each line of enquiry a home.",
    People: "Good work has good company.",
  }[view];

  return (
    <div className="research-app r-shell">
      <a className="r-skip" href="#research-content">
        Skip to workspace
      </a>
      <aside className="r-sidebar">
        <a className="r-wordmark" href="https://nsense.co.in">
          <img src="/nsense.svg" alt="" /> NSENSE
        </a>
        <div className="r-space-name">
          <span>
            <FlaskConical size={19} />
          </span>
          <div>
            <strong>Research lab</strong>
            <small>NSENSE workspace</small>
          </div>
        </div>
        <nav aria-label="Workspace">
          {navigation.map(({ name, icon: Icon }) => (
            <button
              key={name}
              className={view === name ? "is-active" : ""}
              onClick={() => {
                setView(name);
                setNotice("");
              }}
              aria-current={view === name ? "page" : undefined}
            >
              <Icon size={18} />
              {name}
              {name === "Ideas canvas" && (
                <small>
                  {active.filter((item) => item.kind === "idea").length}
                </small>
              )}
            </button>
          ))}
        </nav>
        <div className="r-sidebar-bottom">
          <p>
            From a question
            <br />
            to the next thing.
          </p>
          <a
            href="https://nsense.co.in/research"
            target="_blank"
            rel="noreferrer"
          >
            Public research page <ArrowUpRight size={15} />
          </a>
          <button onClick={leave}>
            <LogOut size={17} />
            {preview ? "Leave sample" : "Sign out"}
          </button>
          <div className="r-person">
            <span>{(self.name || self.email).slice(0, 1).toUpperCase()}</span>
            <div>
              <strong>{self.name || self.email.split("@")[0]}</strong>
              <small>{self.role}</small>
            </div>
          </div>
        </div>
      </aside>
      <div className="r-main">
        {preview && (
          <div className="r-sample-banner">
            <span>Sample workspace · Fictional data saved in this browser</span>
            <button onClick={leave}>Go to sign in</button>
          </div>
        )}
        <header className="r-topbar">
          <span>
            Research lab <span className="r-slash">/</span> {view}
          </span>
          <div>
            <span className="r-connection">
              {preview
                ? "Local preview"
                : workspace.connected
                  ? "Connected"
                  : "Connecting…"}
            </span>
            <button
              className="r-icon-button"
              onClick={download}
              aria-label="Export workspace"
            >
              <Download size={17} />
            </button>
          </div>
        </header>
        <main
          id="research-content"
          className="r-content"
          tabIndex={-1}
          key={view}
        >
          <div className="r-page-title">
            <div>
              <p className="r-eyebrow">NSENSE Research</p>
              <h1>
                {view === "Overview" ? "Your research, in motion." : view}
              </h1>
              <p>{viewDescription}</p>
            </div>
            {editable && view !== "People" && (
              <button
                className="r-button r-primary"
                onClick={() =>
                  create(
                    view === "Ideas canvas"
                      ? "idea"
                      : view === "Projects"
                        ? "project"
                        : "task",
                  )
                }
              >
                <Plus size={17} />
                {view === "Ideas canvas"
                  ? "New idea"
                  : view === "Projects"
                    ? "New project"
                    : "New task"}
              </button>
            )}
          </div>
          {(notice || workspace.error) && (
            <div className="r-toast" role="status">
              {notice || workspace.error}
            </div>
          )}
          {view !== "People" && (
            <div className="r-toolbar">
              <label className="r-search">
                <Search size={17} />
                <input
                  aria-label="Search workspace"
                  placeholder="Find a task, thought, or project…"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                />
              </label>
              <label className="r-filter">
                <span className="sr-only">Filter project</span>
                <select
                  value={projectId}
                  onChange={(e) => setProjectId(e.target.value)}
                >
                  <option value="">All projects</option>
                  {projects.map((project) => (
                    <option key={project.id} value={project.id}>
                      {project.title}
                    </option>
                  ))}
                </select>
                <ChevronDown size={14} aria-hidden="true" />
              </label>
              <label className="r-mine">
                <input
                  type="checkbox"
                  checked={mine}
                  onChange={(e) => setMine(e.target.checked)}
                />
                Assigned to me
              </label>
              <label className="r-mine">
                <input
                  type="checkbox"
                  checked={includeArchived}
                  onChange={(e) => setIncludeArchived(e.target.checked)}
                />
                Include archived
              </label>
            </div>
          )}
          {view === "Overview" && (
            <>
              <section
                className="r-studio-welcome"
                aria-label="Research studio"
              >
                <div className="r-welcome-copy">
                  <span className="r-studio-label">
                    <span /> THE NSENSE WORKBENCH
                  </span>
                  <h2>
                    A little curiosity.
                    <br />A lot of <em>possibility.</em>
                  </h2>
                  <p>
                    Connect the questions worth asking to the work that moves
                    care forward.
                  </p>
                  <div className="r-welcome-actions">
                    <button
                      className="r-button r-primary"
                      onClick={() => setView("Task board")}
                    >
                      Open task board <ArrowRight size={16} />
                    </button>
                    {editable && (
                      <button
                        className="r-welcome-capture"
                        onClick={() => create("idea")}
                      >
                        <Plus size={16} /> Capture a thought
                      </button>
                    )}
                  </div>
                </div>
                <IdeaOrbit
                  onIdeas={() => setView("Ideas canvas")}
                  onWork={() => setView("Task board")}
                  onProjects={() => setView("Projects")}
                />
              </section>
              <div className="r-stats">
                <article>
                  <span>Active projects</span>
                  <strong>{projects.length}</strong>
                  <small>Lines of enquiry</small>
                </article>
                <article>
                  <span>In progress</span>
                  <strong>
                    {
                      tasks.filter((task) => task.status === "In progress")
                        .length
                    }
                  </strong>
                  <small>Tasks moving forward</small>
                </article>
                <article>
                  <span>Ideas captured</span>
                  <strong>{ideas.length}</strong>
                  <small>Space to explore</small>
                </article>
                <article className="r-stat-citron">
                  <span>Tasks completed</span>
                  <strong>
                    {completion(tasks)}
                    <em>%</em>
                  </strong>
                  <progress
                    max={100}
                    value={completion(tasks)}
                    aria-label="Task completion"
                  />
                </article>
              </div>
              <section className="r-next-up" aria-label="Next up">
                <div className="r-section-heading">
                  <h2>
                    <Sparkles size={17} /> Next up
                  </h2>
                  <span>Small steps. Real momentum.</span>
                </div>
                <div className="r-focus-list">
                  {tasks
                    .filter((task) => task.status !== "Done" && !task.archived)
                    .sort((a, b) => {
                      const rank = { High: 0, Medium: 1, Low: 2 };
                      return (
                        rank[a.priority] - rank[b.priority] ||
                        (a.due || "9999").localeCompare(b.due || "9999") ||
                        b.updatedAt - a.updatedAt
                      );
                    })
                    .slice(0, 3)
                    .map((task, index) => (
                      <button
                        key={task.id}
                        className="r-focus-task"
                        onClick={() => setEditing(task)}
                      >
                        <span className="r-focus-number">0{index + 1}</span>
                        <span>
                          <strong>{task.title}</strong>
                          <small>
                            {projects.find(
                              (project) => project.id === task.projectId,
                            )?.title || "Independent task"}
                          </small>
                        </span>
                        <span
                          className={
                            "r-priority priority-" + task.priority.toLowerCase()
                          }
                        >
                          {task.priority}
                        </span>
                        <ArrowUpRight size={18} />
                      </button>
                    ))}
                  {!tasks.some(
                    (task) => task.status !== "Done" && !task.archived,
                  ) && (
                    <div className="r-focus-empty">
                      <span>↗</span>
                      <p>
                        A little room for your next move.
                        <small>
                          {editable
                            ? "Create a task or turn an idea into one."
                            : "New tasks will appear here as the team adds them."}
                        </small>
                      </p>
                      {editable && (
                        <button
                          className="r-button r-secondary"
                          onClick={() => create("task")}
                        >
                          Add a task <Plus size={16} />
                        </button>
                      )}
                    </div>
                  )}
                </div>
              </section>
              <div className="r-overview-grid">
                <section>
                  <div className="r-section-heading">
                    <h2>On the workbench</h2>
                    <button
                      className="r-text-button"
                      onClick={() => setView("Projects")}
                    >
                      View projects
                    </button>
                  </div>
                  <ProjectList
                    projects={projects.filter(
                      (project) => !projectId || project.id === projectId,
                    )}
                    tasks={tasks}
                    onOpen={setEditing}
                  />
                </section>
                <section className="r-latest-ideas">
                  <div className="r-section-heading">
                    <h2>Fresh thinking</h2>
                    <Lightbulb size={19} />
                  </div>
                  {ideas.length ? (
                    [...ideas]
                      .sort((a, b) => b.updatedAt - a.updatedAt)
                      .slice(0, 3)
                      .map((idea) => (
                        <button
                          key={idea.id}
                          className={"r-idea-peek note-" + idea.color}
                          onClick={() => setEditing(idea)}
                        >
                          <span>{idea.title}</span>
                          <p>{idea.description.slice(0, 115)}</p>
                        </button>
                      ))
                  ) : (
                    <p className="r-empty">
                      Add your first idea to start a conversation.
                    </p>
                  )}
                </section>
              </div>
              <section className="r-recent">
                <div className="r-section-heading">
                  <h2>Recently updated</h2>
                </div>
                {filtered.length ? (
                  [...filtered]
                    .sort((a, b) => b.updatedAt - a.updatedAt)
                    .slice(0, 6)
                    .map((item) => (
                      <button key={item.id} onClick={() => setEditing(item)}>
                        <span className="r-kind">{item.kind}</span>
                        <strong>{item.title}</strong>
                        <span>{item.status}</span>
                        <time>{formatDate(item.updatedAt)}</time>
                      </button>
                    ))
                ) : (
                  <p className="r-empty">
                    Your workspace is ready. Start with a project or an idea.
                  </p>
                )}
              </section>
            </>
          )}
          {view === "Task board" && (
            <div className="r-board">
              {statuses.map((status) => {
                const column = tasks.filter((task) => task.status === status);
                return (
                  <section
                    key={status}
                    className="r-column"
                    aria-label={status}
                    onDragOver={(event) => event.preventDefault()}
                    onDrop={(event) => dropTask(event, status)}
                  >
                    <header>
                      <h2>
                        <i
                          className={"r-dot status-" + statuses.indexOf(status)}
                        />
                        {status}
                      </h2>
                      <span>{column.length}</span>
                    </header>
                    <div className="r-column-items">
                      {column.map((task) => (
                        <article
                          key={task.id}
                          className="r-task"
                          draggable={editable && !busy}
                          onDragStart={(event) =>
                            event.dataTransfer.setData(
                              "application/nsense-task",
                              task.id,
                            )
                          }
                        >
                          <div className="r-task-meta">
                            <span>
                              {projects.find(
                                (project) => project.id === task.projectId,
                              )?.title || "Unassigned"}
                            </span>
                            <span
                              className={
                                "r-priority priority-" +
                                task.priority.toLowerCase()
                              }
                            >
                              {task.priority}
                            </span>
                          </div>
                          <button
                            className="r-task-title"
                            onClick={() => setEditing(task)}
                          >
                            {task.title}
                          </button>
                          {task.description && (
                            <p>{task.description.slice(0, 110)}</p>
                          )}
                          <footer>
                            <span>
                              {task.assignee
                                ? task.assignee.split("@")[0]
                                : "No assignee"}
                            </span>
                            {task.due && (
                              <time dateTime={task.due}>{task.due}</time>
                            )}
                          </footer>
                          <select
                            aria-label={"Status for " + task.title}
                            value={task.status}
                            disabled={!editable || busy}
                            onChange={(event) =>
                              moveTask(task, event.target.value as Status)
                            }
                          >
                            {statuses.map((option) => (
                              <option key={option}>{option}</option>
                            ))}
                          </select>
                        </article>
                      ))}
                      {!column.length && (
                        <p className="r-column-empty">Drop a task here</p>
                      )}
                    </div>
                    {editable && (
                      <button
                        className="r-add-inline"
                        onClick={() => {
                          const item = newItem("task", self.email, projectId);
                          item.status = status;
                          setEditing(item);
                        }}
                      >
                        <Plus size={16} />
                        Add task
                      </button>
                    )}
                  </section>
                );
              })}
            </div>
          )}
          {view === "Ideas canvas" && (
            <>
              <div className="r-canvas-caption">
                <span>{ideas.length} thoughts on the canvas</span>
                <span>
                  Drag to arrange · Open a note to edit or make a task
                </span>
              </div>
              <div
                className="r-canvas-tools"
                role="group"
                aria-label="Canvas zoom"
              >
                <span>
                  <Grip size={15} /> A little space to think freely.
                </span>
                <div>
                  <button
                    className="r-icon-button"
                    aria-label="Zoom out"
                    disabled={canvasZoom <= 0.6}
                    onClick={() =>
                      setCanvasZoom((value) =>
                        Math.max(0.6, +(value - 0.2).toFixed(1)),
                      )
                    }
                  >
                    <Minus size={16} />
                  </button>
                  <button
                    className="r-zoom-reset"
                    onClick={() => setCanvasZoom(1)}
                    aria-label="Reset canvas zoom"
                  >
                    {Math.round(canvasZoom * 100)}%
                  </button>
                  <button
                    className="r-icon-button"
                    aria-label="Zoom in"
                    disabled={canvasZoom >= 1.4}
                    onClick={() =>
                      setCanvasZoom((value) =>
                        Math.min(1.4, +(value + 0.2).toFixed(1)),
                      )
                    }
                  >
                    <Plus size={16} />
                  </button>
                </div>
              </div>
              <div className="r-canvas-scroll">
                <div
                  className="r-canvas-scale"
                  style={{
                    width: 1200 * canvasZoom,
                    height:
                      Math.max(760, ...ideas.map((idea) => idea.y + 270)) *
                      canvasZoom,
                  }}
                >
                  <div
                    className="r-canvas"
                    onDragOver={(event) => event.preventDefault()}
                    onDrop={dropIdea}
                    style={{
                      height: Math.max(
                        760,
                        ...ideas.map((idea) => idea.y + 270),
                      ),
                      transform: `scale(${canvasZoom})`,
                    }}
                  >
                    {ideas.map((idea) => (
                      <article
                        key={idea.id}
                        className={"r-sticky note-" + idea.color}
                        style={{ left: idea.x, top: idea.y }}
                        draggable={editable && !busy}
                        onDragStart={(event) =>
                          event.dataTransfer.setData(
                            "application/nsense-idea",
                            idea.id,
                          )
                        }
                      >
                        <div className="r-sticky-top">
                          <span>
                            {projects.find(
                              (project) => project.id === idea.projectId,
                            )?.title || "Unassigned"}
                          </span>
                          <Grip size={16} aria-hidden="true" />
                        </div>
                        <button onClick={() => setEditing(idea)}>
                          {idea.title}
                        </button>
                        <p>{idea.description.slice(0, 180)}</p>
                        <footer>
                          <span>{formatDate(idea.updatedAt)}</span>
                          <button
                            className="r-icon-button"
                            onClick={() => setEditing(idea)}
                            aria-label={"Open idea " + idea.title}
                          >
                            <ArrowUpRight size={17} />
                          </button>
                        </footer>
                      </article>
                    ))}
                    {!ideas.length && (
                      <div className="r-canvas-empty">
                        <Lightbulb size={32} />
                        <h2>Start with a question.</h2>
                        <p>
                          Add an idea, move it around, and see where it leads.
                        </p>
                        {editable && (
                          <button
                            className="r-button r-primary"
                            onClick={() => create("idea")}
                          >
                            Add your first idea
                          </button>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </>
          )}
          {view === "Projects" && (
            <ProjectList
              projects={projects.filter(
                (project) =>
                  (!projectId || project.id === projectId) &&
                  project.title.toLowerCase().includes(query.toLowerCase()),
              )}
              tasks={active.filter((item) => item.kind === "task")}
              onOpen={setEditing}
            />
          )}
          {view === "People" && (
            <People
              members={workspace.members}
              self={self}
              admin={admin}
              busy={busy}
              onGrant={(member) =>
                perform(
                  () => workspace.saveMember(member),
                  preview
                    ? "Sample member added."
                    : "Access granted. Share the workspace URL with this person so they can create and verify their account.",
                )
              }
              onRemove={(member) =>
                perform(
                  () => workspace.removeMember(member),
                  "Member access removed.",
                )
              }
              onRole={(member) =>
                perform(() => workspace.saveMember(member), "Role updated.")
              }
            />
          )}
        </main>
      </div>
      {editing && (
        <ItemEditor
          key={editing.id}
          item={editing}
          projects={projects}
          members={workspace.members}
          editable={editable}
          onClose={() => setEditing(null)}
          onSave={save}
          onCreateTask={createTaskFromIdea}
        />
      )}
    </div>
  );
}

function ProjectList({
  projects,
  tasks,
  onOpen,
}: {
  projects: ResearchItem[];
  tasks: ResearchItem[];
  onOpen: (project: ResearchItem) => void;
}) {
  return (
    <div className="r-project-list">
      {projects.length ? (
        projects.map((project) => {
          const children = tasks.filter(
            (task) => task.projectId === project.id,
          );
          const done = children.filter((task) => task.status === "Done").length;
          return (
            <button
              key={project.id}
              className="r-project-card"
              onClick={() => onOpen(project)}
            >
              <div className="r-project-icon">
                <FolderOpen size={23} />
              </div>
              <div className="r-project-main">
                <div>
                  <h3>{project.title}</h3>
                  <span>{project.status}</span>
                </div>
                <p>
                  {project.description ||
                    "Add a brief to give this project direction."}
                </p>
                <progress
                  max={100}
                  value={completion(children)}
                  aria-label={project.title + " task progress"}
                />
                <footer>
                  <span>
                    {done} of {children.length} tasks complete
                  </span>
                  <strong>{completion(children)}%</strong>
                </footer>
              </div>
            </button>
          );
        })
      ) : (
        <div className="r-empty">
          <FolderOpen size={25} />
          <p>Create a project to gather the tasks and ideas around one goal.</p>
        </div>
      )}
    </div>
  );
}

function People({
  members,
  self,
  admin,
  busy,
  onGrant,
  onRemove,
  onRole,
}: {
  members: Member[];
  self: Member;
  admin: boolean;
  busy: boolean;
  onGrant: (member: Member) => Promise<void>;
  onRemove: (member: Member) => Promise<void>;
  onRole: (member: Member) => Promise<void>;
}) {
  const [error, setError] = useState("");

  async function grant(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const fields = new FormData(form);
    const email = String(fields.get("email")).trim().toLowerCase();
    if (members.some((member) => member.email === email)) {
      setError("This person already has access.");
      return;
    }
    setError("");
    await onGrant({
      id: email,
      email,
      name: String(fields.get("name")).trim(),
      role: String(fields.get("role")) as Role,
      createdAt: Date.now(),
    });
  }

  return (
    <div className="r-people">
      <section>
        <div className="r-section-heading">
          <h2>People in the lab</h2>
          <span>{members.length} members</span>
        </div>
        {members.map((member) => (
          <article className="r-member" key={member.id}>
            <span className="r-avatar">
              {(member.name || member.email).slice(0, 1).toUpperCase()}
            </span>
            <div>
              <strong>{member.name || member.email.split("@")[0]}</strong>
              <p>{member.email}</p>
            </div>
            <select
              aria-label={"Role for " + member.email}
              value={member.role}
              disabled={
                !admin ||
                busy ||
                member.role === "owner" ||
                member.id === self.id
              }
              onChange={(e) =>
                void onRole({ ...member, role: e.target.value as Role })
              }
            >
              {member.role === "owner" && <option value="owner">Owner</option>}
              <option value="admin">Admin</option>
              <option value="editor">Editor</option>
              <option value="viewer">Viewer</option>
            </select>
            {admin && member.role !== "owner" && member.id !== self.id && (
              <button
                className="r-text-button"
                disabled={busy}
                onClick={() => {
                  if (
                    window.confirm(
                      "Remove workspace access for " + member.email + "?",
                    )
                  )
                    void onRemove(member);
                }}
              >
                Remove
              </button>
            )}
          </article>
        ))}
      </section>
      <aside className="r-access-panel">
        <h2>{admin ? "Bring someone in." : "Workspace access"}</h2>
        <p>
          Admins manage people and permissions. Editors can organize projects,
          tasks, and ideas. Viewers can read the workspace.
        </p>
        {admin && (
          <form onSubmit={grant}>
            <label>
              Name
              <input name="name" maxLength={80} required />
            </label>
            <label>
              Email
              <input name="email" type="email" maxLength={254} required />
            </label>
            <label>
              Role
              <select name="role" defaultValue="editor">
                <option value="editor">Editor</option>
                <option value="viewer">Viewer</option>
                <option value="admin">Admin</option>
              </select>
            </label>
            <button className="r-button r-primary" disabled={busy}>
              Grant workspace access
            </button>
            {error && (
              <p role="alert" className="r-feedback">
                {error}
              </p>
            )}
            <p className="r-fine-print">
              Share the workspace link after granting access. They create an
              account with the same email and verify it.
            </p>
          </form>
        )}
      </aside>
    </div>
  );
}
