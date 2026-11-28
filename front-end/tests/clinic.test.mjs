import test from "node:test";
import assert from "node:assert/strict";
import {
  patientSchema,
  medicationSchema,
  ageOn,
  dateSchema,
} from "../src/clinic/api/schemas.js";
import { endpointFor, endpoints } from "../src/clinic/api/endpoints.js";
import { messages } from "../src/common/locale/messages.js";
import { demoCall } from "../src/clinic/api/demo.js";
const patient = {
  name: "Test Patient",
  number: "T-000",
  birthDate: "1986-10-12",
  phone: "+77010000999",
  sex: "female",
  months: 3,
};
test("adult date boundary is calendar based; invalid dates and minors rejected", () => {
  assert.equal(ageOn("2008-11-30", new Date("2026-11-29T12:00Z")), 17);
  assert.equal(ageOn("2008-11-29", new Date("2026-11-29T12:00Z")), 18);
  assert.equal(dateSchema.safeParse("2026-02-30").success, false);
  assert.equal(
    patientSchema.safeParse({ ...patient, birthDate: "2015-01-01" }).success,
    false,
  );
  assert.equal(
    patientSchema.safeParse({ ...patient, phone: "77010000999" }).success,
    false,
  );
  assert.equal(patientSchema.safeParse(patient).success, true);
});
test("medication rejects duplicate times and end before start", () => {
  const m = {
    name: "UI test",
    dose: "Test only",
    instructions: "",
    times: ["09:00"],
    startDate: "2026-12-01",
    endDate: "2026-12-10",
  };
  assert.equal(medicationSchema.safeParse(m).success, true);
  assert.equal(
    medicationSchema.safeParse({ ...m, times: ["09:00", "09:00"] }).success,
    false,
  );
  assert.equal(
    medicationSchema.safeParse({ ...m, endDate: "2026-11-30" }).success,
    false,
  );
  assert.equal(
    medicationSchema.safeParse({ ...m, times: ["24:00"] }).success,
    false,
  );
});
test("URL identifiers are encoded; unknown operations rejected", () => {
  assert.deepEqual(endpointFor("patient", { id: "a/b" }), [
    "GET",
    "patients/a%2Fb",
  ]);
  assert.throws(() => endpointFor("patient"));
  assert.throws(() => endpointFor("sendToArbitraryURL"));
  assert.ok(Object.keys(endpoints).length > 40);
});
test("every shared interface label has three complete translations", () => {
  for (const [key, row] of Object.entries(messages)) {
    assert.equal(row.length, 3, key);
    assert.ok(
      row.every((v) => typeof v === "string" && v.trim()),
      key,
    );
  }
});
test("demo duplicate resolution, read-only enforcement, version history and messages", async () => {
  await assert.rejects(
    demoCall("addPatient", { data: { ...patient, number: "SA-1024" } }),
    (e) => e.code === "duplicate" && e.existingPatientId === "p1",
  );
  await assert.rejects(
    demoCall("sendMessage", {
      params: { id: "p7" },
      data: { text: "blocked" },
    }),
    (e) => e.code === "forbidden",
  );
  const before = await demoCall("medicines", { params: { id: "p1" } });
  await demoCall("editMedicine", {
    params: { id: "p1", medicineId: before.items[0].id },
    data: { dose: "Changed UI fixture" },
  });
  const after = await demoCall("medicines", { params: { id: "p1" } });
  assert.equal(after.items[0].version, 2);
  assert.notEqual(after.items[0].history[0].dose, after.items[0].dose);
  const added = await demoCall("addPatient", { data: patient });
  await demoCall("editPatient", {
    params: { id: added.id },
    data: { phone: "+77010000888" },
  });
  assert.equal(
    (await demoCall("patient", { params: { id: added.id } })).phone,
    "+77010000888",
  );
  const sent = await demoCall("sendMessage", {
    params: { id: "p1" },
    data: { text: "Fixture only", recommendation: true, scanId: "p1-s1" },
  });
  assert.equal(sent.scan.id, "p1-s1");
  const chat = await demoCall("messages", { params: { id: "p1" } });
  assert.equal(chat.items.filter((m) => m.recommendation).length, 1);
  await demoCall("complete", { params: { id: "p1" } });
  assert.equal(
    (await demoCall("patient", { params: { id: "p1" } })).status,
    "completed",
  );
  assert.equal(
    (await demoCall("medicines", { params: { id: "p1" } })).items[0].active,
    false,
  );
  await assert.rejects(
    demoCall("requestScan", { params: { id: "p1" } }),
    (e) => e.code === "forbidden",
  );
});
test("demo pagination and session revocation change visible results", async () => {
  const page = await demoCall("patients", { query: { page: 1, pageSize: 2 } });
  assert.equal(page.items.length, 2);
  assert.equal(page.next, 2);
  await demoCall("revokeSession", { params: { id: "session2" } });
  assert.equal((await demoCall("sessions")).items.length, 1);
});
