import { useEffect, useState } from "react";
import {
  collection,
  doc,
  onSnapshot,
  runTransaction,
  setDoc,
  deleteDoc,
} from "firebase/firestore";
import { researchDb } from "./cloud";
import { demoItems, type Member, type ResearchItem } from "./model";

const previewKey = "nsense-research-preview-v1";
const previewMember: Member = {
  id: "preview",
  email: "preview@example.com",
  name: "Sample admin",
  role: "owner",
  createdAt: 0,
};

export function useWorkspace(email: string | null, preview: boolean) {
  const [items, setItems] = useState<ResearchItem[]>([]);
  const [members, setMembers] = useState<Member[]>([]);
  const [self, setSelf] = useState<Member | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [connected, setConnected] = useState(false);

  useEffect(() => {
    setItems([]);
    setMembers([]);
    setSelf(null);
    setLoading(true);
    setError("");
    if (preview) {
      try {
        const stored = localStorage.getItem(previewKey);
        const parsed = stored ? JSON.parse(stored) : null;
        setItems(Array.isArray(parsed?.items) ? parsed.items : demoItems());
        setMembers(
          Array.isArray(parsed?.members) ? parsed.members : [previewMember],
        );
      } catch {
        setItems(demoItems());
        setMembers([previewMember]);
        setError(
          "The saved sample could not be restored. A fresh sample is open.",
        );
      }
      setSelf(previewMember);
      setLoading(false);
      return;
    }
    if (!email || !researchDb) {
      setLoading(false);
      return;
    }
    return onSnapshot(
      doc(researchDb, "researchMembers", email),
      (snapshot) => {
        setSelf(
          snapshot.exists()
            ? ({ ...snapshot.data(), id: snapshot.id } as Member)
            : null,
        );
        setLoading(false);
      },
      () => {
        setError(
          "Access could not be checked. Ask the workspace owner to confirm your access and the database configuration.",
        );
        setLoading(false);
      },
    );
  }, [email, preview]);

  useEffect(() => {
    if (preview || !self || !researchDb) return;
    const onError = () => {
      setConnected(false);
      setError(
        "Workspace updates are unavailable. Check your connection or ask the admin to review access.",
      );
    };
    const stopItems = onSnapshot(
      collection(researchDb, "researchItems"),
      { includeMetadataChanges: true },
      (snapshot) => {
        setItems(
          snapshot.docs.map(
            (item) => ({ ...item.data(), id: item.id }) as ResearchItem,
          ),
        );
        setConnected(!snapshot.metadata.fromCache);
      },
      onError,
    );
    const stopMembers = onSnapshot(
      collection(researchDb, "researchMembers"),
      (snapshot) => {
        setMembers(
          snapshot.docs.map(
            (member) => ({ ...member.data(), id: member.id }) as Member,
          ),
        );
      },
      onError,
    );
    return () => {
      stopItems();
      stopMembers();
    };
  }, [self?.id, preview]);

  function persistPreview(nextItems: ResearchItem[], nextMembers: Member[]) {
    localStorage.setItem(
      previewKey,
      JSON.stringify({ items: nextItems, members: nextMembers }),
    );
    setItems(nextItems);
    setMembers(nextMembers);
  }

  async function saveItem(item: ResearchItem, expectedVersion?: number) {
    if (!self || self.role === "viewer")
      throw new Error("Your role allows viewing only.");
    const changed = {
      ...item,
      title: item.title.trim(),
      updatedAt: Date.now(),
      updatedBy: self.email,
    };
    if (!changed.title) throw new Error("Add a title before saving.");
    if (preview) {
      const existing = items.find((current) => current.id === item.id);
      if (existing && existing.version !== expectedVersion)
        throw new Error(
          "This item changed. Close and reopen it before saving.",
        );
      changed.version = (existing?.version || 0) + 1;
      persistPreview(
        [...items.filter((current) => current.id !== item.id), changed],
        members,
      );
      return;
    }
    if (!researchDb) throw new Error("Workspace storage is unavailable.");
    await runTransaction(researchDb, async (transaction) => {
      const ref = doc(researchDb, "researchItems", item.id);
      const current = await transaction.get(ref);
      if (current.exists() && current.data().version !== expectedVersion) {
        throw new Error(
          "Someone updated this item. Close and reopen it to see their changes.",
        );
      }
      if (!current.exists() && expectedVersion !== undefined)
        throw new Error("This item is no longer available.");
      transaction.set(ref, {
        ...changed,
        version: (current.data()?.version || 0) + 1,
      });
    });
  }

  async function saveMember(member: Member) {
    if (!self || !["owner", "admin"].includes(self.role))
      throw new Error("Admin access is required.");
    if (member.role === "owner")
      throw new Error("The owner role is managed in Firebase.");
    if (preview) {
      persistPreview(items, [
        ...members.filter((current) => current.id !== member.id),
        member,
      ]);
    } else {
      await setDoc(doc(researchDb!, "researchMembers", member.id), member);
    }
  }

  async function removeMember(member: Member) {
    if (
      !self ||
      !["owner", "admin"].includes(self.role) ||
      member.role === "owner" ||
      member.id === self.id
    )
      throw new Error("This member cannot be removed.");
    if (preview)
      persistPreview(
        items,
        members.filter((current) => current.id !== member.id),
      );
    else await deleteDoc(doc(researchDb!, "researchMembers", member.id));
  }

  return {
    items,
    members,
    self,
    loading,
    error,
    connected,
    saveItem,
    saveMember,
    removeMember,
  };
}
