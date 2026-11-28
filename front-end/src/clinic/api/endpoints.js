// The executable contract; mirrored in docs/CLINIC-BACKEND.md.
export const endpoints = {
  session: ["GET", "auth/session"],
  login: ["POST", "auth/login"],
  verify: ["POST", "auth/verify"],
  logout: ["POST", "auth/logout"],
  heartbeat: ["POST", "auth/heartbeat"],
  invitation: ["GET", "auth/invitation"],
  activate: ["POST", "auth/activate"],
  setupVerify: ["POST", "auth/setup/verify"],
  patients: ["GET", "patients"],
  patient: ["GET", "patients/:id"],
  addPatient: ["POST", "patients"],
  editPatient: ["PATCH", "patients/:id"],
  invite: ["POST", "patients/:id/invite"],
  requestScan: ["POST", "patients/:id/scan-requests"],
  cancelScan: ["POST", "patients/:id/scan-requests/:requestId/cancel"],
  scans: ["GET", "patients/:id/scans"],
  records: ["GET", "patients/:id/records"],
  addRecord: ["POST", "patients/:id/records"],
  editRecord: ["PATCH", "patients/:id/records/:recordId"],
  markRecord: ["POST", "patients/:id/records/:recordId/mark-error"],
  medicines: ["GET", "patients/:id/medications"],
  addMedicine: ["POST", "patients/:id/medications"],
  editMedicine: ["POST", "patients/:id/medications/:medicineId/versions"],
  stopMedicine: ["POST", "patients/:id/medications/:medicineId/stop"],
  messages: ["GET", "patients/:id/messages"],
  sendMessage: ["POST", "patients/:id/messages"],
  editMessage: ["PATCH", "patients/:id/messages/:messageId"],
  readMessages: ["POST", "patients/:id/messages/read"],
  extend: ["POST", "patients/:id/observation/extend"],
  complete: ["POST", "patients/:id/observation/complete"],
  resume: ["POST", "patients/:id/observation/resume"],
  summary: ["POST", "patients/:id/summary"],
  upload: ["POST", "files"],
  file: ["GET", "files/:id/download"],
  settings: ["GET", "settings"],
  saveSettings: ["PATCH", "settings"],
  sessions: ["GET", "auth/sessions"],
  revokeSession: ["DELETE", "auth/sessions/:id"],
  clinics: ["GET", "admin/clinics"],
  addClinic: ["POST", "admin/clinics"],
  editClinic: ["PATCH", "admin/clinics/:id"],
  doctors: ["GET", "admin/doctors"],
  addDoctor: ["POST", "admin/doctors"],
  editDoctor: ["PATCH", "admin/doctors/:id"],
  transfer: ["POST", "admin/transfers"],
  reset2fa: ["POST", "admin/doctors/:id/reset-2fa"],
  audit: ["GET", "admin/audit"],
  createExport: ["POST", "admin/clinics/:id/exports"],
  exportStatus: ["GET", "admin/exports/:id"],
};
export function endpointFor(name, params = {}) {
  const entry = endpoints[name];
  if (!entry) throw Error("Unknown operation");
  return [
    entry[0],
    entry[1].replace(/:(\w+)/g, (_, key) => {
      if (params[key] === undefined) throw Error("Missing " + key);
      return encodeURIComponent(params[key]);
    }),
  ];
}
