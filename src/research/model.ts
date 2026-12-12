export const statuses = [
  "Backlog",
  "In progress",
  "In review",
  "Done",
] as const;
export type Status = (typeof statuses)[number];
export type Role = "owner" | "admin" | "editor" | "viewer";
export type Kind = "project" | "task" | "idea";
export type NoteColor = "citron" | "peach" | "lilac" | "white";

export interface ResearchItem {
  id: string;
  kind: Kind;
  title: string;
  description: string;
  projectId: string;
  status: Status;
  priority: "Low" | "Medium" | "High";
  assignee: string;
  due: string;
  color: NoteColor;
  x: number;
  y: number;
  version: number;
  createdBy: string;
  updatedBy: string;
  createdAt: number;
  updatedAt: number;
  archived: boolean;
}

export interface Member {
  id: string;
  email: string;
  name: string;
  role: Role;
  createdAt: number;
}

export function canEdit(role: Role) {
  return role === "owner" || role === "admin" || role === "editor";
}

export function canManage(role: Role) {
  return role === "owner" || role === "admin";
}

export function newItem(
  kind: Kind,
  author: string,
  projectId = "",
): ResearchItem {
  return {
    id: crypto.randomUUID(),
    kind,
    title: "",
    description: "",
    projectId,
    status: "Backlog",
    priority: "Medium",
    assignee: "",
    due: "",
    color: "citron",
    x: 60,
    y: 60,
    version: 1,
    createdBy: author,
    updatedBy: author,
    createdAt: Date.now(),
    updatedAt: Date.now(),
    archived: false,
  };
}

export function demoItems(): ResearchItem[] {
  const sampleDue = (offset: number) => {
    const day = new Date();
    day.setDate(day.getDate() + offset);
    return `${day.getFullYear()}-${String(day.getMonth() + 1).padStart(2, "0")}-${String(day.getDate()).padStart(2, "0")}`;
  };
  const project = {
    ...newItem("project", "preview"),
    id: "consultation",
    title: "Consultation V1",
    description: "Explore the path from consent to patient follow-up.",
    status: "In progress" as Status,
  };
  return [
    project,
    {
      ...newItem("project", "preview"),
      id: "ncp",
      title: "Care plan research",
      description:
        "Experimental NCP generation. Define evaluation before model work.",
    },
    {
      ...newItem("task", "preview", project.id),
      id: "consent",
      due: sampleDue(0),
      title: "Map recording consent",
      description:
        "Document what the patient sees and how a declined recording is handled.",
      status: "In progress",
      priority: "High",
    },
    {
      ...newItem("task", "preview", project.id),
      id: "review",
      due: sampleDue(1),
      title: "Explore the doctor review flow",
      description: "Keep the original transcript accessible during editing.",
      status: "In review",
    },
    {
      ...newItem("task", "preview", project.id),
      id: "delivery",
      due: sampleDue(3),
      title: "Define prescription delivery",
      description: "Specify the release event and patient account view.",
      status: "Backlog",
    },
    {
      ...newItem("task", "preview", project.id),
      id: "speaker",
      title: "List speaker attribution risks",
      description: "Use fictional cases to explore incorrect labels.",
      status: "Done",
    },
    {
      ...newItem("idea", "preview", project.id),
      id: "idea-consent",
      title: "A consent moment that feels clear",
      description:
        "Could the patient hear a short explanation before capture starts?",
      x: 40,
      y: 45,
    },
    {
      ...newItem("idea", "preview", project.id),
      id: "idea-handoff",
      title: "What does the patient take home?",
      description:
        "Keep doctor-approved instructions easy to find after the visit.",
      color: "peach",
      x: 340,
      y: 175,
    },
    {
      ...newItem("idea", "preview", "ncp"),
      id: "idea-eval",
      title: "Evaluate before fine-tuning",
      description:
        "Build an expert-reviewed rubric for omissions and unsupported content.",
      color: "lilac",
      x: 650,
      y: 60,
    },
  ];
}
