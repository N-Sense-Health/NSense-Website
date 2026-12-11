import { after, before, beforeEach, test } from "node:test";
import { readFile } from "node:fs/promises";
import {
  initializeTestEnvironment,
  assertFails,
  assertSucceeds,
} from "@firebase/rules-unit-testing";
import {
  doc,
  getDoc,
  getDocs,
  collection,
  setDoc,
  updateDoc,
  deleteDoc,
} from "firebase/firestore";

let environment;
const emailFor = (role) => role + "@example.com";
const databaseFor = (role, verified = true) =>
  environment
    .authenticatedContext(role, {
      email: emailFor(role),
      email_verified: verified,
    })
    .firestore();
const member = (role) => ({
  id: emailFor(role),
  email: emailFor(role),
  name: role,
  role,
  createdAt: 0,
});
const item = (author) => ({
  id: "sample",
  kind: "task",
  title: "Research task",
  description: "",
  projectId: "",
  status: "Backlog",
  priority: "Medium",
  assignee: "",
  due: "",
  color: "citron",
  x: 40,
  y: 40,
  version: 1,
  createdBy: emailFor(author),
  updatedBy: emailFor(author),
  createdAt: 0,
  updatedAt: 0,
  archived: false,
});

before(async () => {
  environment = await initializeTestEnvironment({
    projectId: "demo-nsense-research",
    firestore: {
      host: "127.0.0.1",
      port: 8080,
      rules: await readFile("firestore.research.rules", "utf8"),
    },
  });
});
beforeEach(async () => {
  await environment.clearFirestore();
  await environment.withSecurityRulesDisabled(async (context) => {
    for (const role of ["owner", "admin", "editor", "viewer"]) {
      await setDoc(
        doc(context.firestore(), "researchMembers", emailFor(role)),
        member(role),
      );
    }
    await setDoc(
      doc(context.firestore(), "researchItems", "sample"),
      item("editor"),
    );
  });
});
after(async () => {
  await environment?.cleanup();
});

test("anonymous and uninvited users cannot read workspace records", async () => {
  await assertFails(
    getDoc(
      doc(
        environment.unauthenticatedContext().firestore(),
        "researchItems",
        "sample",
      ),
    ),
  );
  await assertFails(
    getDoc(doc(databaseFor("outsider"), "researchItems", "sample")),
  );
});
test("unverified members cannot read private data", async () => {
  await assertFails(
    getDoc(doc(databaseFor("editor", false), "researchItems", "sample")),
  );
});
test("a verified invited viewer can read but cannot edit", async () => {
  const database = databaseFor("viewer");
  await assertSucceeds(getDocs(collection(database, "researchItems")));
  await assertFails(
    updateDoc(doc(database, "researchItems", "sample"), {
      title: "Changed",
      version: 2,
      updatedBy: emailFor("viewer"),
    }),
  );
});
test("an editor can create and version a task", async () => {
  const database = databaseFor("editor");
  await assertSucceeds(
    setDoc(doc(database, "researchItems", "new"), {
      ...item("editor"),
      id: "new",
    }),
  );
  await assertSucceeds(
    updateDoc(doc(database, "researchItems", "sample"), {
      status: "In progress",
      version: 2,
    }),
  );
  await assertFails(
    updateDoc(doc(database, "researchItems", "sample"), {
      status: "Done",
      version: 2,
    }),
  );
});
test("editors cannot grant themselves admin access", async () => {
  await assertFails(
    updateDoc(
      doc(databaseFor("editor"), "researchMembers", emailFor("editor")),
      { role: "admin" },
    ),
  );
  await assertFails(
    setDoc(
      doc(databaseFor("editor"), "researchMembers", emailFor("outsider")),
      member("outsider"),
    ),
  );
});
test("admins can grant, update, and revoke member access", async () => {
  const database = databaseFor("admin");
  const ref = doc(database, "researchMembers", emailFor("new"));
  await assertSucceeds(setDoc(ref, { ...member("new"), role: "editor" }));
  await assertSucceeds(updateDoc(ref, { role: "viewer" }));
  await assertSucceeds(deleteDoc(ref));
});
test("the owner cannot be removed or demoted through the client", async () => {
  const ref = doc(databaseFor("admin"), "researchMembers", emailFor("owner"));
  await assertFails(updateDoc(ref, { role: "viewer" }));
  await assertFails(deleteDoc(ref));
  await assertFails(
    setDoc(doc(databaseFor("admin"), "researchMembers", emailFor("new")), {
      ...member("new"),
      role: "owner",
    }),
  );
});
test("a signed-in account loses access when its membership is revoked", async () => {
  const viewer = databaseFor("viewer");
  await assertSucceeds(getDoc(doc(viewer, "researchItems", "sample")));
  await assertSucceeds(
    deleteDoc(doc(databaseFor("admin"), "researchMembers", emailFor("viewer"))),
  );
  await assertFails(getDoc(doc(viewer, "researchItems", "sample")));
});
test("items can be archived and restored, but cannot be deleted", async () => {
  const ref = doc(databaseFor("editor"), "researchItems", "sample");
  await assertSucceeds(updateDoc(ref, { archived: true, version: 2 }));
  await assertSucceeds(updateDoc(ref, { archived: false, version: 3 }));
  await assertFails(deleteDoc(ref));
});
test("record identity, authorship, schema, and kind are protected", async () => {
  const ref = doc(databaseFor("editor"), "researchItems", "sample");
  await assertFails(updateDoc(ref, { kind: "project", version: 2 }));
  await assertFails(
    updateDoc(ref, { createdBy: "someone@example.com", version: 2 }),
  );
  await assertFails(updateDoc(ref, { privileged: true, version: 2 }));
  await assertFails(updateDoc(ref, { status: "invalid", version: 2 }));
});
test("uninvited users can check only their own membership", async () => {
  const database = databaseFor("outsider");
  await assertSucceeds(
    getDoc(doc(database, "researchMembers", emailFor("outsider"))),
  );
  await assertFails(getDocs(collection(database, "researchMembers")));
  await assertFails(
    getDoc(doc(database, "researchMembers", emailFor("owner"))),
  );
});
