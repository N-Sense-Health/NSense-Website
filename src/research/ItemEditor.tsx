import { useEffect, useRef, useState, type FormEvent } from "react";
import { X } from "lucide-react";
import { statuses, type Member, type ResearchItem } from "./model";

interface Props {
  item: ResearchItem;
  projects: ResearchItem[];
  members: Member[];
  editable: boolean;
  onClose: () => void;
  onSave: (item: ResearchItem) => Promise<void>;
  onCreateTask: (idea: ResearchItem) => void;
}

export default function ItemEditor({
  item,
  projects,
  members,
  editable,
  onClose,
  onSave,
  onCreateTask,
}: Props) {
  const [value, setValue] = useState(item);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const current = dialog.current!;
    current.showModal();
    return () => current.close();
  }, []);

  function change(field: keyof ResearchItem, next: string) {
    setValue((previous) => ({ ...previous, [field]: next }));
  }

  async function submit(event: FormEvent) {
    event.preventDefault();
    setBusy(true);
    setError("");
    try {
      await onSave(value);
      onClose();
    } catch (cause) {
      setError(
        cause instanceof Error ? cause.message : "The item could not be saved.",
      );
      setBusy(false);
    }
  }

  async function archive() {
    setBusy(true);
    setError("");
    try {
      await onSave({ ...value, archived: !value.archived });
      onClose();
    } catch (cause) {
      setError(
        cause instanceof Error
          ? cause.message
          : "The item could not be archived.",
      );
      setBusy(false);
    }
  }

  return (
    <dialog
      ref={dialog}
      className="r-dialog"
      onCancel={(event) => {
        if (busy) event.preventDefault();
        else onClose();
      }}
      aria-labelledby="item-editor-title"
    >
      <div className="r-dialog-head">
        <div>
          <p className="r-eyebrow">{item.kind}</p>
          <h2 id="item-editor-title">
            {item.title
              ? editable
                ? "Edit " + item.kind
                : item.kind[0].toUpperCase() + item.kind.slice(1) + " details"
              : "New " + item.kind}
          </h2>
        </div>
        <button
          type="button"
          className="r-icon-button"
          aria-label="Close editor"
          onClick={onClose}
          disabled={busy}
        >
          <X size={20} />
        </button>
      </div>
      <form onSubmit={submit}>
        <fieldset disabled={!editable || busy}>
          <label>
            Title
            <input
              autoFocus
              value={value.title}
              onChange={(e) => change("title", e.target.value)}
              maxLength={160}
              required
            />
          </label>
          <label>
            {item.kind === "idea"
              ? "The thought, the question, the possibility"
              : "Description"}
            <textarea
              value={value.description}
              onChange={(e) => change("description", e.target.value)}
              rows={6}
              maxLength={12000}
            />
          </label>
          <div className="r-form-grid">
            {item.kind !== "project" && (
              <label>
                Project
                <select
                  value={value.projectId}
                  onChange={(e) => change("projectId", e.target.value)}
                >
                  <option value="">Unassigned</option>
                  {projects.map((project) => (
                    <option key={project.id} value={project.id}>
                      {project.title}
                    </option>
                  ))}
                </select>
              </label>
            )}
            <label>
              Status
              <select
                value={value.status}
                onChange={(e) => change("status", e.target.value)}
              >
                {statuses.map((status) => (
                  <option key={status}>{status}</option>
                ))}
              </select>
            </label>
            <label>
              Priority
              <select
                value={value.priority}
                onChange={(e) => change("priority", e.target.value)}
              >
                {["Low", "Medium", "High"].map((priority) => (
                  <option key={priority}>{priority}</option>
                ))}
              </select>
            </label>
            <label>
              Assignee
              <select
                value={value.assignee}
                onChange={(e) => change("assignee", e.target.value)}
              >
                <option value="">Unassigned</option>
                {members.map((member) => (
                  <option key={member.id} value={member.email}>
                    {member.name || member.email}
                  </option>
                ))}
                {value.assignee &&
                  !members.some(
                    (member) => member.email === value.assignee,
                  ) && (
                    <option value={value.assignee}>
                      {value.assignee} · former member
                    </option>
                  )}
              </select>
            </label>
            <label>
              Due date
              <input
                type="date"
                value={value.due}
                onChange={(e) => change("due", e.target.value)}
              />
            </label>
            {item.kind === "idea" && (
              <label>
                Note color
                <select
                  value={value.color}
                  onChange={(e) => change("color", e.target.value)}
                >
                  {["citron", "peach", "lilac", "white"].map((color) => (
                    <option key={color}>{color}</option>
                  ))}
                </select>
              </label>
            )}
          </div>
        </fieldset>
        {error && (
          <p role="alert" className="r-feedback">
            {error}
          </p>
        )}
        <div className="r-dialog-actions">
          {editable && (
            <button className="r-button r-primary" disabled={busy}>
              {busy ? "Saving…" : "Save changes"}
            </button>
          )}
          <button
            type="button"
            className="r-button r-secondary"
            onClick={onClose}
            disabled={busy}
          >
            {editable ? "Cancel" : "Close"}
          </button>
          {editable && item.createdAt && item.title && (
            <button
              type="button"
              className="r-text-button"
              onClick={archive}
              disabled={busy}
            >
              {value.archived ? "Restore" : "Archive"}
            </button>
          )}
          {editable && item.kind === "idea" && item.title && (
            <button
              type="button"
              className="r-text-button"
              onClick={() => onCreateTask(value)}
              disabled={busy}
            >
              Create task from idea
            </button>
          )}
        </div>
      </form>
    </dialog>
  );
}
