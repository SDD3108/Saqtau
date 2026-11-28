// Explicitly opt-in, browser-memory-only fixtures. No requests, messages or push are sent.
const now = () => new Date().toISOString();
const uid = () => crypto.randomUUID();
const day = (offset = 0) => {
  const d = new Date();
  d.setUTCDate(d.getUTCDate() + offset);
  return d.toISOString().slice(0, 10);
};
let actor = {
  id: "d1",
  name: "Алия Садыкова",
  role: "doctor",
  clinicId: "c1",
  clinicName: "Demo Clinic · Astana",
  timezone: "Asia/Almaty",
  email: "doctor@example.test",
  readOnly: false,
};
let clinics = [
  {
    id: "c1",
    name: "Demo Clinic · Astana",
    country: "KZ",
    city: "Astana",
    timezone: "Asia/Almaty",
    language: "ru",
    contractEnd: day(180),
    contactName: "Контакт клиники",
    contactEmail: "clinic@example.test",
    status: "active",
  },
];
let doctors = [
  { ...actor, specialty: "Кардиология", active: true },
  {
    id: "d2",
    name: "Тимур Асанов",
    email: "timur@example.test",
    specialty: "Кардиология",
    clinicId: "c1",
    active: true,
  },
];
const names = [
  "Александр Ким",
  "Аружан Омарова",
  "Данияр Сапаров",
  "Елена Волкова",
  "Марат Ахметов",
  "Айдана Нурланова",
  "Сергей Петров",
  "Амина Исакова",
];
let patients = names.map((name, i) => ({
  id: `p${i + 1}`,
  name,
  number: `SA-${1024 + i}`,
  birthDate: `${1980 + i}-05-14`,
  sex: i % 2 ? "female" : "male",
  phone: `+7701000000${i}`,
  timezone: "Asia/Almaty",
  clinicId: "c1",
  doctorId: "d1",
  status: [
    "enrolled",
    "enrolled",
    "enrolled",
    "enrolled",
    "waiting",
    "consent_pending",
    "completed",
    "disconnected",
  ][i],
  observationEnd: day(80),
  lastScanAt: i === 4 ? null : new Date(Date.now() - i * 6300000).toISOString(),
  bpm: [126, 79, 72, 68, null, 81, 75, 70][i],
  flag: [
    "critical",
    "normal",
    "high",
    "normal",
    "collecting",
    "normal",
    "normal",
    "normal",
  ][i],
  adherence: i === 4 ? null : [83, 100, 67, 100, 0, 100, 83, 100][i],
  unread: i === 1 ? 2 : 0,
  intolerance: i === 2,
  notificationsEnabled: i !== 2,
  request: i === 2 ? { id: "r1", status: "missed", expiresAt: now() } : null,
  baseline: { low: 64, high: 84, count: 8, days: 5 },
  consentVersion: "clinic-v4",
  permissions: {
    canEditProfile: i < 6,
    canEdit: i < 4,
    canRequestScan: i < 4,
    canResume: i === 6,
    canInvite: [4, 7].includes(i),
  },
}));
let scans = patients.flatMap((p, j) =>
  Array.from({ length: p.status === "waiting" ? 0 : 12 }, (_, i) => ({
    id: `${p.id}-s${i}`,
    patientId: p.id,
    takenAt: new Date(Date.now() - (11 - i) * 86400000 - 3600000).toISOString(),
    receivedAt: now(),
    bpm: i === 11 ? p.bpm : Math.round(66 + Math.sin(i + j) * 10 + i),
    hrv: 42 + i,
    respiration: 15,
    signal: i % 4 ? "good" : "medium",
    signalPercent: 82 + i,
    atRest: i !== 5,
    flag: i === 11 ? p.flag : i === 5 ? "exercise" : "normal",
    source: i === 11 && p.request ? "requested" : "self",
    intake: i % 3 ? "taken" : "skipped",
    doseChanged: i === 7,
  })),
);
let records = [
  {
    id: "rec1",
    patientId: "p1",
    type: "visit",
    date: day(-5),
    complaints: "Плановый контроль самочувствия.",
    conclusion: "Продолжить наблюдение.",
    prescription: "Соблюдать согласованный план.",
    nextVisit: day(14),
    files: [],
    erroneous: false,
    createdBy: "Алия Садыкова",
    updatedAt: now(),
  },
];
let medicines = [
  {
    id: "med1",
    patientId: "p1",
    name: "Демонстрационное назначение",
    dose: "По назначению врача",
    instructions: "Пример интерфейса, не медицинская рекомендация",
    times: ["09:00", "20:00"],
    startDate: day(-7),
    endDate: day(20),
    version: 1,
    active: true,
    history: [],
    intakes: Array.from({ length: 7 }, (_, i) => ({
      date: day(i - 6),
      status: i === 3 ? "skipped" : "taken",
      reason: i === 3 ? "forgot" : null,
      late: i === 5,
      markedAt: now(),
    })),
  },
];
let messages = [
  {
    id: "msg1",
    patientId: "p1",
    sender: "doctor",
    text: "Напишите, пожалуйста, как вы себя чувствуете после последнего check-in.",
    recommendation: true,
    createdAt: new Date(Date.now() - 7200000).toISOString(),
    readAt: now(),
    files: [],
  },
  {
    id: "msg2",
    patientId: "p1",
    sender: "patient",
    text: "Спасибо, сегодня чувствую себя хорошо.",
    createdAt: new Date(Date.now() - 3600000).toISOString(),
    readAt: null,
    files: [],
  },
];
let log = [
  {
    id: uid(),
    actor: actor.name,
    action: "session.started",
    target: "SaqtauDr",
    createdAt: now(),
  },
];
let settings = { emailDigest: true };
let exports = [];
const uploadedFiles = new Map();
let sessions = [
  { id: "session1", device: "Current browser", lastSeen: now(), current: true },
  { id: "session2", device: "Demo browser", lastSeen: now(), current: false },
];
const filesFor = (ids) =>
  (ids || [])
    .map((id) => uploadedFiles.get(id))
    .filter(Boolean)
    .map(({ id, name }) => ({ id, name }));
const event = (action, target) =>
  log.unshift({
    id: uid(),
    actor: actor.name,
    action,
    target,
    createdAt: now(),
  });
function fail(code = "invalid") {
  throw { code, status: 422 };
}
function patient(id) {
  const p = patients.find((p) => p.id === id);
  if (!p) fail();
  return p;
}
export async function demoCall(name, { params = {}, query = {}, data } = {}) {
  await new Promise((r) => setTimeout(r, 120));
  const p = params.id && params.id.startsWith("p") ? patient(params.id) : null;
  const protectedActions = [
    "requestScan",
    "addRecord",
    "editRecord",
    "markRecord",
    "addMedicine",
    "editMedicine",
    "stopMedicine",
    "sendMessage",
    "editMessage",
    "extend",
    "complete",
  ];
  if (p && protectedActions.includes(name) && !p.permissions.canEdit)
    fail("forbidden");
  const list = (items) => {
    const filtered = query.q
      ? items.filter((row) =>
          JSON.stringify(row).toLowerCase().includes(query.q.toLowerCase()),
        )
      : items;
    const size = Math.max(1, Number(query.pageSize) || filtered.length || 1),
      page = Math.max(1, Number(query.page) || 1),
      start = (page - 1) * size;
    return {
      items: structuredClone(filtered.slice(start, start + size)),
      total: filtered.length,
      next: start + size < filtered.length ? page + 1 : null,
    };
  };
  switch (name) {
    case "login":
      return { challengeId: "demo-challenge" };
    case "verify":
      actor = { ...actor, role: data.role === "admin" ? "admin" : "doctor" };
      return { user: actor, csrfToken: "demo" };
    case "session":
      return { user: actor, csrfToken: "demo" };
    case "logout":
      return { ok: true };
    case "heartbeat":
      return { ok: true };
    case "patients": {
      let rows = patients.filter(
        (p) =>
          !query.q ||
          `${p.name} ${p.number}`.toLowerCase().includes(query.q.toLowerCase()),
      );
      if (query.filter === "attention")
        rows = rows.filter(
          (p) =>
            ["critical", "high", "low", "repeat"].includes(p.flag) ||
            p.unread ||
            p.intolerance ||
            (p.adherence !== null && p.adherence < 80) ||
            p.request?.status === "missed",
        );
      if (query.filter === "active")
        rows = rows.filter((p) => p.status === "enrolled");
      if (query.filter === "archive")
        rows = rows.filter((p) =>
          ["completed", "disconnected"].includes(p.status),
        );
      const rank = (p) =>
        ["completed", "disconnected"].includes(p.status)
          ? 9
          : p.flag === "critical"
            ? 0
            : p.unread || p.intolerance
              ? 1
              : ["high", "low", "repeat"].includes(p.flag) ||
                  (p.adherence !== null && p.adherence < 80) ||
                  p.request?.status === "missed"
                ? 2
                : 3;
      rows.sort(
        (a, b) =>
          rank(a) - rank(b) ||
          new Date(b.lastScanAt || 0) - new Date(a.lastScanAt || 0),
      );
      return {
        ...list(rows),
        counts: {
          all: patients.length,
          active: patients.filter((p) => p.status === "enrolled").length,
          attention: 3,
        },
      };
    }
    case "patient":
      event("patient.viewed", p.number);
      return structuredClone(p);
    case "addPatient": {
      const existing = patients.find(
        (p) => p.number === data.number || p.phone === data.phone,
      );
      if (existing) throw { code: "duplicate", existingPatientId: existing.id };
      const row = {
        ...data,
        id: "p" + uid(),
        clinicId: "c1",
        doctorId: "d1",
        status: "waiting",
        observationEnd: day(Number(data.months) * 30),
        timezone: "Asia/Almaty",
        lastScanAt: null,
        adherence: null,
        unread: 0,
        notificationsEnabled: false,
        baseline: null,
        permissions: { canEdit: false, canEditProfile: true, canInvite: true },
      };
      patients.push(row);
      event(name, row.number);
      return row;
    }
    case "editPatient":
      if (!p.permissions.canEditProfile && !p.permissions.canEdit)
        fail("forbidden");
      Object.assign(p, data);
      event(name, p.number);
      return p;
    case "invite":
      p.status = "waiting";
      p.permissions = { canInvite: true, canEditProfile: true };
      event(name, p.number);
      return p;
    case "requestScan":
      if (
        p.request &&
        ["pending", "scheduled", "reminded"].includes(p.request.status)
      )
        fail("conflict");
      p.request = {
        id: uid(),
        status: "pending",
        sentAt: now(),
        expiresAt: new Date(Date.now() + 86400000).toISOString(),
      };
      event(name, p.number);
      return p.request;
    case "cancelScan":
      if (p.request) p.request.status = "cancelled";
      event(name, p.number);
      return { ok: true };
    case "scans":
      return list(
        scans.filter(
          (s) =>
            s.patientId === params.id &&
            (!query.from || s.takenAt >= query.from) &&
            (!query.to || s.takenAt.slice(0, 10) <= query.to),
        ),
      );
    case "records":
      return list(records.filter((r) => r.patientId === params.id));
    case "addRecord": {
      const r = {
        ...data,
        files: filesFor(data.fileIds),
        id: uid(),
        patientId: params.id,
        createdBy: actor.name,
        updatedAt: now(),
        erroneous: false,
      };
      records.unshift(r);
      event(name, p.number);
      return r;
    }
    case "editRecord": {
      const r = records.find((r) => r.id === params.recordId);
      Object.assign(r, data, {
        files: filesFor(data.fileIds),
        updatedAt: now(),
      });
      event(name, p.number);
      return r;
    }
    case "markRecord":
      records.find((r) => r.id === params.recordId).erroneous = true;
      event(name, p.number);
      return { ok: true };
    case "medicines":
      return list(medicines.filter((m) => m.patientId === params.id));
    case "addMedicine": {
      const r = {
        ...data,
        id: uid(),
        patientId: params.id,
        version: 1,
        active: true,
        history: [],
        intakes: [],
      };
      medicines.push(r);
      event(name, p.number);
      return r;
    }
    case "editMedicine": {
      const m = medicines.find((m) => m.id === params.medicineId);
      m.history.push({
        dose: m.dose,
        version: m.version,
        startDate: m.startDate,
        endDate: m.endDate,
      });
      Object.assign(m, data, { version: m.version + 1 });
      event(name, p.number);
      return m;
    }
    case "stopMedicine":
      medicines.find((m) => m.id === params.medicineId).active = false;
      event(name, p.number);
      return { ok: true };
    case "messages":
      return list(messages.filter((m) => m.patientId === params.id));
    case "sendMessage": {
      if (data.recommendation)
        messages
          .filter((m) => m.patientId === params.id)
          .forEach((m) => (m.recommendation = false));
      const m = {
        ...data,
        id: uid(),
        patientId: params.id,
        sender: "doctor",
        createdAt: now(),
        files: filesFor(data.fileIds),
        scan: scans.find((s) => s.id === data.scanId) || null,
      };
      messages.push(m);
      event(name, p.number);
      return m;
    }
    case "editMessage": {
      const m = messages.find((m) => m.id === params.messageId);
      if (m.sender !== "doctor" || Date.now() - new Date(m.createdAt) > 300000)
        fail("forbidden");
      m.text = data.text;
      m.editedAt = now();
      event(name, p.number);
      return m;
    }
    case "readMessages":
      messages
        .filter((m) => m.patientId === params.id && m.sender === "patient")
        .forEach((m) => (m.readAt = now()));
      p.unread = 0;
      return { ok: true };
    case "extend":
      if (data.endDate <= p.observationEnd) fail("invalid");
      p.observationEnd = data.endDate;
      if (data.extendCourses)
        medicines
          .filter((m) => m.patientId === p.id && m.active)
          .forEach((m) => (m.endDate = data.endDate));
      event(name, p.number);
      return p;
    case "complete":
      p.status = "completed";
      p.permissions = { canResume: true };
      medicines
        .filter((m) => m.patientId === p.id)
        .forEach((m) => (m.active = false));
      if (p.request) p.request.status = "cancelled";
      event(name, p.number);
      return p;
    case "resume":
      if (p.status !== "completed") fail("conflict");
      p.status = "enrolled";
      p.observationEnd = data.endDate;
      p.permissions = { canEdit: true, canRequestScan: true };
      event(name, p.number);
      return p;
    case "summary": {
      event("summary.exported", p.number);
      const values = scans.filter(
        (s) =>
          s.patientId === p.id &&
          s.atRest &&
          (!data.from || s.takenAt >= data.from) &&
          (!data.to || s.takenAt.slice(0, 10) <= data.to),
      );
      return {
        text: `DEMO — ${p.name} (${p.number})\n${data.from} — ${data.to}\nBPM: ${values.length ? Math.round(values.reduce((a, s) => a + s.bpm, 0) / values.length) : "—"} · min ${values.length ? Math.min(...values.map((s) => s.bpm)) : "—"} · max ${values.length ? Math.max(...values.map((s) => s.bpm)) : "—"}\nCheck-ins: ${values.length}\nMedication adherence: ${p.adherence ?? "—"}%\nMessages: ${messages.filter((m) => m.patientId === p.id).length}`,
      };
    }
    case "upload": {
      const file = data.get("file");
      const uploaded = {
        id: uid(),
        name: file.name,
        url: URL.createObjectURL(file),
      };
      uploadedFiles.set(uploaded.id, uploaded);
      return { id: uploaded.id, name: uploaded.name };
    }
    case "file": {
      const file = uploadedFiles.get(params.id);
      if (!file) fail("unavailable");
      return { url: file.url };
    }
    case "settings":
      return settings;
    case "saveSettings":
      Object.assign(settings, data);
      event(name, "settings");
      return settings;
    case "sessions":
      return list(sessions);
    case "revokeSession":
      sessions = sessions.filter((s) => s.id !== params.id || s.current);
      event(name, params.id);
      return { ok: true };
    case "clinics":
      return list(clinics);
    case "addClinic": {
      const c = { ...data, id: uid(), status: "active" };
      clinics.push(c);
      event(name, c.name);
      return c;
    }
    case "editClinic": {
      const c = clinics.find((c) => c.id === params.id);
      Object.assign(c, data);
      event(name, c.name);
      return c;
    }
    case "doctors":
      return list(doctors);
    case "addDoctor": {
      const d = { ...data, id: uid(), active: true };
      doctors.push(d);
      event(name, d.name);
      return d;
    }
    case "editDoctor": {
      const d = doctors.find((d) => d.id === params.id);
      Object.assign(d, data);
      event(name, d.name);
      return d;
    }
    case "transfer": {
      const from = doctors.find((d) => d.id === data.fromDoctorId),
        to = doctors.find((d) => d.id === data.toDoctorId);
      if (
        !from ||
        !to ||
        !to.active ||
        from.clinicId !== to.clinicId ||
        from.id === to.id
      )
        fail();
      if (
        data.patientId &&
        !patients.some((p) => p.id === data.patientId && p.doctorId === from.id)
      )
        fail();
      patients
        .filter(
          (p) =>
            p.doctorId === from.id &&
            (!data.patientId || p.id === data.patientId),
        )
        .forEach((p) => (p.doctorId = to.id));
      event(name, to.name);
      return { ok: true };
    }
    case "reset2fa":
      if (!data.evidence) fail();
      event(name, params.id);
      return { ok: true };
    case "audit":
      return list(
        log.filter(
          (l) =>
            !query.q ||
            JSON.stringify(l).toLowerCase().includes(query.q.toLowerCase()),
        ),
      );
    case "createExport": {
      const e = { id: uid(), status: "pending" };
      exports.push(e);
      event(name, params.id);
      return e;
    }
    case "exportStatus":
      return {
        id: params.id,
        status: "demo",
        text: "DEMO export: fictional data only",
      };
    default:
      throw { code: "unavailable" };
  }
}
